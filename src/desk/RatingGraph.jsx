import { rounds } from '../data/codeforces'

const ink = '#24123a'
const bands = [['Newbie', '#e4dccf', 400, 1200], ['Pupil', '#a8dfa0', 1200, 1400], ['Specialist', '#7fd6cc', 1400, 1600], ['Expert', '#b3b8ff', 1600, 1700]]
const day = (date) => Date.parse(date) / 864e5
const first = rounds[0]
const last = rounds[rounds.length - 1]
const days = day(last.date) - day(first.date)
const x = (date) => 75 + ((day(date) - day(first.date)) / days) * 495
const y = (rating) => 300 - (rating - 400) * 0.212
const months = [...new Set(rounds.map((r) => r.date.slice(0, 7)))].slice(1)
const monthName = (m) => new Date(`${m}-01`).toLocaleString('en', { month: 'long', timeZone: 'UTC' })

const RatingGraph = () => (
  <figure className="graph">
    <svg viewBox="0 0 620 336" role="img" aria-label={`Codeforces rating from ${first.rating} to ${last.rating} over ${rounds.length} rounds`}>
      {bands.map(([name, color, a, b]) => (
        <g key={name}><rect x="50" y={y(b)} width="560" height={y(a) - y(b)} fill={color} /><text x="60" y={y(b) + 16} fontSize="14" fontWeight="600">{name}</text></g>
      ))}
      {[400, 800, 1200, 1400, 1600].map((v) => <text key={v} x="43" y={y(v) + 5} textAnchor="end" fontSize="13">{v}</text>)}
      <path d={`M${rounds.map((r) => `${x(r.date)} ${y(r.rating)}`).join('L')}`} stroke={ink} strokeWidth="3.5" fill="none" strokeLinejoin="round" />
      {rounds.map((r) => (
        <circle key={r.date} cx={x(r.date)} cy={y(r.rating)} r={r === last ? 8 : 6} fill={r === last ? '#ff7a59' : '#ffd166'} stroke={ink} strokeWidth="3"><title>{`${r.name}: ${r.rating}`}</title></circle>
      ))}
      <text x={x(first.date) + 16} y={y(first.rating) + 3} fontSize="18" fontWeight="600">{first.rating}</text>
      <text x={x(last.date) - 15} y={y(last.rating) + 1} textAnchor="end" fontSize="22" fontWeight="600">{last.rating}</text>
      <path d="M50 300h560" stroke={ink} strokeWidth="3" />
      {months.map((m) => <text key={m} x={x(`${m}-01`)} y="322" textAnchor="middle" fontSize="14">{monthName(m)}</text>)}
    </svg>
    <figcaption>From {first.rating} to {last.rating} in {Math.round(days / 7)} weeks and {rounds.length} rated rounds.</figcaption>
  </figure>
)

export default RatingGraph

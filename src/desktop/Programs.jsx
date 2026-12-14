import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { stats } from '../data/stats'
import { FileIcon, FolderIcon } from './Icons'
import { fileTypes, folders, pathOf, projectById, sidebar } from './files'
import { handle, rank, rounds, solutionCount, solutionsUrl, topics } from './rating'
import { highlight, solutions } from './solutions'
import { runCommand } from './terminal'
import { isTouch, opens } from './clicks'

const link = { target: '_blank', rel: 'noopener noreferrer' }

// The photo comes from profile.js. Without one, the initials show instead.
export const About = ({ go }) => (
  <div className="pad">
    <div className="me">
      {profile.photo ? <img className="photo" src={profile.photo} alt={profile.shortName} /> : <div className="photo" aria-hidden="true">ME</div>}
      <div>
        <h1>{profile.shortName}</h1>
        <p className="lead">CTO and co-founder of Datshy. I build web and mobile products, teach programming at MIU and compete on Codeforces.</p>
        <div className="row">
          <button type="button" className="btn blue" onClick={() => go('dir:exp')}>See my work</button>
          <a className="btn" href={profile.resumePath} {...link}>Open my CV</a>
        </div>
      </div>
    </div>
    <dl className="nums">
      {stats.map((s) => <div key={s.id}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}
    </dl>
  </div>
)

const Arrow = ({ d }) => (
  <svg viewBox="0 0 20 20" width="18" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

export const Files = ({ dir, canBack, onBack, go }) => {
  const [picked, setPicked] = useState(null)
  const { items, up } = folders[dir]
  const selected = items.find((f) => f.go === picked)
  const hint = isTouch() ? 'Tap to open' : 'Double-click to open'
  return (
    <>
      <div className="tool">
        <button type="button" aria-label="Back" disabled={!canBack} onClick={onBack}><Arrow d="M12 3L5 10l7 7" /></button>
        <button type="button" aria-label="Up one folder" disabled={!up} onClick={() => go(`dir:${up}`)}><Arrow d="M10 17V4M4 9l6-6 6 6" /></button>
        <div className="addr">{pathOf(dir)}</div>
      </div>
      <div className="split">
        <nav aria-label="Folders" className="side">
          {sidebar.map((id) => (
            <button type="button" key={id} aria-current={id === dir || undefined} onClick={() => go(`dir:${id}`)}><FolderIcon size={22} />{folders[id].name}</button>
          ))}
        </nav>
        <div className="grid">
          {items.map((f) => (
            <button type="button" key={f.go} className={`fi ${f.go === picked ? 'on' : ''}`} onClick={(e) => (opens(e) ? go(f.go) : setPicked(f.go))}>
              <span className="art"><FileIcon type={f.type} size={58} /></span>
              <span className="nm">{f.name.replace(/_|\.(?=[a-z])/g, '$&​')}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="stat"><span>{items.length} items</span><span>{selected ? fileTypes[selected.type].name : hint}</span></div>
    </>
  )
}

export const Code = ({ file, tabs, verdict, onTab, onSubmit }) => {
  const s = solutions[file]
  const state = verdict === 'Accepted' ? 'good' : /Wrong|exceeded/.test(verdict) ? 'bad' : verdict ? 'wait' : ''
  return (
    <>
      <div className="tabs">
        {tabs.map((id) => <button type="button" key={id} aria-current={id === file || undefined} onClick={() => onTab(id)}>{solutions[id].file}</button>)}
      </div>
      <div className="ed" key={file}>
        <div className="prob">
          <h2>{s.title}</h2>
          <p><strong>{s.sub}</strong><br />{s.when}</p>
          <p>{s.story}</p>
          <h3>Output</h3>
          {s.output.length > 1 ? <ul>{s.output.map((o) => <li key={o}>{o}</li>)}</ul> : <p>{s.output[0]}</p>}
          <h3>Solved with</h3>
          <p>{s.stack}</p>
        </div>
        <div className="src" tabIndex={0} role="region" aria-label={`${s.file} source code`}>
          {s.code.split('\n').map((line, i) => (
            <div className="ln" key={i}><span className="no" aria-hidden="true">{i + 1}</span>{highlight(line).map(([text, kind], j) => <span className={`c-${kind}`} key={j}>{text}</span>)}</div>
          ))}
        </div>
      </div>
      <div className={`verd ${state}`}>
        <button type="button" className="btn green" onClick={() => onSubmit(file)}>Submit</button>
        <span className="dot" aria-hidden="true" />
        <strong role="status">{verdict ?? 'Ready to submit'}</strong>
        <span className="gnu">GNU C++20</span>
      </div>
    </>
  )
}

const chips = ['#7fe3ff', '#ffd84d', '#ff8fb8', '#8ee69b', '#b9a5ff', '#ffb057']

export const Skills = () => (
  <div className="pad">
    <h2>Installed on this machine</h2>
    {Object.entries(profile.skills).map(([group, items], i) => (
      <section key={group} className="sk">
        <h3>{group}</h3>
        <ul className="row">{items.map((item) => <li key={item} style={{ background: chips[i % chips.length] }}>{item}</li>)}</ul>
      </section>
    ))}
  </div>
)

const bands = [['Newbie', '#d3d1de', 400, 1200], ['Pupil', '#9ae6a0', 1200, 1400], ['Specialist', '#7fe0d4', 1400, 1600], ['Expert', '#aab6ff', 1600, 1700]]
const day = (date) => Date.parse(date) / 864e5
const first = rounds[0]
const last = rounds[rounds.length - 1]
const days = day(last.date) - day(first.date)
const x = (date) => 75 + ((day(date) - day(first.date)) / days) * 495
const y = (rating) => 300 - (rating - 400) * 0.212
const months = [...new Set(rounds.map((r) => r.date.slice(0, 7)))].slice(1)
const monthName = (m) => new Date(`${m}-01`).toLocaleString('en', { month: 'long', timeZone: 'UTC' })

export const Rating = () => (
  <div className="pad">
    <div className="cf">
      <div><strong>{rank}</strong><h2><a href={`https://codeforces.com/profile/${handle}`} {...link}>{handle}</a></h2></div>
      <span><b>{solutionCount}</b> <a className="ul" href={solutionsUrl} {...link}>solutions</a></span><span><b>{rounds.length}</b> rounds</span><span><b>Top 1%</b> in Egypt</span>
    </div>
    <svg className="graph" viewBox="0 0 620 336" role="img" aria-label={`Codeforces rating from ${first.rating} to ${last.rating} over ${rounds.length} rounds`}>
      {bands.map(([name, color, a, b]) => (
        <g key={name}><rect x="50" y={y(b)} width="560" height={y(a) - y(b)} fill={color} /><text x="60" y={y(b) + 16} fontSize="14" fontWeight="700">{name}</text></g>
      ))}
      {[400, 800, 1200, 1400, 1600].map((v) => <text key={v} x="43" y={y(v) + 5} textAnchor="end" fontSize="13">{v}</text>)}
      <path d={`M${rounds.map((r) => `${x(r.date)} ${y(r.rating)}`).join('L')}`} stroke="#17142a" strokeWidth="3.5" fill="none" strokeLinejoin="round" />
      {rounds.map((r) => (
        <circle key={r.date} cx={x(r.date)} cy={y(r.rating)} r={r === last ? 8 : 6} fill={r === last ? '#ff6a55' : '#ffd84d'} stroke="#17142a" strokeWidth="3"><title>{`${r.name}: ${r.rating}`}</title></circle>
      ))}
      <text x={x(first.date) + 16} y={y(first.rating) + 3} fontSize="18" fontWeight="700">{first.rating}</text>
      <text x={x(last.date) - 15} y={y(last.rating) + 1} textAnchor="end" fontSize="22" fontWeight="700">{last.rating}</text>
      <path d="M50 300h560" stroke="#17142a" strokeWidth="3" />
      {months.map((m) => <text key={m} x={x(`${m}-01`)} y="322" textAnchor="middle" fontSize="14">{monthName(m)}</text>)}
    </svg>
    <p>From {first.rating} to {last.rating} in {Math.round(days / 7)} weeks. First student at MIU to reach Specialist.</p>
    <h3>Topics I solve most</h3>
    <ul className="row tags">{topics.map((name) => <li key={name}>{name}</li>)}</ul>
  </div>
)

const onAppStore = (p) => p.live?.includes('apps.apple.com')
const status = (p) => {
  if (/in progress/i.test(p.title)) return 'In progress'
  if (onAppStore(p)) return 'On the App Store'
  if (p.live) return 'Live'
  return p.github ? 'Open source' : 'Private'
}

export const Project = ({ id }) => {
  const p = projectById(id)
  return (
    <div className="pad flush" key={id}>
      <img className="shot" src={p.image} alt={`${p.title} screenshot`} />
      <div className="body">
        <div className="head"><h2>{p.title}</h2><span className="tagged">{status(p)}</span></div>
        <p>{p.description}</p>
        <p><strong>Built with</strong> {p.tech.join(', ')}</p>
        <div className="row">
          {p.live && <a className="btn blue" href={p.live} {...link}>{onAppStore(p) ? 'Open on the App Store' : 'Open the live site'}</a>}
          {p.github && <a className="btn" href={p.github} {...link}>View the code</a>}
        </div>
      </div>
    </div>
  )
}

const { education } = profile
const documents = {
  education: () => (
    <>
      <h2>{education.degree}</h2>
      <p><strong>{education.institution}</strong><br />{education.timeline}<br />GPA {education.gpa}</p>
      <h3>Courses</h3>
      <ul>{education.courses.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  ),
  activities: () => (
    <>
      <h2>Outside the editor</h2>
      {profile.extracurriculars.map((a) => (
        <p key={a.role}><strong>{a.role}</strong><br />{a.org}{a.timeline && <><br />{a.timeline}</>}{a.description && <><br />{a.description}</>}</p>
      ))}
    </>
  ),
  references: () => (
    <>
      <h2>References</h2>
      {profile.references.map((r) => <p key={r.name}><strong>{r.name}</strong><br />{r.title}</p>)}
    </>
  ),
}

export const Doc = ({ id }) => <div className="pad" key={id}>{documents[id]()}</div>

export const Lectures = () => (
  <div className="pad">
    <a className="tv" href={profile.codeContent.youtube} aria-label="Open my YouTube channel" {...link}>
      <svg viewBox="0 0 80 80" width="84" aria-hidden="true"><circle cx="40" cy="40" r="36" fill="#fffdf6" stroke="#17142a" strokeWidth="4" /><path d="M33 25v30l24-15z" fill="#17142a" /></svg>
    </a>
    <dl className="nums">
      {[['lectures', '50+'], ['views', '100,000'], ['hours watched', '4,500+']].map(([t, n]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}
    </dl>
    <p><a className="ul" href={profile.codeContent.youtube} {...link}>{profile.codeContent.branding} on YouTube</a></p>
  </div>
)

export const Terminal = ({ lines, setLines, go, onSubmit, onTheme }) => {
  const [cmd, setCmd] = useState('')
  const box = useRef(null)
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight }, [lines])

  const run = (e) => {
    e.preventDefault()
    if (!cmd.trim()) return
    const result = runCommand(cmd)
    setCmd('')
    setLines(result.clear ? [] : (old) => [...old, { input: cmd.trim() }, ...result.print.map((text) => ({ text }))].slice(-60))
    if (result.theme) onTheme(result.theme)
    if (result.go) go(result.go)
    if (result.submit) onSubmit(result.submit)
  }
  return (
    <div className="pad term" ref={box}>
      <div role="log">{lines.map((l, i) => (l.input ? <div key={i}>moe@cairo:~$ {l.input}</div> : <div key={i} className="out">{l.text}</div>))}</div>
      <form onSubmit={run}>
        <span aria-hidden="true">&gt;</span>
        <input id="cmd" value={cmd} onChange={(e) => setCmd(e.target.value)} aria-label="Terminal command" placeholder="type help" autoComplete="off" autoCapitalize="none" spellCheck="false" />
      </form>
    </div>
  )
}

export const Mail = () => {
  const [msg, setMsg] = useState('')
  const href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(msg)}`
  return (
    <div className="pad">
      <h2>Send me a message</h2>
      <label htmlFor="msg">What do you want to build?</label>
      <textarea id="msg" rows="4" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Hi Mohammed, I have an idea…" />
      <a className="btn orange" href={href}>Open in my email app</a>
      <p><a className="ul" href={`mailto:${profile.email}`}>{profile.email}</a><br /><a className="ul" href={`tel:${profile.phone}`}>{profile.phone}</a></p>
      <p className="row"><a className="ul" href={profile.linkedin} {...link}>LinkedIn</a><a className="ul" href={profile.github} {...link}>GitHub</a><a className="ul" href={profile.codeContent.youtube} {...link}>YouTube</a></p>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { byType, onAppStore } from '../data/projectTypes'
import Room from './Room'
import RoomTall from './RoomTall'
import { LightOnScreen } from './scenery'
import { useTall } from './useTall'
import ProjectCard from './ProjectCard'
import { places } from './places'

const catSays = ['Accepted! Here is your balloon.', 'Meow.', 'Purr…', 'You may continue.', 'One more.']
const part = (n, of) => `${(n / of) * 100}%`
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const facts = [
  ['CTO', 'and co-founder of Datshy'],
  ['40+', 'projects built'],
  [byType('apps').filter(onAppStore).length, 'apps live on the App Store'],
  ['1452', 'on Codeforces, first Specialist at MIU'],
]

const Home = ({ lit, setLit }) => {
  const navigate = useNavigate()
  const timer = useRef(null)
  const [zoom, setZoom] = useState(null)
  const [pets, setPets] = useState(0)
  const [happy, setHappy] = useState(false)
  const calmDown = useRef(null)
  const tall = useTall()
  const [W, H] = tall ? [800, 1300] : [1600, 900]
  const percent = ([x, y, w, h]) => ({ left: part(x, W), top: part(y, H), width: part(w, W), height: part(h, H) })
  const spots = places.map((p) => (tall ? { ...p, ...p.tall } : p))

  useEffect(() => {
    return () => {
      clearTimeout(timer.current)
      clearTimeout(calmDown.current)
    }
  }, [])

  // Moves the camera into the object, then opens its page.
  const enter = (e, place) => {
    if (calm() || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    if (zoom) return
    const [x, y, w, h] = place.box
    setZoom(`${part(x + w / 2, W)} ${part(y + h / 2, H)}`)
    timer.current = setTimeout(() => navigate(place.to), 430)
  }
  const awake = lit || tall
  const pet = () => {
    if (!awake) return
    setPets(pets + 1)
    setHappy(true)
    clearTimeout(calmDown.current)
    calmDown.current = setTimeout(() => setHappy(false), 1400)
  }
  const catLine = !awake ? 'Shh, she is asleep.' : pets ? catSays[pets % 5] : 'Pet my cat'
  const monitor = spots[0]

  return (
    <>
      <div className={`hero ${tall ? 'tall' : ''} ${zoom ? 'zooming' : ''}`}>
        <div className="stage" style={zoom ? { transformOrigin: zoom } : undefined}>
          {tall ? <RoomTall pets={pets} happy={happy} /> : <Room lit={lit} pets={pets} happy={happy} />}

          <div className="screen">
            <img src={profile.photo} alt="" />
            <div>
              <h1>{profile.shortName}</h1>
              <p className="role">CTO and co-founder of Datshy</p>
              <p className="line">Full-stack developer in Cairo.<span> Pick anything on this desk to open it.</span></p>
              <p className="row">
                <Link className="pill yellow" data-sound="projects" to={monitor.to} onClick={(e) => enter(e, monitor)}>See my projects</Link>
                <a className="pill mint" href={profile.resumePath} target="_blank" rel="noopener noreferrer">Open my CV</a>
              </p>
            </div>
          </div>

          {lit && !tall && <LightOnScreen />}

          <nav aria-label="Objects on the desk">
            {spots.slice(1).map((p) => {
              const label = <span style={{ top: `${p.pill}%` }}>{p.name}</span>
              const common = { className: 'hot', 'data-sound': ['experience', 'skills', 'cv'].includes(p.id) ? 'drawer' : p.id, 'data-spot': p.id, style: percent(p.box) }
              return p.to
                ? <Link key={p.id} {...common} to={p.to} onClick={(e) => enter(e, p)}>{label}</Link>
                : <a key={p.id} {...common} href={p.href} target="_blank" rel="noopener noreferrer">{label}</a>
            })}
          </nav>

          <button type="button" className="hot" data-spot="cat" data-sound={!awake ? 'purr' : (pets + 1) % 5 ? 'meow' : 'balloon'} aria-label="Pet the cat" style={percent(tall ? [20, 855, 225, 235] : [262, 496, 180, 220])} onClick={pet}>
            <span className="soft" style={{ top: '-17%' }} role="status">{catLine}</span>
          </button>
          {!tall && (
            <button type="button" className="hot" data-spot="lamp" data-sound="lamp" style={percent([60, 340, 320, 130])} onClick={() => setLit(!lit)}>
              <span className="soft" style={{ top: '-12%' }}>{lit ? 'Turn off the lamp' : 'Turn on the lamp'}</span>
            </button>
          )}
        </div>
      </div>

      <section className="band cream">
        <div className="wrap">
          <h2>The short version</h2>
          <dl className="facts">
            {facts.map(([n, text]) => <div key={n}><dt>{n}</dt><dd>{text}</dd></div>)}
          </dl>
          <div className="cards three">
            {projects.slice(0, 3).map((p) => <ProjectCard key={p.id} p={p} />)}
          </div>
          <p className="row"><Link className="pill ink" to="/projects">See all my projects</Link><Link className="pill line" to="/experience">See my experience</Link></p>
        </div>
      </section>
    </>
  )
}

export default Home

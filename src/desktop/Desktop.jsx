import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import Wallpaper from './Wallpaper'
import Window from './Window'
import { AppIcon, Balloon, BinIcon, FileIcon, PcIcon, StartLogo } from './Icons'
import { About, Code, Doc, Files, Lectures, Mail, Project, Rating, Skills, Terminal } from './Programs'
import { apps, desktopIcons, folders, projectById, startMenu } from './files'
import { jobIds, solutions } from './solutions'
import { opens } from './clicks'
import './desktop.css'

const ids = Object.keys(apps)
const isPhone = () => window.innerWidth <= 820
const themeNames = { day: 'day', sun: 'sunset', night: 'night' }
const balloonColors = ['#ff6a55', '#ffd84d', '#7fe3ff', '#8ee69b', '#b9a5ff', '#ff8fb8']
const todo = [['Reach Pupil', true], ['Reach Specialist', true], ['Launch Datshy', true], ['Reach Expert', false]]

// The old site's addresses still work: each opens the matching window.
const route = window.location.pathname.replace(/\/+$/, '')
const routes = { '': null, '/about': 'about', '/projects': 'files', '/contact': 'mail' }
const lost = !Object.hasOwn(routes, route)
const startWindow = lost ? 'term' : routes[route]

const firstWindows = () => {
  const open = startWindow ? [startWindow] : isPhone() ? [] : ['term', 'about']
  return Object.fromEntries(ids.map((id) => [id, { box: apps[id].box, open: open.includes(id), min: false, max: false, moved: false }]))
}
const firstLines = lost
  ? [{ input: `cd ${route}` }, { text: 'No such file or directory. You are back on the desktop. Type help to look around.' }]
  : [{ input: 'g++ template.cpp && ./a.out' }, { text: 'Accepted. Type help to see every command.' }]
const firstOnTop = startWindow ?? 'about'

const cairo = (now, options) => now.toLocaleString('en-GB', { timeZone: 'Africa/Cairo', ...options })

const Clock = () => {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000)
    return () => clearInterval(t)
  }, [])
  return <span className="clk" title="Time in Cairo"><strong>{cairo(now, { hour: '2-digit', minute: '2-digit' })}</strong><br />{cairo(now, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
}

const DesktopIcon = ({ icon }) => {
  if (icon.id === 'pc') return <PcIcon />
  if (icon.id === 'bin') return <BinIcon />
  return icon.app ? <AppIcon app={icon.app} /> : <FileIcon type={icon.type} />
}

const Desktop = () => {
  const [theme, setTheme] = useState('sun')
  const [windows, setWindows] = useState(firstWindows)
  const [order, setOrder] = useState(() => [...ids.filter((id) => id !== firstOnTop), firstOnTop])
  const [view, setView] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  const [selected, setSelected] = useState(null)
  const [dir, setDir] = useState({ at: startWindow === 'files' ? 'projects' : 'home', past: [] })
  const [code, setCode] = useState({ file: jobIds[0], tabs: [jobIds[0]] })
  const [project, setProject] = useState(null)
  const [doc, setDoc] = useState('education')
  const [verdicts, setVerdicts] = useState({})
  const [celebrate, setCelebrate] = useState(false)
  const [lines, setLines] = useState(firstLines)
  const [start, setStart] = useState(false)
  const [menu, setMenu] = useState(null)
  const [off, setOff] = useState(false)
  const timers = useRef([])

  const closeMenus = () => {
    setStart(false)
    setMenu(null)
  }

  useEffect(() => {
    const resize = () => setView({ w: window.innerWidth, h: window.innerHeight })
    const escape = (e) => {
      if (e.key !== 'Escape') return
      setStart(false)
      setMenu(null)
    }
    window.addEventListener('resize', resize)
    window.addEventListener('keydown', escape)
    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('keydown', escape)
    }
  }, [])

  const change = (id, patch) => setWindows((all) => ({ ...all, [id]: { ...all[id], ...patch } }))
  const front = (id) => setOrder((o) => (o[o.length - 1] === id ? o : [...o.filter((other) => other !== id), id]))
  const show = (id) => {
    change(id, { open: true, min: false })
    front(id)
    closeMenus()
    requestAnimationFrame(() => document.getElementById(id === 'term' && !isPhone() ? 'cmd' : `win-${id}`)?.focus({ preventScroll: true }))
  }

  // Opens any target from files.js, such as win:about or code:datshy.
  const go = (target) => {
    const at = target.indexOf(':')
    const kind = target.slice(0, at)
    const id = target.slice(at + 1)
    if (kind === 'url') {
      window.open(id, '_blank', 'noopener')
      closeMenus()
    } else if (kind === 'win') {
      show(id)
    } else if (kind === 'dir') {
      setDir((d) => (!windows.files.open ? { at: id, past: [] } : d.at === id ? d : { at: id, past: [...d.past, d.at] }))
      show('files')
    } else if (kind === 'code') {
      setCode((c) => ({ file: id, tabs: !windows.code.open ? [id] : c.tabs.includes(id) ? c.tabs : [...c.tabs, id] }))
      show('code')
    } else if (kind === 'proj') {
      setProject(id)
      show('proj')
    } else if (kind === 'doc') {
      setDoc(id)
      show('doc')
    }
  }

  const submit = (id) => {
    const { verdict, tests } = solutions[id]
    const say = (text) => setVerdicts((v) => ({ ...v, [id]: text }))
    const later = (ms, fn) => timers.current.push(setTimeout(fn, ms))
    timers.current.forEach(clearTimeout)
    timers.current = []
    setCelebrate(false)
    // A run of another file that this one interrupts goes back to "Ready to submit".
    setVerdicts((v) => ({ ...Object.fromEntries(Object.entries(v).filter(([, text]) => !/queue|Running/.test(text))), [id]: 'In queue' }))
    for (let i = 1; i <= tests; i++) later(350 + i * 130, () => say(`Running on test ${i}`))
    later(500 + tests * 130, () => {
      say(verdict)
      if (verdict !== 'Accepted') return
      setCelebrate(true)
      later(5400, () => setCelebrate(false))
    })
  }

  const visible = (id) => windows[id].open && !windows[id].min
  const active = [...order].reverse().find(visible)
  const titles = { files: folders[dir.at].name, code: `${solutions[code.file].file} - MoeCode`, proj: projectById(project).title, doc: `${doc}.txt` }

  const program = (id) => {
    switch (id) {
      case 'about': return <About go={go} />
      case 'files': return <Files key={dir.at} dir={dir.at} canBack={dir.past.length > 0} onBack={() => setDir((d) => ({ at: d.past[d.past.length - 1], past: d.past.slice(0, -1) }))} go={go} />
      case 'code': return <Code {...code} verdict={verdicts[code.file]} onTab={(file) => setCode((c) => ({ ...c, file }))} onSubmit={submit} />
      case 'skills': return <Skills />
      case 'rating': return <Rating />
      case 'proj': return <Project id={project} />
      case 'doc': return <Doc id={doc} />
      case 'lectures': return <Lectures />
      case 'term': return <Terminal lines={lines} setLines={setLines} go={go} onSubmit={submit} onTheme={setTheme} />
      default: return <Mail />
    }
  }

  const openMenu = (e) => {
    e.preventDefault()
    setStart(false)
    setMenu({ left: Math.min(e.clientX, view.w - 220), top: Math.min(e.clientY, view.h - 270) })
  }
  const pickTheme = (t) => {
    setTheme(t)
    closeMenus()
  }

  if (off) {
    return (
      <div className="os off">
        <p>It is now safe to hire Mohammed.</p>
        <button type="button" className="btn green" onClick={() => setOff(false)}>Restart</button>
      </div>
    )
  }

  return (
    <div className="os" data-theme={theme}>
      <Wallpaper />
      <div className="backdrop" onPointerDown={() => { setSelected(null); closeMenus() }} onContextMenu={openMenu} />

      <nav className="icons" aria-label="Desktop">
        {desktopIcons.map((icon) => (
          <button
            type="button" key={icon.id} data-icon={icon.id} className={`di ${selected === icon.id ? 'on' : ''}`}
            onClick={(e) => {
              if (opens(e)) return go(icon.go)
              setSelected(icon.id)
              closeMenus()
            }}
          >
            <span className="art"><DesktopIcon icon={icon} /></span>
            <span className="nm">{icon.name}</span>
          </button>
        ))}
        <p className="hello"><strong>{profile.shortName}</strong>CTO and co-founder of Datshy. Tap a file to open it.</p>
      </nav>

      <aside className="note" aria-label="To do">
        <strong>To do</strong>
        <ul>
          {todo.map(([text, done]) => (
            <li key={text}>
              <svg viewBox="0 0 18 18" width="18" role="img" aria-label={done ? 'Done:' : 'Next:'}>
                <rect x="1.5" y="1.5" width="15" height="15" rx="3" fill="#fffdf6" stroke="#17142a" strokeWidth="2" />
                {done && <path d="M4.5 9.5l3 3 6-7" fill="none" stroke="#17142a" strokeWidth="2.4" />}
              </svg>
              {text}
            </li>
          ))}
        </ul>
      </aside>

      <main>
        {ids.filter(visible).map((id) => (
          <Window
            key={id} id={id} title={titles[id] ?? apps[id].name} dark={id === 'code' || id === 'term'}
            active={id === active} z={10 + order.indexOf(id)} win={windows[id]} view={view}
            onFront={() => { front(id); closeMenus() }}
            onMove={(box) => change(id, { box, moved: true })}
            onMinimise={() => change(id, { min: true })}
            onMaximise={() => change(id, { max: !windows[id].max })}
            onClose={() => change(id, { open: false, max: false })}
          >
            {program(id)}
          </Window>
        ))}
      </main>

      {celebrate && Array.from({ length: 12 }, (_, i) => (
        <div className="up" key={i} style={{ left: `${4 + i * 7.6}%`, animationDelay: `${((i * 5) % 12) * 0.08}s` }}>
          <Balloon color={balloonColors[i % 6]} width={62 + ((i * 17) % 40)} />
        </div>
      ))}

      {start && (
        <div className="start">
          <p>{profile.shortName}</p>
          <div>{startMenu.map(([name, app, target]) => <button type="button" key={name} onClick={() => go(target)}><AppIcon app={app} size={32} />{name}</button>)}</div>
          <button type="button" className="shut" onClick={() => { closeMenus(); setOff(true) }}>Shut down</button>
        </div>
      )}

      {menu && (
        <div className="menu" style={menu}>
          <button type="button" onClick={() => go('win:term')}>Open terminal here</button>
          <button type="button" onClick={() => go('code:template')}>New solution.cpp</button>
          {Object.entries(themeNames).map(([t, name]) => <button type="button" key={t} onClick={() => pickTheme(t)}>Wallpaper: {name}</button>)}
        </div>
      )}

      <footer className="task">
        <button type="button" className="st" aria-label="Start menu" aria-expanded={start} onClick={() => { setMenu(null); setStart(!start) }}><StartLogo /><span>Start</span></button>
        {ids.filter((id) => windows[id].open).map((id) => (
          <button type="button" key={id} data-task={id} aria-label={apps[id].name} aria-pressed={id === active} onClick={() => (id === active ? change(id, { min: true }) : show(id))}>
            <AppIcon app={id} size={28} /><span>{apps[id].name}</span>
          </button>
        ))}
        <div className="themes">{Object.entries(themeNames).map(([t, name]) => <button type="button" key={t} className={t} aria-label={`${name} wallpaper`} onClick={() => pickTheme(t)} />)}</div>
        <Clock />
      </footer>
    </div>
  )
}

export default Desktop

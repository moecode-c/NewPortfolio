import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { profile } from './data/profile'
import Home from './desk/Home'
import { About, Apps, Awards, Contact, Experience, Lost, Projects, Skills, Teaching } from './desk/Pages'
import { menu } from './desk/places'
import { listenForClicks, toggleSound, useSoundOn } from './desk/sound'
import './desk/desk.css'

const link = { target: '_blank', rel: 'noopener noreferrer' }

const App = () => {
  const { pathname } = useLocation()
  const [lit, setLit] = useState(true)
  const [open, setOpen] = useState(false)
  const soundOn = useSoundOn()

  useEffect(listenForClicks, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (pathname === '/') document.title = 'Mohammed Essam - Full-Stack Developer'
  }, [pathname])

  return (
    <>
      <header className={`top ${open ? 'open' : ''}`}>
        <Link className="brand" to="/" onClick={() => setOpen(false)}>{profile.shortName}</Link>
        <button type="button" className="sound" data-sound="none" aria-pressed={soundOn} aria-label="Sound effects" title={soundOn ? 'Turn sound off' : 'Turn sound on'} onClick={toggleSound}>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor" />
            <path d={soundOn ? 'M15.500 9q2 3 0 6M18.500 6.500q4 5.500 0 11' : 'M16 9.500l5 5M21 9.500l-5 5'} />
          </svg>
        </button>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
        <nav id="menu" aria-label="Main" onClick={() => setOpen(false)}>
          {menu.map((p) => <NavLink key={p.id} to={p.to}>{p.name}</NavLink>)}
          <a className="pill yellow" href={profile.resumePath} {...link}>My CV</a>
        </nav>
      </header>

      <main key={pathname}>
        <Routes>
          <Route path="/" element={<Home lit={lit} setLit={setLit} />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/apps" element={<Apps />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/awards" element={<Awards />} />
          <Route path="/about" element={<About />} />
          <Route path="/teaching" element={<Teaching />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Lost />} />
        </Routes>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>Let us build something.</p>
          <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
          <p className="row"><a href={profile.linkedin} {...link}>LinkedIn</a><a href={profile.github} {...link}>GitHub</a><a href={profile.codeContent.youtube} {...link}>YouTube</a><a href={profile.resumePath} {...link}>CV</a></p>
        </div>
      </footer>
    </>
  )
}

export default App

import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { profile } from '../data/profile'
import { byType, typeNames } from '../data/projectTypes'
import { awards } from '../data/awards'
import { videos } from '../data/videos'
import { stats } from '../data/stats'
import { handle, solutionCount, solutionsUrl, topics } from '../data/codeforces'
import { Books, Mic, Monitor, Mug, Phone, Trophy } from './objects'
import ProjectCard, { ProjectLinks, ProjectPicture } from './ProjectCard'
import RatingGraph from './RatingGraph'

const link = { target: '_blank', rel: 'noopener noreferrer' }

const Page = ({ id, title, lead, art, children }) => {
  useEffect(() => {
    document.title = `${title} - ${profile.shortName}`
  }, [title])
  return (
    <div className={`page p-${id}`}>
      <header className="head">
        <div className="wrap">
          <div>
            <Link className="back" data-sound="back" to="/">Back to the desk</Link>
            <h1>{title}</h1>
            <p>{lead}</p>
          </div>
          {art && <svg className="art" viewBox={art[0]} aria-hidden="true">{art[1]}</svg>}
        </div>
      </header>
      <div className="wrap content">{children}</div>
    </div>
  )
}

const Drawer = ({ papers }) => (
  <>
    {papers.map((color, i) => <path key={color} d={`M${26 + i * 52} ${34 + (i % 2) * 12}h70v90h-70z`} fill={color} transform={`rotate(${i % 2 ? 4 : -4} ${61 + i * 52} 80)`} />)}
    <path d="M4 92h272v104H4z" fill="#a65830" />
    <path d="M4 92h272v12H4z" fill="#6d3420" />
    <path d="M98 142h84" stroke="#ffd166" strokeWidth="12" strokeLinecap="round" />
  </>
)

export const Projects = () => {
  const [params, setParams] = useSearchParams()
  const type = Object.hasOwn(typeNames, params.get('type') ?? '') ? params.get('type') : 'all'
  const list = byType(type)
  return (
    <Page id="projects" title="Projects" lead="The best of 40+ projects I have built, strongest first." art={['470 236 660 480', <Monitor key="m" />]}>
      <div className="filters" role="group" aria-label="Filter projects">
        {Object.entries(typeNames).map(([t, name]) => (
          <button type="button" key={t} aria-pressed={t === type} onClick={() => setParams(t === 'all' ? {} : { type: t }, { replace: true })}>{name} <small>{byType(t).length}</small></button>
        ))}
      </div>
      <div className="cards">{list.map((p, i) => <ProjectCard key={p.id} p={p} big={type === 'all' && i < 2} />)}</div>
    </Page>
  )
}

export const Apps = () => (
  <Page id="apps" title="Apps" lead="Mobile apps for riding, learning, booking and shopping." art={['1100 548 124 178', <Phone key="p" />]}>
    <div className="rows">
      {byType('apps').map((p) => (
        <article key={p.id}>
          <ProjectPicture p={p} />
          <div><h2>{p.title}</h2><p>{p.description}</p><p className="tech">{p.tech.join(', ')}</p><ProjectLinks p={p} /></div>
        </article>
      ))}
    </div>
  </Page>
)

export const Experience = () => (
  <Page id="experience" title="Experience" lead="Where I have worked and what came out of it." art={['0 0 280 200', <Drawer key="d" papers={['#ffd166', '#8fd8d2', '#ffb3a0', '#fff4e2']} />]}>
    <ol className="notes">
      {profile.experience.map((job) => (
        <li key={job.company}>
          <h2>{job.company}</h2>
          <p><strong>{job.role}</strong><br />{job.timeline}</p>
          <ul>{job.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
        </li>
      ))}
    </ol>
  </Page>
)

export const Skills = () => (
  <Page id="skills" title="Skills" lead="Everything I keep in the drawers." art={['0 0 280 200', <Drawer key="d" papers={['#e0567f', '#ffd166', '#8fd8d2', '#cdbcff']} />]}>
    <div className="drawers">
      {Object.entries(profile.skills).map(([group, items]) => (
        <section key={group}>
          <ul>{items.map((s) => <li key={s}>{s}</li>)}</ul>
          <h2>{group}</h2>
        </section>
      ))}
    </div>
  </Page>
)

const ink = '#24123a'
const prizes = {
  cup: (
    <>
      <path d="M34 18h72v40a36 36 0 0 1-72 0z" fill="#ffd166" /><path d="M78 18h28v40a36 36 0 0 1-28 35z" fill="#e0a83a" />
      <path d="M34 28H16q0 34 24 38M106 28h18q0 34-24 38" fill="none" stroke="#ffd166" strokeWidth="8" />
      <path d="M62 92h16v16H62z" fill="#c98f2f" /><rect x="42" y="106" width="56" height="18" rx="3" fill={ink} />
      <path d="M70 32l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#fff4e2" />
    </>
  ),
  medal: (
    <>
      <path d="M42 6h22l14 44H58zM98 6H76L62 50h20l8-22z" fill="#e0567f" /><path d="M98 6H76L62 50h20z" fill="#b83a63" />
      <circle cx="70" cy="84" r="36" fill="#ffd166" /><circle cx="70" cy="84" r="26" fill="none" stroke="#c98f2f" strokeWidth="4" />
      <path d="M70 66l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#fff4e2" />
    </>
  ),
  paper: (
    <>
      <rect x="10" y="20" width="120" height="86" rx="5" fill="#8a4628" /><rect x="19" y="29" width="102" height="68" fill="#fff4e2" />
      <path d="M36 46h68M36 60h68M36 74h34" stroke="#a98bff" strokeWidth="6" strokeLinecap="round" />
      <path d="M86 82l-6 34 14-8 14 8-6-34z" fill="#e0567f" /><circle cx="94" cy="78" r="15" fill="#ffd166" />
    </>
  ),
}

export const Awards = () => (
  <Page id="awards" title="Awards" lead="The shelf I am proudest of." art={['1412 222 146 112', <Trophy key="t" />]}>
    <ul className="shelf">
      {awards.map((a) => (
        <li key={a.title}>
          <svg viewBox="0 0 140 124" aria-hidden="true">{prizes[a.kind]}</svg>
          <div><h2>{a.title}</h2><p><strong>{a.by}</strong></p><p>{a.text}</p>{a.link && <p><a href={a.link} {...link}>{a.linkText}</a></p>}</div>
        </li>
      ))}
    </ul>
    <section className="cf">
      <div>
        <h2>How I got to Specialist</h2>
        <p>I compete on Codeforces as <a href={`https://codeforces.com/profile/${handle}`} {...link}>{handle}</a>, and publish my training: <a href={solutionsUrl} {...link}>{solutionCount} C++ solutions on GitHub</a>.</p>
        <p><strong>Topics I solve most</strong><br />{topics.join(', ')}</p>
      </div>
      <RatingGraph />
    </section>
  </Page>
)

const { education } = profile

export const About = () => (
  <Page id="about" title="About me" lead="Developer, founder, teacher and competitive programmer in Cairo." art={['1150 150 270 182', <Books key="b" />]}>
    <section className="bio">
      <img src={profile.photo} alt={profile.name} width="516" height="618" />
      <div>
        <h2>{profile.name}</h2>
        <p>I lead engineering at Datshy as CTO and co-founder, and build the courses platform at El Zatuna. At Misr International University I study computer science, help students in the programming labs and serve as Vice President of the Microsoft Student Partners club.</p>
        <dl className="facts">{stats.map((s) => <div key={s.id}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}</dl>
      </div>
    </section>
    <section className="books">
      <div>
        <h2>Education</h2>
        <p><strong>{education.degree}</strong><br />{education.institution}<br />{education.timeline}<br />GPA {education.gpa}, ranked 4th in Computer Science</p>
        <p>{education.courses.join(', ')}</p>
      </div>
      <div>
        <h2>Outside work</h2>
        {profile.extracurriculars.map((a) => <p key={a.role}><strong>{a.role}</strong><br />{a.org}{a.timeline && <><br />{a.timeline}</>}</p>)}
      </div>
      <div>
        <h2>References</h2>
        {profile.references.map((r) => <p key={r.name}><strong>{r.name}</strong><br />{r.title}</p>)}
      </div>
    </section>
  </Page>
)

const teachingFacts = [['50+', 'lectures on YouTube'], ['100,000', 'views'], ['4,500+', 'hours watched'], ['500+', 'students helped in MIU labs'], ['350+', 'students tutored'], ['1,750+', 'hours of tutoring']]

export const Teaching = () => (
  <Page id="teaching" title="Teaching" lead="In the labs at MIU, one to one, and on YouTube." art={['1226 462 136 270', <Mic key="m" />]}>
    <dl className="facts wide">{teachingFacts.map(([n, t]) => <div key={t}><dt>{n}</dt><dd>{t}</dd></div>)}</dl>
    <h2>Watch a lecture</h2>
    <div className="cards videos">
      {videos.map((v) => (
        <a className="card" key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} {...link}>
          <img src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`} alt="" loading="lazy" />
          <div><h3>{v.title}</h3><p className="tech">{v.topic}</p></div>
        </a>
      ))}
    </div>
    <p className="row"><a className="pill ink" href={profile.codeContent.youtube} {...link}>All lectures on YouTube</a></p>
  </Page>
)

export const Contact = () => {
  const [msg, setMsg] = useState('')
  const href = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(msg)}`
  return (
    <Page id="contact" title="Coffee? Or just say hello" lead="Tell me what you want to build." art={['1360 540 150 190', <Mug key="m" />]}>
      <div className="talk">
        <div>
          <label htmlFor="msg">Your message</label>
          <textarea id="msg" rows="6" value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Hi Mohammed, I have an idea…" />
          <a className="pill ink" href={href}>Send from my email app</a>
        </div>
        <ul>
          <li><span>Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li><span>Phone</span><a href={`tel:${profile.phone}`}>{profile.phone}</a></li>
          <li><span>LinkedIn</span><a href={profile.linkedin} {...link}>Mohammed Essam El Din</a></li>
          <li><span>GitHub</span><a href={profile.github} {...link}>moecode-c</a></li>
        </ul>
      </div>
    </Page>
  )
}

export const Lost = () => (
  <Page id="lost" title="Nothing on this shelf" lead="That page does not exist. The cat may have moved it.">
    <p className="row"><Link className="pill ink" to="/">Back to the desk</Link><Link className="pill line" to="/projects">See my projects</Link></p>
  </Page>
)

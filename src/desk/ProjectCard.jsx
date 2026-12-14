import { isLogo, onAppStore, thumb } from '../data/projectTypes'

const link = { target: '_blank', rel: 'noopener noreferrer' }

export const ProjectLinks = ({ p }) => (
  <p className="row links">
    {p.live && <a className="pill ink" href={p.live} {...link} aria-label={`${p.title}: ${onAppStore(p) ? 'App Store' : 'live site'}`}>{onAppStore(p) ? 'App Store' : 'Live site'}</a>}
    {p.github && <a className="pill line" href={p.github} {...link} aria-label={`${p.title}: code`}>Code</a>}
    {!p.live && !p.github && <span className="private">{/in progress/i.test(p.title) ? 'In progress' : 'Private project'}</span>}
  </p>
)

export const ProjectPicture = ({ p }) => (
  <img
    className={isLogo(p) ? 'logo' : undefined} src={thumb(p)} alt={`${p.title} screenshot`} loading="lazy" decoding="async"
    onError={(e) => { if (!e.currentTarget.src.endsWith(p.image)) e.currentTarget.src = p.image }}
  />
)

const ProjectCard = ({ p, big }) => (
  <article className={`card ${big ? 'big' : ''}`}>
    <ProjectPicture p={p} />
    <div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <p className="tech">{p.tech.join(', ')}</p>
      <ProjectLinks p={p} />
    </div>
  </article>
)

export default ProjectCard

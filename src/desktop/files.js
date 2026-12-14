import { projects } from '../data/projects'
import { profile } from '../data/profile'
import { jobIds, solutions } from './solutions'

// What each file opens: win:<window>, dir:<folder>, code:<solution>, proj:<project id>, doc:<document>, url:<link>
const file = (name, type, go) => ({ name, type, go })
const folder = (name, id) => file(name, 'folder', `dir:${id}`)
const code = (id) => file(solutions[id].file, 'cpp', `code:${id}`)

// Projects keep the order of projects.js. Any id not listed here lands in Websites.
const groups = {
  apps: { name: 'Mobile apps', ids: [24, 25, 26, 27, 28, 29, 30, 31], ext: '.app', type: 'app' },
  web: { name: 'Websites', ids: [], ext: '.url', type: 'web' },
  open: { name: 'Open source', ids: [34, 36, 37, 35, 32, 17, 16], ext: '.git', type: 'git' },
  games: { name: 'Games and learning', ids: [12, 10, 15, 20, 11], ext: '.exe', type: 'game' },
}
const groupOf = (id) => Object.keys(groups).find((g) => groups[g].ids.includes(id)) ?? 'web'

const shortNames = {
  1: 'FixTech', 2: 'CrystalDBC', 3: 'MSP Tech Club', 4: 'Specific', 5: 'Floria Cafe', 6: 'VisionX', 7: 'YousraMarshmallow',
  9: 'EVO Championship', 10: 'Block World 3D', 11: 'E-Learning', 12: 'Plants vs Zombies', 14: 'El Zatuna', 15: 'Code Quest',
  16: 'Parkinson Voice AI', 17: 'AfterLife Museum', 19: 'Campus Guide', 23: 'Outfit The Day', 29: 'Fix&Clean', 30: 'GlowUp',
  32: 'ActiveX Club', 41: 'RIMAL Leather',
}
const projectFile = (p) => {
  const g = groups[groupOf(p.id)]
  return file((shortNames[p.id] ?? p.title) + g.ext, g.type, `proj:${p.id}`)
}
const byId = (id) => projects.filter((p) => p.id === id).map(projectFile)

export const folders = {
  home: {
    name: 'This PC',
    items: [
      folder('Experience', 'exp'), folder('Projects', 'projects'), folder('Contests', 'contests'), folder('Recycle Bin', 'bin'),
      file('about_me.txt', 'txt', 'win:about'), file('education.txt', 'txt', 'doc:education'), file('activities.txt', 'txt', 'doc:activities'),
      file('references.txt', 'txt', 'doc:references'), file('skills.h', 'h', 'win:skills'), file('My_CV.pdf', 'pdf', `url:${profile.resumePath}`),
    ],
  },
  exp: { name: 'Experience', up: 'home', items: jobIds.map(code) },
  projects: { name: 'Projects', up: 'home', items: Object.entries(groups).map(([id, g]) => folder(g.name, id)) },
  ...Object.fromEntries(Object.entries(groups).map(([id, g]) => [
    id, { name: g.name, up: 'projects', items: projects.filter((p) => groupOf(p.id) === id).map(projectFile) },
  ])),
  contests: { name: 'Contests', up: 'home', items: [file('rating.exe', 'exe', 'win:rating'), code('template'), ...byId(37), ...byId(36)] },
  bin: { name: 'Recycle Bin', up: 'home', items: [code('wa'), code('tle')] },
}

export const sidebar = ['home', 'exp', 'projects', 'contests', 'bin']

export const pathOf = (id) => (folders[id].up ? `${pathOf(folders[id].up)} > ` : '') + folders[id].name

export const fileTypes = {
  folder: { tag: '', color: '#ffd84d', name: 'File folder' },
  cpp: { tag: 'C++', color: '#7fb4ff', name: 'C++ source' },
  txt: { tag: 'TXT', color: '#ff8fb8', name: 'Text document' },
  h: { tag: '.H', color: '#b9a5ff', name: 'C++ header' },
  pdf: { tag: 'PDF', color: '#ff8a78', name: 'PDF document' },
  app: { tag: 'APP', color: '#ff8fb8', name: 'Mobile app' },
  web: { tag: 'WEB', color: '#7fe3ff', name: 'Website' },
  git: { tag: 'GIT', color: '#8ee69b', name: 'Repository' },
  game: { tag: 'EXE', color: '#ffb057', name: 'Game' },
  exe: { tag: 'EXE', color: '#b9a5ff', name: 'Program' },
}

export const projectById = (id) => projects.find((p) => String(p.id) === String(id)) ?? projects[0]

export const desktopIcons = [
  { id: 'pc', name: 'This PC', go: 'dir:home' },
  { id: 'about', name: 'about_me.txt', type: 'txt', go: 'win:about' },
  { id: 'exp', name: 'Experience', type: 'folder', go: 'dir:exp' },
  { id: 'projects', name: 'Projects', type: 'folder', go: 'dir:projects' },
  { id: 'skills', name: 'skills.h', type: 'h', go: 'win:skills' },
  { id: 'rating', name: 'rating.exe', app: 'rating', go: 'win:rating' },
  { id: 'template', name: 'template.cpp', type: 'cpp', go: 'code:template' },
  { id: 'lectures', name: 'Lectures', app: 'lectures', go: 'win:lectures' },
  { id: 'cv', name: 'My_CV.pdf', type: 'pdf', go: `url:${profile.resumePath}` },
  { id: 'mail', name: 'Contact me', app: 'mail', go: 'win:mail' },
  { id: 'bin', name: 'Recycle Bin', go: 'dir:bin' },
]

// Default window place and size: x, y, width, height
export const apps = {
  files: { name: 'Files', color: '#ffd84d', box: [270, 96, 760, 480] },
  code: { name: 'MoeCode', color: '#9aa4ff', box: [260, 56, 1000, 640] },
  about: { name: 'about_me.txt', color: '#ff8fb8', box: [300, 50, 640, 440] },
  skills: { name: 'skills.h', color: '#8ee69b', box: [360, 70, 680, 560] },
  rating: { name: 'rating.exe', color: '#b9a5ff', box: [330, 30, 700, 690] },
  proj: { name: 'Project', color: '#7fe3ff', box: [400, 56, 620, 620] },
  doc: { name: 'Notes', color: '#ffe98a', box: [380, 90, 620, 470] },
  lectures: { name: 'Lectures', color: '#ff6a55', box: [520, 120, 420, 410] },
  term: { name: 'Terminal', color: '#8ee69b', box: [850, 530, 540, 280] },
  mail: { name: 'Mail', color: '#ffb057', box: [480, 90, 500, 500] },
}

export const startMenu = [
  ['About me', 'about', 'win:about'], ['Experience', 'files', 'dir:exp'], ['Projects', 'files', 'dir:projects'], ['Skills', 'skills', 'win:skills'],
  ['Contest rating', 'rating', 'win:rating'], ['Lectures', 'lectures', 'win:lectures'], ['Terminal', 'term', 'win:term'], ['Contact me', 'mail', 'win:mail'],
]

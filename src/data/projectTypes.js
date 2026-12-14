import { projects } from './projects'

// Filters on the Projects page. Any project id not listed here counts as a website.
const ids = {
  apps: [24, 25, 26, 27, 28, 29, 30, 31],
  open: [34, 36, 37, 35, 17, 16],
  games: [12, 10, 15, 20, 11],
}

export const typeNames = { all: 'All', apps: 'Mobile apps', web: 'Websites', open: 'Open source', games: 'Games and learning' }
export const typeOf = (p) => Object.keys(ids).find((t) => ids[t].includes(p.id)) ?? 'web'
export const byType = (type) => (type === 'all' ? projects : projects.filter((p) => typeOf(p) === type))

// Pictures that are only a wide logo: shown whole instead of filling the frame.
export const isLogo = (p) => p.id === 14

export const onAppStore = (p) => Boolean(p.live?.includes('apps.apple.com'))

// Light copies of the pictures, 900px wide. A project without one falls back to its full picture.
export const thumb = (p) => p.image.replace(/^\/assets\/(.+)\.\w+$/, '/assets/thumbs/$1.webp')

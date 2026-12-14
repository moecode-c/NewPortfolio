import { apps, fileTypes } from './files'

const ink = '#17142a'
const paper = '#fffdf6'

export const FolderIcon = ({ size = 58 }) => (
  <svg viewBox="0 0 64 56" width={size} aria-hidden="true">
    <path d="M4 9a5 5 0 0 1 5-5h15l7 8h24a5 5 0 0 1 5 5v30a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#e0a92e" stroke={ink} strokeWidth="3" />
    <path d="M4 22a4 4 0 0 1 4-4h48a4 4 0 0 1 4 4v25a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="#ffd84d" stroke={ink} strokeWidth="3" />
  </svg>
)

export const FileIcon = ({ type, size = 54 }) => {
  if (type === 'folder') return <FolderIcon size={size + 4} />
  const { tag, color } = fileTypes[type]
  return (
    <svg viewBox="0 0 56 64" height={size} aria-hidden="true">
      <path d="M6 6a4 4 0 0 1 4-4h24l16 16v40a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill={paper} stroke={ink} strokeWidth="3" />
      <path d="M34 2v12a4 4 0 0 0 4 4h12" fill="#d9d6ea" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <rect x="1" y="31" width="54" height="21" rx="4" fill={color} stroke={ink} strokeWidth="3" />
      <text x="28" y="47" textAnchor="middle" fontFamily="Space Mono, monospace" fontWeight="700" fontSize="15" fill={ink}>{tag}</text>
    </svg>
  )
}

export const PcIcon = () => (
  <svg viewBox="0 0 64 60" height="50" aria-hidden="true">
    <rect x="3" y="3" width="58" height="40" rx="5" fill={paper} stroke={ink} strokeWidth="3" />
    <rect x="10" y="10" width="44" height="26" fill="#4d5dff" />
    <path d="M17 17l6 6-6 6M28 29h10" stroke={paper} strokeWidth="3" fill="none" />
    <path d="M26 43h12l3 13H23z" fill="#d9d6ea" stroke={ink} strokeWidth="3" />
    <path d="M15 57h34" stroke={ink} strokeWidth="4" strokeLinecap="round" />
  </svg>
)

export const BinIcon = () => (
  <svg viewBox="0 0 60 64" height="54" aria-hidden="true">
    <path d="M10 18h40l-4 40a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#d6f6ff" stroke={ink} strokeWidth="3" />
    <path d="M5 12h50v7H5zM22 12V4h16v8M23 28l2 24M37 28l-2 24" fill={paper} stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
)

const drawings = {
  files: <><path d="M11 18h15l5 6h22v26H11z" fill={paper} /><path d="M11 31h42" /></>,
  code: <path d="M25 21L14 32l11 11M39 21l11 11-11 11" stroke={paper} />,
  about: <><circle cx="32" cy="25" r="9" fill={paper} /><path d="M15 50q2-14 17-14t17 14z" fill={paper} /></>,
  skills: <><path d="M14 22h36M14 33h36M14 44h36" /><circle cx="24" cy="22" r="4.5" fill={paper} /><circle cx="41" cy="33" r="4.5" fill={paper} /><circle cx="29" cy="44" r="4.5" fill={paper} /></>,
  rating: <path d="M13 46l11-12 9 6 17-20M50 20v10M50 20H40" />,
  proj: <><rect x="12" y="15" width="40" height="28" rx="4" fill={paper} /><path d="M24 50h16M32 43v7" /></>,
  doc: <path d="M16 21h32M16 32h32M16 43h20" />,
  lectures: <><rect x="11" y="17" width="42" height="30" rx="6" fill={paper} /><path d="M28 25v14l12-7z" fill={ink} /></>,
  term: <path d="M16 22l10 10-10 10M32 43h16" stroke="#8ee69b" />,
  mail: <><rect x="11" y="18" width="42" height="29" rx="4" fill={paper} /><path d="M12 21l20 15 20-15" /></>,
}
const backgrounds = { term: ink, code: '#4d5dff' }

export const AppIcon = ({ app, size = 52 }) => (
  <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
    <rect x="2" y="2" width="60" height="60" rx="15" fill={backgrounds[app] ?? apps[app].color} stroke={ink} strokeWidth="3" />
    <g fill="none" stroke={ink} strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">{drawings[app]}</g>
  </svg>
)

export const StartLogo = () => (
  <svg viewBox="0 0 24 24" width="24" aria-hidden="true">
    <path d="M2 20V9h5v11zM9.5 20V3h5v17zM17 20v-8h5v8z" fill="#ffd84d" stroke={ink} strokeWidth="1.8" />
  </svg>
)

export const Balloon = ({ color, width }) => (
  <svg viewBox="-45 -55 90 240" width={width} aria-hidden="true">
    <path d="M0 62q-14 60 6 120" fill="none" stroke={ink} strokeWidth="2.5" />
    <path d="M0 -50a40 46 0 0 1 40 46c0 32-24 52-40 60-16-8-40-28-40-60a40 46 0 0 1 40-46z" fill={color} stroke={ink} strokeWidth="3" />
    <path d="M-22 -14q2-18 16-22" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
  </svg>
)

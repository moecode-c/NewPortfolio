import Cat from './Cat'
import Shirts from './Shirts'
import { Defs, Lights, Shelf } from './scenery'
import { Books, Mic, Monitor, Mug, Phone, Trophy } from './objects'

// The same desk rearranged for phones, 800 x 1300, so everything is in view without swiping.
const RoomTall = ({ pets, happy }) => (
  <svg className="room" viewBox="0 0 800 1300" aria-hidden="true" fontFamily="Fredoka, sans-serif">
    <Defs />
    <rect x="-1200" width="3200" height="1300" fill="#4c2a6b" />
    <ellipse cx="400" cy="560" rx="560" ry="440" fill="url(#a5)" />
    <path d="M-1200 720h3200v160h-3200z" fill="#3d2059" />
    <path d="M-1200 716h3200v10h-3200z" fill="#5f3a80" />
    <g transform="translate(90 92) scale(.8) translate(-615 -76)"><Shirts spread={219} /></g>
    <g transform="translate(0 -22)"><Lights /></g>
    <g transform="translate(-775 -40)"><Shelf /><Books /><Trophy /></g>

    <path d="M-1200 870h3200v284h-3200z" fill="url(#a4)" />
    <path d="M-1200 870h3200v8h-3200z" fill="#ffc592" />
    <path d="M40 930h160M560 905h190M-420 960h240M900 980h260" stroke="#b8683a" strokeWidth="3" opacity=".5" strokeLinecap="round" />
    <path d="M-1200 1150h3200v150h-3200z" fill="#8a4628" />
    <path d="M-1200 1150h3200v12h-3200z" fill="#6d3420" />
    {['experience', 'skills', 'cv'].map((id, i) => (
      <g key={id} className={`o-${id}`}>
        <path d={`M${20 + i * 260} 1172h240v128h-240z`} fill="#a65830" />
        <path d={`M${20 + i * 260} 1172h240v8h-240z`} fill="#bf6b3d" />
        <path d={`M${100 + i * 260} 1198h80`} stroke="#ffd166" strokeWidth="10" strokeLinecap="round" />
      </g>
    ))}

    <g transform="translate(-520 87) scale(1.15)"><Monitor /></g>
    <ellipse cx="130" cy="1086" rx="170" ry="30" fill="#ffd58a" opacity=".35" />
    <g transform="translate(-216 371)"><Cat pets={pets} happy={happy} /></g>
    <g transform="translate(-845 369)"><Phone /></g>
    <g transform="translate(-819 369)"><Mic /></g>
    <g transform="translate(-759 369)"><Mug /></g>
  </svg>
)

export default RoomTall

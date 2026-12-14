// The objects on the desk, drawn in the 1600 x 900 space of the room. Page headers crop and reuse them.
export const Books = () => (
  <g className="o-about">
    <rect x="1160" y="180" width="44" height="150" rx="4" fill="#ff7a59" />
    <rect x="1196" y="180" width="8" height="150" fill="#24123a" opacity=".18" />
    <path d="M1160 192h44M1160 318h44" stroke="#24123a" strokeWidth="3" opacity=".4" />
    <text transform="translate(1188.0 273.0) rotate(-90)" fontSize="18" fontWeight="600" fill="#24123a">C++</text>
    <rect x="1207" y="198" width="34" height="132" rx="4" fill="#ffd166" />
    <rect x="1233" y="198" width="8" height="132" fill="#24123a" opacity=".18" />
    <path d="M1207 210h34M1207 318h34" stroke="#24123a" strokeWidth="3" opacity=".4" />
    <rect x="1244" y="168" width="48" height="162" rx="4" fill="#3fb8af" />
    <rect x="1284" y="168" width="8" height="162" fill="#24123a" opacity=".18" />
    <path d="M1244 180h48M1244 318h48" stroke="#24123a" strokeWidth="3" opacity=".4" />
    <text transform="translate(1274.0 267.0) rotate(-90)" fontSize="18" fontWeight="600" fill="#24123a">REACT</text>
    <rect x="1295" y="190" width="36" height="140" rx="4" fill="#fff4e2" />
    <rect x="1323" y="190" width="8" height="140" fill="#24123a" opacity=".18" />
    <path d="M1295 202h36M1295 318h36" stroke="#24123a" strokeWidth="3" opacity=".4" />
    <text transform="translate(1319.0 278.0) rotate(-90)" fontSize="18" fontWeight="600" fill="#24123a">DSA</text>
    <rect x="1334" y="206" width="42" height="124" rx="4" fill="#e0567f" />
    <rect x="1368" y="206" width="8" height="124" fill="#24123a" opacity=".18" />
    <path d="M1334 218h42M1334 318h42" stroke="#24123a" strokeWidth="3" opacity=".4" />
    <rect x="1379" y="178" width="34" height="152" rx="4" fill="#7d6bff" />
    <rect x="1405" y="178" width="8" height="152" fill="#24123a" opacity=".18" />
    <path d="M1379 190h34M1379 318h34" stroke="#24123a" strokeWidth="3" opacity=".4" />
    <text transform="translate(1402.0 272.0) rotate(-90)" fontSize="18" fontWeight="600" fill="#24123a">SQL</text>
  </g>
)

export const Trophy = () => (
  <g className="o-awards">
    <path d="M1446 232h76v40a38 38 0 0 1-76 0z" fill="#ffd166" />
    <path d="M1492 232h30v40a38 38 0 0 1-30 37z" fill="#e0a83a" />
    <path d="M1446 242h-18q0 34 24 38M1522 242h18q0 34-24 38" fill="none" stroke="#ffd166" strokeWidth="8" />
    <path d="M1476 308h16v10h-16z" fill="#c98f2f" />
    <rect x="1454" y="316" width="60" height="14" rx="3" fill="#8a4d2b" />
    <path d="M1484 244l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#fff4e2" />
  </g>
)

export const Phone = () => (
  <g className="o-apps">
    <path d="M1180 716l34-72" stroke="#24123a" strokeWidth="10" strokeLinecap="round" />
    <g transform="rotate(-7 1160 640)">
      <rect x="1122" y="566" width="78" height="148" rx="14" fill="#24123a" />
      <rect x="1129" y="575" width="64" height="130" rx="8" fill="#3fb8af" />
      <g>
        <rect x="1136" y="586" width="22" height="22" rx="6" fill="#fff4e2" />
        <rect x="1164" y="586" width="22" height="22" rx="6" fill="#ffd166" />
        <rect x="1136" y="614" width="22" height="22" rx="6" fill="#ff7a59" />
        <rect x="1164" y="614" width="22" height="22" rx="6" fill="#7d6bff" />
        <rect x="1136" y="642" width="22" height="22" rx="6" fill="#e0567f" />
        <rect x="1164" y="642" width="22" height="22" rx="6" fill="#24123a" />
      </g>
    </g>
  </g>
)

export const Mic = () => (
  <g className="o-teaching">
    <ellipse cx="1294" cy="714" rx="54" ry="12" fill="#24123a" />
    <path d="M1294 712V610" stroke="#24123a" strokeWidth="11" />
    <path d="M1256 556v10a38 38 0 0 0 76 0v-10" fill="none" stroke="#24123a" strokeWidth="8" />
    <rect x="1264" y="470" width="60" height="112" rx="30" fill="#e0567f" />
    <path d="M1294 470a30 30 0 0 1 30 30v52a30 30 0 0 1-30 30z" fill="#b83a63" />
    <path d="M1264 506h60M1264 522h60M1264 538h60" stroke="#24123a" strokeWidth="4" opacity=".55" />
  </g>
)

export const Mug = () => (
  <g className="o-contact">
    <g className="stm" fill="none" stroke="#fff4e2" strokeWidth="6" strokeLinecap="round" opacity=".7">
      <path d="M1400 608q-14-18 0-34t0-34M1428 608q-14-18 0-34t0-34" />
    </g>
    <ellipse cx="1416" cy="716" rx="60" ry="10" fill="#24123a" opacity=".3" />
    <path d="M1370 630h92v66a20 20 0 0 1-20 20h-52a20 20 0 0 1-20-20z" fill="#fff4e2" />
    <path d="M1438 630h24v66a20 20 0 0 1-20 20h-12z" fill="#e3c9a5" />
    <ellipse cx="1416" cy="631" rx="46" ry="9" fill="#6d3420" />
    <path d="M1462 646h16a20 20 0 0 1 0 42h-16" fill="none" stroke="#fff4e2" strokeWidth="11" />
    <path d="M1396 660l10 10-10 10M1414 682h14" fill="none" stroke="#ff7a59" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
  </g>
)

export const Monitor = () => (
  <g className="o-projects">
    <path d="M560 720h480l60 70H500z" fill="#a98bff" opacity=".22" />
    <rect x="480" y="246" width="640" height="404" rx="20" fill="#24123a" />
    <rect x="506" y="271" width="588" height="344" rx="8" fill="#35194f" />
    <circle cx="800" cy="632" r="6" fill="#3fb8af" />
    <path d="M734 650h132l9 48H725z" fill="#1a0c2b" />
    <path d="M800 650h66l9 48h-75z" fill="#24123a" />
    <rect x="668" y="690" width="264" height="20" rx="10" fill="#24123a" />
  </g>
)

export const Keyboard = () => (
  <g>
    <rect x="628" y="732" width="340" height="52" rx="9" fill="#24123a" />
    <rect x="644" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="671" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="698" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="725" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="752" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="779" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="806" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="833" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="860" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="887" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="914" y="742" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="649" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="676" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="703" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="730" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="757" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="784" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="811" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="838" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="865" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="892" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="919" y="756" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="654" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="681" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="708" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="735" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="762" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="789" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="816" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="843" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="870" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="897" y="770" width="22" height="10" rx="2.5" fill="#fff4e2" />
    <rect x="924" y="770" width="22" height="10" rx="2.5" fill="#ff7a59" />
    <path d="M1000 752a21 16 0 0 1 42 0v10a21 16 0 0 1-42 0z" fill="#fff4e2" />
    <path d="M1021 737v16" stroke="#24123a" strokeWidth="3" />
  </g>
)

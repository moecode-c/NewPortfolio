import Cat from './Cat'
import Shirts from './Shirts'
import { Defs, LampLight, Lights, Shelf } from './scenery'
import { Books, Keyboard, Mic, Monitor, Mug, Phone, Trophy } from './objects'

const Room = ({ lit, pets, happy }) => (
  <svg className="room" viewBox="0 0 1600 900" aria-hidden="true" fontFamily="Fredoka, sans-serif">
    <Defs />
    <rect x="-1200" width="4000" height="900" fill="#4c2a6b" />
    <path d="M-1200 560h4000v160h-4000z" fill="#3d2059" />
    <path d="M-1200 556h4000v10h-4000z" fill="#5f3a80" />
    <path d="M-1100 566v150M-900 566v150M-700 566v150M-500 566v150M-300 566v150M-100 566v150M100 566v150M300 566v150M500 566v150M700 566v150M900 566v150M1100 566v150M1300 566v150M1500 566v150M1700 566v150M1900 566v150M2100 566v150M2300 566v150M2500 566v150M2700 566v150" stroke="#5f3a80" strokeWidth="4" />
    <ellipse cx="800" cy="420" rx="560" ry="360" fill="url(#a5)" />
    <g clipPath="url(#wc)">
      <rect x="76" y="84" width="376" height="384" fill="url(#a1)" />
      <circle className="tw" style={{ animationDelay: '0s' }} cx="90" cy="95" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '1s' }} cx="173" cy="145" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '2s' }} cx="256" cy="269" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '3s' }} cx="339" cy="277" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '0s' }} cx="422" cy="169" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '1s' }} cx="155" cy="135" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '2s' }} cx="238" cy="175" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '3s' }} cx="321" cy="99" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '0s' }} cx="404" cy="97" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '1s' }} cx="137" cy="169" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '2s' }} cx="220" cy="125" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '3s' }} cx="303" cy="155" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '0s' }} cx="386" cy="259" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '1s' }} cx="119" cy="247" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '2s' }} cx="202" cy="119" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '3s' }} cx="285" cy="255" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '0s' }} cx="368" cy="275" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '1s' }} cx="101" cy="179" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '2s' }} cx="184" cy="157" r="1.6" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '3s' }} cx="267" cy="209" r="2.2" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '0s' }} cx="350" cy="145" r="2.8" fill="#fff" />
      <circle className="tw" style={{ animationDelay: '1s' }} cx="433" cy="155" r="1.6" fill="#fff" />
      <circle cx="382" cy="150" r="33" fill="#fff0cf" />
      <circle cx="370" cy="140" r="29" fill="#26295c" />
      <path d="M76 350q40-30 80 0t90-8 90 10 130-14v140H76z" fill="#b0586f" opacity=".6" />
      <path d="M130 430l70-96 70 96zM236 430l46-62 46 62z" fill="#8a4a74" />
      <path d="M76 470v-90h60v-26h74v54h26v-24h60v-14h50v20h40v-20h70v100z" fill="#35194f" />
      <path d="M276 420l8-170h16l8 170zM268 256h48l-6-26h-36zM290 230l2-52 2 52z" fill="#24123a" />
      <g fill="#ffd166">
        <rect x="98" y="392" width="8" height="10" />
        <rect x="118" y="392" width="8" height="10" />
        <rect x="98" y="416" width="8" height="10" />
        <rect x="168" y="372" width="8" height="10" />
        <rect x="188" y="372" width="8" height="10" />
        <rect x="168" y="398" width="8" height="10" />
        <rect x="246" y="404" width="8" height="10" />
        <rect x="330" y="386" width="8" height="10" />
        <rect x="350" y="386" width="8" height="10" />
        <rect x="330" y="410" width="8" height="10" />
        <rect x="404" y="398" width="8" height="10" />
        <rect x="424" y="398" width="8" height="10" />
        <rect x="404" y="422" width="8" height="10" />
      </g>
    </g>
    <path d="M76 84h376v384H76z" fill="none" stroke="#fff4e2" strokeWidth="16" strokeLinejoin="round" />
    <path d="M264 84v384M76 270h376" stroke="#fff4e2" strokeWidth="8" />
    <rect x="50" y="466" width="428" height="22" rx="6" fill="#fff4e2" />
    <rect x="50" y="482" width="428" height="8" fill="#d8c3a4" />
    <path d="M40 70h60q10 200-34 396H40zM488 70h-60q-10 200 34 396h26z" fill="#e0567f" />
    <path d="M60 70q8 200-12 396M468 70q-8 200 12 396" stroke="#b83a63" strokeWidth="6" fill="none" />
    <rect x="26" y="60" width="476" height="13" rx="6" fill="#ffd166" />
    <Shirts />
    <g transform="translate(0 -22)">
      <Lights />
    </g>
    <Shelf />
    <Books />
    <Trophy />
    <path d="M-1200 700h4000v90h-4000z" fill="url(#a4)" />
    <path d="M-1200 700h4000v8h-4000z" fill="#ffc592" />
    <path d="M60 740h220M420 768h160M1120 756h260M1430 728h120M-420 744h240M1760 750h220" stroke="#b8683a" strokeWidth="3" opacity=".5" strokeLinecap="round" />
    <path d="M-1200 790h4000v110h-4000z" fill="#8a4628" />
    <path d="M-1200 790h4000v12h-4000z" fill="#6d3420" />
    <g className="o-experience">
      <path d="M60 814h420v86h-420z" fill="#a65830" />
      <path d="M60 814h420v8h-420z" fill="#bf6b3d" />
      <path d="M220 836h100" stroke="#ffd166" strokeWidth="10" strokeLinecap="round" />
    </g>
    <g className="o-skills">
      <path d="M590 814h420v86h-420z" fill="#a65830" />
      <path d="M590 814h420v8h-420z" fill="#bf6b3d" />
      <path d="M750 836h100" stroke="#ffd166" strokeWidth="10" strokeLinecap="round" />
    </g>
    <g className="o-cv">
      <path d="M1120 814h420v86h-420z" fill="#a65830" />
      <path d="M1120 814h420v8h-420z" fill="#bf6b3d" />
      <path d="M1280 836h100" stroke="#ffd166" strokeWidth="10" strokeLinecap="round" />
    </g>
    <Monitor />
    <g transform="translate(26 -4)">
      <rect x="1080" y="470" width="62" height="62" fill="#ffd166" transform="rotate(5 1110 500)" />
      <path d="M1092 492l36 3M1091 505l28 2" stroke="#24123a" strokeWidth="4" strokeLinecap="round" />
    </g>
    <Keyboard />
    {lit && <LampLight />}
    <path d="M130 704L84 500L236 398" fill="none" stroke="#ff7a59" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
    <path d="M212 478L376 430L326 346Q240 350 212 478z" fill="#ff7a59" />
    <path d="M376 430L326 346Q314 346 302 349L338 441z" fill="#d95636" />
    <ellipse cx="132" cy="710" rx="72" ry="17" fill="#d95636" />
    <ellipse cx="132" cy="704" rx="72" ry="15" fill="#ff7a59" />
    <circle cx="84" cy="500" r="14" fill="#fff4e2" />
    <Cat asleep={!lit} pets={pets} happy={happy} />
    <Phone />
    <Mic />
    <Mug />
    <g>
      <path d="M1548 640Q1500 560 1520 500Q1552 560 1552 640zM1552 640Q1540 540 1576 470Q1592 560 1560 640zM1556 640Q1580 570 1640 550Q1620 620 1564 640zM1546 640Q1500 610 1478 560Q1530 580 1552 630z" fill="#3fb8af" />
      <path d="M1552 640Q1556 540 1576 470Q1592 560 1560 640z" fill="#2a8c86" />
      <path d="M1508 636h96l-12 80h-72z" fill="#ff7a59" />
      <path d="M1560 636h44l-12 80h-34z" fill="#d95636" />
      <rect x="1500" y="628" width="112" height="18" rx="6" fill="#ff7a59" />
    </g>
    <rect className="dark" x="-1200" width="4000" height="900" fill="#120725" opacity={lit ? 0 : 0.45} />
  </svg>
)

export default Room

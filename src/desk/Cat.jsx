const ink = '#24123a'
const fur = '#ecd2ae'
const deep = '#c99f74'
const light = '#fffaf2'

const Heart = ({ x, y, size, delay }) => (
  <path className="heart" style={{ animationDelay: delay }} transform={`translate(${x} ${y}) scale(${size})`} d="M0 6C-12-4-8-14 0-8 8-14 12-4 0 6z" fill="#ff6f91" />
)

// Mohammed's cat, sitting in the lamp light. She sleeps when the lamp is off,
// and every fifth pet earns a balloon, like a solved problem at a contest.
const Cat = ({ asleep, pets, happy }) => (
  <g transform="translate(352 714)">
    <defs>
      <linearGradient id="coat" gradientUnits="userSpaceOnUse" x1="-92" y1="-70" x2="66" y2="-40"><stop offset="0" stopColor="#d2aa7e" /><stop offset=".5" stopColor={fur} /><stop offset="1" stopColor="#fbeedb" /></linearGradient>
      <linearGradient id="head" gradientUnits="userSpaceOnUse" x1="0" y1="-212" x2="0" y2="-114"><stop offset="0" stopColor="#d9b48a" /><stop offset=".55" stopColor="#f0d9b9" /><stop offset="1" stopColor="#fdf3e4" /></linearGradient>
      <linearGradient id="brush" gradientUnits="userSpaceOnUse" x1="-130" y1="-10" x2="-50" y2="-40"><stop offset="0" stopColor="#f3dfc3" /><stop offset="1" stopColor={deep} /></linearGradient>
    </defs>
    <ellipse cx="-8" cy="2" rx="118" ry="13" fill={ink} opacity=".25" />
    <g className="cat">
      <path className="tail" d="M-50-4C-80 4-112 6-126-4l-14-2 8-9-12-7 12-7-6-12 14 1c6-14 24-22 38-16 12-6 28 2 38 14z" fill="url(#brush)" />
      <path d="M-82-12c-18-52-2-96 30-118 30-18 84-14 104 14 14 26 10 72 4 112H-66c-8 0-13-2-16-8z" fill="url(#coat)" />
      <path d="M-82-10l-12 4 6-15-14-3 11-11-11-8 13-6-7-13 13-1-3-13 12 2 2-12 10 6z" fill="#d2aa7e" />
      <path d="M-82-6c-6-40 12-60 38-60 28 2 40 30 38 66l-9-8-5 8-10-9-7 9-10-10-8 10-9-9-8 8z" fill="#e3c39a" />
      <path d="M-66-22q2-20 16-28M-48-18q0-18 10-26M-28-20q0-14 4-22M-64-92q10-14 24-18M-74-70q6-12 16-16M-46-84q8-10 18-12" stroke={deep} strokeWidth="3.500" strokeLinecap="round" fill="none" opacity=".75" />
      <path d="M8-70h44q4 36 2 64H6z" fill="#f6e5cc" />
      <path d="M30-60v50" stroke={deep} strokeWidth="4" strokeLinecap="round" />
      <path d="M-2-8q0-14 16-14t16 14q0 10-16 10T-2-8zM30-8q0-14 16-14t16 14q0 10-16 10T30-8z" fill={light} />
      <path d="M10-6v6M19-6v6M42-6v6M51-6v6" stroke={deep} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M-36-132l-14 20 11 1-11 19 14-3-6 21 16-9 1 22 15-13 8 23 13-19 11 17 8-20 15 10-1-20 15 3-6-19 13-2-14-31z" fill={light} />
      <g className="face">
        <path d="M-36-176l-7-46 40 22zM64-176l7-46-40 22z" fill="#dcb98f" />
        <path d="M-32-184l-4-26 23 13zM60-184l4-26-23 13z" fill="#eda593" />
        <path d="M-33-188l12 8-4-14zM61-188l-12 8 4-14z" fill={light} />
        <path d="M14-206c34 0 58 18 60 46l12 8-11 5 7 10-13 1c-8 18-30 26-55 26s-47-8-55-26l-13-1 7-10-11-5 12-8c2-28 26-46 60-46z" fill="url(#head)" />
        <path d="M14-204v18M1-202l3 14M27-202l-3 14" stroke={deep} strokeWidth="4.500" strokeLinecap="round" />
        <path d="M14-150c14-8 34 0 32 14-2 14-18 20-32 20s-30-6-32-20c-2-14 18-22 32-14z" fill={light} />
        {asleep || happy
          ? <path d={asleep ? 'M-24-158q10 9 20 0M32-158q10 9 20 0' : 'M-24-154q10-12 20 0M32-154q10-12 20 0'} fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
          : (
            <g className="eyes">
              <path d="M-27-160q4-9 14-9 10 1 13 11-5 9-14 9-11-1-13-11zM55-160q-4-9-14-9-10 1-13 11 5 9 14 9 11-1 13-11z" fill="#a8963f" />
              <circle cx="-13" cy="-160" r="6" fill={ink} /><circle cx="41" cy="-160" r="6" fill={ink} />
              <circle cx="-11" cy="-162" r="2.200" fill="#fff" /><circle cx="43" cy="-162" r="2.200" fill="#fff" />
              <path d="M-29-163q6-8 16-7 10 1 14 12M57-163q-6-8-16-7-10 1-14 12" fill="none" stroke={ink} strokeWidth="3.500" strokeLinecap="round" />
            </g>
          )}
        <path d="M8-146h12l-6 7z" fill="#e2877a" />
        <path d="M14-139v4q-5 6-11 3M14-135q5 6 11 3" fill="none" stroke={ink} strokeWidth="2.500" strokeLinecap="round" />
        <path d="M-20-138l-34-5M-20-131l-32 5M48-138l34-5M48-131l32 5" stroke="#fff" strokeWidth="2" strokeLinecap="round" opacity=".8" />
      </g>
    </g>
    {pets > 0 && pets % 5 === 0 && (
      <g key={`b${pets}`} className="balloon">
        <path d="M58-150q-10 40 4 80" fill="none" stroke={light} strokeWidth="2.5" />
        <path d="M58-222c30 0 34 36 18 56-6 8-12 12-18 14-6-2-12-6-18-14-16-20-12-56 18-56z" fill="#ffd166" />
        <path d="M52-146l6-8 6 8z" fill="#e0a83a" />
        <path d="M44-204q-6 10-3 20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
      </g>
    )}
    {asleep && <g fill={light} className="zz" fontWeight="600"><text x="74" y="-196" fontSize="26">z</text><text x="94" y="-220" fontSize="34">z</text></g>}
    {happy && !asleep && <g key={pets}><Heart x="-50" y="-206" size="1.3" delay="0s" /><Heart x="84" y="-190" size="1.7" delay=".12s" /><Heart x="18" y="-226" size="1.1" delay=".25s" /></g>}
  </g>
)

export default Cat

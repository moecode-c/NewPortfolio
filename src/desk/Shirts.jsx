const leaves = [0, 1, 2, 3, 4].map((i) => {
  const a = (200 - i * 32) * (Math.PI / 180)
  return [Math.cos(a) * 26, Math.sin(a) * 26, 110 - i * 32]
})

// Arab Academy emblem, simplified.
const Emblem = ({ at }) => (
  <g transform={at} fill="none" stroke="#fff">
    <circle r="17" strokeWidth="3" strokeDasharray="4 2.200" />
    <circle r="11.500" strokeWidth="1.800" />
    <path d="M-7 1q3-8 6 0t6-2M-6 5h12M-3-6h7" strokeWidth="1.800" strokeLinecap="round" />
    <ellipse cy="-20" rx="5" ry="3.500" strokeWidth="2.200" />
    {leaves.map(([x, y, r]) => [1, -1].map((s) => <ellipse key={`${r}${s}`} transform={`scale(${s} 1) translate(${x} ${y * 0.9}) rotate(${r})`} rx="5.500" ry="2.200" fill="#fff" stroke="none" />))}
    <path d="M-22 29Q0 42 22 29" strokeWidth="4" strokeDasharray="3 1.800" />
  </g>
)

const Africa = ({ at, gold }) => (
  <g transform={at}>
    <g stroke="#fff" strokeWidth="2.500" strokeLinejoin="round">
      <path d="M-25-18h24v36h-24l-13-18z" fill="#3f7de8" /><path d="M25-18H1v36h24l13-18z" fill="#d3264b" />
      <path d="M-14-23h28L27 0 14 23h-28L-27 0z" fill={gold} />
    </g>
    <path d="M-11-13q5-4 11-2l8 2 5 9 5 1-7 8 0 6-5 7q-3 2-4-2l-3-9-1-6-8 0q-6-3-5-8z" fill="#fff" />
    <text y="43" fontSize="20" fontWeight="600" textAnchor="middle" fill="#fff">ACPC</text>
  </g>
)

// A contest shirt on a wire hanger with its lanyard. x and y are where the hook meets the wall,
// swing is how far the lanyard hangs to the side.
const Shirt = ({ x, y, tilt, swing, color, shade, edge, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(.9)`}>
    <path d="M0 22V10q10-2 9-11T0-8q-7 0-9 6" fill="none" stroke="#15101c" strokeWidth="4" strokeLinecap="round" />
    <path d="M-42 34Q0 8 42 34M-34 30Q0 46 34 30" fill="none" stroke="#15101c" strokeWidth="4" />
    <path d="M-38 26Q0 56 38 26L76 37Q92 44 100 68L125 130Q110 146 88 146L80 116V300H-80V116L-88 146Q-110 146-125 130L-100 68Q-92 44-76 37z" fill={color} stroke={edge} strokeWidth="2.500" strokeLinejoin="round" />
    <path d="M-38 26Q0 56 38 26" fill="none" stroke={shade} strokeWidth="6" />
    <path d="M-80 116Q-78 86-84 60M80 116Q78 86 84 60M-52 300Q-46 200-56 130M-14 300V150M56 300Q50 220 58 140" fill="none" stroke={shade} strokeWidth="4" strokeLinecap="round" />
    <path d="M-125 130Q-110 146-88 146L-91 136Q-108 137-121 122zM125 130Q110 146 88 146L91 136Q108 137 121 122z" fill={shade} />
    {children}
    <path d={`M-3 30L${swing - 3} 112M3 30L${swing + 3} 112`} stroke="#2447d8" strokeWidth="6" strokeLinecap="round" />
    <path d={`M${swing} 110v12`} stroke="#e8e8f0" strokeWidth="7" strokeLinecap="round" />
    <g transform={`translate(${swing} 124) rotate(${swing / 2})`}>
      <rect x="-19" width="38" height="50" rx="3" fill="#8d8a9c" />
      <rect x="-15" y="5" width="30" height="41" fill="#f4f2f8" />
      <rect x="-15" y="5" width="30" height="9" fill="#a3163a" />
      <path d="M-10 22h20M-8 29h16M-10 36h20" stroke="#8d8a9c" strokeWidth="3" strokeLinecap="round" />
    </g>
  </g>
)

// Mohammed's two ACPC shirts, hung the way they hang on the real wall: maroon left, black right.
const Shirts = ({ spread = 385 }) => (
  <>
    <Shirt x={615} y={76} tilt={1.5} swing={-7} color="#6d0f30" shade="#4a061e" edge="#9a3558">
      <path transform="translate(-99 100) rotate(22)" d="M-10-3q3-5 6 0t6 0 6 0M-9 4h14" fill="none" stroke="#57cf4b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Africa at="translate(46 82) scale(.82)" gold="#f2a21c" />
      <Emblem at="translate(102 98) rotate(-22) scale(.62)" />
    </Shirt>
    <Shirt x={615 + spread} y={80} tilt={-1.5} swing={8} color="#17131d" shade="#08060b" edge="#6a4a8c">
      <g transform="translate(-102 92) rotate(20) scale(.95)">
        <path d="M0-14c10 0 15 8 12 17C10 10 4 12 1 18-1 12-10 10-12 2-14-7-9-14 0-14z" fill="#ff6f2a" />
        <path d="M-5-4q6-5 10 0-4 3-4 9" fill="none" stroke="#17131d" strokeWidth="2.500" strokeLinecap="round" />
        <path d="M-10 26h20" stroke="#ff6f2a" strokeWidth="4.500" strokeLinecap="round" />
      </g>
      <Emblem at="translate(-43 88) scale(.88)" />
      <Africa at="translate(48 82) scale(.82)" gold="#f6d40e" />
      <text transform="translate(100 102) rotate(-22)" fontSize="14" fontWeight="600" fill="#57cf4b" textAnchor="middle">DEN</text>
    </Shirt>
  </>
)

export default Shirts

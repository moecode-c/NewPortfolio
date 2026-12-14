import { useRef } from 'react'
import { AppIcon } from './Icons'
import { apps } from './files'

const TASKBAR = 56
const controls = { Minimise: 'M1 9h10', Maximise: 'M1.5 1.5h9v9h-9z', Close: 'M1 1l10 10M11 1L1 11' }
const clamp = (v, lo, hi) => Math.max(lo, Math.min(v, hi))

const Control = ({ action, name, onClick }) => (
  <button type="button" aria-label={`${action} ${name}`} className={`x ${action === 'Close' ? 'cl' : ''}`} onClick={onClick}>
    <svg viewBox="0 0 12 12" width="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d={controls[action]} /></svg>
  </button>
)

// A window keeps its default place until it is dragged, and always stays reachable on the screen.
const fit = ({ box, moved }, view) => {
  const w = Math.min(box[2], view.w - 16)
  const h = Math.min(box[3], view.h - TASKBAR - 12)
  const x = moved ? clamp(box[0], 130 - w, view.w - 60) : clamp(box[0], 8, Math.max(8, view.w - w - 10))
  const y = moved ? clamp(box[1], 0, view.h - TASKBAR - 44) : clamp(box[1], 4, Math.max(4, view.h - TASKBAR - h - 8))
  return [x, y, w, h]
}

const Window = ({ id, title, dark, active, z, win, view, onFront, onMove, onMinimise, onMaximise, onClose, children }) => {
  const drag = useRef(null)
  const [x, y, w, h] = fit(win, view)

  const grab = (e, resize) => {
    if (win.max || e.button !== 0 || e.target.closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, box: [x, y, w, h], resize }
  }
  const move = (e) => {
    if (!drag.current) return
    const { x: sx, y: sy, box: [bx, by, bw, bh], resize } = drag.current
    const dx = e.clientX - sx
    const dy = e.clientY - sy
    if (!dx && !dy) return
    onMove(resize ? [bx, by, Math.max(330, bw + dx), Math.max(220, bh + dy)] : [bx + dx, by + dy, bw, bh])
  }
  const drop = () => { drag.current = null }

  return (
    <section
      id={`win-${id}`} tabIndex={-1} aria-label={title} onPointerDown={onFront} className={`win ${dark ? 'dark' : ''}`}
      style={win.max ? { left: 0, top: 0, width: '100%', height: `calc(100% - ${TASKBAR}px)`, zIndex: z } : { left: x, top: y, width: w, height: h, zIndex: z }}
    >
      <div
        className="bar" style={{ background: active ? apps[id].color : '#d9d6ea' }}
        onDoubleClick={(e) => { if (!e.target.closest('button')) onMaximise() }}
        onPointerDown={(e) => grab(e, false)} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}
      >
        <AppIcon app={id} size={22} />
        <strong className="ttl">{title}</strong>
        <Control action="Minimise" name={title} onClick={onMinimise} />
        <Control action="Maximise" name={title} onClick={onMaximise} />
        <Control action="Close" name={title} onClick={onClose} />
      </div>
      {children}
      {!win.max && <span className="rs" aria-hidden="true" onPointerDown={(e) => grab(e, true)} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop} />}
    </section>
  )
}

export default Window

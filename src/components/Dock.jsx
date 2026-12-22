import { useEffect, useRef, useState } from 'react'
import { A } from '../lib/assets.js'
import { dock } from '../content/data.js'
import { gsap, finePointer, REDUCED } from '../lib/motion.js'

// Dock dari template desktop, dipakai sebagai menu di semua halaman.
export default function Dock({ active, onGo, visible }) {
  const ref = useRef(null)
  const [hover, setHover] = useState(null)

  useEffect(() => {
    if (!finePointer() || REDUCED) return
    const el = ref.current
    const items = [...el.querySelectorAll('.dock-i')]
    const to = items.map((i) => gsap.quickTo(i, '--s', { duration: 0.28, ease: 'power3' }))
    const move = (e) => items.forEach((i, k) => {
      const b = i.getBoundingClientRect()
      const d = Math.abs(e.clientX - (b.left + b.width / 2))
      to[k](1 + 0.42 * Math.max(0, 1 - d / 130) ** 1.4)
    })
    const out = () => to.forEach((f) => f(1))
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', out)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', out) }
  }, [])

  return (
    <nav ref={ref} className={`dock ${visible ? 'is-on' : ''}`} aria-label="Menu utama" inert={!visible}>
      <div className="dock-plate" aria-hidden="true" />
      {dock.map((d) => (
        <button
          key={d.id}
          className={`dock-i ${active === d.id ? 'is-active' : ''} ${hover === d.id ? 'is-hover' : ''} ${d.id === 'soft' ? 'has-sep' : ''}`}
          aria-label={d.label}
          aria-current={active === d.id || undefined}
          onClick={() => onGo(d.id)}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(d.id)}
          onPointerLeave={() => setHover(null)}
        >
          <span className="dock-tip" aria-hidden="true">{d.label}</span>
          <span className="dock-tile" style={{ background: d.c }}><img src={A(d.icon)} alt="" draggable="false" /></span>
        </button>
      ))}
    </nav>
  )
}

import { useRef } from 'react'

const LUNG = 'M46 24c-9 1-19 17-23 33-3 12-3 23 1 26 5 3 16-2 21-6 3-3 3-8 3-14V28c0-3-1-4-2-4z'
const FLIP = 'translate(104 0) scale(-1 1)'
const Pair = (p) => <g {...p}><path d={LUNG} /><path d={LUNG} transform={FLIP} /></g>

// Ilustrasi segmentasi paru: garis pindai mengubah rontgen menjadi masker. Arahkan kursor untuk memindai sendiri.
export default function LungScan() {
  const ref = useRef(null)
  const scan = (e) => {
    const b = ref.current.getBoundingClientRect()
    ref.current.classList.add('is-held')
    ref.current.style.setProperty('--scan', `${Math.min(100, Math.max(0, ((e.clientY - b.top) / b.height) * 100))}%`)
  }
  const free = () => { ref.current.classList.remove('is-held'); ref.current.style.removeProperty('--scan') }
  return (
    <div ref={ref} className="scan" onPointerMove={scan} onPointerLeave={free} role="img" aria-label="Ilustrasi rontgen dada yang dipindai menjadi masker paru">
      <svg viewBox="0 0 104 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="sc-body" cx=".5" cy=".5" r=".62"><stop offset="0" stopColor="#d5dbe0" /><stop offset=".62" stopColor="#8b949b" /><stop offset="1" stopColor="#2a3036" /></radialGradient>
          <filter id="sc-b1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.7" /></filter>
          <filter id="sc-b2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".45" /></filter>
        </defs>
        <rect width="104" height="104" fill="#07090c" />
        <path d="M40 0h24l3 12 25 9 8 26v57H4V47l8-26 25-9z" fill="url(#sc-body)" filter="url(#sc-b1)" />
        <Pair fill="#161b20" filter="url(#sc-b1)" />
        <path d="M50 42c9 0 21 13 20 29-1 9-12 12-20 9-6-3-7-31 0-38z" fill="#c3cad0" opacity=".85" filter="url(#sc-b1)" />
        <g fill="none" stroke="#e8edf1" filter="url(#sc-b2)">
          {[27, 35, 43, 51, 59, 67, 75].map((y, i) => <path key={y} d={`M${20 - i * 1.2} ${y + 9}Q${30 - i} ${y - 7} 50 ${y}M${84 + i * 1.2} ${y + 9}Q${74 + i} ${y - 7} 54 ${y}`} strokeWidth="2.1" opacity=".34" />)}
          <path d="M14 25Q32 15 49 22M90 25Q72 15 55 22" strokeWidth="3" opacity=".6" />
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M48.6 ${5 + i * 7.6}h6.8`} strokeWidth="5.2" opacity=".5" />)}
        </g>
      </svg>
      <svg className="scan-mask" viewBox="0 0 104 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="104" height="104" fill="#07090c" opacity=".55" />
        <Pair fill="#ff3efe" fillOpacity=".6" stroke="#ffd6ff" strokeWidth=".7" />
      </svg>
      <i className="scan-line" aria-hidden="true" />
      <small>ilustrasi segmentasi paru</small>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Stage, Box } from '../components/Stage.jsx'
import { A, bg } from '../lib/assets.js'
import { person } from '../content/data.js'
import { gsap, ScrollTrigger, unit, isMobile, lockScroll, playWhileVisible, scrollTimeline, useGSAP, REDUCED } from '../lib/motion.js'
import { CrtScene } from '../three/CrtScene.js'

const ICONS = [
  { id: 'story', n: 1, label: 'Tentang', img: 'info', c: '#ff6a70,#ed1c24', x: 200, y: 104, m: [18, 40] },
  { id: 'edu', n: 2, label: 'Pendidikan', img: 'font', c: '#85ff94,#0cd828', x: 84, y: 436, m: [148, 22] },
  { id: 'work', n: 3, label: 'Informatika', img: 'floppy', c: '#ffffa4,#fdff00', x: 232, y: 742, m: [278, 40] },
  { id: 'projects', n: 4, label: 'Proyek', img: 'folder', c: '#ff8dfe,#ff3efe', x: 1524, y: 170, m: [18, 596] },
  { id: 'awards', n: 5, label: 'Prestasi', img: 'star', c: '#6fb8ff,#0083ff', x: 1700, y: 470, m: [148, 622] },
  { id: 'contact', n: 6, label: 'Kontak', img: 'mail', c: '#ffa076,#ff4f00', x: 1500, y: 770, m: [278, 596] },
]

export default function Hero({ onGo, onReady, start }) {
  const root = useRef(null)
  const canvas = useRef(null)
  const startBtn = useRef(null)
  const scene = useRef(null)
  const [drawing, setDrawing] = useState(false)

  useEffect(() => {
    const st = root.current.querySelector('.stick')
    let s
    try {
      s = new CrtScene(canvas.current, {
        onAnchor: (x, y, k, c) => {
          const b = startBtn.current
          b.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) scale(${k})`
          b.style.opacity = k > 1.5 ? 0 : Math.max(0, (c - 0.8) * 5)
        },
        onInteract: () => root.current?.classList.add('has-played'),
      })
    } catch (e) {
      console.warn('WebGL tidak tersedia', e)
      root.current.classList.add('no-gl')
      onReady()
      return
    }
    scene.current = s
    const size = () => {
      const u = unit()
      s.resize(st.clientWidth, st.clientHeight, u, isMobile())
    }
    size()
    addEventListener('resize', size)
    let on = true
    const trig = ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onToggle: (t) => (on = t.isActive) })
    const tick = (t, d) => on && s.frame(t, d / 1000)
    gsap.ticker.add(tick)
    s.ready.then(onReady)
    return () => {
      gsap.ticker.remove(tick)
      removeEventListener('resize', size)
      trig.kill()
      s.dispose()
    }
  }, [onReady])

  // pembuka: monitor jatuh ke bukit, lalu nama digambar di Paint
  useGSAP(() => {
    if (!start) return
    const s = scene.current
    if (!s) return
    if (REDUCED || scrollY > innerHeight * 0.5) {
      s.intro.y = 0
      s.paint.reveal = 1
      s.paint.dirty = true
      return
    }
    lockScroll(true)
    gsap.timeline({ onComplete: () => lockScroll(false) })
      .to(s.intro, { y: 0, duration: 1.5, ease: 'bounce.out' }, 0.1)
      .from('.hero-bg', { scale: 1.16, duration: 2.2, ease: 'power3.out' }, 0)
      .from('.h-icon', { scale: 0, rotation: () => gsap.utils.random(-30, 30), duration: 0.7, stagger: 0.07, ease: 'back.out(2)' }, 1)
      .to(s.paint, { reveal: 1, duration: 1.9, ease: 'none', onUpdate: () => (s.paint.dirty = true) }, 1)
      .from('.hero-start', { '--pop': 0, duration: 0.6, ease: 'back.out(2.4)' }, 1.5)
      .from('.hero-hint', { autoAlpha: 0, y: 20, duration: 0.5, ease: 'power3.out' }, 2.5)
  }, { dependencies: [start], scope: root })

  useGSAP(() => {
    const p = { v: 0 }
    scrollTimeline(root.current, 1.7)
      .to(p, { v: 1, duration: 1.45, onUpdate: () => scene.current && (scene.current.progress = p.v) }, 0)
      .to('.hero-bg', { scale: 1.5, duration: 1.4 }, 0)
      .to('.h-icon', { x: (i) => (isMobile() ? [-0.6, 0, 0.6][i % 3] : i < 3 ? -0.5 : 0.5) * innerWidth, y: (i) => (isMobile() ? (i < 3 ? -0.35 : 0.5) : ((i % 3) - 1) * 0.35) * innerHeight, duration: 0.8, ease: 'power1.in' }, 0)
      .to('.hero-hint', { autoAlpha: 0, duration: 0.15 }, 0)
      .fromTo('.hero-paper', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 }, 1.4)
    playWhileVisible(root.current, gsap.utils.toArray('.h-icon img', root.current).map((el, i) =>
      gsap.to(el, { y: i % 2 ? 7 : -7, rotation: i % 2 ? 3 : -3, duration: 1.7 + i * 0.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })))
  }, { scope: root })

  return (
    <section ref={root} className="world hero" id="top" style={{ height: '270svh', zIndex: 1 }}>
      <h1 className="sr">{person.first} {person.mid} {person.last}, {person.role} {person.campus}</h1>
      <div className="stick">
        <div className="hero-bg cover" style={bg('y2k/hills')} />
        <canvas ref={canvas} className="hero-gl" aria-hidden="true" data-draw={drawing || undefined} />
        <Stage className="pass">
          {ICONS.map((i) => (
            <Box key={i.id} as="button" x={i.x} y={i.y} w={170} m={[i.m[0], i.m[1], 94]} className="h-icon" onClick={() => onGo(i.id)}>
              <b style={{ background: `linear-gradient(${i.c})` }}>{i.n}</b>
              <img src={A(`y2k/${i.img}`)} alt="" draggable="false" />
              <span>{i.label}</span>
            </Box>
          ))}
          <Box x={1250} y={975} w={640} m={[70, 548, 250]} className="hero-hint">
            <span className="only-desk">Pilih warna dari wajah senyum, lalu gambar di layarnya. Geser bingkainya untuk memutar.</span>
            <button className="only-mob" onClick={() => { const v = !drawing; setDrawing(v); if (scene.current) scene.current.drawMode = v }}>{drawing ? 'Selesai menggambar' : 'Coba gambar di layarnya'}</button>
          </Box>
        </Stage>
        <button ref={startBtn} className="hero-start" onClick={() => onGo('story')} aria-label="Mulai">
          <img src={A('y2k/start')} alt="" draggable="false" />
          <img className="hero-cur" src={A('y2k/cursor')} alt="" draggable="false" />
        </button>
        <img className="hero-flat" src={A('y2k/crt')} alt="" />
        <div className="hero-paper cover" style={bg('y2k/dots')} />
      </div>
    </section>
  )
}

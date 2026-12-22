import { useCallback, useEffect, useRef, useState } from 'react'
import { A } from './lib/assets.js'
import { ScrollTrigger, gsap, jumpTo, lockScroll, startSmoothScroll, REDUCED } from './lib/motion.js'
import { pixelWipe } from './lib/wipe.js'
import Dock from './components/Dock.jsx'
import Hero from './worlds/Hero.jsx'
import Story from './worlds/Story.jsx'
import Work from './worlds/Work.jsx'
import Highlights from './worlds/Highlights.jsx'
import Desk from './worlds/Desk.jsx'
import Book from './worlds/Book.jsx'
import Scrap from './worlds/Scrap.jsx'
import Contact from './worlds/Contact.jsx'

// Titik tujuan menu: [elemen, geser dalam satuan tinggi layar].
const TARGETS = {
  top: ['#top', 0], story: ['#story', 0], edu: ['#edu', 0], work: ['#work', 1.6],
  projects: ['#projects', 2.55], pneunet: ['#projects', 3.7], warung: ['#projects', 4.9], films: ['#projects', 6.05], open: ['#projects', 7.35],
  skills: ['#skills', 1.2], orgs: ['#orgs', 0], awards: ['#awards', 0], soft: ['#soft', 0], contact: ['#contact', REDUCED ? 2 : 1.4],
}
const DOCK_FROM = [['story', '#story', -0.5], ['work', '#work', 0.5], ['projects', '#projects', -1], ['skills', '#skills', 0.4], ['orgs', '#orgs', -1.5], ['awards', '#awards', -0.5], ['soft', '#soft', -0.5], ['contact', '#contact', 0.6]]
const topOf = (sel) => document.querySelector(sel).getBoundingClientRect().top + scrollY

export default function App() {
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(null)
  const [dockOn, setDockOn] = useState(false)
  const wipe = useRef(null)
  const loader = useRef(null)

  useEffect(() => startSmoothScroll(), [])
  useEffect(() => { lockScroll(true) }, [])

  const onReady = useCallback(async () => {
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))])
    ScrollTrigger.refresh()
    lockScroll(false)
    setReady(true)
    gsap.to(loader.current, { yPercent: -100, duration: 0.6, ease: 'power3.inOut', onComplete: () => { loader.current.style.display = 'none' } })
  }, [])

  // bagian mana yang sedang dibuka, untuk dock
  useEffect(() => {
    let marks = []
    const measure = () => (marks = DOCK_FROM.map(([id, sel, k]) => [id, topOf(sel) + k * innerHeight]))
    measure()
    ScrollTrigger.addEventListener('refresh', measure)
    const t = ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: () => {
        const y = scrollY
        setActive(marks.findLast((m) => y >= m[1])?.[0] ?? null)
        setDockOn(y > innerHeight * 1.35)
      },
    })
    return () => { t.kill(); ScrollTrigger.removeEventListener('refresh', measure) }
  }, [])

  const go = useCallback((id) => {
    const [sel, k] = TARGETS[id]
    pixelWipe(wipe.current, () => jumpTo(topOf(sel) + k * innerHeight))
  }, [])

  return (
    <>
      <div ref={loader} className="boot" role="status">
        <img src={A('y2k/loading')} alt="" /><p>memuat <b>OLIVIA</b>.exe</p>
      </div>
      <main>
        <Hero onGo={go} onReady={onReady} start={ready} />
        <Story />
        <Work onGo={go} />
        <Highlights onGo={go} />
        <Desk onGo={go} />
        <Book />
        <Scrap />
        <Contact onGo={go} />
      </main>
      <Dock active={active} onGo={go} visible={dockOn} />
      <canvas ref={wipe} className="wipe" aria-hidden="true" />
    </>
  )
}

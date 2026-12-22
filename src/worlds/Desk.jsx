import { useEffect, useRef } from 'react'
import { Stage, Box, Img, MacWin } from '../components/Stage.jsx'
import { A } from '../lib/assets.js'
import { films, pneunet, traces, warung } from '../content/data.js'
import { AccuracyBars, LoHi, ParamDots, STEP_ART } from '../components/Figures.jsx'
import { finePointer, floaty, gsap, makeDraggable, playWhileVisible, scrollTimeline, useGSAP, REDUCED } from '../lib/motion.js'

const PHOTOS = [
  ['kafe', 149, 177, [18, 54], '50% 30%'], ['senyum', 885, 60, [150, 26], '50% 22%'], ['antik', 124, 588, [22, 560], '55% 62%'],
  ['mikir', 1535, 259, [290, 64], '50% 18%'], ['juara', 256, 705, [92, 604], '50% 28%'], ['lirik', 1682, 640, [286, 574], '60% 20%'],
]
const FOLDERS = [['red', 468, 78, [92, 108]], ['green', 1344, 131, [246, 96]], ['blue', 236, 500, [24, 470]], ['peach', 1590, 776, [226, 640]]]
const COLS = 16, ROWS = 9

function Browser({ id, title, thumbs, children, next, onNext }) {
  return (
    <article className="br" id={id} aria-label={title}>
      <aside className="br-side">
        <div className="mac-dots" aria-hidden="true"><i /><i /><i /></div>
        <div className="br-thumbs">{thumbs}</div>
      </aside>
      <div className="br-main">
        <header><button className="br-back" onClick={() => onNext(-1)} aria-label="Proyek sebelumnya"><img src={A('desk/chevron')} alt="" /></button><h3>{title}</h3><span className="br-menu" aria-hidden="true"><i /><i /><i /></span></header>
        <div className="br-cards">{children}</div>
        <button className="br-next" onClick={() => onNext(1)}>{next}<img src={A('desk/chevron-next')} alt="" /></button>
      </div>
    </article>
  )
}
const Card = ({ children, text }) => <div className="br-card"><div className="br-pic">{children}</div><p>{text}</p></div>
const Thumb = ({ src, pos }) => <div className="br-th"><img src={A(src)} alt="" decoding="async" loading="lazy" style={{ objectPosition: pos }} /></div>

export default function Desk({ onGo }) {
  const root = useRef(null)
  const cells = useRef(null)

  // kotak-kotak piksel: tiap kotak memegang potongan wallpaper-nya sendiri
  useEffect(() => {
    const el = cells.current
    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight, k = Math.max(w / 2000, h / 1250), W = 2000 * k, H = 1250 * k
      const ox = (w - W) * 0.56, oy = (h - H) * 0.3
      el.style.setProperty('--bw', `${W}px`)
      el.style.setProperty('--bh', `${H}px`)
      el.style.setProperty('--bx', `${ox}px`)
      el.style.setProperty('--by', `${oy}px`)
      ;[...el.querySelectorAll('i')].forEach((c, i) => { c.style.backgroundPosition = `${ox - (i % COLS) * (w / COLS)}px ${oy - Math.floor(i / COLS) * (h / ROWS)}px` })
    }
    fit()
    addEventListener('resize', fit)
    return () => removeEventListener('resize', fit)
  }, [])

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const tl = scrollTimeline(root.current, 8.4)
    // setelah semua kotak terpasang, satu gambar utuh menutup garis sambungannya
    tl.set(q('.dk-full'), { autoAlpha: 0 }, 0).set(q('.dk-full'), { autoAlpha: 1 }, 0.9)
    tl.set(q('.dk-live'), { autoAlpha: 0 }, 0)
      .fromTo(q('.dk-cells i'), { scale: 0 }, { scale: 1.05, duration: 0.22, stagger: { amount: 0.6, from: 'random', grid: [ROWS, COLS] }, ease: 'power2.out' }, 0.05)
      .set(q('.dk-live'), { autoAlpha: 1 }, 0.9)
      .from(q('.dk-f'), { scale: 0, duration: 0.2, stagger: 0.03, ease: 'back.out(2)' }, 0.9)
      .from(q('.dk-ph'), { scale: 0, rotation: () => gsap.utils.random(-40, 40), duration: 0.22, stagger: 0.03, ease: 'back.out(1.8)' }, 0.92)
      .from(q('.dk-l'), { y: () => innerHeight * 0.7, rotation: () => gsap.utils.random(-60, 60), duration: 0.34, stagger: 0.03, ease: 'back.out(1.3)' }, 0.92)
      .from(q('.dk-cap'), { autoAlpha: 0, y: 20, duration: 0.15 }, 1.3)
      // judul naik, papan proyek terbuka dari dock
      .to(q('.dk-title'), { y: () => -innerHeight, duration: 0.45, ease: 'power2.in' }, 1.85)
      .fromTo(q('.dk-board'), { scale: 0.05, y: () => innerHeight * 0.42, autoAlpha: 0 }, { scale: 1, y: 0, autoAlpha: 1, duration: 0.4, ease: 'power3.out' }, 2.05)
      // halaman 1 membesar dari papan
      .fromTo(q('#pneunet'), { scale: 0.28, autoAlpha: 0, borderRadius: '40px' }, { scale: 1, autoAlpha: 1, borderRadius: '0px', duration: 0.5, ease: 'power2.inOut' }, 2.8)
      .from(q('#pneunet .br-th'), { scale: 0.4, autoAlpha: 0, duration: 0.2, stagger: 0.035, ease: 'back.out(1.8)' }, 3.18)
      .fromTo(q('.fig-bar i'), { scaleY: 0 }, { scaleY: 1, duration: 0.3, stagger: 0.06, ease: 'power3.out' }, 3.2)
      .from(q('.fig-dots .dots i'), { scale: 0, duration: 0.1, stagger: 0.008, ease: 'back.out(2)' }, 3.25)
    const slide = (a, b, at) => tl
      .to(q(a), { xPercent: -28, duration: 0.5, ease: 'power2.inOut' }, at)
      .to(q(`${a} .br-main, ${a} .br-side`), { opacity: 0.35, duration: 0.5 }, at)
      .fromTo(q(b), { xPercent: 101, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.inOut' }, at)
      .from(q(`${b} .br-th`), { x: 160, autoAlpha: 0, duration: 0.25, stagger: 0.03, ease: 'power3.out' }, at + 0.28)
      .set(q(a), { autoAlpha: 0 }, at + 0.5)
    slide('#pneunet', '#warung', 4.1)
    slide('#warung', '#films', 5.3)
    tl.set(q('.dk-board'), { autoAlpha: 0 }, 4)
      // halaman menutup kembali ke desktop
      .to(q('#films'), { scale: 0.1, y: () => innerHeight * 0.45, autoAlpha: 0, borderRadius: '60px', duration: 0.4, ease: 'power2.in' }, 6.4)
      .from(q('.dk-traces'), { scale: 0.2, autoAlpha: 0, y: () => innerHeight * 0.4, duration: 0.35, ease: 'power3.out' }, 6.7)
      .from(q('.dk-tr'), { scale: 0, rotation: () => gsap.utils.random(-30, 30), duration: 0.2, stagger: 0.03, ease: 'back.out(1.8)' }, 6.9)
      .from(q('.dk-open'), { scale: 0.2, autoAlpha: 0, y: () => innerHeight * 0.4, duration: 0.35, ease: 'power3.out' }, 6.9)
    playWhileVisible(root.current, floaty(q('.dk-ph span, .dk-f span'), 6, 1.2))
    makeDraggable(q('.dk-ph, .dk-f, .dk-drag'))
    if (finePointer() && !REDUCED) {
      const x = gsap.quickTo(q('.dk-title')[0], 'rotationY', { duration: 0.9, ease: 'power3' })
      const y = gsap.quickTo(q('.dk-title')[0], 'rotationX', { duration: 0.9, ease: 'power3' })
      root.current.addEventListener('pointermove', (e) => { x((e.clientX / innerWidth - 0.5) * 16); y((e.clientY / innerHeight - 0.5) * -12) })
    }
  }, { scope: root })

  const pages = ['pneunet', 'warung', 'films']
  const step = (id) => (d) => onGo(pages[pages.indexOf(id) + d] ?? (d > 0 ? 'open' : 'projects'))

  return (
    <section ref={root} className="world over desk" id="projects" style={{ height: '940svh', zIndex: 5 }} aria-label="Proyek">
      <div className="stick">
        <div ref={cells} className="dk-cells" aria-hidden="true" style={{ '--wp': `url("${A('desk/wallpaper')}")` }}>
          {Array.from({ length: COLS * ROWS }, (_, i) => <i key={i} />)}
          <div className="dk-full" />
        </div>
        <div className="dk-live">
          <Stage>
            {FOLDERS.map(([c, x, y, m]) => <Box key={c} className="dk-f" x={x} y={y} w={108} h={90} m={[...m, 44, 37]}><span><img src={A(`desk/folder-${c}`)} alt="" draggable="false" /></span></Box>)}
            {PHOTOS.map(([n, x, y, m, pos]) => (
              <Box key={n} className="dk-ph" x={x} y={y} w={150} m={[...m, 66]}><span><img src={A(`oliv/${n}`)} alt="" style={{ objectPosition: pos }} draggable="false" decoding="async" />olivia_{n}</span></Box>
            ))}
            <div className="dk-title layer">
              <h2 className="sr">Portfolio</h2>
              <Swash2 n="p" x={440} y={366} w={332} h={268} r={-10} m={[14, 262, 107, 87]} />
              <Ltr x={664} y={382} fs={300} m={[86, 267]} mfs={97} f="grot">a</Ltr>
              <Ltr x={800} y={382} fs={300} m={[130, 267]} mfs={97} f="grot is-it">r</Ltr>
              <Ltr x={892} y={338} fs={352} m={[160, 253]} mfs={114} f="grot">t</Ltr>
              <Swash2 n="f" x={964} y={372} w={225} h={324} r={-10} m={[183, 264, 73, 105]} />
              <Ltr x={1110} y={352} fs={340} m={[230, 257]} mfs={110} f="pixo">o</Ltr>
              <Ltr x={1228} y={344} fs={344} m={[269, 255]} mfs={111} f="grot is-it">l</Ltr>
              <Swash2 n="i" x={1262} y={443} w={145} h={203} r={-18} m={[280, 287, 47, 66]} />
              <Swash2 n="star" x={1322} y={404} w={72} h={68} r={12} m={[299, 274, 23, 22]} />
              <Ltr x={1384} y={378} fs={320} m={[319, 266]} mfs={103} f="serif">o</Ltr>
              <Box className="dk-cap" x={459} y={700} fs={33} mfs={13} m={[24, 388]}>AMANDA <mark>OLIVIA</mark> SAFITRI</Box>
              <Box className="dk-cap is-right" x={1000} y={700} w={501} fs={33} mfs={13} m={[190, 388, 180]}>TEKNIK INFORMATIKA UB</Box>
            </div>
            <MacWin className="dk-board" x={480} y={300} w={960} h={430} m={[18, 210, 354, 270]}>
              <h2>PROJECT BOARD</h2>
              <p>Tiga proyek pilihan: model computer vision untuk rontgen dada, rancangan aplikasi warung, dan dua film pendek.</p>
            </MacWin>
            <div className="dk-traces layer">
              <MacWin className="dk-drag" x={200} y={130} w={1060} h={560} m={[16, 60, 358, 330]}>
                <h2 className="md">OLIVIA PERNAH SINGGAH DI</h2>
                {TRACE_PH.map((n, i) => { const c = i < 3 ? i * 2 : (i - 3) * 2 + 1; return <Trace key={n} n={n} x={34 + c * 174} y={i < 3 ? 150 : 346} m={[14 + c * 67, i < 3 ? 96 : 206]} /> })}
                {traces.map((t, i) => <Box as="b" key={t} className="dk-tr dk-word" x={20 + (i < 2 ? i * 2 + 1 : (i - 2) * 2) * 174} y={i < 2 ? 150 : 346} w={174} h={174} fs={28} mfs={10.6} m={[10 + (i < 2 ? i * 2 + 1 : (i - 2) * 2) * 67, i < 2 ? 96 : 206, 67, 72]}>{t}</Box>)}
              </MacWin>
            </div>
            <div className="dk-open layer">
              <MacWin className="is-back" x={1100} y={360} w={612} h={440} m={[24, 402, 300, 200]} />
              <MacWin className="dk-drag" x={1172} y={412} w={640} h={448} m={[42, 424, 332, 238]}>
                <Img src="desk/mail-at" className="dk-at" x={500} y={270} w={104} h={104} m={[258, 150, 54, 54]} />
                <h2 className="md">STATUS: TERBUKA</h2>
                <p><b>Akademik dan non-akademik</b></p>
                <ul><li>Riset computer vision</li><li>Pengolahan data</li><li>Perancangan UI/UX</li><li>Industri kreatif</li></ul>
                <button className="lnk" onClick={() => onGo('contact')}>Ajak Olivia kolaborasi</button>
              </MacWin>
            </div>
          </Stage>
        </div>

        <div className="dk-pages">
          <Browser id="pneunet" title={pneunet.title} next="Next" onNext={step('pneunet')}
            thumbs={pneunet.steps.map((s, i) => <div className="br-th is-step" key={s}><svg viewBox="0 0 104 104" aria-hidden="true">{STEP_ART[i]}</svg><span>{i + 1}. {s}</span></div>)}>
            <Card text={pneunet.left}><AccuracyBars /></Card>
            <Card text={<>{pneunet.right} <a className="repo" href={pneunet.repo} target="_blank" rel="noreferrer"><img src={A('desk/globe')} alt="" />Buka di GitHub</a></>}><ParamDots /></Card>
          </Browser>
          <Browser id="warung" title={warung.title} next="Next" onNext={step('warung')}
            thumbs={['desk/pic-drafting', 'y2k/pic-laptop-2', 'desk/pic-coffee', 'y2k/pic-phone-1', 'desk/pic-laptop-chair', 'desk/pic-swatch'].map((s) => <Thumb key={s} src={s} />)}>
            <Card text={warung.left}><LoHi /></Card>
            <Card text={warung.right}><img src={A('y2k/pic-laptop-1')} alt="Ilustrasi laptop dengan tampilan desain" decoding="async" loading="lazy" style={{ objectPosition: '62% 50%' }} /></Card>
          </Browser>
          <Browser id="films" title={films.title} next="Tutup" onNext={step('films')}
            thumbs={['y2k/pic-cam-1', 'y2k/pic-cam-2', 'y2k/pic-cam-4', 'desk/pic-camera-hand', 'y2k/pic-cam-3', 'desk/pic-phone'].map((s) => <Thumb key={s} src={s} />)}>
            {films.list.map((f) => <Card key={f.name} text={<><b>{f.name}</b> ({f.year}). Film pendek yang disutradarai Olivia.</>}><img src={A(f.pic)} alt={`Ilustrasi televisi yang menayangkan ${f.name}`} decoding="async" loading="lazy" style={{ objectPosition: f.name === 'RUWATAN' ? '38% 50%' : '56% 50%' }} /></Card>)}
          </Browser>
        </div>
      </div>
    </section>
  )
}
const Swash2 = ({ n, ...p }) => <Img src={`desk/letter-${n}`} className="dk-l" {...p} />
const Ltr = ({ f, children, ...p }) => <Box className={`dk-l ltr ${f}`} aria-hidden="true" {...p}>{children}</Box>
const TRACE_PH = ['senyum', 'kafe', 'lirik', 'juara', 'mikir']
const Trace = ({ n, ...p }) => <Box {...p} w={145} h={174} m={[...p.m, 60, 72]} className="dk-tr is-ph"><img src={A(`oliv/${n}`)} alt="" loading="lazy" decoding="async" /></Box>

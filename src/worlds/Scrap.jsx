import { useEffect, useRef } from 'react'
import { Stage, Box, Img } from '../components/Stage.jsx'
import { A, bg } from '../lib/assets.js'
import { awardsMore, awardsTop, orgs, softSkills } from '../content/data.js'
import { finePointer, floaty, gsap, isMobile, playWhileVisible, ScrollTrigger, scrollTimeline, SplitText, unit, useGSAP, REDUCED } from '../lib/motion.js'
import { DenimScene } from '../three/DenimScene.js'

const Star = ({ n = 'pink', ...p }) => <Img {...p} src={`scrap/star-${n}`} className={`sc-star ${p.className ?? ''}`} />

function Ticket({ children, caption }) {
  return (
    <Box className="ticket" x={285} y={170} w={1350} h={700} r={-3} m={[18, 236, 354, 250, -3]}>
      <div className="ticket-a" style={bg('scrap/ticket')} /><div className="ticket-b" style={bg('scrap/ticket')} />
      <div className="ticket-t">{children}</div>
      {caption && <p className="ticket-c">{caption}</p>}
    </Box>
  )
}

export default function Scrap() {
  const root = useRef(null)
  const gl = useRef(null)

  useEffect(() => {
    const el = gl.current, host = el.parentElement
    let s, on = false
    const trig = ScrollTrigger.create({
      trigger: root.current.querySelector('.sc-open'), start: 'top bottom', end: 'bottom top',
      onToggle: (t) => {
        on = t.isActive
        if (on && !s) {
          try { s = new DenimScene(el) } catch { host.classList.add('no-gl'); return }
          size()
        }
      },
    })
    const size = () => s?.resize(host.clientWidth, host.clientHeight, unit(), isMobile())
    addEventListener('resize', size)
    const tick = (t, d) => {
      if (!on || !s) return
      // bintang jatuh ke tempatnya begitu halaman terakhir buku terbuka
      const r = root.current.getBoundingClientRect().top / innerHeight
      const target = REDUCED || r < -0.42 ? 0 : 1
      s.enter += (target - s.enter) * Math.min(1, (d / 1000) * 5)
      s.frame(t, d / 1000)
    }
    gsap.ticker.add(tick)
    return () => { gsap.ticker.remove(tick); removeEventListener('resize', size); trig.kill(); s?.dispose() }
  }, [])

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    if (REDUCED) return
    const play = (trigger, start = 'top 60%') => gsap.timeline({ scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } })
    const letters = (el) => SplitText.create(el, { type: 'words,chars' }).chars

    gsap.timeline({ scrollTrigger: { trigger: q('.sc-open')[0], start: 'top -35%', toggleActions: 'play none none reverse' } })
      .from(q('.sc-open .ticket'), { yPercent: -160, rotation: 14, duration: 0.9, ease: 'bounce.out' })
      .from(letters(q('.sc-open .ticket-t')), { scale: 0, rotation: () => gsap.utils.random(-40, 40), duration: 0.5, stagger: 0.03, ease: 'back.out(2.2)' }, 0.55)
      .from(q('.sc-open .ticket-c'), { autoAlpha: 0, duration: 0.3 }, 1.1)

    play(q('.sc-hi')[0])
      .from(q('.sc-hi .sc-polka'), { xPercent: -100, duration: 0.7, ease: 'power3.out' })
      .from(q('.sc-note'), { scale: 0.3, rotation: -24, autoAlpha: 0, duration: 0.7, ease: 'back.out(1.5)' }, 0.25)
      .from(q('.sc-ast'), { scale: 0, rotation: -180, duration: 0.7, stagger: 0.12, ease: 'back.out(1.7)' }, 0.5)
      .from(q('.sc-mirror'), { yPercent: 130, rotation: 16, duration: 1, ease: 'back.out(1.1)' }, 0.25)
      .fromTo(q('.sc-glare'), { xPercent: -140 }, { xPercent: 140, duration: 1.1, ease: 'power2.inOut' }, 0.95)

    play(q('.sc-org')[0])
      .from(q('.sc-panel'), { xPercent: -100, duration: 0.7, ease: 'power3.out' })
      .from(letters(q('.sc-org .hand')), { y: 60, autoAlpha: 0, duration: 0.4, stagger: 0.02, ease: 'back.out(2)' }, 0.35)
      .from(q('.sc-card'), { x: () => innerWidth * 0.6, rotation: (i) => (i % 2 ? 7 : -7), duration: 0.75, stagger: 0.13, ease: 'back.out(1.1)' }, 0.3)
      .from(q('.sc-org .sc-star'), { scale: 0, rotation: 160, duration: 0.5, stagger: 0.1, ease: 'back.out(2)' }, 0.8)

    q('.sc-aw1, .sc-aw2').forEach((s) => {
      play(s)
        .from(s.querySelectorAll('.sc-top, .sc-flag'), { yPercent: -110, duration: 0.6, ease: 'power3.out' })
        .from(letters(s.querySelectorAll('.hand')), { y: 50, autoAlpha: 0, duration: 0.4, stagger: 0.02, ease: 'back.out(2)' }, 0.2)
        // cap prangko: jatuh dari depan layar lalu menempel
        .from(s.querySelectorAll('.stamp'), { scale: 2.3, autoAlpha: 0, rotation: () => gsap.utils.random(-22, 22), duration: 0.42, stagger: 0.14, ease: 'power3.in' }, 0.35)
        .from(s.querySelectorAll('.sc-star'), { scale: 0, rotation: 160, duration: 0.5, stagger: 0.08, ease: 'back.out(2)' }, 0.8)
    })

    play(q('.sc-soft')[0])
      .from(letters(q('.sc-soft .hand')), { y: 50, autoAlpha: 0, duration: 0.4, stagger: 0.03, ease: 'back.out(2)' })
      .from(q('.sc-soft .sc-star'), { scale: 0, rotation: 180, duration: 0.5, stagger: 0.1, ease: 'back.out(2)' }, 0.2)
      .from(q('.sc-pic'), { rotationY: 90, autoAlpha: 0, transformOrigin: '0% 50%', duration: 0.7, stagger: 0.12, ease: 'power3.out' }, 0.2)

    // tiket sobek di tengah, kontak terlihat di baliknya
    const tl = scrollTimeline(q('.sc-end')[0], 2)
    tl.from(q('.half .ticket'), { scale: 0.6, rotation: 10, duration: 0.5, ease: 'back.out(1.5)' }, 0)
      .from(q('.half .sc-ast'), { scale: 0, rotation: -200, duration: 0.4, stagger: 0.04, ease: 'back.out(1.6)' }, 0.2)
      .to(q('.half'), { x: (i) => (i ? 7 : -7), rotation: (i) => (i ? 0.6 : -0.6), duration: 0.12, ease: 'power1.in' }, 1.05)
      .to(q('.half.is-l'), { xPercent: -104, rotation: -13, duration: 0.7, ease: 'power2.in' }, 1.17)
      .to(q('.half.is-r'), { xPercent: 104, rotation: 13, duration: 0.7, ease: 'power2.in' }, 1.17)

    playWhileVisible(root.current, floaty(q('.sc-star img, .sc-hi .sc-ast img'), 7, 7))
    if (finePointer()) {
      const mir = q('.sc-frame')[0]
      const rx = gsap.quickTo(mir, 'rotationX', { duration: 0.7, ease: 'power3' }), ry = gsap.quickTo(mir, 'rotationY', { duration: 0.7, ease: 'power3' })
      q('.sc-hi')[0].addEventListener('pointermove', (e) => {
        const b = mir.getBoundingClientRect()
        ry(((e.clientX - b.left) / b.width - 0.5) * 22)
        rx(((e.clientY - b.top) / b.height - 0.5) * -14)
      })
      q('.sc-pic').forEach((p) => {
        const i = p.firstElementChild
        p.addEventListener('pointermove', (e) => { const b = p.getBoundingClientRect(); gsap.to(i, { rotationY: ((e.clientX - b.left) / b.width - 0.5) * 24, rotationX: ((e.clientY - b.top) / b.height - 0.5) * -16, duration: 0.5, ease: 'power3' }) })
        p.addEventListener('pointerleave', () => gsap.to(i, { rotationX: 0, rotationY: 0, duration: 0.9, ease: 'elastic.out(1, .5)' }))
      })
    }
  }, { scope: root })

  const end = (
    <Stage>
      <Ticket><span>Mari</span><span>Terhubung</span></Ticket>
      <Img src="scrap/asterisk" className="sc-ast" x={1290} y={40} w={540} h={540} m={[232, 120, 176, 176]} />
      <Img src="scrap/asterisk" className="sc-ast" x={110} y={420} w={340} h={340} m={[-10, 400, 130, 130]} />
    </Stage>
  )
  return (
    <div ref={root} className="world over scrap" style={{ zIndex: 6 }}>
      <section className="sc-open" aria-label="Organisasi dan prestasi">
        <div className="stick" style={bg('scrap/gingham')}>
          <Stage><Ticket caption="organisasi, prestasi, dan cerita di luar kelas"><h2><span>Perjalanan</span> <span>Olivia</span></h2></Ticket></Stage>
          <canvas ref={gl} className="sc-gl" aria-hidden="true" />
        </div>
      </section>

      <section className="screen sc-hi" aria-label="Halo dari Olivia">
        <div className="sc-stripes" style={bg('scrap/stripes')} /><div className="sc-polka" style={bg('scrap/polka')} />
        <Stage>
          <Box className="sc-note" x={110} y={110} w={860} h={790} r={-3} m={[24, 40, 342, 296, -3]} style={bg('scrap/note-square')}>
            <h2 className="hand">Halo! Saya<br />Amanda <mark>Olivia</mark></h2>
            <p>Di luar kelas, Olivia aktif di himpunan, memimpin divisi acara, menjaga barisan Paskibra, dan merintis dua usaha kuliner, Meow dan Demoods Cookies.</p>
          </Box>
          <Img src="scrap/asterisk" className="sc-ast" x={740} y={10} w={331} h={331} m={[272, 4, 112, 112]} />
          <Img src="scrap/asterisk" className="sc-ast" x={28} y={720} w={217} h={217} r={14} m={[4, 280, 80, 80]} />
          <Box className="sc-mirror" x={1190} y={64} w={620} h={834} m={[74, 366, 242, 326]}>
            <div className="sc-frame">
              <img className="sc-silver" src={A('scrap/mirror')} alt="" loading="lazy" decoding="async" />
              <div className="sc-oval"><img src={A('oliv/senyum')} alt="Potret Olivia di dalam cermin perak" loading="lazy" decoding="async" /><i className="sc-glare" /></div>
            </div>
          </Box>
        </Stage>
      </section>

      <section className="screen sc-org" id="orgs" style={bg('scrap/gingham')} aria-label="Perjalanan berorganisasi">
        <div className="sc-panel" />
        <Stage>
          <Box as="h2" className="hand is-cream" x={90} y={150} w={700} fs={122} mfs={42} m={[20, 26, 350]}>Perjalanan Berorganisasi</Box>
          <Box as="p" className="sc-lead" x={96} y={690} w={540} fs={35} mfs={14} m={[22, 122, 330]}>Dari ketua sekretaris Paskibra di SMA sampai staff ahli himpunan di kampus.</Box>
          {orgs.map((o, i) => (
            <Box key={o.name} className="sc-card" x={792} y={58 + i * 212} w={1080} h={206} m={[10, 172 + i * 126, 374, 124]} style={bg('scrap/note-wide')}>
              <h3>{o.role}</h3><p className="who">{o.name}<span>{o.when}</span></p><p>{o.text}</p>
            </Box>
          ))}
          <Star n="rose" x={1770} y={20} w={128} h={121} r={-17} m={[336, 160, 44, 42, -17]} /><Star n="rose" x={1500} y={436} w={107} h={101} r={14} m={null} /><Star n="rose" x={1800} y={850} w={107} h={101} r={-23} m={[330, 648, 40, 38, -20]} />
        </Stage>
      </section>

      <section className="screen sc-aw1" id="awards" style={bg('scrap/stripes')} aria-label="Prestasi utama">
        <div className="sc-top" style={bg('scrap/polka')} />
        <Stage>
          <Box as="h2" className="hand is-hot is-mid" x={200} y={214} w={1520} fs={122} mfs={44} m={[10, 74, 370]}>Prestasi Paling Berkesan</Box>
          <Star n="rose" x={88} y={190} w={226} h={215} r={17} m={[10, 60, 60, 57, 17]} /><Star n="rose" x={1643} y={236} w={128} h={121} r={-17} m={[330, 52, 46, 44, -17]} /><Star n="rose" x={640} y={880} w={84} h={80} r={17} m={[336, 640, 40, 38]} />
          {awardsTop.map((a, i) => (
            <Box key={a.title} className="stamp stamp-sq" x={144 + i * 577} y={410} w={477} h={450} m={[[16, 82, 16][i], [180, 346, 512][i], 292, 160]} style={bg(`scrap/stamp-${i === 1 ? 'teal' : 'pink'}`)}>
              <h3>{a.title}</h3><p>{a.text}</p><b>{a.year}</b>
            </Box>
          ))}
        </Stage>
      </section>

      <section className="screen sc-aw2" aria-label="Prestasi lainnya">
        <div className="sc-flag" style={bg('scrap/stripes')} />
        <Stage>
          <Img src="scrap/stars-double" className="sc-star" x={300} y={205} w={160} h={160} m={[8, 78, 66, 66]} /><Img src="scrap/stars-double" className="sc-star" x={1460} y={205} w={160} h={160} m={[318, 78, 66, 66]} />
          <Box as="h2" className="hand is-teal is-mid" x={300} y={214} w={1320} fs={122} mfs={44} m={[60, 86, 270]}>Dan Lainnya</Box>
          {awardsMore.map((a, i) => (
            <Box key={a.title} className="stamp stamp-w" x={[90, 672, 1254, 381, 963][i]} y={i < 3 ? 412 : 650} w={576} h={222} m={[i % 2 ? 62 : 16, 156 + i * 102, 312, 100]} style={bg('scrap/stamp-wide')}>
              <h3>{a.title} {a.year && <span>{a.year}</span>}</h3><p>{a.text}</p>
            </Box>
          ))}
          <Star x={201} y={740} w={113} h={109} m={[14, 672, 46, 44]} /><Star x={1607} y={740} w={113} h={109} m={[336, 640, 46, 44]} />
        </Stage>
      </section>

      <section className="screen sc-soft" id="soft" style={bg('scrap/gingham')} aria-label="Soft skills">
        <Stage>
          <Img src="scrap/compass" className="sc-star" x={440} y={46} w={183} h={183} m={[24, 34, 72, 72]} /><Img src="scrap/compass" className="sc-star" x={1296} y={46} w={183} h={183} m={[294, 34, 72, 72]} />
          <Box as="h2" className="hand is-hot is-mid" x={500} y={70} w={920} fs={122} mfs={46} m={[80, 42, 230]}>Soft Skills</Box>
          {softSkills.map((s, i) => (
            <Box key={s.name} className="sc-pic" x={114 + i * 438} y={270} w={380} h={610} m={[i % 2 ? 200 : 20, i < 2 ? 124 : 406, 170, 268]}>
              <div><img src={A(s.pic)} alt="" loading="lazy" decoding="async" style={{ objectPosition: ['50% 50%', '44% 50%', '50% 50%', '52% 50%'][i] }} /><b>{s.name}</b></div>
            </Box>
          ))}
        </Stage>
      </section>

      <section className="sc-end" aria-label="Mari terhubung">
        <div className="stick">
          <div className="half is-l" style={bg('scrap/stripes')}>{end}</div>
          <div className="half is-r" aria-hidden="true" style={bg('scrap/stripes')}>{end}</div>
        </div>
      </section>
    </div>
  )
}

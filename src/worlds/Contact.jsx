import { useRef } from 'react'
import { Stage, Box, Img, Swash, Pix, MacWin } from '../components/Stage.jsx'
import { A, bg } from '../lib/assets.js'
import { person } from '../content/data.js'
import { floaty, gsap, playWhileVisible, SplitText, useGSAP, REDUCED } from '../lib/motion.js'

// Kembali ke dunia Y2K: danau, jendela kaca, dan semua cara menghubungi Olivia.
export default function Contact({ onGo }) {
  const root = useRef(null)
  useGSAP(() => {
    if (REDUCED) return
    const q = gsap.utils.selector(root)
    const chars = SplitText.create(q('.pix'), { type: 'chars' }).chars
    gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top -48%', toggleActions: 'play none none reverse' } })
      .from(q('.mac'), { scale: 0.2, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.3)' })
      .from(q('.swash'), { scale: 0, rotation: -60, duration: 0.6, ease: 'back.out(1.8)' }, 0.35)
      .from(chars, { yPercent: -120, autoAlpha: 0, duration: 0.45, stagger: 0.03, ease: 'back.out(2)' }, 0.45)
      .from(q('.ct-t, .ct-b, .ct-l'), { y: 40, autoAlpha: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }, 0.7)
      .from(q('.ct-i'), { scale: 0, rotation: () => gsap.utils.random(-60, 60), duration: 0.6, stagger: 0.07, ease: 'back.out(2)' }, 0.6)
      .from(q('.ct-me'), { yPercent: 110, duration: 0.8, ease: 'back.out(1.2)' }, 0.8)
    playWhileVisible(root.current, floaty(q('.ct-i img'), 14, 7))
  }, { scope: root })
  return (
    <section ref={root} className="world over contact" id="contact" style={{ height: '300svh', zIndex: 5 }} aria-label="Kontak">
      <div className="stick">
        <div className="cover" style={bg('y2k/lake')} />
        <Stage>
          <h2 className="sr">Ready to connect? Kontak Olivia</h2>
          <MacWin glass x={400} y={110} w={1120} h={760} m={[14, 120, 362, 470]} />
          <Swash l="R-orange" color="#ff4f00" x={500} y={196} w={260} h={203} m={[34, 166, 100, 78]} />
          <Pix color="#ff4f00" x={760} y={276} fs={160} mfs={54} m={[136, 196]} aria-hidden="true">EADY TO</Pix>
          <Pix color="#ff4f00" x={690} y={392} fs={160} mfs={54} m={[92, 246]} aria-hidden="true">CONNECT?</Pix>
          <Box as="p" className="ct-t" x={560} y={556} w={800} fs={33} mfs={15} m={[34, 314, 322]}>Punya proyek, ide, atau ajakan kolaborasi? Kirim pesan saja.</Box>
          <Box className="ct-b" x={743} y={660} w={433} h={80} m={[95, 388, 200, 44]}><a className="pill pill-green" href={`mailto:${person.email}`}><span>Kirim Email</span></a><img src={A('y2k/cursor')} alt="" /></Box>
          <Box className="ct-l" x={470} y={764} w={980} m={[34, 446, 322]}>
            <a href={`mailto:${person.email}`}>{person.email}</a><a href={person.instagram.url} target="_blank" rel="noreferrer">Instagram {person.instagram.label}</a><a href={person.linkedin.url} target="_blank" rel="noreferrer">LinkedIn</a>
          </Box>
          <Img src="y2k/magnify" className="ct-i" x={200} y={130} w={123} h={123} m={[22, 50, 52, 52]} />
          <Img src="y2k/folder" className="ct-i" x={95} y={440} w={152} h={116} m={[110, 30, 66, 50]} />
          <Img src="y2k/floppy" className="ct-i" x={220} y={740} w={126} h={126} m={[22, 602, 54, 54]} />
          <Img src="y2k/mail" className="ct-i" x={1590} y={110} w={143} h={87} m={[214, 36, 74, 45]} />
          <Img src="y2k/notepad-blue" className="ct-i" x={1720} y={330} w={117} h={121} m={[318, 54, 50, 52]} />
          <Img src="oliv/sticker-mikir" alt="Olivia" className="ct-me to-bottom to-right" x={1460} y={500} w={470} h={580} m={[226, 526, 164, 218]} />
          <Img src="y2k/disc" className="ct-i" x={374} y={880} w={110} h={110} m={[92, 614, 48, 48]} />
          <Box as="button" className="ct-top" x={90} y={950} w={300} m={[16, 672, 150]} onClick={() => onGo('top')}>Kembali ke awal</Box>
        </Stage>
        <p className="ct-foot">© 2026 Amanda Olivia Safitri</p>
      </div>
    </section>
  )
}

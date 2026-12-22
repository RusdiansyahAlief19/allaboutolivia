import { useRef } from 'react'
import { Stage, Box, Img } from '../components/Stage.jsx'
import { A, bg } from '../lib/assets.js'
import { person, roles, skills, whatIDo } from '../content/data.js'
import { finePointer, gsap, scrollTimeline, useGSAP, REDUCED } from '../lib/motion.js'

const STEP = 1.06 // jarak scroll antar halaman: 0.56 membalik, 0.5 diam untuk dibaca
const Gem = (p) => <Img src="book/gem" className="gem" w={48} h={46} {...p} />
const Head = () => (
  <>
    <Box className="bk-lab" x={180} y={84} w={420} fs={28} mfs={11.5} m={[52, 28, 140]}>TEKNIK INFORMATIKA UNIVERSITAS BRAWIJAYA</Box>
    <Box className="bk-lab is-right" x={1395} y={84} w={417} fs={28} mfs={11.5} m={[232, 28, 140]}>CATATAN OLIVIA 2026</Box>
  </>
)
const Snap = ({ n, pos = '50% 25%', ...p }) => <Box w={125} h={110} {...p} className="bk-snap"><img src={A(n)} alt="" loading="lazy" decoding="async" style={{ objectPosition: pos }} /></Box>
const Pic = ({ n, pos = '50% 25%', alt = '', ...p }) => <Box {...p} className={`bk-pic ${p.className ?? ''}`}><img src={A(n)} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: pos }} /></Box>

const Divider = ({ children, snaps }) => (
  <>
    <div className="cover fur" style={bg('book/fur')} />
    <Stage>
      <Head />
      <Snap n={snaps[0]} x={344} y={239} m={[60, 130, 74, 65]} /><Snap n={snaps[1]} x={889} y={80} m={[196, 92, 74, 65]} pos="50% 20%" /><Snap n={snaps[2]} x={1526} y={320} m={[300, 180, 74, 65]} />
      <Snap n={snaps[3]} x={364} y={780} m={[62, 540, 74, 65]} pos="50% 45%" /><Snap n={snaps[4]} x={1391} y={778} m={[270, 560, 74, 65]} />
      <Box as="h2" className="bk-script" x={420} y={330} w={1100} r={-6} fs={300} mfs={86} m={[40, 270, 340, undefined, -6]}>{children}</Box>
      <Gem x={410} y={600} r={-17} m={[56, 420, 24, 23]} /><Gem x={1046} y={839} r={19} m={[190, 610, 24, 23]} /><Gem x={1190} y={146} r={-17} m={[150, 190, 24, 23]} /><Gem x={1713} y={573} m={[348, 440, 24, 23]} />
    </Stage>
  </>
)

const PAGES = [
  // sampul
  <>
    <div className="cover fur" style={bg('book/fur')} />
    <Stage>
      <Head />
      <Box as="p" className="bk-script is-huge" x={330} y={190} w={1300} r={-6} fs={430} mfs={132} m={[44, 200, 330, undefined, -6]} aria-label="Olivia, buku catatan Amanda Olivia Safitri"><span className="is-small">Amanda</span>Olivia</Box>
      <Gem x={420} y={610} r={-17} m={[60, 420, 28, 27]} /><Gem x={800} y={572} r={23} m={[200, 330, 28, 27]} /><Gem x={1500} y={347} r={23} m={[330, 210, 28, 27]} />
      <Box className="bk-lab is-mid" x={765} y={820} w={389} fs={33} mfs={13} m={[95, 560, 230]}>BUKU CATATAN: KEAHLIAN DAN KARYA</Box>
    </Stage>
  </>,
  // perkenalan
  <Stage key="i">
    <Box as="p" className="bk-script is-ink" x={190} y={120} w={620} r={-6} fs={182} mfs={46} m={[50, 44, 200, undefined, -6]}>Amanda<br />Olivia</Box>
    <Box className="bk-lab is-ink" x={203} y={450} w={420} fs={27} mfs={10.5} m={[56, 172, 160]}>MAHASISWA TEKNIK INFORMATIKA</Box>
    <Pic n="oliv/kafe" pos="50% 32%" alt="Olivia duduk di kafe memakai hijab cokelat" x={797} y={69} w={541} h={471} m={[196, 34, 176, 188]} className="has-b" />
    <Box className="bk-note" x={1246} y={235} w={567} h={344} m={[56, 232, 316, 128]}><p>Suka hal yang butuh logika sekaligus rasa: menulis kode, melatih model, merancang layar, sampai mengarahkan kamera.</p></Box>
    <Img src="book/clip" className="bk-clip" x={1229} y={43} w={33} h={152} r={22} m={[336, 14, 16, 74, 18]} />
    <Img src="book/pearl" x={1720} y={180} w={150} h={150} m={[318, 320, 56, 56]} />
    <Gem x={1477} y={190} r={23} m={[60, 206, 24, 23]} /><Gem x={650} y={452} r={23} m={[170, 196, 24, 23]} />
    <Pic n="oliv/juara" pos="50% 26%" alt="Olivia memegang piala dan sertifikat" x={199} y={600} w={381} h={300} m={[56, 384, 152, 132]} /><Pic n="oliv/mikir" pos="50% 20%" x={623} y={600} w={381} h={300} m={[220, 384, 152, 132]} /><Pic n="oliv/antik" pos="55% 66%" alt="Olivia duduk di teras penuh barang antik" x={1046} y={600} w={381} h={300} m={[56, 528, 152, 132]} /><Pic n="oliv/lirik" pos="60% 18%" x={1470} y={600} w={381} h={300} m={[220, 528, 152, 132]} />
  </Stage>,
  <Divider key="d1" snaps={['oliv/senyum', 'oliv/lirik', 'oliv/kafe', 'desk/pic-notebook', 'oliv/mikir']}>Skills &<br />expertise</Divider>,
  // keahlian
  <Stage key="s">
    <Pic n="oliv/senyum" alt="Olivia tersenyum, memakai hijab hitam dan jaket denim" pos="50% 14%" x={-200} y={-100} w={1087} h={1280} m={[0, -70, 390, 370]} />
    <Box className="bk-list" x={984} y={90} w={360} m={[56, 312, 150]}><h3>BAHASA</h3><ul>{skills.code.map((s) => <li key={s}>{s}</li>)}</ul></Box>
    <Box className="bk-list" x={984} y={338} w={400} m={[56, 432, 160]}><h3>COMPUTER VISION</h3><ul>{skills.vision.map((s) => <li key={s}>{s}</li>)}</ul></Box>
    <Box className="bk-list" x={1414} y={312} w={400} m={[220, 372, 150]}><h3>ALAT</h3><ul>{skills.tools.map((s) => <li key={s}>{s}</li>)}</ul></Box>
    <Img src="book/pearl" x={1300} y={136} w={151} h={151} m={[322, 308, 54, 54]} />
    <Img src="book/pins" x={1530} y={40} w={250} h={262} m={[172, 296, 66, 70]} />
    <Gem x={1290} y={470} r={23} m={[266, 326, 24, 23]} /><Gem x={1420} y={100} r={23} m={[340, 512, 24, 23]} />
    <Pic n="y2k/pic-laptop-3" pos="70% 50%" x={659} y={600} w={339} h={300} m={[56, 548, 96, 112]} /><Pic n="desk/pic-phone" pos="50% 40%" x={1053} y={600} w={339} h={300} m={[164, 548, 96, 112]} /><Pic n="y2k/pic-cam-2" pos="50% 50%" x={1448} y={600} w={339} h={300} m={[272, 548, 96, 112]} />
  </Stage>,
  <Divider key="d2" snaps={['oliv/juara', 'oliv/mikir', 'oliv/antik', 'book/pic-bag', 'oliv/senyum']}>Selected<br />works</Divider>,
  // empat peran
  <Stage key="r">
    <Box as="h3" className="bk-lab is-ink is-mid" x={700} y={70} w={520} fs={30} mfs={13} m={[95, 26, 230]}>EMPAT PERAN OLIVIA</Box>
    {roles.map((r, i) => (
      <Box key={r.n} className="bk-role to-bottom" x={120 + i * 440} y={150} w={[430, 470, 480, 460][i]} h={930} m={[[44, 210, 40, 212][i], [60, 60, 380, 380][i], 168, 296]}>
        <span>{r.n}</span><img src={A(r.cut)} alt="" loading="lazy" decoding="async" /><b>{r.name}</b>
      </Box>
    ))}
  </Stage>,
  // yang dikerjakan
  <Stage key="w">
    <Pic n="oliv/mikir" alt="Olivia menopang dagu, melirik ke atas" pos="50% 40%" x={-300} y={-100} w={1516} h={1280} m={[0, -90, 390, 380]} className="is-dim" />
    <Box as="p" className="bk-script is-white" x={210} y={430} w={960} r={-6} fs={210} mfs={62} m={[50, 150, 320, undefined, -6]}>Setiap peran<br />punya cerita</Box>
    <Box as="h3" className="bk-lab is-ink" x={1318} y={105} w={420} fs={34} mfs={15} m={[56, 310, 300]}>YANG OLIVIA KERJAKAN</Box>
    {whatIDo.map((d, i) => (
      <Box key={d.name} className="bk-do" x={1318} y={196 + i * 178} w={540} m={[56, 346 + i * 86, 316]}><img src={A('book/gem')} alt="" /><div><b>{d.name.toUpperCase()}</b><p>{d.text}</p></div></Box>
    ))}
  </Stage>,
]

// Buku catatan 3D: datang terbang dari meja, lalu setiap scroll membalik satu halaman.
export default function Book() {
  const root = useRef(null)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const pages = q('.pg')
    const N = pages.length
    const T = 1.35 + (N - 1) * STEP + 1
    const tl = scrollTimeline(root.current, T)
    if (REDUCED) {
      tl.fromTo(q('.bk'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.5)
      pages.forEach((p, i) => tl.to(p, { autoAlpha: 0, duration: 0.2 }, i === N - 1 ? T - 0.6 : 1.7 + i * STEP))
      tl.to(q('.bk'), { autoAlpha: 0, duration: 0.2 }, T - 0.5)
      return
    }
    tl.fromTo(q('.bk'), { rotationX: 68, rotationZ: -24, rotationY: 18, scale: 0.3, yPercent: 120, xPercent: 12 }, { rotationX: 34, rotationZ: -9, rotationY: 8, scale: 0.56, yPercent: 8, xPercent: 2, duration: 0.55, ease: 'power2.out' }, 0)
      .to(q('.bk'), { rotationX: 0, rotationZ: 0, rotationY: 0, scale: 1, yPercent: 0, xPercent: 0, duration: 0.42, ease: 'power2.inOut' }, 0.55)
      .fromTo(q('.bk-edge'), { opacity: 1 }, { opacity: 0, duration: 0.1 }, 0.92)
      .from(pages[0].querySelectorAll('.gem'), { scale: 0, rotation: 200, duration: 0.25, stagger: 0.06, ease: 'back.out(2)' }, 0.8)
    pages.forEach((p, i) => {
      const at = i === N - 1 ? T - 0.92 : 1.4 + i * STEP
      const dur = i === N - 1 ? 0.7 : 0.56
      tl.to(p, { rotationY: -178, duration: dur, ease: 'power1.inOut' }, at)
        .fromTo(p.querySelector('.pg-shade'), { opacity: 0 }, { opacity: 0.75, duration: dur * 0.5 }, at)
        .set(p, { autoAlpha: 0 }, at + dur)
      const next = pages[i + 1]
      if (next) {
        tl.fromTo(next.querySelector('.pg-cast'), { opacity: 0.85 }, { opacity: 0, duration: dur }, at)
        const pop = next.querySelectorAll('.bk-snap, .bk-pic.has-b, .gem, .bk-role img')
        if (pop.length) tl.from(pop, { y: 60, rotation: (k) => (k % 2 ? 10 : -10), scale: 0.7, duration: 0.3, stagger: 0.02, ease: 'back.out(1.6)' }, at + 0.22)
      }
    })
    tl.to(q('.bk-spiral'), { xPercent: -160, duration: 0.3, ease: 'power2.in' }, T - 0.5)
    if (finePointer()) {
      const x = gsap.quickTo(q('.bk-tilt')[0], 'rotationY', { duration: 1, ease: 'power3' })
      const y = gsap.quickTo(q('.bk-tilt')[0], 'rotationX', { duration: 1, ease: 'power3' })
      const gems = q('.gem img')
      root.current.addEventListener('pointermove', (e) => {
        const a = e.clientX / innerWidth - 0.5, b = e.clientY / innerHeight - 0.5
        x(a * 2.4); y(b * -1.8)
        gems.forEach((g, i) => { g.style.transform = `rotate(${a * 60 * (i % 2 ? 1 : -1)}deg)`; g.style.filter = `brightness(${1 + Math.abs(a) * 0.5}) hue-rotate(${a * 80}deg)` })
      })
    }
  }, { scope: root })
  return (
    <section ref={root} className="world over book" id="skills" style={{ height: `${Math.round((1.35 + (PAGES.length - 1) * STEP + 2) * 100)}svh`, zIndex: 7 }} aria-label={`Buku catatan ${person.nick}: keahlian dan karya`}>
      <div className="stick">
        <div className="bk-tilt">
          <div className="bk">
            <div className="bk-edge" aria-hidden="true" />
            {PAGES.map((p, i) => (
              <div className="pg" key={i} style={{ zIndex: PAGES.length - i }}>
                <div className="pg-f">{p}<div className="pg-cast" /><div className="pg-shade" /></div>
                <div className="pg-b" aria-hidden="true" />
              </div>
            ))}
            <div className="bk-spiral" aria-hidden="true" style={bg('book/spiral')} />
          </div>
        </div>
      </div>
    </section>
  )
}

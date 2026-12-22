import { useRef, useState } from 'react'
import { Stage, Box, Img, Swash, Pix, Pill, Bubble, Win95, MacWin, Frame } from '../components/Stage.jsx'
import CodeRunner, { HELLO, fileOf } from '../components/CodeRunner.jsx'
import LungScan from '../components/LungScan.jsx'
import { A, bg } from '../lib/assets.js'
import { dataset, informatics } from '../content/data.js'
import { floaty, gsap, isMobile, makeDraggable, playWhileVisible, scrollTimeline, SplitText, useGSAP } from '../lib/motion.js'

const ribuan = (n) => Math.round(n).toLocaleString('id-ID')

// Sisi informatika Olivia: pemandangan dibuka dari dalam jendela Win95 yang membesar sampai penuh.
export default function Work({ onGo }) {
  const root = useRef(null)
  const [lang, setLang] = useState('C')
  const [runs, setRuns] = useState(0)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const m = isMobile()
    const split = (sel) => SplitText.create(q(sel), { type: 'chars' }).chars
    const tl = scrollTimeline(root.current, 4.5)
    // jendela 1 muncul lalu membesar
    tl.fromTo(q('.wk-a'), { '--p': 0, scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: 'back.out(1.6)' }, 0)
      .to(q('.wk-a'), { '--p': 1, duration: 0.65, ease: 'power2.inOut' }, 0.3)
      .fromTo(q('.wk-a .cover'), { scale: 1.5 }, { scale: 1, duration: 1 }, 0)
      .from(q('.wk-a .swash'), { scale: 0, rotation: -50, duration: 0.25, ease: 'back.out(1.8)' }, 0.8)
      .from(split('.wk-a .pix'), { yPercent: -140, autoAlpha: 0, duration: 0.18, stagger: 0.018, ease: 'back.out(1.8)' }, 0.86)
      .from(q('.wk-w1'), { y: () => innerHeight * 0.9, rotation: -8, duration: 0.42, ease: 'power3.out' }, 0.78)
      .from(q('.wk-w2'), { y: () => innerHeight * 0.9, rotation: 8, duration: 0.42, ease: 'power3.out' }, 0.88)
      .from(q('.wk-a .pop'), { scale: 0, duration: 0.2, stagger: 0.035, ease: 'back.out(2.2)' }, 1.02)
      .to(q('.wk-a .cover'), { yPercent: -4, duration: 1.2 }, 1.05)
    // jendela 2 (padang) membesar dari kanan
    tl.fromTo(q('.wk-b'), { '--p': 0, scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.2, ease: 'back.out(1.6)' }, 1.85)
      .to(q('.wk-b'), { '--p': 1, duration: 0.6, ease: 'power2.inOut' }, 2.05)
      .fromTo(q('.wk-b .cover'), { scale: 1.5 }, { scale: 1, duration: 0.9 }, 1.85)
      .from(q('.wk-b .pframe'), { x: () => innerWidth * 0.6, rotation: 14, duration: 0.4, ease: 'power3.out' }, 2.48)
      .from(q('.wk-glass'), { y: () => -innerHeight * 0.8, duration: 0.42, ease: 'power3.out' }, 2.5)
      .from(q('.wk-b .wk-side'), { x: () => -innerWidth * 0.4, duration: 0.35, stagger: 0.07, ease: 'power3.out' }, 2.5)
      .from(q('.wk-b .swash'), { scale: 0, rotation: -50, duration: 0.24, ease: 'back.out(1.8)' }, 2.66)
      .from(split('.wk-b .pix'), { yPercent: 140, autoAlpha: 0, duration: 0.18, stagger: 0.016, ease: 'back.out(1.8)' }, 2.7)
      .from(q('.wk-b .pop'), { scale: 0, duration: 0.2, stagger: 0.04, ease: 'back.out(2.2)' }, 2.8)
    const n = { v: 0 }
    tl.to(n, { v: dataset.count, duration: 0.45, ease: 'power2.out', onUpdate: () => { q('.wk-num')[0].textContent = ribuan(n.v) } }, 2.62)
    playWhileVisible(root.current, floaty(q('.ico img'), 8, 4))
    if (!m) makeDraggable(q('.drag'))
  }, { scope: root })

  return (
    <section ref={root} className="world over work" id="work" style={{ height: '550svh', zIndex: 3 }} aria-label="Informatika: pemrograman dan computer vision">
      <div className="stick">
        <div className="reveal wk-a" style={{ '--l': '29%', '--t': '26%', '--rr': '29%', '--b': '30%' }}>
          <div className="reveal-in">
            <div className="cover" style={bg('y2k/meadow')} />
            <Stage>
              <h2 className="sr">What I Do: pemrograman, computer vision, dan UI/UX</h2>
              <Swash l="W-yellow" color="#fdff00" x={562} y={64} w={414} h={208} m={[48, 20, 148, 74]} />
              <Pix color="#fdff00" x={829} y={120} fs={160} mfs={48} m={[142, 38]} aria-hidden="true">HAT I DO</Pix>
              <div className="wk-w1 layer">
                <Win95 big title="Amanda Olivia_INFORMATICS.file" className="drag" x={130} y={306} w={640} h={568} m={[14, 112, 362, 268]}>
                  {informatics.map((f) => <section key={f.name}><h3>{f.name.toUpperCase()}</h3><p className="when">({f.when})</p><p>{f.text}</p></section>)}
                </Win95>
              </div>
              <div className="wk-w2 layer">
                <div className="drag layer-in">
                  <Img src="oliv/cut-antik" alt="Oliv duduk santai di atas jendela" className="wk-sit" x={1392} y={132} w={206} h={443} m={[282, 356, 74, 160]} />
                  <Win95 title={fileOf(lang)} x={921} y={520} w={800} h={378} m={[14, 452, 362, 218]}>
                    <CodeRunner lang={lang} onLang={(l) => { setLang(l); setRuns(0) }} onRun={() => setRuns((r) => r + 1)} />
                  </Win95>
                  <Box className="gpill" x={765} y={470} w={460} h={98} fs={50} mfs={21} m={[30, 418, 180, 40]}><img src={A('y2k/pill')} alt="" /><span>Programming</span></Box>
                </div>
              </div>
              <Bubble c="pink" tail="right" className="pop" x={980} y={300} w={380} h={118} fs={31} mfs={11} m={[112, 382, 164, 32]}><span key={`${lang}${runs}`} className="wk-say" aria-live="polite">{runs ? HELLO : 'coba tekan Run'}</span></Bubble>
              <Img src="y2k/select" className="ico pop" x={143} y={108} w={137} h={137} m={null} />
              <Img src="y2k/disc" className="ico pop" x={1590} y={100} w={120} h={120} m={[330, 62, 42, 42]} />
              <Img src="y2k/magnify" className="ico pop" x={1748} y={330} w={123} h={123} m={null} />
              <Img src="y2k/notepad-red" className="ico pop" x={800} y={330} w={117} h={121} m={[16, 56, 38, 39]} />
            </Stage>
          </div>
          <div className="reveal-frame" aria-hidden="true"><span>meadow.bmp</span></div>
        </div>

        <div className="reveal wk-b" style={{ '--l': '58%', '--t': '20%', '--rr': '8%', '--b': '34%' }}>
          <div className="reveal-in">
            <div className="cover" style={bg('y2k/field')} />
            <Stage>
              <Img src="desk/pic-table" className="wk-side rnd" x={108} y={108} w={272} h={272} m={null} />
              <Img src="y2k/pic-phone-2" className="wk-side rnd" x={108} y={413} w={272} h={272} m={null} />
              <MacWin glass className="wk-glass" x={414} y={108} w={765} h={539} m={[16, 26, 358, 236]}>
                <strong className="wk-num">{ribuan(dataset.count)}</strong>
                <p>{dataset.text}</p>
              </MacWin>
              <Frame x={1257} y={150} w={555} h={555} m={[142, 248, 232, 232, 3]}><LungScan /></Frame>
              <Pill as="button" c="orange" className="pop" x={1010} y={588} w={440} h={78} fs={43} mfs={19} m={[22, 436, 190, 36]} onClick={() => onGo('pneunet')}>Lihat PneuNet</Pill>
              <Img src="y2k/cursor" className="pop is-ghost" x={1410} y={640} w={38} h={64} m={[196, 456, 20, 34]} />
              <Swash l="C-green" color="#fdff00" x={440} y={676} w={186} h={226} m={[26, 506, 74, 92]} />
              <h2 className="sr">Computer Vision</h2>
              <Pix color="#fdff00" x={606} y={684} fs={128} mfs={46} m={[92, 508]} aria-hidden="true">OMPUTER</Pix>
              <Pix color="#fdff00" x={640} y={792} fs={128} mfs={46} m={[104, 552]} aria-hidden="true">VISION</Pix>
              <Win95 title="keywords.txt" className="wk-key drag" x={1130} y={742} w={660} h={150} m={[16, 610, 358, 74]}><p>{dataset.stack.join(', ').toUpperCase()}</p></Win95>
              <Img src="y2k/close" className="ico pop" x={53} y={640} w={104} h={100} m={[22, 270, 40, 39]} />
              <Img src="y2k/printer" className="ico pop" x={163} y={742} w={165} h={155} m={[38, 330, 74, 70]} />
            </Stage>
          </div>
          <div className="reveal-frame" aria-hidden="true"><span>rontgen_dada.bmp</span></div>
        </div>
      </div>
    </section>
  )
}

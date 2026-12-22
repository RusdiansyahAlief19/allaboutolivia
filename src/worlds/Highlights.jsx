import { useRef } from 'react'
import { Stage, Box, Img, Swash, Pix } from '../components/Stage.jsx'
import { A, bg } from '../lib/assets.js'
import { finePointer, floaty, gsap, playWhileVisible, scrollTimeline, SplitText, useGSAP, REDUCED } from '../lib/motion.js'

const ITEMS = [
  { go: 'pneunet', label: 'PneuNet', pic: 'y2k/pic-cam-3', x: 114, y: 141, m: [20, 96], d: 1.3 },
  { go: 'warung', label: 'Warung Madura', pic: 'y2k/pic-laptop-1', x: 876, y: 62, m: [146, 60], d: 0.7 },
  { go: 'films', label: 'Film Pendek', pic: 'y2k/pic-tv-1', x: 1604, y: 214, m: [274, 96], d: 1.5 },
  { go: 'work', label: 'C, C++, Java', pic: 'desk/pic-laptop-chair', x: 514, y: 700, m: [70, 500], d: 1.1 },
  { go: 'awards', label: 'OSN Informatika', pic: 'desk/pic-notebook', x: 1224, y: 693, m: [226, 500], d: 0.9 },
]

export default function Highlights({ onGo }) {
  const root = useRef(null)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const chars = SplitText.create(q('.pix'), { type: 'chars' }).chars
    const tl = scrollTimeline(root.current, 2.9)
    tl.fromTo(q('.reveal'), { '--p': 0, scale: 0.5, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.25, ease: 'back.out(1.6)' }, 0)
      .to(q('.reveal'), { '--p': 1, duration: 0.6, ease: 'power2.inOut' }, 0.25)
      .from(q('.swash'), { scale: 0, rotation: -60, duration: 0.25, stagger: 0.06, ease: 'back.out(1.8)' }, 0.72)
      .from(chars, { scale: 0, autoAlpha: 0, duration: 0.14, stagger: { each: 0.014, from: 'random' }, ease: 'back.out(2)' }, 0.8)
      .from(q('.hl-i'), { scale: 0, z: -900, rotation: () => gsap.utils.random(-90, 90), duration: 0.35, stagger: 0.05, ease: 'back.out(1.5)' }, 0.85)
      .from(q('.hl-px'), { scale: 0, duration: 0.2, stagger: 0.05, ease: 'back.out(2)' }, 1.05)
      .to(q('.hl-t'), { scale: 1.12, duration: 1.4 }, 1.4)
    playWhileVisible(root.current, [
      ...floaty(q('.hl-i i'), 10, 2),
      gsap.to(q('.hl-arrow'), { x: 26, duration: 0.5, ease: 'steps(3)', yoyo: true, repeat: -1 }),
      gsap.to(q('.hl-spark'), { rotation: 90, scale: 0.7, duration: 0.8, ease: 'steps(4)', yoyo: true, repeat: -1 }),
      gsap.to(q('.hl-heart'), { y: -24, duration: 1.1, ease: 'steps(6)', yoyo: true, repeat: -1 }),
    ])
    if (finePointer() && !REDUCED) {
      const mv = ITEMS.map((it, i) => ({ d: it.d, x: gsap.quickTo(q('.hl-p')[i], 'x', { duration: 0.9, ease: 'power3' }), y: gsap.quickTo(q('.hl-p')[i], 'y', { duration: 0.9, ease: 'power3' }) }))
      const f = (e) => mv.forEach((o) => { o.x((e.clientX / innerWidth - 0.5) * -70 * o.d); o.y((e.clientY / innerHeight - 0.5) * -50 * o.d) })
      root.current.addEventListener('pointermove', f)
    }
  }, { scope: root })
  return (
    <section ref={root} className="world over hl" style={{ height: '390svh', zIndex: 4 }} aria-label="Sorotan proyek">
      <div className="stick">
        <div className="reveal" style={{ '--l': '32%', '--t': '44%', '--rr': '32%', '--b': '14%' }}>
          <div className="reveal-in">
            <div className="cover" style={bg('y2k/black')} />
            <Stage className="hl-stage">
              <h2 className="sr">Project Highlights</h2>
              <div className="hl-t layer">
                <Swash l="P-pink" color="#ff3efe" x={193} y={424} w={257} h={207} m={[42, 232, 104, 84]} />
                <Pix color="#ff3efe" x={425} y={450} fs={160} mfs={58} m={[132, 252]} aria-hidden="true">ROJECT</Pix>
                <Swash l="H-pink" color="#ff3efe" x={818} y={426} w={354} h={210} m={[22, 346, 128, 76]} />
                <Pix color="#ff3efe" x={1130} y={450} fs={160} mfs={58} m={[130, 360]} aria-hidden="true">IGHLIGHTS</Pix>
              </div>
              {ITEMS.map((i) => (
                <div className="hl-p layer" key={i.go}>
                  <Box as="button" className="hl-i" x={i.x} y={i.y} w={157} m={[i.m[0], i.m[1], 98]} onClick={() => onGo(i.go)}>
                    <i><img src={A(i.pic)} alt="" draggable="false" /></i><span>{i.label}</span>
                  </Box>
                </div>
              ))}
              <Img src="y2k/hearts" className="hl-px hl-heart" x={20} y={700} w={190} h={190} m={[10, 440, 64, 64]} />
              <Img src="y2k/sparkles" className="hl-px hl-spark" x={1345} y={20} w={190} h={190} m={[26, 620, 60, 60]} />
              <Img src="y2k/arrow" className="hl-px hl-arrow" x={1746} y={790} w={51} h={92} m={[342, 460, 20, 36]} />
            </Stage>
          </div>
          <div className="reveal-frame" aria-hidden="true"><span>project_highlights.exe</span></div>
        </div>
      </div>
    </section>
  )
}

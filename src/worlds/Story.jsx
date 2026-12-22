import { useRef } from 'react'
import { Stage, Box, Img, Swash, Pix, Pill, MacWin } from '../components/Stage.jsx'
import { A, bg } from '../lib/assets.js'
import { education, interests, story } from '../content/data.js'
import { gsap, SplitText, useGSAP, REDUCED, floaty, playWhileVisible, makeDraggable } from '../lib/motion.js'

const WORDS = [[1020, 556, 24, 156], [1402, 560, 212, 152], [1030, 648, 30, 200], [1366, 660, 196, 208], [1090, 742, 22, 248], [1400, 752, 214, 250]]

export default function Story() {
  const root = useRef(null)
  useGSAP(() => {
    if (REDUCED) return
    const t = (trigger, start = 'top 62%') => ({ scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' } })
    const a = root.current.querySelector('.st-me')
    const pix = SplitText.create(a.querySelectorAll('.pix'), { type: 'chars' })
    gsap.timeline(t(a))
      .from('.st-photo', { yPercent: 60, rotation: -9, autoAlpha: 0, duration: 0.9, ease: 'power3.out' })
      .from('.st-me .swash', { scale: 0, rotation: -40, duration: 0.6, ease: 'back.out(1.8)' }, 0.2)
      .from(pix.chars, { yPercent: -90, autoAlpha: 0, duration: 0.45, stagger: 0.035, ease: 'back.out(2)' }, 0.35)
      .from('.st-bar', { xPercent: 110, autoAlpha: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out' }, 0.35)
      .from('.st-tag', { scale: 0, duration: 0.5, stagger: 0.12, ease: 'back.out(2.6)' }, 0.8)
    const b = root.current.querySelector('.st-edu')
    const pix2 = SplitText.create(b.querySelectorAll('.pix'), { type: 'chars' })
    gsap.timeline(t(b))
      .from('.st-edu .swash', { scale: 0, rotation: -40, duration: 0.6, stagger: 0.12, ease: 'back.out(1.8)' })
      .from(pix2.chars, { yPercent: -90, autoAlpha: 0, duration: 0.4, stagger: 0.022, ease: 'back.out(2)' }, 0.15)
      .from('.st-edu .mac', { scale: 0.2, autoAlpha: 0, transformOrigin: '50% 100%', duration: 0.7, stagger: 0.14, ease: 'back.out(1.3)' }, 0.2)
      .from('.st-row', { x: -40, autoAlpha: 0, duration: 0.5, stagger: 0.12, ease: 'power3.out' }, 0.7)
      .from('.st-word', { scale: 0, autoAlpha: 0, duration: 0.45, stagger: 0.06, ease: 'back.out(2.4)' }, 0.7)
      .from('.st-hand', { x: 120, y: 90, autoAlpha: 0, duration: 0.8, ease: 'power3.out' }, 0.9)
    playWhileVisible(b, floaty(b.querySelectorAll('.st-word i'), 7, 1.5))
    playWhileVisible(a, floaty(a.querySelectorAll('.st-tag span'), 6, 4))
    makeDraggable(b.querySelectorAll('.st-word'))
  }, { scope: root })

  return (
    <div ref={root} className="world story" style={{ zIndex: 2 }}>
      <section className="screen st-me" id="story" style={bg('y2k/dots')} aria-label="Cerita Olivia">
        <Stage>
          <h2 className="sr">My Story</h2>
          <Swash l="M-red" color="#ed1c24" x={908} y={108} w={347} h={208} m={[92, 14, 97, 58]} />
          <Pix color="#ed1c24" x={1190} y={156} fs={160} mfs={46} m={[172, 26]} aria-hidden="true">Y STORY</Pix>
          <Box x={52} y={46} w={690} h={1034} m={[82, 82, 226, 300]} className="st-photo img-bottom to-bottom"><img src={A_lirik} alt="Amanda Olivia Safitri, memakai hijab hitam dan jaket denim, melirik ke atas" decoding="async" /></Box>
          <Pill c="pink" className="st-tag" x={92} y={400} w={196} h={86} r={-7} fs={43} mfs={18} m={[34, 168, 84, 34, -7]}>Amanda</Pill>
          <Pill c="yellow" className="st-tag is-oliv" x={520} y={556} w={280} h={116} r={8} fs={76} mfs={29} m={[256, 204, 112, 46, 8]}>OLIVIA</Pill>
          <Pill c="blue" className="st-tag" x={120} y={760} w={196} h={86} r={5} fs={43} mfs={18} m={[42, 306, 86, 34, 5]}>Safitri</Pill>
          {story.map((s, i) => (
            <Box key={s} as="p" className="st-bar pill-green" x={808} y={[352, 536, 720][i]} w={1004} h={164} fs={34} mfs={14.5} m={[18, [392, 496, 588][i], 354, [96, 84, 98][i]]}>{s}</Box>
          ))}
        </Stage>
      </section>

      <section className="st-edu" id="edu" aria-label="Pendidikan dan minat">
       <div className="stick" style={bg('y2k/dots')}>
        <Stage>
          <h2 className="sr">Creative Foundations: pendidikan dan minat</h2>
          <Swash l="C-blue" color="#1700d1" x={222} y={114} w={171} h={208} m={[34, 18, 58, 70]} />
          <Pix color="#1700d1" x={363} y={130} fs={160} mfs={44} m={[84, 26]} aria-hidden="true">REATIVE</Pix>
          <Swash l="F-blue" color="#1700d1" x={832} y={108} w={294} h={208} m={[96, 62, 84, 60]} />
          <Pix color="#1700d1" x={1051} y={126} fs={160} mfs={44} m={[160, 72]} aria-hidden="true">OUNDATIONS</Pix>
          <MacWin glass x={171} y={381} w={765} h={500} m={[16, 142, 358, 226]}>
            {education.map((e, i) => (
              <div className="st-row" key={e.name}>
                <img src={A_tool[i]} alt="" />
                <div><b className="pill pill-yellow"><span>{e.name}</span></b><p>{e.note}<br />{e.when}</p></div>
              </div>
            ))}
          </MacWin>
          <MacWin glass x={984} y={381} w={765} h={500} m={[16, 392, 358, 268]} />
          <Pill c="pink" x={1152} y={468} w={433} h={70} fs={43} mfs={20} m={[94, 442, 202, 34]}>Minat & Fokus</Pill>
          {interests.map((s, i) => (
            <Box key={s} className="st-word" x={WORDS[i][0]} y={WORDS[i][1]} fs={33} mfs={15} m={[WORDS[i][2], 334 + WORDS[i][3]]}><i>{s}</i></Box>
          ))}
          <Img src="y2k/hand" className="st-hand" x={1548} y={504} w={56} h={74} m={[278, 460, 26, 34]} />
          <Img src="y2k/ibeam" className="blink" x={1002} y={556} w={12} h={42} m={null} />
          <Img src="y2k/pencil" x={1772} y={300} w={96} h={96} r={8} m={null} />
          <Img src="y2k/notepad-cyan" x={1776} y={760} w={96} h={99} r={8} m={null} />
          <Img src="y2k/bucket" x={54} y={850} w={96} h={96} r={-8} m={null} />
          <Img src="y2k/font" x={60} y={330} w={92} h={92} r={-6} m={null} />
        </Stage>
       </div>
      </section>
    </div>
  )
}
const A_lirik = A('oliv/sticker-lirik')
const A_tool = [A('y2k/pencil'), A('y2k/bucket')]

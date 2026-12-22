import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { Draggable } from 'gsap/Draggable'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger, SplitText, Draggable, useGSAP)
ScrollTrigger.config({ ignoreMobileResize: true })

export { gsap, ScrollTrigger, SplitText, Draggable, useGSAP }

export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches
export const MOBILE_Q = '(max-width: 820px), (max-aspect-ratio: 1/1)'
export const isMobile = () => matchMedia(MOBILE_Q).matches
// 1 satuan panggung dalam piksel (lihat --u di base.css)
export const unit = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--u')) || 1
export const finePointer = () => matchMedia('(hover: hover) and (pointer: fine)').matches

let lenis = null
// Lenis digerakkan ticker GSAP supaya scroll dan animasi tidak pernah beda satu frame.
export function startSmoothScroll() {
  if (REDUCED) return () => {}
  lenis = new Lenis({ autoRaf: false, lerp: 0.1 })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick, false, true)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis.destroy()
    lenis = null
  }
}
export const lockScroll = (on) => {
  if (lenis) lenis[on ? 'stop' : 'start']()
  document.documentElement.classList.toggle('is-locked', on)
}
export function jumpTo(y) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
  else window.scrollTo(0, y)
  ScrollTrigger.update()
  // selesaikan sisa gerakan scrub supaya halaman tujuan langsung pada posisinya
  ScrollTrigger.getAll().forEach((s) => {
    const t = s.getTween?.()
    if (typeof t?.progress === 'function') t.progress(1)
  })
}

// Timeline yang diputar oleh scroll. 1 satuan waktu = 1 layar scroll.
export const scrollTimeline = (trigger, screens, extra = {}) => {
  const tl = gsap.timeline({
    defaults: { ease: 'none', duration: 1 },
    scrollTrigger: { trigger, start: 'top top', end: 'bottom bottom', scrub: REDUCED ? true : 0.5, ...extra },
  })
  tl.set({}, {}, screens)
  return tl
}

// Gerakan yang berulang terus hanya hidup saat bagiannya terlihat.
export function playWhileVisible(trigger, anims) {
  const list = [].concat(anims)
  list.forEach((a) => a.pause())
  if (REDUCED) return
  ScrollTrigger.create({
    trigger,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (s) => list.forEach((a) => (s.isActive ? a.resume() : a.pause())),
  })
}

export const floaty = (targets, y = 14, r = 3) =>
  gsap.utils.toArray(targets).map((el, i) =>
    gsap.to(el, { y: i % 2 ? y : -y, rotation: i % 2 ? r : -r, duration: 2.2 + (i % 5) * 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
  )

export function makeDraggable(targets) {
  if (!finePointer()) return []
  return Draggable.create(targets, {
    type: 'x,y',
    zIndexBoost: true,
    onPress() { gsap.to(this.target, { scale: 1.04, duration: 0.2 }) },
    onRelease() { gsap.to(this.target, { scale: 1, duration: 0.5, ease: 'elastic.out(1, .5)' }) },
  })
}

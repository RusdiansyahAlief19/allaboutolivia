import { gsap, REDUCED } from './motion.js'

// Tirai piksel: menutup layar kotak demi kotak, pindah halaman, lalu membuka lagi.
const COLORS = ['#f748a4', '#0cd828', '#1700d1', '#fdff00', '#ff3efe']
let n = 0
export function pixelWipe(canvas, middle) {
  if (REDUCED) { middle(); return }
  const c = canvas.getContext('2d')
  const cols = innerWidth > innerHeight ? 20 : 10
  const size = Math.ceil(innerWidth / cols)
  const rows = Math.ceil(innerHeight / size)
  canvas.width = cols
  canvas.height = rows
  canvas.style.height = `${rows * size}px`
  canvas.style.width = `${cols * size}px`
  const order = gsap.utils.shuffle(Array.from({ length: cols * rows }, (_, i) => i))
  const rank = []
  order.forEach((cell, i) => (rank[cell] = i / order.length))
  const s = { a: 0, b: 0 }
  const color = COLORS[n++ % COLORS.length]
  const draw = () => {
    c.clearRect(0, 0, cols, rows)
    c.fillStyle = color
    for (let i = 0; i < rank.length; i++) if (rank[i] < s.a && rank[i] >= s.b) c.fillRect(i % cols, Math.floor(i / cols), 1, 1)
  }
  canvas.style.display = 'block'
  gsap.timeline({ onUpdate: draw, onComplete: () => { canvas.style.display = 'none' } })
    .to(s, { a: 1, duration: 0.32, ease: 'none' })
    .add(() => { draw(); middle() })
    .to(s, { b: 1.001, duration: 0.42, ease: 'none' }, '+=0.12')
}

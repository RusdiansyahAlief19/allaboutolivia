import { T, loadImage } from './textures.js'
import { person } from '../content/data.js'

// Jendela Paint dari template, digambar ulang sebagai canvas yang benar-benar bisa dipakai menggambar.
export const W = 1280
export const H = 950
export const DOC = { x: 132, y: 94, w: 1096, h: 668 }
const S = 2 // 1 piksel template = 2 piksel canvas

const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h })

export class PaintScreen {
  constructor() {
    this.canvas = canvas(W, H)
    this.ctx = this.canvas.getContext('2d')
    this.frame = canvas(W, H)
    this.fctx = this.frame.getContext('2d', { willReadFrequently: true })
    this.ink = canvas(DOC.w, DOC.h)
    this.ictx = this.ink.getContext('2d')
    this.art = canvas(DOC.w, DOC.h)
    this.color = '#ff3efe'
    this.tool = 'brush'
    this.paper = null
    this.reveal = 0 // 0..1 nama digambar
    this.fade = 1 // 1..0 nama dihapus saat kamera masuk ke layar
    this.ants = 0
    this.pointer = null
    this.dirty = true
  }

  async load() {
    const [paint, dots, a, i, cursor] = await Promise.all([T.paint, T.dots, T.letterA, T.letterI, T.cursor].map(loadImage))
    await document.fonts.load('200px VT323', 'OLIVIA')
    Object.assign(this, { dots, cursor })
    this.drawFrame(paint)
    this.drawArt(a, i)
    this.dirty = true
  }

  drawFrame(im) {
    const c = this.fctx
    c.imageSmoothingEnabled = false
    const L = 66, R = 26, Tp = 47, B = 94, iw = 426, ih = 400
    const put = (sx, sy, sw, sh, dx, dy, dw = sw * S, dh = sh * S) => c.drawImage(im, sx, sy, sw, sh, dx, dy, dw, dh)
    // sisi yang diulang
    put(330, 0, 1, Tp, L * S, 0, W - (L + R) * S, Tp * S)
    for (let y = Tp * S; y < H - B * S; y += 2 * S) {
      put(0, 270, L, 2, 0, y)
      put(iw - R, 250, R, 2, W - R * S, y)
    }
    put(330, ih - B, 1, B, L * S, H - B * S, W - (L + R) * S, B * S)
    for (let x = 190 * S; x < W - 40 * S; x += 2 * S) put(300, ih - B, 2, 17, x, H - B * S)
    // sudut dan sisi asli
    put(0, 0, 330, Tp, 0, 0)
    put(330, 0, iw - 330, Tp, W - (iw - 330) * S, 0)
    put(0, Tp, L, 200, 0, Tp * S)
    put(0, 300, L, 6, 0, H - B * S - 6 * S)
    put(iw - R, Tp, R, 120, W - R * S, Tp * S)
    put(iw - R, 285, R, 21, W - R * S, H - B * S - 21 * S)
    put(0, ih - B, 290, B, 0, H - B * S)
    put(384, ih - B, iw - 384, B, W - (iw - 384) * S, H - B * S)
    c.fillStyle = '#000080'
    c.fillRect(48, 10, 860, 34)
    c.fillStyle = '#fff'
    c.font = '34px VT323'
    c.textBaseline = 'middle'
    c.fillText(person.file, 52, 28)
    c.clearRect(DOC.x, DOC.y, DOC.w, DOC.h)
  }

  drawArt(imA, imI) {
    const c = this.art.getContext('2d')
    const text = (s, x, y, size, color, heavy = 0.028) => {
      c.font = `${size}px VT323`
      c.textBaseline = 'alphabetic'
      c.fillStyle = c.strokeStyle = color
      c.lineWidth = size * heavy
      c.lineJoin = 'miter'
      c.fillText(s, x, y)
      c.strokeText(s, x, y)
      return x + c.measureText(s).width
    }
    c.imageSmoothingEnabled = false
    // baris 1: Amanda
    c.drawImage(imA, 62, 34, 232, 156)
    text('MANDA', 288, 176, 176, '#ff8dfe')
    // baris 2: OLIVIA, paling besar
    const y = 484, big = 368
    text('OL', 80, y, big, '#0083ff', 0.034)
    c.drawImage(imI, 368, 202, 206, 287)
    text('V', 574, y, big, '#ffa076', 0.034)
    text('I', 721, y, big, '#ff3efe', 0.034)
    text('A', 868, y, big, '#0083ff', 0.034)
    // baris 3
    text('SAFITRI', 338, 630, 150, '#ed1c24')
    this.sel = { x: 60, y: 206, w: 976, h: 300 }
  }

  // --- alat ---
  toolAt(x, y) {
    if (x < 14 || x > 116 || y < 90 || y > 484) return null
    const col = x < 66 ? 0 : 1
    const row = Math.floor((y - 88) / 50)
    return [['select', 'select'], ['eraser', 'bucket'], ['dropper', 'dropper'], ['pencil', 'brush'], ['spray', 'spray']][row]?.[col] ?? null
  }
  press(x, y) {
    const inDoc = x >= DOC.x && x <= DOC.x + DOC.w && y >= DOC.y && y <= DOC.y + DOC.h
    this.pointer = { x, y }
    if (inDoc) {
      const p = { x: x - DOC.x, y: y - DOC.y }
      if (this.tool === 'bucket') this.paper = this.color
      else { this.last = p; this.stroke(p) }
      this.dirty = true
      return 'draw'
    }
    const tool = this.toolAt(x, y)
    if (tool) {
      if (tool !== 'select' && tool !== 'dropper') this.tool = tool
      this.dirty = true
      return 'tool'
    }
    // palet warna di bawah
    const py = y - (H - 188) + (400 - 94) * S
    if (py > 656 && py < 728 && x > 70 && x < 520) {
      const d = this.fctx.getImageData(Math.floor((x - 72) / 32) * 32 + 86, H - 188 + (py < 692 ? 676 : 708) - 612, 1, 1).data
      this.pick(`rgb(${d[0]},${d[1]},${d[2]})`)
      return 'color'
    }
    if (x > W - 56 && y < 50) { this.clear(); return 'clear' }
    return null
  }
  pick(color) {
    this.color = color
    if (this.tool === 'eraser') this.tool = 'brush'
    this.dirty = true
  }
  clear() {
    this.ictx.clearRect(0, 0, DOC.w, DOC.h)
    this.paper = null
    this.dirty = true
  }
  move(x, y) {
    this.pointer = { x, y }
    if (this.last) this.stroke({ x: x - DOC.x, y: y - DOC.y })
    this.dirty = true
  }
  release() { this.last = null }
  stroke(p) {
    const c = this.ictx
    const q = this.last || p
    const size = { pencil: 8, brush: 20, eraser: 52, spray: 8 }[this.tool] ?? 20
    const n = Math.max(1, Math.ceil(Math.hypot(p.x - q.x, p.y - q.y) / 4))
    c.fillStyle = this.color
    for (let k = 0; k <= n; k++) {
      const x = q.x + ((p.x - q.x) * k) / n
      const y = q.y + ((p.y - q.y) * k) / n
      if (this.tool === 'spray') {
        for (let j = 0; j < 3; j++) {
          const a = Math.random() * 6.28, r = Math.random() * 34
          c.fillRect(Math.round((x + Math.cos(a) * r) / 4) * 4, Math.round((y + Math.sin(a) * r) / 4) * 4, 4, 4)
        }
      } else {
        const g = 4
        const X = Math.round((x - size / 2) / g) * g, Y = Math.round((y - size / 2) / g) * g
        if (this.tool === 'eraser') c.clearRect(X, Y, size, size)
        else {
          c.fillRect(X + g, Y, size - 2 * g, size)
          c.fillRect(X, Y + g, size, size - 2 * g)
        }
      }
    }
    this.last = p
  }

  draw() {
    if (!this.dirty || !this.dots) return false
    this.dirty = false
    const c = this.ctx
    c.save()
    c.drawImage(this.dots, 0, 0, this.dots.width, this.dots.width * (DOC.h / DOC.w), DOC.x, DOC.y, DOC.w, DOC.h)
    if (this.paper) { c.globalAlpha = 0.9; c.fillStyle = this.paper; c.fillRect(DOC.x, DOC.y, DOC.w, DOC.h); c.globalAlpha = 1 }
    c.beginPath()
    c.rect(DOC.x, DOC.y, DOC.w, DOC.h)
    c.clip()
    c.globalAlpha = this.fade
    if (this.reveal > 0) {
      // nama muncul seperti sedang digambar, baris demi baris
      const rows = [[0, 200], [200, 312], [512, 156]]
      rows.forEach(([y, h], i) => {
        const t = Math.min(1, Math.max(0, this.reveal * 3 - i))
        const w = Math.round((t * DOC.w) / 8) * 8
        if (w > 0) c.drawImage(this.art, 0, y, w, h, DOC.x, DOC.y + y, w, h)
        if (t > 0 && t < 1) c.drawImage(this.cursor, DOC.x + w - 6, DOC.y + y + h * (0.45 + 0.3 * Math.sin(t * 40)), 44, 75)
      })
    }
    c.drawImage(this.ink, DOC.x, DOC.y)
    if (this.reveal >= 1) {
      const s = this.sel
      c.lineWidth = 4
      c.strokeStyle = '#fff'
      c.strokeRect(DOC.x + s.x, DOC.y + s.y, s.w, s.h)
      c.strokeStyle = '#111'
      c.setLineDash([16, 12])
      c.lineDashOffset = -this.ants
      c.strokeRect(DOC.x + s.x, DOC.y + s.y, s.w, s.h)
      c.setLineDash([])
      c.fillStyle = '#1700d1'
      for (const [hx, hy] of [[0, 0], [0.5, 0], [1, 0], [0, 0.5], [1, 0.5], [0, 1], [0.5, 1], [1, 1]]) c.fillRect(DOC.x + s.x + s.w * hx - 7, DOC.y + s.y + s.h * hy - 7, 14, 14)
    }
    c.restore()
    c.drawImage(this.frame, 0, 0)
    // warna aktif dan alat aktif
    const oy = H - 188
    c.fillStyle = this.color
    c.fillRect(22, oy + 66, 20, 20)
    const pos = { eraser: [0, 1], bucket: [1, 1], pencil: [0, 3], brush: [1, 3], spray: [0, 4] }[this.tool]
    if (pos) { c.strokeStyle = '#ff3efe'; c.lineWidth = 4; c.strokeRect(18 + pos[0] * 50, 88 + pos[1] * 50 - 2, 46, 48) }
    const p = this.pointer
    if (p && p.x > 0 && p.x < W && p.y > 0 && p.y < H) { c.imageSmoothingEnabled = false; c.drawImage(this.cursor, p.x - 2, p.y - 2, 40, 68) }
    return true
  }
}

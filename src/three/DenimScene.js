import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { makeCutout, loadTexture } from './cutout.js'
import { T } from '../lib/textures.js'
import { REDUCED } from '../lib/motion.js'

// Bintang-bintang denim dari template scrapbook sebagai benda 3D yang bisa disentil dan dilempar.
// [nama, x, y, ukuran, putar] dalam koordinat panggung 1920 x 1080, lalu versi HP 390 x 760.
const SET = [
  ['compass', 1655, 770, 440, 24, 312, 560, 170],
  ['compass', 274, 380, 314, -3, 58, 190, 120],
  ['star-pink', 1068, 92, 130, -15, 200, 70, 60],
  ['star-pink', 1790, 405, 145, 11, 350, 250, 62],
  ['star-pink', 800, 975, 100, -11, 120, 640, 48],
  ['star-pink', 108, 695, 100, 18, 36, 470, 48],
  ['asterisk', 1560, 215, 250, 0, 330, 120, 104],
  ['asterisk', 330, 860, 210, 14, 70, 580, 96],
  ['star-rose', 640, 110, 120, -17, 110, 130, 54],
  ['star-rose', 1290, 965, 120, 17, 220, 655, 52],
  ['stars-double', 1420, 890, 150, 0, 268, 90, 0],
]

export class DenimScene {
  constructor(el) {
    this.el = el
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true }))
    r.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    this.scene = new THREE.Scene()
    this.scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.85
    const key = new THREE.DirectionalLight(0xffffff, 2.1)
    key.position.set(-5, 8, 9)
    this.scene.add(key)
    this.camera = new THREE.PerspectiveCamera(26, 1, 1, 6000)
    this.pointer = new THREE.Vector2(9999, 9999)
    this.world = new THREE.Vector3(9999, 9999, 0)
    this.items = SET.map(([n, x, y, s, r0, mx, my, ms], i) => {
      const mesh = makeCutout(n, loadTexture(T[n]), { depth: 0.09, bevel: 0.022, side: 0xb8bfd0 })
      mesh.userData = { d: [x, y, s], m: [mx, my, ms], rz: THREE.MathUtils.degToRad(-r0), p: new THREE.Vector3(), v: new THREE.Vector3(), spin: 0, vs: 0, i }
      this.scene.add(mesh)
      return mesh
    })
    this.enter = 1
    this.bind()
  }
  bind() {
    const ray = new THREE.Raycaster()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const at = (e) => {
      const b = this.el.getBoundingClientRect()
      const q = new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
      ray.setFromCamera(q, this.camera)
      ray.ray.intersectPlane(plane, this.world)
      return ray
    }
    this.el.addEventListener('pointermove', (e) => {
      const r = at(e)
      if (this.held) {
        const d = this.held.userData
        const nx = this.world.x + this.grab.x, ny = this.world.y + this.grab.y
        d.v.set((nx - d.p.x) * 14, (ny - d.p.y) * 14, 0)
        d.p.x = nx
        d.p.y = ny
        return
      }
      if (e.pointerType !== 'touch') this.el.style.cursor = r.intersectObjects(this.items)[0] ? 'grab' : ''
    })
    this.el.addEventListener('pointerdown', (e) => {
      const h = at(e).intersectObjects(this.items)[0]
      if (!h) return
      this.held = h.object
      const d = h.object.userData
      this.grab = d.p.clone().sub(this.world)
      d.vs += 14
      this.el.setPointerCapture(e.pointerId)
      this.el.style.cursor = 'grabbing'
    })
    const up = () => {
      if (this.held) this.held.userData.vs += this.held.userData.v.length() * 0.006
      this.held = null
      this.el.style.cursor = ''
    }
    this.el.addEventListener('pointerup', up)
    this.el.addEventListener('pointercancel', up)
    this.el.addEventListener('pointerleave', () => this.world.set(9999, 9999, 0))
  }
  resize(w, h, u, mobile) {
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    this.camera.position.z = h / 2 / Math.tan(THREE.MathUtils.degToRad(13))
    this.camera.updateProjectionMatrix()
    this.k = u
    const [sw, sh] = mobile ? [390, 760] : [1920, 1080]
    for (const m of this.items) {
      const d = m.userData
      const [x, y, s] = mobile ? d.m : d.d
      d.home = new THREE.Vector3((x - sw / 2) * u, (sh / 2 - y) * u, 0)
      d.s = s * u
      m.visible = s > 0
      d.p.copy(d.home)
    }
  }
  frame(t, dt) {
    if (!this.k) return
    dt = Math.min(dt, 0.033)
    for (const m of this.items) {
      const d = m.userData
      const f = REDUCED ? 0 : 1
      const off = this.enter * (900 + d.i * 130) * this.k
      const hx = d.home.x + Math.sin(t * 0.6 + d.i * 2) * 7 * this.k * f
      const hy = d.home.y + Math.cos(t * 0.75 + d.i) * 9 * this.k * f + off
      if (this.held !== m) {
        const ax = (hx - d.p.x) * 55 - d.v.x * 6.5, ay = (hy - d.p.y) * 55 - d.v.y * 6.5
        d.v.x += ax * dt
        d.v.y += ay * dt
        // kursor mendorong bintang yang dilewati
        const dx = d.p.x - this.world.x, dy = d.p.y - this.world.y, q = Math.hypot(dx, dy), R = d.s * 0.62
        if (q < R && q > 0.01) { const g = ((R - q) / R) * 5200 * dt; d.v.x += (dx / q) * g; d.v.y += (dy / q) * g; d.vs += (dx > 0 ? 1 : -1) * dt * 9 }
        d.p.x += d.v.x * dt
        d.p.y += d.v.y * dt
      }
      d.vs += (-Math.sin(d.spin) * 16 - d.vs * 2.6) * dt
      d.spin += d.vs * dt
      m.position.set(d.p.x, d.p.y, this.held === m ? 60 * this.k : 0)
      m.scale.setScalar(d.s)
      m.rotation.set(-d.v.y * 0.0004 + Math.sin(t * 0.5 + d.i) * 0.14 * f, d.spin + Math.cos(t * 0.4 + d.i * 1.7) * 0.24 * f, d.rz + Math.sin(t * 0.35 + d.i) * 0.06 * f)
    }
    this.renderer.render(this.scene, this.camera)
  }
  dispose() { this.renderer.dispose() }
}

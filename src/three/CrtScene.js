import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { makeCutout, loadTexture } from './cutout.js'
import { PaintScreen, W as PW, H as PH, DOC } from '../lib/paint.js'
import { T } from '../lib/textures.js'
import { gsap, REDUCED } from '../lib/motion.js'

// Monitor CRT dari template, dibuat ulang jadi benda 3D.
// Bagian depannya memakai foto monitor aslinya, sisanya geometri sungguhan.
const PX = 150.5 // piksel foto per satuan dunia, lebar monitor = 10
const px = (x, y) => [(x - 752) / PX, (757 - y) / PX]
const stage = (x, y) => px(((x - 456) * 1505) / 1007, ((y - 32) * 1515) / 1014)
export const SMILEYS = ['#ed1c24', '#ff4f00', '#fdff00', '#0cd828', '#00e5ee', '#1700d1', '#ff3efe']
const lerp = (a, b, t) => a + (b - a) * t
const ease = (t) => t * t * (3 - 2 * t)

const roundRect = (Cls, pts, r) => {
  // pts: TL, TR, BR, BL
  const s = new Cls()
  const n = pts.length
  for (let i = 0; i < n; i++) {
    const p0 = new THREE.Vector2(...pts[(i + n - 1) % n]), p = new THREE.Vector2(...pts[i]), p1 = new THREE.Vector2(...pts[(i + 1) % n])
    const a = p.clone().add(p0.sub(p).setLength(r)), b = p.clone().add(p1.sub(p).setLength(r))
    if (i === 0) s.moveTo(a.x, a.y); else s.lineTo(a.x, a.y)
    s.quadraticCurveTo(p.x, p.y, b.x, b.y)
  }
  s.closePath()
  return s
}

function hullGeometry() {
  const N = 64
  const rings = [[-0.95, 9.5, 7.75, 0.95, 0.5], [-1.9, 9.1, 7.4, 0.95, 0.7], [-2.6, 8.2, 6.7, 0.85, 0.9], [-5.2, 6.2, 5.2, 0.6, 0.9], [-5.9, 5.7, 4.7, 0.6, 0.8], [-6.0, 5.3, 4.3, 0.6, 0.7]]
  const pos = [], idx = []
  rings.forEach(([z, w, h, cy, r]) => {
    const hw = w / 2 - r, hh = h / 2 - r
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2
      const cx = Math.cos(a), sy = Math.sin(a)
      const k = 1 / Math.max(Math.abs(cx) / (hw + r), Math.abs(sy) / (hh + r))
      const X = cx * k, Y = sy * k
      const ix = Math.max(-hw, Math.min(hw, X)), iy = Math.max(-hh, Math.min(hh, Y))
      const d = Math.hypot(X - ix, Y - iy) || 1
      const f = d > r ? r / d : 1
      pos.push(ix + (X - ix) * f, cy + iy + (Y - iy) * f, z)
    }
  })
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < N; i++) {
    const a = j * N + i, b = j * N + ((i + 1) % N), c = a + N, d = b + N
    idx.push(a, c, b, b, c, d)
  }
  const last = (rings.length - 1) * N
  pos.push(0, 0.6, -6)
  for (let i = 0; i < N; i++) idx.push(last + i, pos.length / 3 - 1, last + ((i + 1) % N))
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setIndex(idx)
  g.computeVertexNormals()
  return g
}

function sparkleGeometry() {
  const s = new THREE.Shape()
  s.moveTo(0, 1)
  s.quadraticCurveTo(0.17, 0.17, 1, 0)
  s.quadraticCurveTo(0.17, -0.17, 0, -1)
  s.quadraticCurveTo(-0.17, -0.17, -1, 0)
  s.quadraticCurveTo(-0.17, 0.17, 0, 1)
  return new THREE.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.07, bevelOffset: -0.07, bevelSegments: 6, curveSegments: 14 })
}
function gemGeometry() {
  const g = new THREE.LatheGeometry([[0, -0.75], [1, 0.1], [0.55, 0.45], [0, 0.45]].map(([x, y]) => new THREE.Vector2(x, y)), 10).toNonIndexed()
  g.rotateX(Math.PI / 2)
  g.computeVertexNormals()
  return g
}

export class CrtScene {
  constructor(el, { onAnchor, onInteract } = {}) {
    this.el = el
    this.onAnchor = onAnchor
    this.onInteract = onInteract
    this.progress = 0
    this.paint = new PaintScreen()
    this.view = { rx: 0, ry: 0, tx: 0, ty: 0, vx: 0, vy: 0, px: 0, py: 0 }
    this.intro = { y: REDUCED ? 0 : 1 }
    this.drawMode = !matchMedia('(pointer: coarse)').matches
    this.items = []

    const r = (this.renderer = new THREE.WebGLRenderer({ canvas: el, antialias: true, alpha: true, powerPreference: 'high-performance' }))
    r.setPixelRatio(Math.min(devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.75 : 2))
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(24, 1, 0.1, 200)
    const pm = new THREE.PMREMGenerator(r)
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture
    this.scene.environmentIntensity = 0.42
    const key = new THREE.DirectionalLight(0xfff6e6, 0.95)
    key.position.set(-6, 9, 10)
    this.scene.add(key)
    this.build()
    this.bind()
    this.ready = this.paint.load().then(() => { this.paint.dirty = true })
  }

  build() {
    const root = (this.root = new THREE.Group())
    this.scene.add(root)
    const body = (this.body = new THREE.Group())
    root.add(body)
    const crtTex = loadTexture(T.crt)
    const plastic = new THREE.MeshStandardMaterial({ color: 0xdededb, roughness: 0.62 })

    // bingkai depan
    const outer = roundRect(THREE.Shape, [px(4, 4), px(1500, 4), px(1488, 1244), px(20, 1244)], 0.22)
    outer.holes.push(roundRect(THREE.Path, [px(150, 150), px(1356, 150), px(1351, 1043), px(160, 1043)], 0.04))
    const bezel = new THREE.ExtrudeGeometry(outer, { depth: 0.9, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.09, bevelOffset: -0.09, bevelSegments: 4, curveSegments: 8 })
    bezel.translate(0, 0, -1)
    const p = bezel.attributes.position, uv = bezel.attributes.uv
    for (let i = 0; i < p.count; i++) uv.setXY(i, Math.min(0.985, Math.max(0.015, (p.getX(i) * PX + 752) / 1505)), Math.min(0.988, 1 - Math.max(0.012, (757 - p.getY(i) * PX) / 1515)))
    const face = new THREE.Mesh(bezel, new THREE.MeshStandardMaterial({ map: crtTex, roughness: 0.6 }))
    body.add(face)

    // layar cembung
    const [x0, y0] = px(146, 146), [x1, y1] = px(1360, 1047)
    const sg = new THREE.PlaneGeometry(x1 - x0, y0 - y1, 28, 22)
    const sp = sg.attributes.position
    for (let i = 0; i < sp.count; i++) {
      const u = sp.getX(i) / ((x1 - x0) / 2), v = sp.getY(i) / ((y0 - y1) / 2)
      sp.setZ(i, -0.2 * (u * u + v * v) * 0.5)
    }
    sg.computeVertexNormals()
    this.tex = new THREE.CanvasTexture(this.paint.canvas)
    this.tex.colorSpace = THREE.SRGBColorSpace
    this.tex.anisotropy = 8
    this.screen = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false }))
    this.screen.position.set((x0 + x1) / 2, (y0 + y1) / 2, -0.1)
    body.add(this.screen)
    this.screenSize = { w: x1 - x0, h: y0 - y1 }
    const glass = new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.07, envMapIntensity: 6 }))
    glass.position.copy(this.screen.position).setZ(-0.07)
    this.glass = glass
    body.add(glass)

    // badan belakang, ventilasi, leher, kaki
    body.add(new THREE.Mesh(hullGeometry(), plastic))
    const slots = new THREE.InstancedMesh(new THREE.BoxGeometry(3.4, 0.05, 0.16), new THREE.MeshStandardMaterial({ color: 0x55554f, roughness: 1 }), 18)
    const m = new THREE.Matrix4()
    for (let i = 0; i < 9; i++) {
      const z = -3.0 - i * 0.24
      m.makeRotationX(-0.24).setPosition(0, 0.85 + 3.35 - (i * 0.24 + 0.4) * 0.385 + 0.02, z)
      slots.setMatrixAt(i, m)
      m.makeTranslation(0, 1.7 - i * 0.24, -6.02)
      m.multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2))
      slots.setMatrixAt(9 + i, m)
    }
    body.add(slots)
    const lathe = new THREE.LatheGeometry([[0, -4.98], [2.66, -4.98], [2.74, -4.9], [2.74, -4.62], [2.64, -4.5], [2.2, -4.34], [1.75, -4.05], [1.62, -3.7], [1.95, -3.3], [1.95, -3.0]].map(([x, y]) => new THREE.Vector2(x, y)), 72)
    const foot = new THREE.Mesh(lathe, plastic)
    foot.position.z = -2.4
    root.add(foot)

    // bayangan lembut di bawah kaki
    const sh = Object.assign(document.createElement('canvas'), { width: 128, height: 128 })
    const sc = sh.getContext('2d')
    const g = sc.createRadialGradient(64, 64, 8, 64, 64, 64)
    g.addColorStop(0, 'rgba(8,22,8,.62)'); g.addColorStop(1, 'rgba(8,22,8,0)')
    sc.fillStyle = g
    sc.fillRect(0, 0, 128, 128)
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 7), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sh), transparent: true, depthWrite: false }))
    this.shadow.rotation.x = -Math.PI / 2
    this.shadow.position.set(0, -5.0, -2.2)
    root.add(this.shadow)

    // stiker 3D
    const add = (mesh, sx, sy, size, rot, kind) => {
      const [x, y] = stage(sx, sy)
      mesh.scale.setScalar(size / 100.7)
      mesh.position.set(x, y, 0.1)
      mesh.rotation.z = THREE.MathUtils.degToRad(-rot)
      mesh.userData = { kind, z: 0.1, rot: mesh.rotation.z, s: mesh.scale.x, spin: 0, lift: 0 }
      body.add(mesh)
      this.items.push(mesh)
      return mesh
    }
    const cut = (n, side) => makeCutout(n, loadTexture(T[n]), { depth: 0.12, bevel: 0.03, side, rough: 0.55 })
    add(cut('st-star', 0xff9aa8), 1405, 84, 92, 5, 'sticker')
    add(cut('st-burst', 0xffb45a), 539, 798, 92, 0, 'sticker')
    add(cut('st-frog', 0x86e08a), 1320, 814, 80, -5, 'sticker')
    add(cut('st-flower', 0xff8fd0), 676, 90, 64, -14, 'sticker')
    add(cut('st-smilestar', 0xffc46a), 1400, 772, 76, 10, 'sticker')
    const chrome = new THREE.Mesh(sparkleGeometry(), new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 1, roughness: 0.12, envMapIntensity: 2.2 }))
    add(chrome, 513, 105, 44, 9, 'sticker')
    const gem = gemGeometry()
    add(new THREE.Mesh(gem, new THREE.MeshStandardMaterial({ color: 0x9be015, metalness: 0.35, roughness: 0.06, flatShading: true, envMapIntensity: 3 })), 562, 92, 19, 0, 'sticker')
    add(new THREE.Mesh(gem, new THREE.MeshStandardMaterial({ color: 0x4f78ff, metalness: 0.35, roughness: 0.06, flatShading: true, envMapIntensity: 3 })), 1411, 158, 21, 0, 'sticker')
    // tujuh wajah senyum = tujuh warna kuas
    const smiley = loadTexture(T['st-smileys'])
    SMILEYS.forEach((color, i) => {
      const geo = new THREE.CylinderGeometry(0.5, 0.5, 0.16, 28)
      geo.rotateX(Math.PI / 2)
      const q = geo.attributes.position, w = geo.attributes.uv
      for (let k = 0; k < q.count; k++) w.setXY(k, 0.5 + q.getX(k) * 0.94, 1 - (i + 0.5) / 7 + (q.getY(k) * 0.94 * (106 / 737)))
      add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: smiley, roughness: 0.55 })), 513, 456 + i * 40, 38, 0, 'color').userData.color = color
    })
  }

  // ---------- interaksi ----------
  bind() {
    this.ray = new THREE.Raycaster()
    const el = this.el
    const ndc = (e) => {
      const b = el.getBoundingClientRect()
      return new THREE.Vector2(((e.clientX - b.left) / b.width) * 2 - 1, -((e.clientY - b.top) / b.height) * 2 + 1)
    }
    const hit = (e, list) => {
      this.ray.setFromCamera(ndc(e), this.camera)
      return this.ray.intersectObjects(list, false)[0]
    }
    const uvPx = (h) => [h.uv.x * PW, (1 - h.uv.y) * PH]
    const down = (e) => {
      if (this.progress > 0.02) return
      const h = hit(e, [...this.items, this.screen])
      if (h && h.object !== this.screen) {
        const d = h.object.userData
        if (d.kind === 'color') this.paint.pick(d.color)
        gsap.fromTo(d, { spin: 0 }, { spin: Math.PI * 2, duration: 1.1, ease: 'power3.out' })
        gsap.fromTo(d, { lift: 0 }, { lift: 0.9, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' })
        this.onInteract?.(d.kind)
        return
      }
      if (h && this.drawMode) {
        this.mode = 'paint'
        this.paint.press(...uvPx(h))
        this.onInteract?.('paint')
      } else {
        this.mode = 'orbit'
        this.start = { x: e.clientX, y: e.clientY, tx: this.view.tx, ty: this.view.ty }
        this.onInteract?.('orbit')
      }
      el.setPointerCapture(e.pointerId)
    }
    const move = (e) => {
      const b = el.getBoundingClientRect()
      this.view.px = (e.clientX / b.width) * 2 - 1
      this.view.py = (e.clientY / b.height) * 2 - 1
      if (this.mode === 'orbit') {
        this.view.ty = this.start.ty + (e.clientX - this.start.x) * 0.009
        this.view.tx = Math.max(-0.6, Math.min(0.9, this.start.tx + (e.clientY - this.start.y) * 0.005))
        return
      }
      if (e.pointerType === 'touch' && this.mode !== 'paint') return
      const h = this.progress < 0.02 ? hit(e, this.mode === 'paint' ? [this.screen] : [...this.items, this.screen]) : null
      const onScreen = h?.object === this.screen
      el.style.cursor = !h ? 'grab' : onScreen ? 'none' : 'pointer'
      if (onScreen) this.paint.move(...uvPx(h))
      else if (this.paint.pointer) { this.paint.pointer = null; this.paint.release(); this.paint.dirty = true }
    }
    const up = () => {
      if (this.mode === 'orbit') {
        // kembali ke depan lewat putaran terdekat
        const turns = Math.round(this.view.ty / (Math.PI * 2))
        gsap.to(this.view, { ty: turns * Math.PI * 2, tx: 0, duration: 1.6, delay: 0.5, ease: 'elastic.out(1, .75)', overwrite: true, onComplete: () => { this.view.ty = 0; this.view.ry -= turns * Math.PI * 2 } })
      }
      this.paint.release()
      this.mode = null
    }
    el.addEventListener('pointerdown', (e) => { gsap.killTweensOf(this.view, 'tx,ty'); down(e) })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('pointerleave', () => { if (!this.mode && this.paint.pointer) { this.paint.pointer = null; this.paint.dirty = true } })
  }

  resize(w, h, u, mobile) {
    this.size = { w, h }
    this.mobile = mobile
    this.renderer.setSize(w, h, false)
    this.camera.aspect = w / h
    // skala persis seperti template: monitor selebar 1007 dari 1920
    const perUnit = (mobile ? 35.5 : 100.7) * u
    this.viewH = h / perUnit
    this.offsetY = mobile ? -2.4 : 0.02
    this.dist = this.viewH / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    // jarak saat area gambar Paint memenuhi layar
    const dw = (DOC.w / PW) * this.screenSize.w, dh = (DOC.h / PH) * this.screenSize.h
    const vh = Math.min(dh, dw / this.camera.aspect) * 0.96
    this.near = vh / 2 / Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2))
    this.docCenter = new THREE.Vector3(
      this.screen.position.x + ((DOC.x + DOC.w / 2) / PW - 0.5) * this.screenSize.w,
      this.screen.position.y - ((DOC.y + DOC.h / 2) / PH - 0.5) * this.screenSize.h, 0)
    this.camera.updateProjectionMatrix()
  }

  frame(t, dt) {
    if (!this.size) return
    const v = this.view
    const p = this.progress
    const k = 1 - Math.exp(-dt * 7)
    const calm = 1 - ease(Math.min(1, p * 2.2))
    const idle = REDUCED ? 0 : 1
    const gx = (v.tx + (v.py * 0.07 + Math.sin(t * 0.7) * 0.012) * idle) * calm
    const gy = (v.ty + (v.px * 0.16 + Math.sin(t * 0.5) * 0.03) * idle) * calm
    v.rx = lerp(v.rx, gx, k)
    v.ry = lerp(v.ry, gy, k)
    this.body.rotation.set(v.rx, v.ry, 0)
    this.root.children[1].rotation.y = v.ry * 0.25
    const drop = this.intro.y
    this.body.position.y = drop * 13
    this.root.children[1].position.y = drop * 13
    this.shadow.material.opacity = (1 - drop) * (1 - p)

    for (const m of this.items) {
      const d = m.userData
      m.position.z = d.z + d.lift
      m.rotation.y = d.spin
      m.scale.setScalar(d.s * (1 + d.lift * 0.35))
    }

    // kamera masuk ke dalam layar
    const e = ease(p)
    const z = Math.exp(lerp(Math.log(this.dist), Math.log(this.near), e))
    const pull = (z - this.near) / (this.dist - this.near)
    const cx = lerp(this.docCenter.x, 0, pull), cy = lerp(this.docCenter.y, this.offsetY, pull)
    this.camera.position.set(cx, cy + pull * 2.2, z)
    this.camera.lookAt(cx, cy, 0)
    this.glass.material.opacity = 0.07 * (1 - e)

    const fade = 1 - ease(Math.min(1, Math.max(0, (p - 0.34) / 0.4)))
    if (fade !== this.paint.fade) { this.paint.fade = fade; this.paint.dirty = true }
    if (this.paint.reveal >= 1 && p < 0.7 && !REDUCED) {
      const a = Math.floor(t * 8) * 4
      if (a !== this.paint.ants) { this.paint.ants = a; this.paint.dirty = true }
    }
    if (this.paint.draw()) this.tex.needsUpdate = true
    this.renderer.render(this.scene, this.camera)

    // tombol Start (HTML) ikut menempel di bingkai monitor
    if (this.onAnchor) {
      const [ax, ay] = stage(959, 803)
      const w = this.body.localToWorld(new THREE.Vector3(ax, ay, 0.12)).project(this.camera)
      this.onAnchor((w.x * 0.5 + 0.5) * this.size.w, (-w.y * 0.5 + 0.5) * this.size.h, this.dist / z, Math.cos(v.ry) * Math.cos(v.rx))
    }
  }

  dispose() {
    this.renderer.dispose()
  }
}

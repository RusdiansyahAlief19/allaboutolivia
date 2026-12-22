import * as THREE from 'three'
import contours from './contours.json'

const loader = new THREE.TextureLoader()
export function loadTexture(url) {
  const t = loader.load(url)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

// Gambar stiker dari template dijadikan benda 3D: siluetnya ditebalkan (extrude),
// lalu gambar aslinya ditempel dari depan. Hasilnya tebal, tapi tetap sama persis dengan template.
export function makeCutout(name, texture, { depth = 0.1, bevel = 0.02, side = 0xffffff, rough = 0.85 } = {}) {
  const c = contours[name]
  const shape = new THREE.Shape(c.p.map(([x, y]) => new THREE.Vector2(x, y)))
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 4 })
  geo.translate(0, 0, -depth / 2)
  const pos = geo.attributes.position
  const uv = geo.attributes.uv
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + c.w / 2) / c.w, (pos.getY(i) + c.h / 2) / c.h)
  geo.computeVertexNormals()
  const front = new THREE.MeshStandardMaterial({ map: texture, roughness: rough })
  const edge = new THREE.MeshStandardMaterial({ map: texture, roughness: rough, color: side })
  return new THREE.Mesh(geo, [front, edge])
}

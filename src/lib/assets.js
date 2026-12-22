// Semua gambar dimuat dari src/assets lewat satu pintu.
// Pakai: A('y2k/frame'), A('oliv/senyum'), A('scrap/gingham')
const files = import.meta.glob('../assets/**/*.{webp,png,svg}', { eager: true, import: 'default' })
const map = Object.fromEntries(Object.entries(files).map(([k, v]) => [k.replace('../assets/', '').replace(/\.\w+$/, ''), v]))

export const A = (name) => {
  if (!map[name] && import.meta.env.DEV) console.warn('aset tidak ada:', name)
  return map[name]
}
export const bg = (name) => ({ backgroundImage: `url("${A(name)}")` })

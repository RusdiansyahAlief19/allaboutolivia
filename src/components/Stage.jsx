import { A } from '../lib/assets.js'

// Panggung 1920 x 1080 (sama dengan ukuran slide template), diskalakan ke layar.
// Koordinat Box = koordinat slide. `m` = koordinat versi HP di panggung 390 x 760, null = disembunyikan.
export function Box({ x = 0, y = 0, w, h, r, m, fs, mfs, z, as: Tag = 'div', className = '', style, children, ...rest }) {
  const s = { '--x': x, '--y': y, ...style }
  if (w !== undefined) s['--w'] = w
  if (h !== undefined) s['--h'] = h
  if (r !== undefined) s['--r'] = `${r}deg`
  if (fs !== undefined) s['--fs'] = fs
  if (mfs !== undefined) s['--mfs'] = mfs
  if (z !== undefined) s.zIndex = z
  if (m) {
    const [mx, my, mw, mh, mr] = m
    if (mx !== undefined) s['--mx'] = mx
    if (my !== undefined) s['--my'] = my
    if (mw !== undefined) s['--mw'] = mw
    if (mh !== undefined) s['--mh'] = mh
    if (mr !== undefined) s['--mr'] = `${mr}deg`
  }
  const c = ['box', w === undefined && 'no-w', h === undefined && 'no-h', m && m[3] === undefined && 'm-no-h', m && m[2] === undefined && 'm-no-w', m === null && 'm-hide', fs !== undefined && 'has-fs', className]
  return <Tag className={c.filter(Boolean).join(' ')} style={s} {...rest}>{children}</Tag>
}

export const Img = ({ src, alt = '', lazy, ...p }) => (
  <Box {...p} className={`img ${p.className ?? ''}`}>
    <img src={A(src)} alt={alt} decoding="async" loading={lazy ? 'lazy' : undefined} draggable="false" />
  </Box>
)

export const Stage = ({ children, className = '', ...p }) => <div className={`stage ${className}`} {...p}>{children}</div>

// Huruf sambung piksel dari template, bisa diwarnai ulang.
export const Swash = ({ l, color, ...p }) => (
  <Box {...p} aria-hidden="true" className={`swash ${p.className ?? ''}`} style={{ '--glyph': `url("${A(`y2k/letter-${l}`)}")`, '--c': color }} />
)

// Judul piksel: huruf depan sambung + sisa kata VT323.
export const Pix = ({ children, color, ...p }) => <Box {...p} className={`pix ${p.className ?? ''}`} style={{ color }}>{children}</Box>
export const Pill = ({ c = 'yellow', children, ...p }) => <Box {...p} className={`pill pill-${c} ${p.className ?? ''}`}><span>{children}</span></Box>
export const Bubble = ({ c = 'green', tail = 'left', children, ...p }) => <Box {...p} className={`bubble pill-${c} tail-${tail} ${p.className ?? ''}`}>{children}</Box>

export function Win95({ title, children, big, ...p }) {
  return (
    <Box {...p} className={`w95 ${p.className ?? ''}`}>
      <div className="w95-bar"><span>{title}</span></div>
      <div className={`w95-body ${big ? 'is-scroll' : ''}`}>
        <div className="w95-in">{children}</div>
        {big && <i className="w95-sb" aria-hidden="true" />}
        {big && <i className="w95-hb" aria-hidden="true" />}
      </div>
    </Box>
  )
}
export function MacWin({ children, glass, ...p }) {
  return (
    <Box {...p} className={`mac ${glass ? 'is-glass' : ''} ${p.className ?? ''}`}>
      <div className="mac-bar" aria-hidden="true"><i /><i /><i /></div>
      <div className="mac-body">{children}</div>
    </Box>
  )
}
export const Frame = ({ src, alt = '', children, ...p }) => (
  <Box {...p} className={`pframe ${p.className ?? ''}`}>
    {src && <img src={A(src)} alt={alt} decoding="async" draggable="false" />}
    {children}
  </Box>
)

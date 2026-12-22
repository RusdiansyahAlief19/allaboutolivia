import { useState } from 'react'

// Ilustrasi kecil untuk langkah kerja PneuNet, digambar sebagai vektor hitam putih.
const LUNG = 'M46 22c-9 2-19 18-23 34-3 12-3 22 1 25 5 3 16-2 21-6 3-3 3-8 3-14V26c0-3-1-4-2-4z'
const Lungs = ({ fill, stroke }) => (
  <g fill={fill} stroke={stroke} strokeWidth="1.4"><path d={LUNG} /><path d={LUNG} transform="translate(104 0) scale(-1 1)" /></g>
)
export const STEP_ART = [
  <g key="a"><rect width="104" height="104" fill="#2c2c2c" /><rect x="14" y="8" width="76" height="96" rx="26" fill="#8d8d8d" /><Lungs fill="#1f1f1f" />{[30, 40, 50, 60, 70].map((y) => <path key={y} d={`M18 ${y + 8}Q34 ${y - 8} 51 ${y}Q70 ${y - 8} 86 ${y + 8}`} fill="none" stroke="#cfcfcf" strokeWidth="2" opacity=".6" />)}<rect x="49" y="10" width="6" height="88" fill="#e5e5e5" opacity=".8" /></g>,
  <g key="b"><rect width="104" height="104" fill="#f2f2f2" />{[[14, 20, 56], [26, 34, 44], [38, 50, 30], [48, 70, 16], [60, 50, 30], [72, 34, 44], [84, 20, 56]].map(([x, y, h], i) => <rect key={x} x={x - 4} y={y} width="8" height={h} fill={i === 3 ? '#ff00c7' : '#1b1b1b'} />)}<path d="M18 24H80M30 38H68" stroke="#9b9b9b" strokeWidth="1.6" strokeDasharray="3 3" /></g>,
  <g key="c"><rect width="104" height="104" fill="#000" /><Lungs fill="#fff" /></g>,
  <g key="d"><rect width="104" height="104" fill="#f2f2f2" />{[0, 1, 2, 3, 4].map((i) => <g key={i} stroke="#1b1b1b" strokeWidth="1.5" fill="#1b1b1b"><path d={`M16 ${20 + i * 16}L52 ${44 + i * 4}L88 ${20 + i * 16}`} fill="none" /><circle cx="16" cy={20 + i * 16} r="4" /><circle cx="88" cy={20 + i * 16} r="4" /></g>)}<circle cx="52" cy="52" r="9" fill="#ff00c7" /></g>,
  <g key="e"><rect width="104" height="104" fill="#f2f2f2" />{[26, 70, 44, 82, 34, 58].map((h, i) => <rect key={i} x={14 + i * 13} y={92 - h} width="9" height={h} fill="#c9c9c9" />)}{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={14 + i * 13} y={48} width="9" height="44" fill="#1b1b1b" opacity=".88" />)}<path d="M10 48H94" stroke="#ff00c7" strokeWidth="2.5" /></g>,
  <g key="f"><rect width="104" height="104" fill="#1b1b1b" /><circle cx="34" cy="52" r="18" fill="none" stroke="#fff" strokeWidth="3" /><circle cx="70" cy="52" r="18" fill="#ff00c7" /><path d="M61 52l6 7 12-14" fill="none" stroke="#fff" strokeWidth="4" /></g>,
]

// Dua angka akurasi dari CV: klaim paper vs hasil reproduksi. Sumbu mulai dari 0.
export function AccuracyBars() {
  const rows = [['Klaim paper', 91, '91%', '#a3a3a3'], ['Hasil reproduksi', 82.5, '82,5%', '#d6009f']]
  return (
    <figure className="fig">
      <figcaption>Akurasi, klaim paper dibanding hasil reproduksi</figcaption>
      <div className="fig-bars">
        {rows.map(([n, v, t, c]) => (
          <div key={n} className="fig-bar" title={`${n}: ${t}`}>
            <b>{t}</b><i style={{ '--v': v / 100, background: c }} /><span>{n}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}
export function ParamDots() {
  return (
    <figure className="fig">
      <figcaption>Macro-F1 terbaik pada 624 citra uji</figcaption>
      <strong className="fig-hero">95,06%</strong>
      <div className="fig-dots">
        <div title="PneuNet-LGR: 229.544 parameter"><p className="dots"><i className="is-me" /></p><span><b>PneuNet-LGR</b>229.544 parameter</span></div>
        <div title="DenseNet121: sekitar 30 kali lebih banyak parameter"><p className="dots">{Array.from({ length: 30 }, (_, i) => <i key={i} />)}</p><span><b>DenseNet121</b>sekitar 30x lebih banyak, hasil setara</span></div>
      </div>
    </figure>
  )
}

const ROWS = [['Beras 5 kg', '24', 'Aman'], ['Minyak 1 L', '6', 'Menipis'], ['Kopi sachet', '58', 'Aman'], ['Gula 1 kg', '3', 'Menipis']]
function Screen({ hi }) {
  return (
    <div className={`mock ${hi ? 'is-hi' : 'is-lo'}`} aria-hidden="true">
      <aside>{['', '', '', ''].map((_, i) => <i key={i} className={i === 1 ? 'on' : ''} />)}</aside>
      <main>
        <h5><span>Barang & Stok</span><em><span>+ Barang</span></em></h5>
        <div className="mock-c">{[['Jenis barang', '128'], ['Stok menipis', '6'], ['Nilai stok', '4,2 jt']].map(([a, b]) => <p key={a}><small><span>{a}</span></small><b><span>{b}</span></b></p>)}</div>
        <table><tbody>{ROWS.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={c + i} data-s={c}><span>{c}</span></td>)}</tr>)}</tbody></table>
      </main>
    </div>
  )
}
// Pembanding low-fi dan high-fi yang bisa digeser. Ini ilustrasi, bukan layar asli proyeknya.
export function LoHi() {
  const [v, setV] = useState(48)
  return (
    <div className="lohi" style={{ '--cut': `${v}%` }}>
      <Screen />
      <div className="lohi-top"><Screen hi /></div>
      <span className="lohi-line" aria-hidden="true"><i>‹ ›</i></span>
      <span className="lohi-tag is-l" aria-hidden="true">high-fi</span><span className="lohi-tag is-r" aria-hidden="true">low-fi</span>
      <input type="range" min="4" max="96" value={v} onChange={(e) => setV(+e.target.value)} aria-label="Geser untuk membandingkan low-fidelity dan high-fidelity" data-lenis-prevent />
      <small className="lohi-note">ilustrasi proses, bukan layar asli</small>
    </div>
  )
}

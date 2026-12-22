// Gambar untuk Three.js dan canvas ditanam sebagai data URL,
// supaya 3D tetap jalan saat dist/index.html dibuka langsung dari folder.
import crt from '../assets/y2k/crt.webp?inline'
import paint from '../assets/y2k/paint.png?inline'
import dots from '../assets/y2k/dots.webp?inline'
import stStar from '../assets/y2k/st-star.webp?inline'
import stBurst from '../assets/y2k/st-burst.webp?inline'
import stFrog from '../assets/y2k/st-frog.webp?inline'
import stFlower from '../assets/y2k/st-flower.webp?inline'
import stSmilestar from '../assets/y2k/st-smilestar.webp?inline'
import stSmileys from '../assets/y2k/st-smileys.webp?inline'
import letterA from '../assets/y2k/letter-A-red.svg?inline'
import letterI from '../assets/y2k/letter-i-green.svg?inline'
import cursor from '../assets/y2k/cursor.svg?inline'
import starPink from '../assets/scrap/star-pink.webp?inline'
import compass from '../assets/scrap/compass.webp?inline'
import asterisk from '../assets/scrap/asterisk.webp?inline'
import starRose from '../assets/scrap/star-rose.webp?inline'
import starsDouble from '../assets/scrap/stars-double.webp?inline'

export const T = {
  crt, paint, dots, letterA, letterI, cursor,
  'st-star': stStar, 'st-burst': stBurst, 'st-frog': stFrog, 'st-flower': stFlower, 'st-smilestar': stSmilestar, 'st-smileys': stSmileys,
  'star-pink': starPink, compass, asterisk, 'star-rose': starRose, 'stars-double': starsDouble,
}

export const loadImage = (src) =>
  new Promise((ok, no) => {
    const im = new Image()
    im.onload = () => ok(im)
    im.onerror = no
    im.src = src
  })

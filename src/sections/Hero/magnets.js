// ---------------------------------------------------------------------------
// Magnet data. x / y = top-left position in % of the board stage, w = width in %
// of the stage width (height follows `ratio`), r = rotation (deg).
//
// Images live in /public/magnets as trimmed, compressed WebP (transparent).
// `ratio` = image width / height. To add one: drop the file in public/magnets,
// add a line here. Later entries sit on top of earlier ones.
// ---------------------------------------------------------------------------

const img = (file, ratio) => ({ src: `/magnets/${file}`, ratio })

export const magnets = [
  { id: 'calendar', ...img('calendar.webp', 512 / 800), x: 62, y: 3, w: 24, r: 2, alt: 'October calendar' },
  { id: 'ticket-good', ...img('ticket-good.webp', 560 / 346), x: 9, y: 12, w: 20, r: -4, alt: 'Good things are coming ticket' },
  { id: 'travelticket', ...img('travelticket.webp', 680 / 263), x: 36, y: 60, w: 35, r: 3, alt: 'Boarding pass' },
  { id: 'ratty', ...img('ratty.webp', 344 / 409), x: 40, y: 12, w: 13, r: 6, alt: 'Mouse sticker' },
  { id: 'sticker-juicy', ...img('sticker-juicy.webp', 360 / 231), x: 10, y: 52, w: 15, r: -8, alt: 'Sweet and juicy sticker' },
  { id: 'stars-left', ...img('stars.webp', 494 / 640), x: 24, y: 30, w: 15, r: 0, alt: 'Gold stars' },
  { id: 'stars-right', ...img('stars.webp', 494 / 640), x: 86, y: 40, w: 20, r: 25, alt: 'Gold stars' },
  { id: 'smiley', ...img('smiley.webp', 505 / 520), x: 80, y: 10, w: 15, r: -15, alt: 'Smiley face sticker' },
  { id: 'identities', ...img('license.webp', 640 / 404), x: 5, y: 70, w: 20, r: -10, alt: 'License of travel card' },
  { id: 'lacecard', ...img('lacecard.webp', 640 / 439), x: 44, y: 46, w: 25, r: -3, alt: 'Lace card' },
  { id: 'photostrip', ...img('photostrip.webp', 223 / 700), x: 54, y: 8, w: 10, r: 3, alt: 'Photo strip' },
  // pushpins, last so they sit on top of what they "hold"
  { id: 'pin-lace', ...img('pin-red.webp', 149 / 160), x: 50, y: 47, w: 3, r: 0, alt: 'Red pin' },
  { id: 'pin-strip', ...img('pin-ball.webp', 1), x: 56.5, y: 9, w: 2.4, r: 0, alt: 'Red ball pin' },
  { id: 'pin-juicy', ...img('pin-ball.webp', 1), x: 16.5, y: 53, w: 2.4, r: 0, alt: 'Red ball pin' },
  { id: 'pin-license', ...img('pin-red.webp', 149 / 160), x: 12, y: 71, w: 3, r: 0, alt: 'Red pin' },
  { id: 'pin-calendar', ...img('pin.webp', 120 / 118), x: 72.2, y: 4, w: 2.6, r: 0, alt: 'Pin' },
  { id: 'pin-ticket', ...img('pin.webp', 120 / 118), x: 18, y: 13.5, w: 2.6, r: 0, alt: 'Pin' },
  { id: 'pin-boarding', ...img('pin.webp', 120 / 118), x: 47.5, y: 61, w: 2.6, r: 0, alt: 'Pin' },
]

// Letter magnets spelling PEACHES. Rendered as text (no image needed).
const letterColors = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#ef4444', '#22c55e', '#3b82f6']
export const letters = 'PEACHES'.split('').map((ch, i) => ({
  id: `letter-${i}`,
  text: ch,
  color: letterColors[i],
  x: 58 + i * 5.2,
  y: 82 + (i % 2 ? 1.5 : -1),
  w: 4.6,
  r: [-12, 8, -6, 10, -10, 6, -8][i],
  alt: ch,
}))

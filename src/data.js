// All imagery is the same dummy placeholder.
export const PLACEHOLDER = '/placeholder.webp'

export const CATEGORIES = [
  { name: 'Sketchbook', slug: 'sketchbook' },
  { name: 'Character Design', slug: 'character-design' },
  { name: 'Food', slug: 'food' },
  { name: 'Diary', slug: 'diary', locked: true },
]

export const categoryRoute = (slug) => '/category/' + slug
export const DEFAULT_CATEGORY = CATEGORIES[0]

// Diary password, stored as a SHA-256 hash (default password: 'diary').
// To change it, run in a terminal:
//   node -e 'console.log(require('crypto').createHash('sha256').update('YOUR_PASSWORD').digest('hex'))'
// NOTE: this is a front-end only check. It keeps casual visitors out, but it is NOT real security.
export const DIARY_PASSWORD_HASH = '1d7fe146fad64b8833cde522064c95d9306dcd9b624a8d290a51543f11db36bb'

export const CURATORS = [
  { name: 'Xavier Coulombe-Murray', role: 'Art Director' },
  { name: 'Xavier Cédric', role: 'Art Director' },
]

// [card title, creator, counter, outbound url]
const rows = [
  ['Vases', 'Berndt Friberg', '1/7', '#'],
  ['Various Objects', 'Joy', '1/8', '#'],
  ['Various Works', 'Alaska Alaska', '1/10', '#'],
  ['Various Project', 'Konstantin Grcic', '1/12', '#'],
  ['Dining Objects Pairing', 'Bread and Butter', '1/10', '#'],
  ['Various Works', 'Tom Chung', '1/7', '#'],
  ['Ashtray', 'Standard Equipment', '1/3', '#'],
  ['Various works', 'Tim Teven', '1/12', '#'],
  ['RRW Motion Desk', 'RareRaw', '1/9', '#'],
  ['NN06', 'BURR', '1/7', '#'],
  ['Various Works', 'Marc Morro', '1/7', '#'],
  ['OJAS', 'Devon Turnbull', '1/7', '#'],
]

export const postsFor = (category) =>
  rows.map(([title, creator, count, url]) => ({
    title, creator, count, url, category: category.name, image: PLACEHOLDER,
  }))

// Single dummy post page (the only post detail route).
export const JOY_POST = {
  title: 'Various Objects',
  creator: 'Joy',
  category: 'Sketchbook',
  categorySlug: 'sketchbook',
  tags: ['Furniture', 'Chair', 'Shelving'],
  url: '#',
  postedOn: 'December 15, 2025 11:41 PM',
  sharedBy: 'Xavier Coulombe-Murray',
  images: Array.from({ length: 8 }, () => PLACEHOLDER),
}

export const POST_ROUTE = '/post/various-objects-by-joy'

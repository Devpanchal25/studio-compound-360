export const instagram = 'https://www.instagram.com/studiocompound360/'
export const email = 'contactcompound360@gmail.com'
export const phone = '+91 84015 40360'
export const nav = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/services', 'Services'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact Us'],
]
export type Project = {
  id: string
  title: string
  category: string
  intro: string
  description: string
  images: string[]
  facts: [string, string][]
  post: string
}
const milan: [string, string] = ['Design', '@milanbhatt21']
const architect: [string, string] = ['Architecture', '@jadarchstudio']
const photographer: [string, string] = ['Photography', '@tejasshahphotography']
export const projects: Project[] = [
  {
    id: 'theatre',
    title: 'Theatre Room',
    category: 'Murals',
    post: 'C3DbS-Co30m',
    intro: 'A wall of veneer and copper wraps a quiet corner for cinema.',
    description:
      'Lines travel across the wall in loose curves, picking up the grain of the veneer. Copper sections catch the daylight above the blue seating. The composition stretches across sixteen feet.',
    images: [
      'Sunlight on a veneer and copper wall above blue seating',
      'Copper inlays and curved veneer panels',
      'Full view of the mural below a coffered ceiling',
    ],
    facts: [
      ['Materials', 'Natural finish veneer, copper'],
      ['Size', '9 ft × 16 ft'],
      milan,
      architect,
      photographer,
    ],
  },
  {
    id: 'jullo',
    title: 'Jullo',
    category: 'Furniture',
    post: 'C22esaNoK0L',
    intro: 'A suspended seat with an open, patterned backrest.',
    description:
      'Slender chains frame this swing on a sunlit balcony. A continuous wooden rail curves up at the ends of the seat. Seen from the front, the pale inserts in the backrest leave just enough space for the garden to show through.',
    images: [
      'Jullo swing beside plants on a sunny balcony',
      'Timber seat and inlaid backrest in the workshop',
    ],
    facts: [['Piece', 'Swing'], milan, architect, photographer],
  },
  {
    id: 'stepwell',
    title: 'Stepwell',
    category: 'Murals',
    post: 'C2sP3-RSys1',
    intro: 'A contemporary reading of a stepwell, carved in deep blue.',
    description:
      'The eye follows a series of descending steps toward a square centre. Each change in depth casts a thin shadow across the blue face of this circular mural for Darshanam Celestial.',
    images: [
      'Blue Stepwell mural over a pale sofa',
      'Stepped geometry against a warm wall',
      'Detail of the stepped relief and square centre',
    ],
    facts: [
      ['Location', 'Vadodara, Gujarat'],
      ['Project', 'Darshanam Celestial'],
      ['Material', 'CNC-carved WPC sheet'],
      ['Size', '3 ft × 3 ft'],
      milan,
      ['Architecture', '@foresight_associates'],
    ],
  },
  {
    id: 'sattva',
    title: 'Sattva II',
    category: 'Furniture',
    post: 'Co_o_EqtR03',
    intro: 'A round tabletop brings together Kota stone, wood and brass.',
    description:
      'Four tapered legs support a shallow, rimmed top. Just below, a fine brass frame connects the legs and catches the light along the edge of the table.',
    images: [
      'Sattva II side table with a vase',
      'Top view of stone and circular wood rim',
      'Full view of the table',
      'Brass connection at the corner',
      'Front elevation of the tapered legs',
    ],
    facts: [
      ['Piece', 'Side table'],
      ['Materials', 'Kota stone, wood, brass'],
    ],
  },
  {
    id: 'handles',
    title: 'Woodn Handles',
    category: 'Hardware',
    post: 'C3X45vQom6L',
    intro: 'Teak door pulls with a carved Jaisalmer stone medallion.',
    description:
      'A long teak grip ends in a small landscape carved into yellow stone. A slim brass collar picks up the colour of the carving, which sits just inside a circular wooden rim.',
    images: [
      'Wooden door pull with a carved yellow stone insert',
      'Carved birds framed in teak',
      'Brass cap on the grip',
      'A pair of pulls on doors',
      'Matching stone medallions',
      'Close detail of the low relief',
    ],
    facts: [
      ['Materials', 'Teak, brass, Jaisalmer yellow stone'],
      ['Height', '29.5 in'],
      ['Product code', 'DHS07#01sw'],
      milan,
    ],
  },
  {
    id: 'relief',
    title: 'Relief Work',
    category: 'Murals',
    post: 'C1449DUPWsJ',
    intro: 'Dark, irregular forms around a single polished circle.',
    description:
      'Pale channels separate the dark pieces of this relief. A copper-coloured disc sits off centre, framed by sweeping lines. Rutva Joshi designed the composition and Compound 360 executed it.',
    images: ['Wall relief with curved dark sections and a central metal accent'],
    facts: [
      ['Design', 'Rutva Joshi'],
      ['Execution', 'Compound 360'],
    ],
  },
]
export const services = [
  {
    name: 'Bespoke furniture',
    model: 'chair',
    work: 'jullo',
    scope: 'Swings and side tables',
    text: 'A suspended swing leaves the floor open. A small table puts a cup within reach. Explore how the studio uses wood, stone and metal in pieces made for everyday routines.',
  },
  {
    name: 'Murals & reliefs',
    model: 'mural',
    work: 'theatre',
    scope: 'Wall art, relief carving and design execution',
    text: 'From a single carved disc to a full wall in veneer, the surface changes with the light. Compound 360 also works with artists to translate their drawings into dimensional pieces.',
  },
  {
    name: 'Architectural hardware',
    model: 'handles',
    work: 'handles',
    scope: 'Custom door handles and carved details',
    text: 'A door pull is one of the first things you touch on entering a room. Teak grips, brass fittings and carved stone give each point of contact a distinct weight and texture.',
  },
]
export const stages = [
  ['Sketch', 'Trace the arch and the lines of the room. Leave a clear path around the furniture.'],
  ['Form', 'Set the wall, opening and floor in place. Check the proportions from each side.'],
  ['Material', 'Bring warm wood and soft upholstery up against the pale stone.'],
  ['Detail', 'Fit the brass inlay, hang the wall piece and place the reading light.'],
  ['Finished space', 'Daylight picks out the grain of the timber and the curve of the brass.'],
]

const descriptions = [
  'Explore furniture, murals and handcrafted details by Studio Compound 360.',
  'Meet Compound 360 through the materials and collaborations behind its work.',
  'Discover bespoke furniture, dimensional murals and custom door hardware.',
  'Browse the Compound 360 collection of furniture, hardware and reliefs.',
  'Contact Compound 360 and prepare a private project enquiry.',
]
export const pages = [
  ...nav.map(([path, title], i) => ({ path, title, description: descriptions[i], image: 'theatre' })),
  {
    path: '/privacy',
    title: 'Privacy & credits',
    description: 'Image sources, credits and the private enquiry demo.',
    image: 'theatre',
  },
  ...projects.map((p) => ({
    path: '/projects/' + p.id,
    title: p.title,
    description: p.intro,
    image: p.id,
  })),
]

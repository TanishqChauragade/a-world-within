export interface WorldLocation {
  id: string;
  world: 'physical' | 'mind';
  name: string;
  subtitle: string;
  tag: string;
  pos: [number, number, number];
  color: string;
  body: string;
  highlights: string[];
  note?: string;
  demoType?: 'kmeans' | 'arima' | 'attendance';
}

export const LOCATIONS: WorldLocation[] = [
  {
    id: 'residence',
    world: 'physical',
    name: 'The Central Residence (#10)',
    subtitle: 'Identity & Roots',
    tag: 'District 01 · Nagpur, India',
    pos: [0, 1.3, 0.8],
    color: '#B16B4C',
    body: 'A warm Indian-inspired home with courtyard, Nagpur orange tree, house number 10, bookshelves, study desk, and diary.',
    highlights: [
      'Born 10 July 2003 in Nagpur, Maharashtra, India.',
      'Balances logic and imagination, science and poetry.',
      'Values honesty, discipline, independence and continuous improvement.'
    ],
    note: 'Original personal photographs are intentionally excluded.'
  },
  {
    id: 'atelier',
    world: 'physical',
    name: 'The Childhood Atelier',
    subtitle: 'Art & Sketches',
    tag: 'District 02 · Drawing & Imagination',
    pos: [-6.8, 3.2, 2.2],
    color: '#D4A373',
    body: 'A nostalgic hilltop art studio surrounded by blossoms, representing a childhood spent with pencils, paper, and sketchbooks.',
    highlights: [
      'Empty gallery frames & interactive sketchbook slots ready for chronological artwork.'
    ],
    note: 'Placeholder gallery — no generated artwork is claimed as Tanishq’s.'
  },
  {
    id: 'academy',
    world: 'physical',
    name: 'The Academy of Curiosity',
    subtitle: 'Science & Learning',
    tag: 'District 03 · B.Sc. Foundations',
    pos: [0, 4.3, -4.2],
    color: '#527D91',
    body: 'Classical domed institution representing Physics, Mathematics, and Computer Science—without any telescope or observatory.',
    highlights: [
      'Physics: pendulums, prisms, magnets & experiments.',
      'Mathematics: geometric structures, probability & reasoning.',
      'Computer Science: algorithms & computational foundations.'
    ]
  },
  {
    id: 'analytics',
    world: 'physical',
    name: 'The Analytics Laboratory',
    subtitle: 'MBA & Data',
    tag: 'District 04 · RTMSSU Business Analytics',
    pos: [6.4, 3.7, -3.5],
    color: '#3B6978',
    body: 'Glass-walled research center where scientific curiosity translates into business insight. Includes live interactive simulation demos below.',
    highlights: [
      'Attendance Intelligence Dashboard (Power BI & Power Query)',
      'Time-Series Forecasting — Shampoo Sales (ARIMA & ADF)',
      'Customer Segmentation (K-Means Clustering)',
      'EV Charging & Bike Rental Business (Nagpur)',
      'FRA Atlas — Drishti-GIS & Maruti Suzuki Strategic Analysis'
    ],
    note: 'Charts below are clearly labeled simulated interactive demonstrations.',
    demoType: 'kmeans'
  },
  {
    id: 'cloud',
    world: 'physical',
    name: 'The Cloud Tower',
    subtitle: 'Greamio Technologies',
    tag: 'District 05 · Sep–Nov 2026',
    pos: [-6.6, 1.8, -4.4],
    color: '#6A8EAE',
    body: 'Illuminated glass tower representing B2B strategic outreach, lead generation, and cloud solutions (AWS, Azure, Google Cloud).',
    highlights: [
      'Booked approximately 20 business meetings during the internship.',
      'Certification: Oracle Cloud Infrastructure AI Foundations.'
    ]
  },
  {
    id: 'startup',
    world: 'physical',
    name: 'The Startup District',
    subtitle: 'Help Mobile App',
    tag: 'District 06 · Real AI Pvt. Ltd. (Nov 2026–Present)',
    pos: [7.6, 1.9, 2.0],
    color: '#E67E22',
    body: 'Vibrant Dallas–Fort Worth-inspired marketplace hub with orange branding accents representing multi-functional startup operations.',
    highlights: [
      'Market research, competitor analysis & vendor onboarding.',
      'Digital marketing, campaign planning & brand development.',
      'QA testing, documentation & App Store / Play Store optimisation.'
    ]
  },
  {
    id: 'poet',
    world: 'physical',
    name: "The Poet's Retreat",
    subtitle: 'Words & Recitations',
    tag: 'District 07 · Lakeside Cabin',
    pos: [-4.6, 0.3, 6.2],
    color: '#654838',
    body: 'Secluded lantern-lit cabin beside reflective water with a fountain pen, manuscripts, and microphone.',
    highlights: [
      'Prepared for Hindi, Marathi & English poetry collections and audio recitations.'
    ],
    note: 'Collection remains empty until original poems are provided.'
  },
  {
    id: 'music',
    world: 'physical',
    name: 'The Music House',
    subtitle: 'Vinyl & Listening Room',
    tag: 'District 08 · Sound & Reflection',
    pos: [4.2, 0.6, 6.0],
    color: '#8D5B4C',
    body: 'Warm listening room crowned with a giant vinyl record facade, built for future authorised Spotify/YouTube embeds.',
    highlights: ['Never autoplays music. Personal playlists added directly by Tanishq.']
  },
  {
    id: 'garden',
    world: 'physical',
    name: 'The Garden of Growth',
    subtitle: 'Fitness & Wellbeing',
    tag: 'District 09 · Discipline & Reading',
    pos: [8.8, 0.5, 6.8],
    color: '#365A48',
    body: 'Tranquil park with outdoor fitness equipment, reading pavilion, and a large central tree symbolizing lifelong growth.',
    highlights: ['Walking trails, strength & discipline, quiet reading nook.']
  },
  {
    id: 'horizon',
    world: 'physical',
    name: 'The Horizon of Possibilities',
    subtitle: 'Future & Aspirations',
    tag: 'District 10 · Mountain-Top Library',
    pos: [0.2, 6.6, -8.8],
    color: '#C6A36B',
    body: 'A partially completed golden sanctuary crowning the mountain peak—no observatory, just open doors and unwritten blueprints.',
    highlights: ['“This world is not complete. Neither am I.”']
  },
  {
    id: 'mind_logical',
    world: 'mind',
    name: 'The Logical Mind',
    subtitle: 'Classical Colonnade',
    tag: 'Inner World · Reasoning',
    pos: [-7.5, 3.2, -3.5],
    color: '#527D91',
    body: 'Columned sanctuary of pure logic where floating geometric forms connect to endless shelves of science and mathematics.',
    highlights: ['Physics · Mathematics · Statistics · Machine Learning'],
    demoType: 'arima'
  },
  {
    id: 'mind_strategic',
    world: 'mind',
    name: 'The Strategic Mind',
    subtitle: 'Ascending Book Steps',
    tag: 'Inner World · Decisions',
    pos: [6.8, 2.2, -4.0],
    color: '#C6A36B',
    body: 'Impossible floating staircases built from stacked books leading toward decision trees and business horizons.',
    highlights: ['Strategy · Operations · Market Analysis · Optimisation']
  },
  {
    id: 'mind_creative',
    world: 'mind',
    name: 'The Creative Mind',
    subtitle: 'Living Gallery',
    tag: 'Inner World · Imagination',
    pos: [-6.2, 1.0, 4.8],
    color: '#B16B4C',
    body: 'A surreal gallery where framed sketches float amidst swirling golden clouds and painterly cosmic light.',
    highlights: ['Sketching · Visual Storytelling · Design Thinking']
  },
  {
    id: 'mind_expressive',
    world: 'mind',
    name: 'The Expressive Mind',
    subtitle: 'Floating Manuscripts',
    tag: 'Inner World · Poetry & Voice',
    pos: [6.2, 1.5, 4.5],
    color: '#E8C58A',
    body: 'Open illuminated manuscripts drifting over glowing mist, representing poetry recitation and public speaking.',
    highlights: ['Poetry · Anchoring · Storytelling · Communication']
  },
  {
    id: 'mind_reflective',
    world: 'mind',
    name: 'The Reflective Mind',
    subtitle: 'Cosmic Horizon',
    tag: 'Inner World · Introspection',
    pos: [0, -0.5, 7.2],
    color: '#7393B3',
    body: 'Calm reflective waters beneath a luminous nebula spiral representing music, silence, and self-awareness.',
    highlights: ['Music · Perspective · Discipline · Growth']
  },
  {
    id: 'mind_curious',
    world: 'mind',
    name: 'The Curious Mind',
    subtitle: 'The Endless Library',
    tag: 'Inner World · Lifelong Learning',
    pos: [0, 4.5, -7.8],
    color: '#365A48',
    body: 'Towering celestial shelves opening into an infinite vortex of stardust, artificial intelligence, and future discovery.',
    highlights: ['Continuous Learning · Technology · AI · Exploration']
  }
];

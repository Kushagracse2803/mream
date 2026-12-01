// Single source of truth for all website content.
// Everything here comes from the client's brochure, GST and Udyam documents.
// Items marked TODO(client) need the client's confirmation before launch.

export const company = {
  name: 'MetaRefine Engineering AM',
  short: 'MREAM',
  tagline: 'Precious Solutions for a Brighter Tomorrow',
  heroLines: ['Engineering Excellence', 'Precious Metal Recovery', 'Sustainable Refining Solutions'],
  intro:
    'MetaRefine Engineering AM (MREAM) provides specialized engineering, equipment and technical consultancy solutions for the precious metals refining and recycling industry.',
  vision:
    'To be a trusted engineering partner for the precious metals industry by delivering practical technologies that improve recovery, productivity and sustainability.',
  mission:
    'To provide customized equipment and technical solutions that help clients build efficient, safe, reliable and environmentally responsible refining operations.',
  commitment: 'Refine smarter, recover more, operate safer, and build a more sustainable future for the metals industry.',
  email: 'rohit.awasthi@metarefineam.com', // TODO(client): confirm mailbox exists
  phone: '+91-8766246529',
  phoneHref: 'tel:+918766246529',
  addressLines: ['Ground Floor, Unit No. 7-005, The Serenas,', 'Sector 36, Sohna, Gurugram,', 'Haryana 122103, India'],
  proprietor: 'Rohit Awasthi',
}

export const audiences = ['Refineries', 'Jewellery manufacturers', 'Recyclers', 'Industrial clients']

export const metals = [
  { symbol: 'Au', name: 'Gold' },
  { symbol: 'Ag', name: 'Silver' },
  { symbol: 'Pt', name: 'Platinum' },
  { symbol: 'Pd', name: 'Palladium' },
  { symbol: 'Cu', name: 'Copper' },
]

export const strengths = [
  { title: 'Refine smarter', text: 'Equipment selection and process optimization tailored to your feed material and plant layout.' },
  { title: 'Recover more', text: 'Stable, consistent systems designed around efficient metal recovery.' },
  { title: 'Operate safer', text: 'Fume extraction, scrubbing and corrosion-resistant construction for safer working conditions.' },
  { title: 'Build sustainably', text: 'Effluent treatment and filtration systems for environmentally responsible operations.' },
]

// Product categories. Capacities are exactly as printed in the brochure.
export const categories = [
  {
    slug: 'electrolysis',
    title: 'Precious Metals Electrolysis Units (Gold / Silver / Copper)',
    blurb: 'Customizable electrolysis units for gold, silver and copper, built in corrosion-resistant PP/PVC/FRP.',
    images: [
      { src: '/products/gold-silver-electrolysis.jpg', alt: 'Gold and silver electrolysis refining cell', fit: 'cover' },
      { src: '/products/copper-electrolysis.jpg', alt: 'Multi-cell copper electrolysis refining plant', fit: 'contain' },
    ],
    items: [
      { name: 'Silver Electrolysis Unit', capacity: '2 kg to 200 kg' },
      { name: 'Gold Electrolysis Unit', capacity: '0.5 kg to 50 kg' },
      { name: 'Copper Electrolysis Unit', capacity: '10 kg to 500 kg' },
    ],
    features: [
      'Customizable capacity, designed as per requirement',
      'Corrosion-resistant construction (PP/PVC/FRP)',
      'Efficient metal recovery with stable, consistent performance',
      'Suitable for varied feed materials: anodes, scrap and process streams',
      'Easy operation and maintenance',
      'Configured to plant layout as per site and process requirements',
    ],
  },
  {
    slug: 'refining',
    title: 'Refining Setups',
    blurb: 'Complete gold and silver refining systems and laboratory parting setups, from small scale to industrial scale.',
    images: [
      { src: '/products/gold-refining.jpg', alt: 'Gold chemical refining system with reactor, precipitation tank and filtration units', fit: 'cover' },
      { src: '/products/silver-refining.jpg', alt: 'Stainless steel silver chemical refining setup', fit: 'cover' },
      { src: '/products/parting-hood.jpg', alt: 'PP fume hood, scrubber and blower for parting', fit: 'contain' },
    ],
    items: [
      { name: 'Gold Refining Setup (small scale)', capacity: '1 kg - 20 kg per batch' },
      { name: 'Gold Refining Setup (industrial scale)', capacity: '20 kg - 100 kg per batch' },
      { name: 'Silver Refining Setup', capacity: '5 kg to 150 kg per batch' },
      { name: 'Lab Parting Setup', capacity: '0.1 kg to 10 kg per batch' },
    ],
    features: [
      'Complete aqua regia refining system with acid dosing and control (HCl, HNO3)',
      'Efficient solid-liquid separation (precipitation and filtration)',
      'Gold recovery with 99.99% purity (as stated by the manufacturer)',
      'Fume control with condenser and scrubber option',
      'Suitable for dore, scrap and various feed materials',
      'Custom design as per plant capacity and layout',
    ],
  },
  {
    slug: 'furnaces',
    title: 'Melting Furnaces',
    blurb: 'Melting and casting equipment for gold, silver and other precious metals.',
    images: [
      { src: '/products/induction-furnace.jpg', alt: 'Tilting induction melting furnace with hydraulic unit and control cabinet', fit: 'cover' },
      { src: '/products/multi-station-furnace.jpg', alt: 'Multi-station induction melting and casting furnace', fit: 'cover' },
      { src: '/products/vacuum-casting.jpg', alt: 'Vacuum bullion casting furnace', fit: 'cover' },
    ],
    items: [
      { name: 'Gold & Silver Melting Furnace', capacity: '1 kg - 200 kg per batch' },
      { name: 'Vacuum Bullion Melting Furnace', capacity: '1 kg - 4 kg per batch' },
      { name: 'Multi Station Induction Furnace', capacity: '1 kg - 4 kg per station' },
    ],
    features: [
      'Suitable for gold, silver and other precious metals',
      'Vacuum furnace ideal for high-purity gold and silver',
      'Multi-station design for continuous operation',
    ],
  },
  {
    slug: 'environmental',
    title: 'Environmental & Utility Systems',
    blurb: 'Fume extraction, dust collection, effluent treatment and cooling systems for cleaner refinery operations.',
    images: [
      { src: '/products/effluent-treatment.jpg', alt: 'Effluent treatment plant process flow', fit: 'contain' },
    ],
    items: [
      { name: 'Scrubber System', capacity: 'Customized to site' },
      { name: 'Jet Bag Filter', capacity: 'Customizable filtration capacity' },
      { name: 'Effluent Treatment Plant', capacity: 'Customized to site' },
      { name: 'Chiller & Cooling Tower', capacity: 'As per requirement' },
    ],
    features: [
      'Fume extraction and gas scrubbing designed for refinery process emissions',
      'Dust and particulate collection with an industrial bag filtration system',
      'Effluent treatment with an evaporator option for concentrated metal recovery',
      'Corrosion-resistant construction and robust steel structures with maintenance access',
    ],
  },
  {
    slug: 'accessories',
    title: 'Accessories & Consumables',
    blurb: 'A complete range of melting, laboratory and refining accessories.',
    images: [
      { src: '/products/graphite-moulds.jpg', alt: 'Graphite ingot moulds', fit: 'contain' },
      { src: '/products/graphite-crucibles.jpg', alt: 'Graphite crucibles', fit: 'contain' },
      { src: '/products/ceramic-bowls.jpg', alt: 'Ceramic melting bowls', fit: 'contain' },
    ],
    items: [
      { name: 'Graphite Moulds & Crucibles', capacity: 'For induction and resistance furnaces' },
      { name: 'Ceramic Melting Bowls', capacity: 'High temperature, high purity' },
      { name: 'Fire Assay Cupels, Lead & Glassware', capacity: 'Lab accessories' },
      { name: 'Oxygen Free Copper', capacity: 'Lab accessory' },
      { name: 'Filter Papers & Cones', capacity: 'Clarification and solid-liquid separation' },
      { name: 'PPE & Safety Accessories', capacity: 'Gloves, goggles, masks, protective wear' },
      { name: 'Filtration Units', capacity: 'Process filtration and residue handling' },
    ],
    features: [
      'Graphite moulds for gold, silver and other precious metals',
      'Chemical-resistant filtration materials',
      'Safety accessories for plant and laboratory use',
    ],
  },
]

export const services = [
  { title: 'Equipment selection', text: 'Choosing the right machines for your metals, feed material and throughput.' },
  { title: 'Process optimization', text: 'Improving efficiency, metal recovery and operational safety of existing operations.' },
  { title: 'Customized system design', text: 'Plant layouts and systems configured to your site and capacity requirements.' },
  { title: 'Technical consultancy', text: 'Practical, engineering-focused guidance across refining, melting and environmental systems.' },
]

// Business registrations. Numbers are copied from the client's certificates.
// TODO(client): verify both on the official portals and get written permission to publish.
export const registrations = [
  {
    title: 'GST Registration',
    issuer: 'Goods and Services Tax, Government of India',
    idLabel: 'GSTIN',
    id: '06BNDPA5801L1ZA',
    rows: [
      ['Legal name', 'Rohit Awasthi'],
      ['Trade name', 'METAREFINE ENGINEERING AM'],
      ['Constitution', 'Proprietorship'],
      ['Type', 'Regular'],
      ['Valid from', '12 October 2026'],
    ],
    verifyUrl: 'https://services.gst.gov.in/services/searchtp',
    verifyLabel: 'Verify on the GST portal',
  },
  {
    title: 'Udyam Registration',
    issuer: 'Ministry of Micro, Small and Medium Enterprises, Government of India',
    idLabel: 'Udyam number',
    id: 'UDYAM-HR-05-0211766',
    rows: [
      ['Enterprise', 'METAREFINE ENGINEERING AM'],
      ['Enterprise type', 'Micro (2026-27)'],
      ['Registered on', '13 October 2026'],
      ['District', 'Gurugram, Haryana'],
    ],
    verifyUrl: 'https://udyamregistration.gov.in/Udyam_Verify.aspx',
    verifyLabel: 'Verify on the Udyam portal',
  },
]

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/solutions', label: 'Products' },
  { to: '/consultancy', label: 'Consultancy' },
  { to: '/registrations', label: 'Registrations' },
  { to: '/contact', label: 'Contact' },
]

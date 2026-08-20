import { Project, Service, HousePlan, InteriorSpace, ProcessStep } from '../types';
import luxuryHeroBg from '../assets/images/luxury_interior_hero_1787261126740.jpg';
import modernVillaBg from '../assets/images/modern_villa_bg_1787261142140.jpg';
import architectStudioBg from '../assets/images/architect_studio_bg_1787261159393.jpg';

export const BACKGROUND_IMAGES = {
  luxuryInterior: luxuryHeroBg,
  modernVilla: modernVillaBg,
  architectStudio: architectStudioBg,
};

export const HERO_DATA = {
  brandName: 'ALPHA INTERIOR DESIGNING',
  tagline: '“Designing Spaces. Creating Experiences.”',
  description:
    'Thoughtful interior design, modern home planning and elegant architectural concepts crafted to turn houses into beautiful, functional spaces.',
  userHeroImage: luxuryHeroBg,
  heroBackgrounds: [
    {
      id: 'luxury-interior',
      title: 'Luxury Villa Living',
      subtitle: 'Double-Height Architectural Volume & Italian Marble',
      image: luxuryHeroBg,
    },
    {
      id: 'modern-villa',
      title: 'Contemporary Villa Façade',
      subtitle: 'Geometric Cantilevers & Ambient Twilight Lighting',
      image: modernVillaBg,
    },
    {
      id: 'architect-studio',
      title: 'Design Studio & Blueprint Desk',
      subtitle: 'Bespoke Architectural Planning & Detailing',
      image: architectStudioBg,
    },
  ],
  fallbackHeroImage: luxuryHeroBg,
};

export const ABOUT_DATA = {
  title: 'WE DESIGN THE WAY YOU LIVE',
  subtitle: 'ABOUT ALPHA INTERIOR DESIGNING',
  description:
    'Alpha Interior Designing brings together creativity, practical space planning and modern aesthetics to create homes that feel beautiful, comfortable and personal. From the first concept to the final visual details, every space is designed with purpose.',
  stats: [
    { label: 'Years of Vision', value: '10+' },
    { label: 'Custom Residencies', value: '140+' },
    { label: 'Space Satisfaction', value: '99%' },
    { label: 'Design Awards', value: '18' },
  ],
  cards: [
    {
      title: 'Creative Design',
      description: 'Unique concepts tailored to the character of each home.',
      icon: 'Sparkles',
      detail: 'Bespoke custom furniture, spatial flow, and distinct focal points crafted uniquely for your lifestyle.',
    },
    {
      title: 'Smart Planning',
      description: 'Thoughtful layouts that balance beauty, movement and functionality.',
      icon: 'LayoutGrid',
      detail: 'Ergonomic circulation, natural ventilation, and optimal square-foot utilization across every room.',
    },
    {
      title: 'Modern Aesthetics',
      description: 'Elegant materials, lighting, textures and architectural details.',
      icon: 'Palette',
      detail: 'Warm ambient illumination, artisanal Italian marble, brushed bronze, and rich natural veneers.',
    },
  ],
};

export const SERVICES_DATA: Service[] = [
  {
    id: 'interior-designing',
    number: '01',
    title: 'Interior Designing',
    tagline: 'Complete Residential & Spatial Curation',
    description:
      'Modern and elegant interiors for living rooms, bedrooms, kitchens and complete homes.',
    iconName: 'Home',
    deliverables: [
      'Comprehensive room-by-room moodboards',
      'Custom cabinetry & bespoke joinery designs',
      'Curated lighting design & fixture schedules',
      'Material, fabric & paint palette curation',
      'False ceiling & architectural paneling details',
    ],
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'house-planning',
    number: '02',
    title: 'House Planning',
    tagline: 'Functional & Optimized Floor Layouts',
    description:
      'Smart floor-plan concepts designed around space, comfort and practical requirements.',
    iconName: 'Compass',
    deliverables: [
      'Zoned functional circulation planning',
      'Sunlight orientation & cross-ventilation analysis',
      'Vastu & modern lifestyle alignment concepts',
      'Accurate dimensioned furniture layout drawings',
      'Vertical zoning & staircase placement models',
    ],
    image:
      'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'front-elevation',
    number: '03',
    title: 'Front Elevation Design',
    tagline: 'Distinctive Façade & Architectural Identity',
    description:
      'Contemporary house-front concepts with balanced proportions, materials and architectural details.',
    iconName: 'Building2',
    deliverables: [
      'Modern geometric façade concepts',
      'Stone cladding, louvers & HPL panel details',
      'Architectural exterior accent lighting plan',
      'Boundary wall, gate & landscaping integration',
      'Daytime and twilight exterior visualization',
    ],
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: '3d-visualization',
    number: '04',
    title: '3D Visualization',
    tagline: 'Photorealistic Digital Concepting',
    description:
      'Realistic visual concepts that help clients understand how their home can look before execution.',
    iconName: 'Eye',
    deliverables: [
      'Ultra-high resolution 4K raytraced renders',
      'Material texture & specular lighting accuracy',
      '360-degree panoramic virtual room walk-throughs',
      'Day vs. Warm evening lighting comparisons',
      'Colorway and furniture variation previews',
    ],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'modern-villa',
    number: '01',
    title: 'Modern Villa',
    category: 'Exterior Architecture & Landscaping',
    location: 'Bespoke Residential Enclave',
    area: '5,800 Sq. Ft.',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85',
    shortDescription:
      'Contemporary exterior with clean architectural lines, large windows and elegant material combinations.',
    fullDescription:
      'A masterclass in contemporary residential architecture featuring cantilevers, double-height glazing, dark quartzite stone accents, and seamless indoor-outdoor transitions. Designed to capture ambient northern light while shielding against afternoon heat.',
    highlights: [
      'Double-height floor-to-ceiling thermal glazed panels',
      'Warm natural teak soffits with recessed continuous linear LEDs',
      'Floating cantilever balcony with frameless glass balustrades',
      'Monolithic slate stone feature wall with integrated waterfall cascade',
    ],
    features: {
      bedrooms: 5,
      bathrooms: 6,
      floors: 'G + 2 Levels',
      style: 'Ultra-Modern Minimalist',
    },
  },
  {
    id: 'luxury-family-home',
    number: '02',
    title: 'Luxury Family Home',
    category: 'Full Home Interior & Architecture',
    location: 'Urban Estate Sanctuary',
    area: '4,400 Sq. Ft.',
    year: '2025',
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    shortDescription:
      'A balanced residential design combining comfortable planning with premium interior detailing.',
    fullDescription:
      'Crafted for multi-generational harmony, this luxury residence merges private retreat suites with an expansive open-concept great room. Calacatta gold marble, fluted walnut panels, and soft brushed champagne metal details define the soothing palette.',
    highlights: [
      'Seamless Italian Statuario marble continuous flooring',
      'Fluted smoked oak paneling with hidden flush acoustic doorways',
      'Custom chandelier installations paired with warm 2700K ambient cove lighting',
      'Bespoke culinary island with concealed dry kitchen and spice scullery',
    ],
    features: {
      bedrooms: 4,
      bathrooms: 5,
      floors: 'G + 1 Level',
      style: 'Contemporary Luxury',
    },
  },
  {
    id: 'contemporary-duplex',
    number: '03',
    title: 'Contemporary Duplex',
    category: 'Architecture & Smart House Planning',
    location: 'Prime Metropolitan Heights',
    area: '3,600 Sq. Ft.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=85',
    shortDescription:
      'A modern duplex concept focused on efficient space planning, natural light and a sophisticated façade.',
    fullDescription:
      'Designed to maximize a compact urban footprint without compromising volume or majesty. A sculptural floating helical staircase acts as the central spine connecting the double-height social lounge with the upper private library and bedrooms.',
    highlights: [
      'Sculptural cantilevered timber and steel open-riser staircase',
      'Louvered exterior screens providing privacy while filtering dappled sunlight',
      'Mezzanine study terrace overlooking the central living lounge',
      'Integrated smart climate zoning and acoustic insulation system',
    ],
    features: {
      bedrooms: 4,
      bathrooms: 4,
      floors: 'Duplex (2 Levels)',
      style: 'Architectural Duplex',
    },
  },
  {
    id: 'minimal-modern-residence',
    number: '04',
    title: 'Minimal Modern Residence',
    category: 'Interior Architecture & Bespoke Styling',
    location: 'Serene Suburban Plot',
    area: '2,900 Sq. Ft.',
    year: '2024',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85',
    shortDescription:
      'A clean architectural concept using simple forms, warm materials and functional spaces.',
    fullDescription:
      'An understated sanctuary built around calm geometry, honest raw textures, and clutter-free living. Microcement walls, warm neutral bouclé upholstery, and floor-to-ceiling pocket doors establish a sense of continuous serenity.',
    highlights: [
      'Seamless micro-cement walls and micro-terrazzo floor finish',
      'Concealed floor-to-ceiling frameless magnetic pivot doors',
      'Deep recessed skylights channeling diffuse natural daylighting',
      'Integrated minimalist joinery with flush touch-latch cabinetry',
    ],
    features: {
      bedrooms: 3,
      bathrooms: 3,
      floors: 'Single Level Extended',
      style: 'Warm Minimalism',
    },
  },
];

export const HOUSE_PLANS_DATA: HousePlan[] = [
  {
    id: '2bhk-plan',
    type: '2BHK House Plan',
    title: 'Smart Compact Residence',
    idealFor: 'Couples & Small Families (30x40 / 30x50 ft. Plots)',
    plotSize: '1,200 - 1,500 Sq. Ft.',
    builtUpArea: '1,050 Sq. Ft. Built-up',
    description:
      'An efficient layout maximizing usable carpet area with zero corridor wastage. Features open living-dining, modular kitchen with utility wash balcony, and two spacious en-suite bedrooms.',
    rooms: [
      'Master Bedroom (14ft x 12ft) with En-suite',
      'Guest / Kid Bedroom (12ft x 11ft)',
      'Open Living & Dining Lounge (18ft x 13ft)',
      'Modular L-Shape Kitchen & Utility Yard',
      'Foyer & Powder Bathroom',
    ],
    keyAspects: [
      'Cross-ventilation between front balcony and rear utility',
      'Defined private zone secluded from entry foyer',
      'Optimized column positions for cost-effective construction',
    ],
    planImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '3bhk-plan',
    type: '3BHK House Plan',
    title: 'Grand Family Layout',
    idealFor: 'Modern Growing Families (40x60 ft. Plots)',
    plotSize: '2,400 Sq. Ft. Plot',
    builtUpArea: '1,950 Sq. Ft. Built-up',
    description:
      'A balanced architectural layout separating public hosting spaces from private master sanctuaries. Includes a dedicated pooja/prayer nook, expansive balcony deck, and walk-in dresser.',
    rooms: [
      'Grand Master Suite with Walk-in Closet & Spa Bath',
      'Parents Bedroom with Attached Bath & Garden View',
      'Children Study Bedroom with Built-in Wardrobes',
      'Formal Living + Family Dining Hall (24ft x 15ft)',
      'Parallel Gourmet Kitchen + Separate Dry Pantry',
    ],
    keyAspects: [
      'East-facing sunlight channels into breakfast and prayer zones',
      'Dual balconies providing green views and breeze circulation',
      'Acoustic buffer walls between living areas and sleeping quarters',
    ],
    planImage:
      'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: '4bhk-plan',
    type: '4BHK House Plan',
    title: 'Luxury Villa Blueprint',
    idealFor: 'Spacious Residential & Multi-Gen Living (50x80 ft. Plots)',
    plotSize: '4,000 Sq. Ft. Plot',
    builtUpArea: '3,200 Sq. Ft. Built-up',
    description:
      'Generous spatial zoning with double-height volume in the central living pavilion. Comprises four palatial master suites, private home theatre lounge, and servant quarter with separate access.',
    rooms: [
      '4 Master Suites each with Walk-in Dressers & Attached Baths',
      'Double-Height Formal Living Room & Entertainment Deck',
      'Island Kitchen with Breakfast Counter & Scullery',
      'Home Automation & Server Room Hub',
      'Covered 2-Car Porch & Landscaped Courtyard',
    ],
    keyAspects: [
      'Central internal courtyard bringing greenery and light inside',
      'Dedicated staff quarters with independent exterior entry',
      'Flexible upper lounge convertible into private office or gym',
    ],
    planImage:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'duplex-plan',
    type: 'Duplex House Plan',
    title: 'Multi-Level Architectural Concept',
    idealFor: 'Vertical Urban Living & Independent Floor Separation',
    plotSize: '30x50 / 40x50 ft. Plots',
    builtUpArea: '2,600 Sq. Ft. across 2 Floors',
    description:
      'Smart vertical division featuring social entertaining and guest suite on Ground Floor, with three private family bedrooms, lounge, and open sky terrace on the First Floor.',
    rooms: [
      'Ground: Formal Living, Kitchen, Dining, Guest Suite, Car Port',
      'First Floor: Master Suite, 2 Kids Rooms, Family Lounge',
      'Architectural Helical / Dog-legged Central Staircase',
      'Open Sky Terrace with Pergola & Outdoor Barbeque Nook',
      'Utility & Washing Machine Enclosure',
    ],
    keyAspects: [
      'Visual connectivity through double-height living cut-out',
      'Complete structural load-bearing efficiency with aligned spans',
      'Private terrace designed for stargazing and evening family leisure',
    ],
    planImage:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80',
  },
];

export const INTERIOR_SPACES: InteriorSpace[] = [
  {
    id: 'living-room',
    spaceName: 'Living Room',
    subtitle: 'The Heart of Conversation & Hospitality',
    description:
      'Elegant furniture arrangement, balanced lighting and comfortable spatial planning.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    materialPalette: ['Italian Travertine', 'Fluted Walnut', 'Bouclé Fabric', 'Brushed Brass'],
    lightingDesign: '3-tier warm ambient coves, focal spotlighting, and sculptural floor luminaire.',
    keyFeatures: [
      'Curated conversational seating with customized low-slung sofas',
      'Sleek floating media console with hidden wiring channels',
      'Acoustically treated wall paneling for crystal-clear sound',
    ],
  },
  {
    id: 'bedroom',
    spaceName: 'Bedroom',
    subtitle: 'A Serene Sanctuary for Rest & Restoration',
    description:
      'Calm, comfortable and personalized interiors with warm lighting and refined materials.',
    image:
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
    materialPalette: ['Smoked Oak Veneer', 'Belgian Linen', 'Muted Cashmere', 'Bronze Hardware'],
    lightingDesign: 'Independent bedside dimmable drop pendants, floor wash lights, and warm reading spots.',
    keyFeatures: [
      'Custom upholstered headboard wall extending across bedside units',
      'Integrated floor-to-ceiling tinted glass walk-in wardrobe with sensor LEDs',
      'Automated blackout drapery recessed in hidden ceiling pelmets',
    ],
  },
  {
    id: 'kitchen',
    spaceName: 'Kitchen',
    subtitle: 'Culinary Efficiency Meets Modern Refinement',
    description:
      'Functional kitchen planning with smart storage and modern finishes.',
    image:
      'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    materialPalette: ['Quartz Composite Countertop', 'Matte Acrylic Shutters', 'Blackened Steel', 'Ceramic Splashback'],
    lightingDesign: 'Continuous 4000K under-cabinet task illumination with warm perimeter downlights.',
    keyFeatures: [
      'Ergonomic golden-triangle planning for hob, sink, and refrigerator',
      'Heavy-duty tandem drawers, magic corners, and pull-out pantry towers',
      'Concealed chimney ducting and high-performance seamless suction design',
    ],
  },
  {
    id: 'dining-area',
    spaceName: 'Dining Area',
    subtitle: 'Where Meals Turn into Lasting Memories',
    description:
      'A welcoming space designed around comfort, proportion and visual harmony.',
    image:
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80',
    materialPalette: ['Solid Teak Wood', 'Polished Statuario Quartz', 'Cognac Leather', 'Frosted Amber Glass'],
    lightingDesign: 'Centered designer statement chandelier positioned precisely 30 inches above the table.',
    keyFeatures: [
      'Handcrafted 8-seater dining table with sculptural pedestal base',
      'Complementary buffet credenza with bar display & ambient glassware backlighting',
      'Direct visual connection to garden courtyard / outdoor landscape',
    ],
  },
];

export const PHILOSOPHY_DATA = {
  sectionTitle: 'DESIGN WITH PURPOSE',
  quote:
    '“Good design is not only about how a space looks. It is about how naturally the space works, feels and becomes part of everyday life.”',
  principles: [
    {
      name: 'FORM',
      tagline: 'Sculptural Balance',
      description: 'Clean architectural shapes and elegant visual balance.',
      detail: 'Every silhouette, proportion, and line is curated to bring clarity, grandeur, and enduring visual harmony.',
    },
    {
      name: 'FUNCTION',
      tagline: 'Practical Flow',
      description: 'Every area is planned around real-life use.',
      detail: 'Spaces that adapt gracefully to everyday routines, clutter-free storage, intuitive circulation, and effortless ergonomics.',
    },
    {
      name: 'FEEL',
      tagline: 'Atmospheric Soul',
      description: 'Lighting, textures, materials and details create the atmosphere.',
      detail: 'The sensory magic of tactile materials, warm calibrated lighting, acoustic calm, and emotional comfort.',
    },
  ],
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'DISCOVER',
    subtitle: 'Vision & Spatial Assessment',
    description: "Understand the client's requirements, lifestyle and space.",
    timeframe: 'Phase 1 • 3-5 Days',
    deliverables: [
      'Comprehensive lifestyle & functional questionnaire',
      'On-site laser measurements & structural assessment',
      'Initial moodboard & spatial zoning direction',
    ],
  },
  {
    step: '02',
    title: 'PLAN',
    subtitle: 'Layout & Architectural Floor Concept',
    description: 'Develop the concept, layout and design direction.',
    timeframe: 'Phase 2 • 5-7 Days',
    deliverables: [
      '2D dimensioned floor-plan options with circulation paths',
      'Vastu & natural lighting optimization',
      'Furniture placement & preliminary civil layout',
    ],
  },
  {
    step: '03',
    title: 'VISUALIZE',
    subtitle: '3D Photorealistic Modeling',
    description: 'Create detailed visual concepts and design presentations.',
    timeframe: 'Phase 3 • 7-10 Days',
    deliverables: [
      'High-definition 3D perspective renders of key spaces',
      'Day and warm evening lighting simulation',
      'Material and texture color harmony walk-through',
    ],
  },
  {
    step: '04',
    title: 'REFINE',
    subtitle: 'Material Curation & Final Details',
    description: 'Improve materials, colours, furniture, lighting and details.',
    timeframe: 'Phase 4 • 4-6 Days',
    deliverables: [
      'Physical material swatches (Veneers, stones, fabrics, metals)',
      'Detailed false ceiling, electrical & plumbing schematics',
      'Bespoke joinery & carpentry shop drawings',
    ],
  },
  {
    step: '05',
    title: 'DELIVER',
    subtitle: 'Execution Blueprint & Handover',
    description: 'Create a final design concept ready for execution.',
    timeframe: 'Phase 5 • Final Handover',
    deliverables: [
      'Comprehensive master execution design binder (PDF & CAD)',
      'Accurate Bill of Quantities (BOQ) with material specifications',
      'Vendor coordination & milestone site review schedule',
    ],
  },
];

export const CONTACT_INFO = {
  companyName: 'Alpha Interior Designing',
  tagline: 'Designing Spaces. Creating Experiences.',
  phonePlaceholder: '+91 XXXXX XXXXX',
  emailPlaceholder: 'hello@alphainteriordesigning.com',
  address: 'Studio Alpha, Architecture & Interior Design Studio',
  timings: 'Monday – Saturday: 10:00 AM – 7:30 PM',
  consultationTypes: [
    'Complete Interior Designing',
    'House Planning / Naksha',
    'Front Elevation Design',
    '3D Visualization & Walkthrough',
    'Renovation & Remodeling',
    'Commercial / Villa Project',
  ],
};

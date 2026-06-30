import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'res-arch',
    title: 'Residential Architecture & Luxury Villas',
    category: 'Architecture',
    description: 'Bespoke design for exceptional private residences, family estates, and luxury coastal or hillside villas.',
    details: [
      'Site analysis & microclimate-responsive layout planning',
      'Custom spatial choreography & volumetric configurations',
      'High-performance, sustainable passive-house integration',
      'Double-height pavilions & cantilevered structural layouts'
    ],
    iconName: 'Home'
  },
  {
    id: 'comm-arch',
    title: 'Commercial Buildings & Retail Design',
    category: 'Architecture',
    description: 'High-performance corporate headquarters, high-density towers, and signature high-end fashion or retail boutiques.',
    details: [
      'Iconic volumetric building facade systems',
      'Dynamic shading & integrated solar panel facades',
      'High-efficiency retail zoning & customer journey planning',
      'Urban public integration & pedestrian pathways'
    ],
    iconName: 'Building2'
  },
  {
    id: 'hosp-design',
    title: 'Hospitality, Café & F&B Design',
    category: 'Architecture',
    description: 'Immersive spaces for luxury hotels, fine dining restaurants, cafes, and moody subterranean pubs and cocktail lounges.',
    details: [
      'Theme & conceptual sensory storytelling',
      'Acoustic resonance control & custom wood baffling',
      'Specialized commercial extraction & kitchen planning',
      'Moody ambient light integration & focal bar designs'
    ],
    iconName: 'UtensilsCrossed'
  },
  {
    id: 'int-design',
    title: 'High-End Interior Design & Office Interiors',
    category: 'Interior',
    description: 'Tactile, minimalist interiors that blend warm natural materials, stone textures, and custom furniture pieces.',
    details: [
      'Custom stone blocks, basalt, and millwork integration',
      'Biophilic co-working desk designs & acoustic pods',
      'Curation of rare art, iconic mid-century furniture, & textures',
      'Flush invisible trim & shadow-gap wall assemblies'
    ],
    iconName: 'Compass'
  },
  {
    id: 'land-design',
    title: 'Landscape Design & Zen Gardens',
    category: 'Landscape',
    description: 'Harmonious integration of slate pavements, water channels, and sculpted specimen pine trees with architectural volumes.',
    details: [
      'Cascading water terrace and retention pond engineering',
      'Specimen plant sourcing (bonsai pines, local mosses)',
      'Slate walkway alignment & night contour glow lights',
      'Climate-resilient drainage & geological stabilization'
    ],
    iconName: 'Trees'
  },
  {
    id: 'consult-vis',
    title: '3D Visualization & Turnkey Consultations',
    category: 'Consultation',
    description: 'Hyper-realistic cinematic renders, walkthroughs, construction engineering guidance, and end-to-end turnkey handovers.',
    details: [
      'Photorealistic material and light simulation renders',
      'Structural pile and canyon slope engineering consultation',
      'End-to-end procurement of bespoke materials & furniture',
      'Supervised hand-craftsmanship and detail execution'
    ],
    iconName: 'Sparkles'
  }
];

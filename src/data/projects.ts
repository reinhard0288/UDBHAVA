import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'stone-house',
    name: 'The Stone House',
    category: 'residential',
    location: 'Beverly Hills, California',
    year: '2025',
    area: '12,500 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A monolithic private residence carved from local travertine and French limestone, rising seamlessly out of its steep hillside site with views of the canyon.',
    story: 'Studio Udbhava was commissioned to design a sanctuary that felt heavy and permanent, yet flooded with weightless light. Our approach merged rough-split stone facades with crisp, absolute concrete planes, creating an interplay between geological time and contemporary living.',
    concept: 'Geological Monolith. The structure is conceived as an excavated block of limestone, divided by a continuous light well that channels sunlight deep into subterranean living levels. Reflecting water channels connect the primary entries with the outer gardens.',
    requirements: [
      'Maximize absolute privacy from adjacent luxury residences.',
      'Provide a 75-foot indoor-outdoor swimming pool.',
      'Incorporate a private art gallery for large-format contemporary paintings.',
      'Maintain ultra-low carbon footprint through high thermal mass and passive cooling.'
    ],
    challenges: 'The extreme 38-degree slope presented continuous structural and soil stabilization hazards. Strict local height limits demanded a layout that stepped down the cliffside without obstructing neighbors.',
    solutions: 'We engineered a system of cascading friction piles and retaining concrete chambers that act as both geological anchoring and double-height gallery volumes. Natural ventilation channels pull cool canyon air upwards through the main atrium.',
    materials: [
      { name: 'Brushed Italian Travertine', type: 'Cladding', description: 'Pororose travertine blocks with custom water-jet finish for textured softness.' },
      { name: 'Self-Consolidating White Concrete', type: 'Structure', description: 'Ultra-refined concrete walls cast on site with custom-milled Douglas fir formwork.' },
      { name: 'Brushed Charcoal Oak', type: 'Flooring', description: 'Hand-scraped planks of sustainable European oak, treated with active pigments.' }
    ],
    lighting: [
      { type: 'Recessed Linear Cove', effect: 'Ambient Glow', spec: '2400K ultra-warm dim-to-warm LEDs aligned flush with ceiling recesses.' },
      { type: 'Skylight Aperture Washers', effect: 'Natural Light', spec: 'Custom double-laminated glass voids that direct midday sun along textured concrete shafts.' }
    ],
    furniture: [
      { piece: 'Togo Modular Sofa', designer: 'Michel Ducaroy', description: 'Upholstered in matte sand-beige wool, grounding the main living space.' },
      { piece: 'LC4 Chaise Longue', designer: 'Le Corbusier', description: 'Black leather and chrome, accentuating the glass viewing pavilion.' }
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-architecture-villa-on-a-sunny-day-4712-large.mp4'
  },
  {
    id: 'olive-villa',
    name: 'The Olive Villa',
    category: 'residential',
    location: 'Peloponnese, Greece',
    year: '2024',
    area: '6,200 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A minimalist pavilion floating above ancient olive terraces, framed by scorched-timber overhangs and panoramic views of the Aegean Sea.',
    story: 'Designed as a holiday retreat for an international writer, The Olive Villa reinterprets classic Cycladic architecture through modern timber tectonics and hyper-minimalist concrete layouts.',
    concept: 'Suspended Landscape. By raising the primary living platform half a meter off the soil, we preserved the root networks of century-old olive trees while giving the building the lightness of a seaside dock.',
    requirements: [
      'Incorporate an independent writer’s pavilion separated from the main living volume.',
      'Preserve all existing mature olive trees without relocating them.',
      'Achieve off-grid self-sufficiency via hidden solar roof tiles.',
      'Frame unobstructed sunset horizons from every primary bedroom.'
    ],
    challenges: 'The rocky shoreline geology was highly resistant to standard trenching, and local environmental regulations prohibited heavy machinery that would threaten surrounding groves.',
    solutions: 'We utilized lightweight micro-piles hand-drilled into bedrock, holding a pre-fabricated steel-and-laminated-wood chassis assembled by hand on-site.',
    materials: [
      { name: 'Charred Cedar (Shou Sugi Ban)', type: 'Overhangs & Facade', description: 'Traditional Japanese-method heat-treated cedar providing natural rot and insect resistance.' },
      { name: 'Acid-Etched Microcement', type: 'Flooring', description: 'Continuous light grey concrete finish reflecting Mediterranean sunlight.' }
    ],
    lighting: [
      { type: 'Hidden Linear LED Strip', effect: 'Floating Perimeter', spec: 'Waterproof 2700K strips installed under cantilevered concrete slabs.' }
    ],
    furniture: [
      { piece: 'Jeanneret Easy Chair', designer: 'Pierre Jeanneret', description: 'Teak and woven cane accent chairs bringing organic texture.' }
    ]
  },
  {
    id: 'monolith-cafe',
    name: 'Monolith Cafe',
    category: 'cafe',
    location: 'Bangalore, India',
    year: '2025',
    area: '2,800 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A brutalist espresso escape, featuring raw microcement textures, monolithic sandblasted stone bars, and soft custom copper light wells.',
    story: 'In the busy heart of Bangalore, Monolith Cafe provides a sanctuary of tactile quiet. Every table is integrated directly into heavy cast concrete fixtures, encouraging a ritualistic approach to coffee.',
    concept: 'Sculpted Cave. The interior space acts as a continuous plaster carving, utilizing gentle radius corners and deep-set seating niches to filter out external traffic noise.',
    requirements: [
      'Establish a 360-degree coffee brewing island.',
      'Deliver acoustic tranquility despite immediate proximity to a primary highway lane.',
      'Incorporate locally manufactured sandblasted block stone.'
    ],
    challenges: 'The high ceiling height and parallel concrete structural walls generated significant sound echo, incompatible with intimate conversations.',
    solutions: 'We developed acoustic insulation panels concealed behind textured straw-and-clay plaster finishes, achieving high acoustic absorption while preserving the raw brutalist aesthetic.',
    materials: [
      { name: 'Straw-Plaster Clay Plaster', type: 'Wall Finish', description: 'A custom, sound-absorbing acoustic plaster with textured straw grains.' },
      { name: 'Sandblasted Granite Block', type: 'Coffee Bar', description: 'A massive 4-ton solid block of local grey granite, split by hand.' }
    ],
    lighting: [
      { type: 'Polished Brass Spotlights', effect: 'Targeted warmth', spec: 'Focused narrow-beam spot fixtures highlighting the hand-drip stations.' }
    ],
    furniture: [
      { piece: 'Aalto Stool 60', designer: 'Alvar Aalto', description: 'Birch laminate three-legged stools creating simple accents.' }
    ]
  },
  {
    id: 'aura-dining',
    name: 'Aura Fine Dining',
    category: 'restaurant',
    location: 'Mumbai, India',
    year: '2026',
    area: '5,500 sq ft',
    status: 'In Design',
    coverImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A multi-sensory dining space wrapped in continuous steam-bent timber arches, celebrating fluid light and micro-textured stone surfaces.',
    story: 'Our concept for Aura centers on the ancient culinary element of fire and smoke. The ceiling rises and flows like hot rising thermal currents, realized through 1,200 unique CNC-milled oak ribs.',
    concept: 'Fluid Canopy. Bent wooden ribbons descend from the ceiling, morphing into high-backed booths, wine racks, and custom acoustic sound baffles.',
    requirements: [
      'Accommodate a live central chef table with integrated smoke-extraction hoods.',
      'Provide private, acoustics-isolated tasting rooms for premium patrons.',
      'Blend heavy charcoal finishes with gold highlights.'
    ],
    challenges: 'Integrating high-efficiency mechanical extraction and commercial ventilation above the cooking zones without puncturing the structural wooden arches.',
    solutions: 'We designed double-skinned architectural columns that serve as mechanical intake ducts, concealing heavy-duty airflow mechanics inside the support layout.',
    materials: [
      { name: 'Steam-Bent Red Oak', type: 'Ceiling Ribbon', description: 'FSC-certified oak, steam-bent and stained with non-toxic dark charcoal dye.' },
      { name: 'Brushed Brass Strips', type: 'Inlays', description: 'Subtle 5mm brass strips defining the floor transitions.' }
    ],
    lighting: [
      { type: 'Fiber-Optic Micro Points', effect: 'Starry Sky canopy', spec: 'Individually addressable micro-LEDs creating a organic twinkling mesh over tables.' }
    ],
    furniture: [
      { piece: 'Cherner Dining Chair', designer: 'Norman Cherner', description: 'Molded plywood chairs with slender wooden legs.' }
    ]
  },
  {
    id: 'velvet-lounge',
    name: 'The Velvet Lounge',
    category: 'pub',
    location: 'London, UK',
    year: '2024',
    area: '4,200 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1485182708500-e8f1f318ba72?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1574096079513-d8259312b785?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A moody, subterranean cocktail bar and lounge combining rich emerald velvets, fluted dark marble surfaces, and reflective gold brass arches.',
    story: 'Located in a historic brick cellar beneath Soho, Velvet Lounge is an exercise in cozy glamour. Studio Udbhava restored the old Victorian vaulted ceilings, pairing them with luxurious mid-century furniture.',
    concept: 'Subterranean Oasis. Warm brass arches structure the space, acting as framing devices that make the low-ceilinged vault feel deep, safe, and exclusive.',
    requirements: [
      'Restore and clean structural historic 1880s brick vaulted arches.',
      'Accommodate a central glowing bar holding over 400 spirit bottles.',
      'Install customized mechanical ventilation to supply fresh, filtered underground air.'
    ],
    challenges: 'High subterranean water vapor levels threatened plaster finishes and high-end textiles. Access was strictly through a narrow 4-foot staircase.',
    solutions: 'We treated all brick with non-film-forming breathability sealants and fabricated the main brass bar in micro-modules that were bolted together inside the cellar.',
    materials: [
      { name: 'Emerald Cotton Velvet', type: 'Upholstery', description: 'Italian-woven high-durability velvet with stain-resistant coating.' },
      { name: 'Fluted Nero Marquina Marble', type: 'Bar Facade', description: 'Hand-carved marble panels creating textured vertical ridges.' }
    ],
    lighting: [
      { type: 'Hidden Warm LED Profiles', effect: 'Brick Wash', spec: '2200K linear grazers showing off the historic texture of the brick ceiling.' }
    ],
    furniture: [
      { piece: 'Platner Lounge Chair', designer: 'Warren Platner', description: 'Gold-plated steel wire chairs with velvet cushioning.' }
    ]
  },
  {
    id: 'atrium-hub',
    name: 'The Atrium Hub',
    category: 'commercial',
    location: 'Hyderabad, India',
    year: '2025',
    area: '24,000 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A massive biophilic co-working atrium featuring floating meeting pods, suspended vertical gardens, and an abundance of daylight.',
    story: 'The Atrium Hub redefines corporate culture by centering work around nature. We opened up three floors of a conventional concrete frame, inserting an expansive central garden court under a high-performance ETFE roof.',
    concept: 'Biophilic Oxygenator. The building acts as a living system, utilizing natural thermodynamic pressure differences to pull fresh air up through biological plant filters.',
    requirements: [
      'Create workspace for 350 design professionals.',
      'Maintain an interior temperature 5°C cooler than outside without mechanical air conditioning.',
      'Utilize strictly local, fast-renewing bamboo and timber structures.'
    ],
    challenges: 'Removing massive central structural bays from a standard concrete deck system to create the atrium without collapsing the upper floor systems.',
    solutions: 'We installed custom post-tensioned steel truss rings that transfer structural floor loads to the outer perimeter shear walls.',
    materials: [
      { name: 'Laminated Bamboo Beams', type: 'Floating Pods', description: 'Engineered multi-layered bamboo trusses with steel connection joints.' },
      { name: 'Rough-Cast Terrazzo', type: 'Atrium Flooring', description: 'White aggregate combined with local river stones.' }
    ],
    lighting: [
      { type: 'Intelligent Daylight Mirrors', effect: 'Heliostat Reflector', spec: 'Motorized rooftop mirrors tracking the sun to direct natural beams down into the lower court.' }
    ],
    furniture: [
      { piece: 'Womb Chair & Ottoman', designer: 'Eero Saarinen', description: 'Classic red and grey configurations for comfortable deep work.' }
    ]
  },
  {
    id: 'obsidian-boutique',
    name: 'Obsidian Boutique',
    category: 'interior',
    location: 'New York City, New York',
    year: '2025',
    area: '3,400 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1618219944342-824e40a13285?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A dark, cinematic high-end retail boutique featuring chiseled volcanic rock pillars, sandblasted steel racks, and precise contrast lighting.',
    story: 'Obsidian Boutique is a luxury conceptual retail flagship in Soho. By reducing the color palette strictly to matte charcoal and slate grey, we made the luxury fashion garments appear as vibrant floating art pieces.',
    concept: 'Architectural Shadow. The design strips away all conventional ceiling trims, moldings, and baseboards, achieving an absolute planar envelope where shadows are carefully choreographed.',
    requirements: [
      'Integrate 14 volcanic stone display pillars weighing up to 2 tons each.',
      'Deliver completely hidden perimeter clothing racks with no visible mounting plates.',
      'Install acoustic leather walls in dressing lounge compartments.'
    ],
    challenges: 'Standard building wood joist floors in the historic Soho structure could not hold the high concentrated weight loads of the volcanic stone pillars.',
    solutions: 'We designed a low-profile structural steel frame that distributes the weight across three heavy cast-iron building floor arches below.',
    materials: [
      { name: 'Basalt Volcanic Stone', type: 'Display Columns', description: 'Chiseled by hand in central India, showcasing rich texture.' },
      { name: 'Charcoal Micro-Suede', type: 'Acoustic Panels', description: 'Sound-dampening acoustic panels on dressing compartment walls.' }
    ],
    lighting: [
      { type: 'High-Color-Rendering Spotlights', effect: 'Precision Beam', spec: '98 CRI museum-grade 3000K spotlights highlighting garments with perfect accuracy.' }
    ],
    furniture: [
      { piece: 'Barcelona Daybed', designer: 'Mies van der Rohe', description: 'Black tufted leather daybed centering the VIP shopping area.' }
    ]
  },
  {
    id: 'lumina-sanctuary',
    name: 'Lumina Sanctuary',
    category: 'hospitality',
    location: 'Udaipur, India',
    year: '2026',
    area: '45,000 sq ft',
    status: 'Under Construction',
    coverImage: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1618221469555-7f3af977257a?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A premium lakeside wellness sanctuary composed of raw sand-beige concrete volumes, infinity channels, and peaceful courtyard gardens.',
    story: 'Lumina Sanctuary reinterprets classic Rajasthani courtyard architecture through minimalist concrete blocks and clean water avenues, framing peaceful lakeside views.',
    concept: 'Water Pathways. Moving water serves as both acoustic shield and natural path indicator, connecting the lobby, guest villas, and subterranean spa zones.',
    requirements: [
      'Accommodate 24 individual private villas with individual dipping pools.',
      'Design a geothermal cooling network utilizing thermal masses in lakeside mud.',
      'Preserve the continuous lakeside heritage tree outline.'
    ],
    challenges: 'The high seasonal lake water levels threatened the low subterranean meditation chambers with flooding.',
    solutions: 'We cast the entire lower level inside a continuous double-wall hydrophobic concrete vault, utilizing an continuous sump-pump network powered by solar arrays.',
    materials: [
      { name: 'In-Situ Sand Concrete', type: 'Structure', description: 'Concrete mixed with local golden sands, cured with matte textured forms.' },
      { name: 'White Makrana Marble', type: 'Paving & Courtyards', description: 'Famous translucent white marble blocks reflecting light.' }
    ],
    lighting: [
      { type: 'Underwater Fiber Optic Lights', effect: 'Ethereal Pool Glow', spec: 'Soft underwater lights illuminating the natural green marble pool interiors.' }
    ],
    furniture: [
      { piece: 'Custom Teak Sun Loungers', designer: 'Studio Udbhava Design', description: 'Minimalist solid plantation teak lounges with cream weather-safe canvas.' }
    ]
  },
  {
    id: 'helix-tower',
    name: 'The Helix Tower',
    category: 'commercial',
    location: 'Frankfurt, Germany',
    year: '2026',
    area: '180,000 sq ft',
    status: 'In Design',
    coverImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1498084393753-b411b2d26b34?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A modern, high-rise corporate office tower characterized by a curving double-skin facade and dynamic self-shading solar wings.',
    story: 'Helix Tower demonstrates that high-density office high-rises can be fully sustainable. The spiraling structural core creates a natural wind funnel that provides cross-ventilation to all office floors.',
    concept: 'Aerodynamic Spiral. The tower twisting form minimizes wind shear loads, allowing for a 35% reduction in concrete and steel support structures.',
    requirements: [
      'Achieve standard net-zero carbon operations.',
      'Incorporate multi-level public pocket gardens suspended every four levels.',
      'Incorporate solar glass arrays inside the outer facade panels.'
    ],
    challenges: 'Compensating for dynamic structural torsion twisting forces created by the 12-degree spiral rotation of each sequential upper floor plate.',
    solutions: 'We engineered a centralized reinforced circular concrete core coupled with peripheral outrigger trusses that absorb lateral shear force wind loads.',
    materials: [
      { name: 'Electrochromic Smart Glass', type: 'Facade Windows', description: 'Glass panels that dynamically adjust tint based on direct sunlight levels.' },
      { name: 'Anodized Matte Bronze Aluminum', type: 'Facade Fins', description: 'Extruded custom shapes providing high shading and classic accents.' }
    ],
    lighting: [
      { type: 'Dynamic Sky-Garden Projectors', effect: 'Moonlight Wash', spec: 'Soft, high-angle lights washing the suspended gardens, blending into the city skyline.' }
    ],
    furniture: [
      { piece: 'Eames Aluminum Group', designer: 'Charles & Ray Eames', description: 'Classic mesh chairs equipping all primary boardrooms.' }
    ]
  },
  {
    id: 'zen-oasis',
    name: 'Zen Oasis Gardens',
    category: 'landscape',
    location: 'Kyoto, Japan',
    year: '2024',
    area: '18,500 sq ft',
    status: 'Completed',
    coverImage: 'https://images.unsplash.com/photo-1558904541-efa8c1a68fc6?auto=format&fit=crop&q=85&w=1600',
    completedImages: [
      'https://images.unsplash.com/photo-1558904541-efa8c1a68fc6?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=85&w=1200',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=85&w=1200'
    ],
    renders: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=85&w=1200'
    ],
    constructionImages: [
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=85&w=1200'
    ],
    floorPlanImage: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&q=85&w=1200',
    overview: 'A premium landscape design combining massive black slate steps, cascading water terraces, specimen pine trees, and a floating pavilion.',
    story: 'Designed as an addition to a private mountainside art museum, Zen Oasis Gardens are a modern exploration of traditional Japanese rock and moss landscapes.',
    concept: 'Structured Drift. Moving slate walkways slide beneath natural pools, guiding visitors along paths that reveal choreographed frames of the mountains.',
    requirements: [
      'Incorporate 40 unique specimen black pine trees.',
      'Ensure a continuous water sound level that cancels out immediate breeze noise.',
      'Construct a floating modern cedar pavilion with zero steel nails.'
    ],
    challenges: 'The steep bedrock slope meant that rain runoff moved with high velocity, threatening to wash away moss beds and soils.',
    solutions: 'We carved interlocking stone steps directly into bedrock, creating a natural series of cascading retention ponds that control the water velocity.',
    materials: [
      { name: 'Chiseled Black Slate', type: 'Stone Paths', description: 'Dark, non-reflective slate blocks mined in Okayama.' },
      { name: 'Kuro-Matsu Black Pine', type: 'Specimen Trees', description: 'Century-old bonsai-sculpted pines selected individually for their shapes.' }
    ],
    lighting: [
      { type: 'Recessed Ground Grazers', effect: 'Path Contour Glow', spec: 'Waterproof 2400K light lines following the edges of slate pathways.' }
    ],
    furniture: [
      { piece: 'Custom Carved Slate Benches', designer: 'Paluvadi Mukunda Priya', description: 'Massive raw slate block benches integrated into the stone terraces.' }
    ]
  }
];

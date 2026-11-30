import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: 'rmp-hq',
    title: 'Rocky Mountain Power Headquarters',
    category: 'Office',
    categoryLabel: 'Office Architecture',
    location: 'Power District, Salt Lake City, Utah',
    cityState: 'Salt Lake City, UT',
    coverImage: '/images/rocky-mountain-power.jpg',
    heroImage: '/images/rocky-mountain-power.jpg',
    size: '200,000 GSF',
    specs: {
      size: '200,000 GSF',
      height: '6 Stories',
      narrative: 'Community / Heart / Energy',
      sustainability: 'LEED Gold Goals',
    },
    conceptDescription:
      'Anchored in the Power District of Salt Lake City, the 200,000 GSF Rocky Mountain Power Headquarters is organized around three core ideas: Community, Heart, and Energy. The six-story workplace pairs high-performance daylighting and LEED Gold sustainability goals with welcoming civic ground-level spaces.',
    gallery: [
      {
        url: '/images/rocky-mountain-power.jpg',
        caption: 'South courtyard elevation and timber soffit entrance — Salt Lake City, UT',
      },
      {
        url: '/images/tacoma-tower.jpg',
        caption: 'Double-height daylight reception lobby and public gallery',
      },
      {
        url: '/images/mountain-condo.jpg',
        caption: 'Integrated mass-timber structural bay with expansive terrace views',
      },
      {
        url: '/images/power-district.jpg',
        caption: 'Aerial perspective overlooking the Power District campus integration',
      },
    ],
    relatedProjectIds: ['power-district-masterplan', 'university-crossing'],
    isFeatured: true,
    isLatest: false,
  },
  {
    id: 'power-district-masterplan',
    title: 'Power District Masterplan',
    category: 'Masterplanning',
    categoryLabel: 'Urban Masterplanning',
    location: 'Salt Lake City, Utah',
    cityState: 'Salt Lake City, UT',
    coverImage: '/images/power-district.jpg',
    heroImage: '/images/power-district.jpg',
    size: '100+ Acres',
    specs: {
      size: '100+ Acres',
      height: 'Multi-Phase District',
      narrative: 'Riverfront Revitalization & Civic Fabric',
      sustainability: 'Net Zero District Goals',
    },
    conceptDescription:
      'A transformative 100+ acre riverfront masterplan along the Jordan River in Salt Lake City. The design establishes a sustainable urban framework connecting commercial headquarters, entertainment districts, transit nodes, and public linear parks.',
    gallery: [
      {
        url: '/images/power-district.jpg',
        caption: 'Jordan River waterfront promenade looking toward district core',
      },
      {
        url: '/images/fleet-block.jpg',
        caption: 'Urban streetscape hierarchy and pedestrian-first network',
      },
      {
        url: '/images/rocky-mountain-power.jpg',
        caption: 'Phase 1 anchor anchor commercial campus in context',
      },
    ],
    relatedProjectIds: ['rmp-hq', 'fleet-block-vision'],
    isFeatured: true,
    isLatest: false,
  },
  {
    id: 'mountain-resort-village',
    title: 'Mountain Resort Village',
    category: 'Hospitality',
    categoryLabel: 'Hotels & Hospitality',
    location: 'Wasatch County, Utah',
    cityState: 'Wasatch County, UT',
    coverImage: '/images/mountain-resort.jpg',
    heroImage: '/images/mountain-resort.jpg',
    size: '350,000 GSF',
    specs: {
      size: '350,000 GSF',
      height: '4 to 6 Stories',
      narrative: 'Alpine Vernacular & Mountain Context',
      sustainability: 'High-Altitude Energy Efficiency',
    },
    conceptDescription:
      'Nestled into the dramatic Wasatch Mountain topography, this year-round destination blends contemporary mass timber architecture with alpine heritage. Features luxury hotel amenities, heated pedestrian plazas, and direct trailside integration.',
    gallery: [
      {
        url: '/images/mountain-resort.jpg',
        caption: 'Deer Cove view from luxury hotel down toward pedestrian plaza',
      },
      {
        url: '/images/tahoe-resort.jpg',
        caption: 'Winter ski-in terrace and heated outdoor courtyard',
      },
      {
        url: '/images/mountain-condo.jpg',
        caption: 'Mountain condo building elevation with natural stone base',
      },
    ],
    relatedProjectIds: ['hotel-clare', 'luxury-resort-hotel'],
    isFeatured: true,
    isLatest: false,
  },
  {
    id: 'hotel-clare',
    title: 'Hotel Clare',
    category: 'High-Rise',
    categoryLabel: 'High-Rise Architecture',
    location: 'Seattle, Washington',
    cityState: 'Seattle, WA',
    coverImage: '/images/hotel-clare.jpg',
    heroImage: '/images/hotel-clare.jpg',
    size: '180,000 GSF',
    specs: {
      size: '180,000 GSF',
      height: '17 Stories',
      narrative: 'Urban Elegance & Warm Masonry',
      sustainability: 'Built Green 4-Star Certified',
    },
    conceptDescription:
      'An elegant 17-story urban boutique hotel and residential tower located in downtown Seattle. The exterior detailing pairs rich bronze metal accents with finely proportioned brickwork, grounding the vertical tower into Belltown’s historic fabric.',
    gallery: [
      {
        url: '/images/hotel-clare.jpg',
        caption: 'Hotel Clare street corner perspective showing brick podium and tower',
      },
      {
        url: '/images/second-bell.jpg',
        caption: 'Street-level entrance canopy and active restaurant frontage',
      },
      {
        url: '/images/tacoma-tower.jpg',
        caption: 'Boutique hospitality lobby lounge and mezzanine seating',
      },
    ],
    relatedProjectIds: ['mountain-resort-village', 'university-crossing'],
    isFeatured: true,
    isLatest: false,
  },
  {
    id: 'university-crossing',
    title: 'University Crossing',
    category: 'Mixed-Use',
    categoryLabel: 'Mixed-Use Developments',
    location: 'Salt Lake City, Utah',
    cityState: 'Salt Lake City, UT',
    coverImage: '/images/university-crossing.jpg',
    heroImage: '/images/university-crossing.jpg',
    size: '240,000 GSF',
    specs: {
      size: '240,000 GSF',
      height: '7 Stories',
      narrative: 'Transit-Oriented Density & Vibrancy',
      sustainability: 'Energy Star Target',
    },
    conceptDescription:
      'A dense, transit-oriented mixed-use development combining modern apartment residences, ground-floor lifestyle retail, and active public outdoor dining corridors connecting direct light-rail transit stops.',
    gallery: [
      {
        url: '/images/university-crossing.jpg',
        caption: 'Evening perspective of pedestrian promenade and retail terrace',
      },
      {
        url: '/images/sole-apartments.jpg',
        caption: 'Upper residential facade showing private cantilevered balconies',
      },
      {
        url: '/images/pickle-hyde.jpg',
        caption: 'Courtyard amenity deck and community gathering lawn',
      },
    ],
    relatedProjectIds: ['fleet-block-vision', 'hotel-clare'],
    isFeatured: false,
    isLatest: true,
  },
  {
    id: 'fleet-block-vision',
    title: 'Fleet Block / Granary District',
    category: 'Urban Design',
    categoryLabel: 'Urban Design & Placemaking',
    location: 'Salt Lake City, Utah',
    cityState: 'Salt Lake City, UT',
    coverImage: '/images/fleet-block.jpg',
    heroImage: '/images/fleet-block.jpg',
    size: '8.5 City Blocks',
    specs: {
      size: '8.5 City Blocks',
      height: 'Mid-Rise & Adaptive Reuse',
      narrative: 'Industrial Heritage Reimagined',
      sustainability: 'Green Infrastructure & Bioswales',
    },
    conceptDescription:
      'A comprehensive urban revitalization study celebrating the industrial character of Salt Lake’s Granary District. Blends flexible maker studios, modular residential blocks, and a continuous pedestrian greenway system.',
    gallery: [
      {
        url: '/images/fleet-block.jpg',
        caption: 'Overall masterplan aerial highlighting district green spine',
      },
      {
        url: '/images/granary-modular.jpg',
        caption: 'Granary modular housing prototyping sustainable urban living',
      },
      {
        url: '/images/parking-garage.jpg',
        caption: 'Integrated district mobility hub and shared green parking facility',
      },
    ],
    relatedProjectIds: ['power-district-masterplan', 'university-crossing'],
    isFeatured: false,
    isLatest: true,
  },
  {
    id: 'luxury-resort-hotel',
    title: 'Luxury Resort Hotel & Casino',
    category: 'Hospitality',
    categoryLabel: 'Hotels & Hospitality',
    location: 'Lake Livingston, Texas',
    cityState: 'Livingston, TX',
    coverImage: '/images/luxury-resort.jpg',
    heroImage: '/images/luxury-resort.jpg',
    size: '420,000 GSF',
    specs: {
      size: '420,000 GSF',
      height: '9 Stories',
      narrative: 'Lakeside Sanctuary & Entertainment',
      sustainability: 'Water Conservation & Solar Canopy',
    },
    conceptDescription:
      'A sprawling lakeside resort and entertainment retreat featuring panoramic pool terraces, boutique convention facilities, and culturally inspired timber and stone hospitality architecture.',
    gallery: [
      {
        url: '/images/luxury-resort.jpg',
        caption: 'Overall aerial perspective of pool deck and resort tower',
      },
      {
        url: '/images/tahoe-resort.jpg',
        caption: 'Main entrance porte-cochère and landscape water feature',
      },
    ],
    relatedProjectIds: ['mountain-resort-village', 'hotel-clare'],
    isFeatured: false,
    isLatest: false,
  },
  {
    id: 'sole-apartments',
    title: 'Sole Urban Apartments',
    category: 'Mixed-Use',
    categoryLabel: 'Mixed-Use Developments',
    location: 'Salt Lake City, Utah',
    cityState: 'Salt Lake City, UT',
    coverImage: '/images/sole-apartments.jpg',
    heroImage: '/images/sole-apartments.jpg',
    size: '165,000 GSF',
    specs: {
      size: '165,000 GSF',
      height: '6 Stories',
      narrative: 'Contemporary Urban Living',
      sustainability: 'High-Efficiency Envelope',
    },
    conceptDescription:
      'Refined urban multi-family residence emphasizing clean geometric lines, generous corner daylighting, and sustainable timber rainscreen cladding.',
    gallery: [
      {
        url: '/images/sole-apartments.jpg',
        caption: 'Main street corner facade with warm wood composite accents',
      },
      {
        url: '/images/pickle-hyde.jpg',
        caption: 'Street level leasing gallery and community fitness deck',
      },
    ],
    relatedProjectIds: ['university-crossing', 'hotel-clare'],
    isFeatured: false,
    isLatest: false,
  },
];

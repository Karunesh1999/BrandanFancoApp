import { Project } from '../types';

export const PROJECTS: Project[] = [
  {
    id: "rmp-hq",
    coverImage: "/images/projects/rmp-hq/image_1.jpg",
    heroImage: "/images/projects/rmp-hq/image_1.jpg",
    title: "Rocky Mountain Power Headquarters",
    category: "Office",
    categoryLabel: "Office Architecture",
    location: "Power District, Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "200,000 GSF",
    specs: {
      size: "200,000 GSF",
      height: "6 Stories",
      narrative: "Community / Heart / Energy",
      sustainability: "LEED Gold Goals"
    },
    conceptDescription: "Anchored in the Power District of Salt Lake City, the 200,000 GSF Rocky Mountain Power Headquarters is organized around three core ideas: Community, Heart, and Energy. The six-story workplace pairs high-performance daylighting and LEED Gold sustainability goals with welcoming civic ground-level spaces.",
    gallery: [
      {
        url: "/images/projects/rmp-hq/image_1.jpg",
        caption: "Rocky Mountain Power HQ \u2014 South courtyard elevation and main entrance plaza"
      },
      {
        url: "/images/projects/rmp-hq/image_2.jpg",
        caption: "Double-height daylight atrium and public reception lobby"
      },
      {
        url: "/images/projects/rmp-hq/image_3.jpg",
        caption: "Aerial campus perspective overlooking the Jordan River frontage"
      },
      {
        url: "/images/projects/rmp-hq/image_4.jpg",
        caption: "Architectural facade section detailing high-performance glazing and solar shading"
      },
      {
        url: "/images/projects/rmp-hq/image_5.jpg",
        caption: "Civic pedestrian terrace and community gathering amphitheater"
      },
      {
        url: "/images/projects/rmp-hq/image_6.jpg",
        caption: "Integrated workplace floorplate with mass-timber structural bays"
      }
    ],
    relatedProjectIds: [
      "power-district-masterplan",
      "university-crossing"
    ],
    isFeatured: true,
    isLatest: false
  },
  {
    id: "power-district-masterplan",
    coverImage: "/images/projects/power-district-masterplan/image_1.jpg",
    heroImage: "/images/projects/power-district-masterplan/image_1.jpg",
    title: "Power District Masterplan",
    category: "Masterplanning",
    categoryLabel: "Urban Masterplanning",
    location: "Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "100+ Acres",
    specs: {
      size: "100+ Acres",
      height: "Multi-Phase District",
      narrative: "Riverfront Revitalization & Civic Fabric",
      sustainability: "Net Zero District Goals"
    },
    conceptDescription: "A transformative 100+ acre riverfront masterplan along the Jordan River in Salt Lake City. The design establishes a sustainable urban framework connecting commercial headquarters, entertainment districts, transit nodes, and public linear parks.",
    gallery: [
      {
        url: "/images/projects/power-district-masterplan/image_1.jpg",
        caption: "Jordan River waterfront promenade looking toward district core"
      },
      {
        url: "/images/projects/power-district-masterplan/image_2.jpg",
        caption: "Overall masterplan aerial highlighting district green spine and transit hub"
      },
      {
        url: "/images/projects/power-district-masterplan/image_3.jpg",
        caption: "Pedestrian streetscape hierarchy and civic plaza network"
      },
      {
        url: "/images/projects/power-district-masterplan/image_4.jpg",
        caption: "Mixed-use commercial and entertainment district framework"
      },
      {
        url: "/images/projects/power-district-masterplan/image_5.jpg",
        caption: "Sustainable stormwater bioswales and riparian edge restoration"
      },
      {
        url: "/images/projects/power-district-masterplan/image_6.jpg",
        caption: "Phase 1 anchor commercial campus in context with Jordan River"
      }
    ],
    relatedProjectIds: [
      "rmp-hq",
      "fleet-block-vision"
    ],
    isFeatured: true,
    isLatest: false
  },
  {
    id: "mountain-resort-village",
    coverImage: "/images/projects/mountain-resort-village/image_1.jpg",
    heroImage: "/images/projects/mountain-resort-village/image_1.jpg",
    title: "Mountain Resort Village",
    category: "Hospitality",
    categoryLabel: "Hotels & Hospitality",
    location: "Wasatch County, Utah",
    cityState: "Wasatch County, UT",
    size: "350,000 GSF",
    specs: {
      size: "350,000 GSF",
      height: "4 to 6 Stories",
      narrative: "Alpine Vernacular & Mountain Context",
      sustainability: "High-Altitude Energy Efficiency"
    },
    conceptDescription: "Nestled into dramatic mountain topography, this year-round destination blends contemporary mass timber architecture with alpine heritage. Features luxury hotel amenities, heated pedestrian plazas, and direct trailside integration.",
    gallery: [
      {
        url: "/images/projects/mountain-resort-village/image_1.jpg",
        caption: "Alpine village view looking toward central pedestrian plaza and ski slope"
      },
      {
        url: "/images/projects/mountain-resort-village/image_2.jpg",
        caption: "Luxury resort lodge elevation featuring native stone and heavy timber"
      },
      {
        url: "/images/projects/mountain-resort-village/image_3.jpg",
        caption: "Ski-in ski-out terrace and heated outdoor courtyard"
      },
      {
        url: "/images/projects/mountain-resort-village/image_4.jpg",
        caption: "Residential alpine chalets nestled into natural forest canopy"
      },
      {
        url: "/images/projects/mountain-resort-village/image_5.jpg",
        caption: "Summer trailside hospitality venue and dining deck"
      },
      {
        url: "/images/projects/mountain-resort-village/image_6.jpg",
        caption: "Overall village master plan perspective and mountain ridge alignment"
      }
    ],
    relatedProjectIds: [
      "hotel-clare",
      "luxury-resort-hotel"
    ],
    isFeatured: true,
    isLatest: false
  },
  {
    id: "hotel-clare",
    coverImage: "/images/projects/hotel-clare/image_1.jpg",
    heroImage: "/images/projects/hotel-clare/image_1.jpg",
    title: "Hotel Clare",
    category: "High-Rise",
    categoryLabel: "High-Rise Architecture",
    location: "Seattle, Washington",
    cityState: "Seattle, WA",
    size: "180,000 GSF",
    specs: {
      size: "180,000 GSF",
      height: "17 Stories",
      narrative: "Urban Elegance & Warm Masonry",
      sustainability: "Built Green 4-Star Certified"
    },
    conceptDescription: "An elegant 17-story urban boutique hotel and residential tower located in downtown Seattle. The exterior detailing pairs rich bronze metal accents with finely proportioned brickwork, grounding the vertical tower into Belltown\u2019s historic fabric.",
    gallery: [
      {
        url: "/images/projects/hotel-clare/image_1.jpg",
        caption: "Hotel Clare street corner perspective showing brick podium and vertical tower"
      },
      {
        url: "/images/projects/hotel-clare/image_2.jpg",
        caption: "Street-level entrance canopy and active restaurant frontage on 2nd Ave"
      },
      {
        url: "/images/projects/hotel-clare/image_3.jpg",
        caption: "Boutique hospitality lobby lounge and mezzanine seating"
      },
      {
        url: "/images/projects/hotel-clare/image_4.jpg",
        caption: "Upper tower brick articulation and bronze window reveals"
      },
      {
        url: "/images/projects/hotel-clare/image_5.jpg",
        caption: "Rooftop cocktail lounge with panoramic Puget Sound views"
      },
      {
        url: "/images/projects/hotel-clare/image_6.jpg",
        caption: "Guest room interior layout maximizing natural daylighting"
      },
      {
        url: "/images/projects/hotel-clare/image_7.jpg",
        caption: "Podium masonry craftsmanship detail and cast stone accents"
      },
      {
        url: "/images/projects/hotel-clare/image_8.jpg",
        caption: "Twilight street view highlighting illuminated pedestrian canopy"
      }
    ],
    relatedProjectIds: [
      "mountain-resort-village",
      "university-crossing"
    ],
    isFeatured: true,
    isLatest: false
  },
  {
    id: "university-crossing",
    coverImage: "/images/projects/university-crossing/image_1.jpg",
    heroImage: "/images/projects/university-crossing/image_1.jpg",
    title: "University Crossing",
    category: "Mixed-Use",
    categoryLabel: "Mixed-Use Developments",
    location: "Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "240,000 GSF",
    specs: {
      size: "240,000 GSF",
      height: "7 Stories",
      narrative: "Transit-Oriented Density & Vibrancy",
      sustainability: "Energy Star Target"
    },
    conceptDescription: "A dense, transit-oriented mixed-use development combining modern apartment residences, ground-floor lifestyle retail, and active public outdoor dining corridors connecting direct light-rail transit stops.",
    gallery: [
      {
        url: "/images/projects/university-crossing/image_1.jpg",
        caption: "Evening perspective of pedestrian promenade and retail terrace"
      },
      {
        url: "/images/projects/university-crossing/image_2.jpg",
        caption: "Upper residential facade showing private cantilevered balconies"
      },
      {
        url: "/images/projects/university-crossing/image_3.jpg",
        caption: "Courtyard amenity deck and community gathering lawn"
      },
      {
        url: "/images/projects/university-crossing/image_4.jpg",
        caption: "Ground-level transit interface and light-rail boarding platform"
      },
      {
        url: "/images/projects/university-crossing/image_5.jpg",
        caption: "Urban street frontage highlighting warm composite panels and brick base"
      },
      {
        url: "/images/projects/university-crossing/image_6.jpg",
        caption: "Corner residential tower massing and civic corner plaza"
      },
      {
        url: "/images/projects/university-crossing/image_7.jpg",
        caption: "Interior residential lobby and leasing gallery"
      },
      {
        url: "/images/projects/university-crossing/image_8.jpg",
        caption: "Outdoor rooftop sun deck overlooking the Wasatch Range"
      },
      {
        url: "/images/projects/university-crossing/image_9.jpg",
        caption: "Pedestrian mews connecting mid-block retail and parking"
      },
      {
        url: "/images/projects/university-crossing/image_10.jpg",
        caption: "Site plan diagram illustrating transit connectivity and public realms"
      }
    ],
    relatedProjectIds: [
      "fleet-block-vision",
      "hotel-clare"
    ],
    isFeatured: false,
    isLatest: true
  },
  {
    id: "fleet-block-vision",
    coverImage: "/images/projects/fleet-block-vision/image_1.jpg",
    heroImage: "/images/projects/fleet-block-vision/image_1.jpg",
    title: "Fleet Block / Granary District",
    category: "Urban Design",
    categoryLabel: "Urban Design & Placemaking",
    location: "Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "8.5 City Blocks",
    specs: {
      size: "8.5 City Blocks",
      height: "Mid-Rise & Adaptive Reuse",
      narrative: "Industrial Heritage Reimagined",
      sustainability: "Green Infrastructure & Bioswales"
    },
    conceptDescription: "A comprehensive urban revitalization study celebrating the industrial character of Salt Lake\u2019s Granary District. Blends flexible maker studios, modular residential blocks, and a continuous pedestrian greenway system.",
    gallery: [
      {
        url: "/images/projects/fleet-block-vision/image_1.jpg",
        caption: "Overall masterplan aerial highlighting district green spine"
      },
      {
        url: "/images/projects/fleet-block-vision/image_2.jpg",
        caption: "Granary modular housing prototyping sustainable urban living"
      },
      {
        url: "/images/projects/fleet-block-vision/image_3.jpg",
        caption: "Integrated district mobility hub and shared green parking facility"
      },
      {
        url: "/images/projects/fleet-block-vision/image_4.jpg",
        caption: "Pedestrian alleyway activation with outdoor dining and local maker spaces"
      },
      {
        url: "/images/projects/fleet-block-vision/image_5.jpg",
        caption: "Adaptive reuse concept for historic brick warehouse buildings"
      },
      {
        url: "/images/projects/fleet-block-vision/image_6.jpg",
        caption: "Central community park and daylight retention water basin"
      },
      {
        url: "/images/projects/fleet-block-vision/image_7.jpg",
        caption: "Mid-rise residential envelope study with industrial steel details"
      },
      {
        url: "/images/projects/fleet-block-vision/image_8.jpg",
        caption: "Street section showing protected bike tracks and wide pedestrian sidewalks"
      },
      {
        url: "/images/projects/fleet-block-vision/image_9.jpg",
        caption: "Phasing diagram and economic feasibility framework"
      },
      {
        url: "/images/projects/fleet-block-vision/image_10.jpg",
        caption: "Night rendering of the illuminated cultural festival street"
      }
    ],
    relatedProjectIds: [
      "power-district-masterplan",
      "university-crossing"
    ],
    isFeatured: false,
    isLatest: true
  },
  {
    id: "luxury-resort-hotel",
    coverImage: "/images/projects/luxury-resort-hotel/image_1.jpg",
    heroImage: "/images/projects/luxury-resort-hotel/image_1.jpg",
    title: "Luxury Resort Hotel & Casino",
    category: "Hospitality",
    categoryLabel: "Hotels & Hospitality",
    location: "Lake Livingston, Texas",
    cityState: "Livingston, TX",
    size: "420,000 GSF",
    specs: {
      size: "420,000 GSF",
      height: "9 Stories",
      narrative: "Lakeside Sanctuary & Entertainment",
      sustainability: "Water Conservation & Solar Canopy"
    },
    conceptDescription: "A sprawling lakeside resort and entertainment retreat featuring panoramic pool terraces, boutique convention facilities, and culturally inspired timber and stone hospitality architecture.",
    gallery: [
      {
        url: "/images/projects/luxury-resort-hotel/image_1.jpg",
        caption: "Overall aerial perspective of pool deck and resort tower"
      },
      {
        url: "/images/projects/luxury-resort-hotel/image_2.jpg",
        caption: "Main entrance porte-coch\u00e8re and landscape water feature"
      },
      {
        url: "/images/projects/luxury-resort-hotel/image_3.jpg",
        caption: "Infinity edge pool terrace overlooking Lake Livingston waterfront"
      }
    ],
    relatedProjectIds: [
      "mountain-resort-village",
      "hotel-clare"
    ],
    isFeatured: false,
    isLatest: false
  },
  {
    id: "sole-apartments",
    coverImage: "/images/projects/sole-apartments/image_1.jpg",
    heroImage: "/images/projects/sole-apartments/image_1.jpg",
    title: "Sole Urban Apartments",
    category: "Mixed-Use",
    categoryLabel: "Mixed-Use Developments",
    location: "Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "165,000 GSF",
    specs: {
      size: "165,000 GSF",
      height: "6 Stories",
      narrative: "Contemporary Urban Living",
      sustainability: "High-Efficiency Envelope"
    },
    conceptDescription: "Refined urban multi-family residence emphasizing clean geometric lines, generous corner daylighting, and sustainable timber rainscreen cladding.",
    gallery: [
      {
        url: "/images/projects/sole-apartments/image_1.jpg",
        caption: "Main street corner facade with warm wood composite accents"
      },
      {
        url: "/images/projects/sole-apartments/image_2.jpg",
        caption: "Street level leasing gallery and community fitness deck"
      }
    ],
    relatedProjectIds: [
      "university-crossing",
      "hotel-clare"
    ],
    isFeatured: false,
    isLatest: false
  },
  {
    id: "second-and-bell",
    coverImage: "/images/projects/second-and-bell/image_1.jpg",
    heroImage: "/images/projects/second-and-bell/image_1.jpg",
    title: "2nd & Bell Tower",
    category: "High-Rise",
    categoryLabel: "High-Rise Architecture",
    location: "Seattle, Washington",
    cityState: "Seattle, WA",
    size: "210,000 GSF",
    specs: {
      size: "210,000 GSF",
      height: "24 Stories",
      narrative: "Belltown High-Rise Living",
      sustainability: "LEED Silver Target"
    },
    conceptDescription: "A modern 24-story residential tower at the prominent corner of 2nd Avenue and Bell Street, featuring sculpted balconies, vibrant ground-level retail, and expansive views of Puget Sound.",
    gallery: [
      {
        url: "/images/projects/second-and-bell/image_1.jpg",
        caption: "2nd & Bell corner perspective looking northwest toward Puget Sound"
      },
      {
        url: "/images/projects/second-and-bell/image_2.jpg",
        caption: "Podium street wall integration with historic Belltown scale"
      },
      {
        url: "/images/projects/second-and-bell/image_3.jpg",
        caption: "Tower balcony cantilever details and exterior metal panels"
      },
      {
        url: "/images/projects/second-and-bell/image_4.jpg",
        caption: "Residential sky lounge and rooftop outdoor terrace"
      },
      {
        url: "/images/projects/second-and-bell/image_5.jpg",
        caption: "Pedestrian colonnade and retail display frontage"
      }
    ],
    relatedProjectIds: [
      "hotel-clare",
      "tacoma-tower"
    ],
    isFeatured: false,
    isLatest: true
  },
  {
    id: "pickle-and-hide",
    coverImage: "/images/projects/pickle-and-hide/image_1.jpg",
    heroImage: "/images/projects/pickle-and-hide/image_1.jpg",
    title: "Pickle & Hide Mixed-Use",
    category: "Mixed-Use",
    categoryLabel: "Mixed-Use Developments",
    location: "Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "195,000 GSF",
    specs: {
      size: "195,000 GSF",
      height: "5 Stories",
      narrative: "Adaptive Heritage & Creative Living",
      sustainability: "Adaptive Reuse Energy Model"
    },
    conceptDescription: "A vibrant mixed-use creative campus honoring the historic Pickle & Hide industrial district, integrating loft apartments, artisanal retail, and shared creative courtyards.",
    gallery: [
      {
        url: "/images/projects/pickle-and-hide/image_1.jpg",
        caption: "Exterior courtyard perspective showing brick masonry and steel bridges"
      },
      {
        url: "/images/projects/pickle-and-hide/image_2.jpg",
        caption: "Ground floor artisanal retail arcade and gathering terrace"
      },
      {
        url: "/images/projects/pickle-and-hide/image_3.jpg",
        caption: "Residential loft facade with industrial multipane steel windows"
      },
      {
        url: "/images/projects/pickle-and-hide/image_4.jpg",
        caption: "Active community mews and pedestrian outdoor dining patio"
      },
      {
        url: "/images/projects/pickle-and-hide/image_5.jpg",
        caption: "Twilight perspective highlighting illuminated public art corridor"
      }
    ],
    relatedProjectIds: [
      "fleet-block-vision",
      "sole-apartments"
    ],
    isFeatured: false,
    isLatest: false
  },
  {
    id: "temple-sinai",
    coverImage: "/images/projects/temple-sinai/image_1.jpg",
    heroImage: "/images/projects/temple-sinai/image_1.jpg",
    title: "Temple Sinai Chapel Renovation",
    category: "Urban Design",
    categoryLabel: "Community & Sacred Spaces",
    location: "Salt Lake City, Utah",
    cityState: "Salt Lake City, UT",
    size: "38,000 GSF",
    specs: {
      size: "38,000 GSF",
      height: "Sanctuary & Community Center",
      narrative: "Sacred Light & Community Sanctuary",
      sustainability: "Historic Preservation & High-Efficiency Systems"
    },
    conceptDescription: "A sensitive architectural transformation of Temple Sinai focusing on spiritual daylighting, acoustical refinement, warm natural materials, and an inspiring modern sanctuary sanctuary.",
    gallery: [
      {
        url: "/images/projects/temple-sinai/image_1.jpg",
        caption: "Sanctuary interior looking toward the ark and natural wood screens"
      },
      {
        url: "/images/projects/temple-sinai/image_2.jpg",
        caption: "Custom clerestory daylighting bringing warm morning light to the congregation"
      },
      {
        url: "/images/projects/temple-sinai/image_3.jpg",
        caption: "Community foyer and spiritual gathering hall"
      },
      {
        url: "/images/projects/temple-sinai/image_4.jpg",
        caption: "Exterior entry facade with bronze filigree detailing"
      },
      {
        url: "/images/projects/temple-sinai/image_5.jpg",
        caption: "Courtyard meditation garden and memorial pavilion"
      }
    ],
    relatedProjectIds: [
      "fleet-block-vision",
      "rmp-hq"
    ],
    isFeatured: false,
    isLatest: false
  },
  {
    id: "tahoe-resort-village",
    coverImage: "/images/projects/tahoe-resort-village/image_1.jpg",
    heroImage: "/images/projects/tahoe-resort-village/image_1.jpg",
    title: "Lake Tahoe Resort Village",
    category: "Hospitality",
    categoryLabel: "Hotels & Hospitality",
    location: "Lake Tahoe, California",
    cityState: "Lake Tahoe, CA",
    size: "280,000 GSF",
    specs: {
      size: "280,000 GSF",
      height: "5 Stories",
      narrative: "Lakeside Timber Architecture",
      sustainability: "TRPA Environmental Standard"
    },
    conceptDescription: "Lakeside resort lodging designed in harmony with Sierra Nevada alpine ecology. Features panoramic alpine timber decks, heavy beam architecture, and sustainable site planning.",
    gallery: [
      {
        url: "/images/projects/tahoe-resort-village/image_1.jpg",
        caption: "Lakeside lodge perspective overlooking Lake Tahoe shoreline"
      },
      {
        url: "/images/projects/tahoe-resort-village/image_2.jpg",
        caption: "Timber-frame dining pavilion and outdoor fire terrace"
      }
    ],
    relatedProjectIds: [
      "mountain-resort-village",
      "luxury-resort-hotel"
    ],
    isFeatured: false,
    isLatest: false
  }
];

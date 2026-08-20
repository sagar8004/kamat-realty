export type Configuration = {
  name: string;
  area: string;
  details: string;
  image: string;
};

export type JourneyStep = {
  label: string;
  title: string;
  description: string;
  active: boolean;
};

export type Project = {
  id: string;
  name: string;
  statusText: string;
  status: 'ongoing' | 'completed';
  location: string;
  shortDescription: string;
  overview: string;
  type: string;
  area: string;
  possession: string;
  rera: string;
  heroImage: string;
  thumbnail: string;
  highlights: { title: string; description: string }[];
  amenities: string[];
  configurations: Configuration[];
  gallery: { image: string; caption: string }[];
  journey: JourneyStep[];
  nearby: { name: string; distance: string }[];
};

export const projects: Project[] = [
  {
    id: "project-one",
    name: "Project One",
    statusText: "Under Construction",
    status: "ongoing",
    location: "North Goa — Residential",
    shortDescription: "Thoughtfully designed residences shaped around contemporary Goan living.",
    overview: "Thoughtfully designed residences shaped around contemporary Goan living. Our understanding of the local context, architecture, lifestyle, and landscape allows us to create spaces that feel like a natural extension of their surroundings.",
    type: "Premium Residential",
    area: "2 Acres",
    possession: "Dec 2026",
    rera: "PRGO00000000",
    heroImage: "https://picsum.photos/seed/kamat-p1-hero/1900/1300",
    thumbnail: "https://picsum.photos/seed/kamat-p1/1200/900",
    highlights: [
      { title: "Prime Location", description: "Positioned within easy reach of Goa's key landmarks." },
      { title: "Contemporary Architecture", description: "Modern design language rooted in local context." },
      { title: "Considered Planning", description: "Layouts designed around natural light and flow." },
      { title: "Lifestyle Amenities", description: "Spaces built for everyday living and leisure." },
    ],
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "Landscaped Gardens", "Parking", "Security"],
    configurations: [
      {
        name: "2 BHK",
        area: "1200 Sq.Ft.",
        details: "2 Bed · 2 Bath · Balcony",
        image: "https://picsum.photos/seed/kamat-plan1/900/700"
      },
      {
        name: "3 BHK",
        area: "1800 Sq.Ft.",
        details: "3 Bed · 3 Bath · Terrace",
        image: "https://picsum.photos/seed/kamat-plan2/900/700"
      }
    ],
    gallery: [
      { image: "https://picsum.photos/seed/kamat-g1/900/1100", caption: "Exterior" },
      { image: "https://picsum.photos/seed/kamat-g2/900/700", caption: "Living" },
      { image: "https://picsum.photos/seed/kamat-g3/900/1100", caption: "Landscape" },
      { image: "https://picsum.photos/seed/kamat-g4/900/700", caption: "Amenities" }
    ],
    journey: [
      { label: "Vision", title: "Concept & Planning", description: "Site study, architecture and layout planning for North Goa.", active: true },
      { label: "Design", title: "Detailed Design", description: "Architectural and interior design finalised.", active: false },
      { label: "Construction", title: "Under Construction", description: "Currently in progress, on track for Dec 2026.", active: false },
      { label: "Delivery", title: "Possession", description: "Expected possession — December 2026.", active: false },
    ],
    nearby: [
      { name: "Baga Beach", distance: "10 mins away" },
      { name: "Mapusa Market", distance: "15 mins away" },
      { name: "Manipal Hospital", distance: "20 mins away" },
    ]
  },
  {
    id: "project-two",
    name: "Project Two",
    statusText: "Under Construction",
    status: "ongoing",
    location: "North Goa — Residential",
    shortDescription: "A refined address combining architecture, comfort and the natural character of Goa.",
    overview: "A refined address combining architecture, comfort and the natural character of Goa.",
    type: "Premium Residential",
    area: "1.5 Acres",
    possession: "Aug 2027",
    rera: "PRGO00000001",
    heroImage: "https://picsum.photos/seed/kamat-p2-hero/1900/1300",
    thumbnail: "https://picsum.photos/seed/kamat-p2/1200/900",
    highlights: [],
    amenities: ["Swimming Pool", "Gym", "Landscaped Gardens", "Security"],
    configurations: [],
    gallery: [],
    journey: [],
    nearby: []
  },
  {
    id: "project-three",
    name: "Project Three",
    statusText: "Completed",
    status: "completed",
    location: "Goa — Premium Living",
    shortDescription: "A distinctive development designed for modern lifestyles and lasting value.",
    overview: "A distinctive development designed for modern lifestyles and lasting value.",
    type: "Premium Residential",
    area: "3 Acres",
    possession: "Completed",
    rera: "PRGO00000002",
    heroImage: "https://picsum.photos/seed/kamat-p3-hero/1900/1300",
    thumbnail: "https://picsum.photos/seed/kamat-p3/1200/900",
    highlights: [],
    amenities: ["Swimming Pool", "Clubhouse"],
    configurations: [],
    gallery: [],
    journey: [],
    nearby: []
  },
  {
    id: "project-four",
    name: "Project Four",
    statusText: "Completed",
    status: "completed",
    location: "Goa — Commercial",
    shortDescription: "Purposeful spaces created for businesses, communities and everyday experiences.",
    overview: "Purposeful spaces created for businesses, communities and everyday experiences.",
    type: "Commercial",
    area: "1 Acre",
    possession: "Completed",
    rera: "PRGO00000003",
    heroImage: "https://picsum.photos/seed/kamat-p4-hero/1900/1300",
    thumbnail: "https://picsum.photos/seed/kamat-p4/1200/900",
    highlights: [],
    amenities: ["Parking", "Security", "Conference Rooms"],
    configurations: [],
    gallery: [],
    journey: [],
    nearby: []
  }
];

export const getProject = (id: string) => projects.find(p => p.id === id);

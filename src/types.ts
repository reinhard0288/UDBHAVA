export interface Project {
  id: string;
  name: string;
  category: 'residential' | 'commercial' | 'cafe' | 'restaurant' | 'pub' | 'hospitality' | 'interior' | 'landscape';
  location: string;
  year: string;
  area: string;
  status: 'Completed' | 'Under Construction' | 'In Design';
  coverImage: string;
  completedImages: string[];
  renders: string[];
  constructionImages: string[];
  floorPlanImage: string;
  overview: string;
  story: string;
  concept: string;
  requirements: string[];
  challenges: string;
  solutions: string;
  materials: { name: string; type: string; description: string }[];
  lighting: { type: string; effect: string; spec: string }[];
  furniture: { piece: string; designer: string; description: string }[];
  videoUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  category: 'Architecture' | 'Interior' | 'Landscape' | 'Consultation';
  description: string;
  details: string[];
  iconName: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface BookingRequest {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  area: string;
  budget: string;
  message: string;
}

export interface AIConceptRequest {
  spaceType: string;
  siteContext: string;
  primaryMaterial: string;
  aestheticMood: string;
  sustainabilityLevel: 'standard' | 'high' | 'net-zero';
}

export interface AIConceptResponse {
  conceptName: string;
  poeticDescription: string;
  architecturalPhilosophy: string;
  structuralLayout: string;
  materialStrategy: string;
  lightingAtmosphere: string;
  sustainabilityDetails: string;
  designChallenges: string;
}

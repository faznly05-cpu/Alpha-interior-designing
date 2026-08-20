export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  location: string;
  area: string;
  year: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  features: {
    bedrooms?: number;
    bathrooms?: number;
    floors?: string;
    style?: string;
  };
}

export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
  image: string;
}

export interface HousePlan {
  id: string;
  type: string;
  title: string;
  idealFor: string;
  plotSize: string;
  builtUpArea: string;
  description: string;
  rooms: string[];
  keyAspects: string[];
  planImage: string;
}

export interface InteriorSpace {
  id: string;
  spaceName: string;
  subtitle: string;
  description: string;
  image: string;
  materialPalette: string[];
  lightingDesign: string;
  keyFeatures: string[];
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  timeframe: string;
  deliverables: string[];
}

export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  city: string;
  approxArea: string;
  budgetRange: string;
  message: string;
}

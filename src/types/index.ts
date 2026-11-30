export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'search'
  | 'project-details'
  | 'gallery'
  | 'categories'
  | 'about'
  | 'contact'
  | 'inquiry'
  | 'saved'
  | 'profile'
  | 'inquiry-success';

export interface ProjectSpec {
  size: string;
  height: string;
  narrative: string;
  sustainability: string;
}

export interface ProjectGalleryImage {
  url: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  category: 'Office' | 'Masterplanning' | 'Hospitality' | 'High-Rise' | 'Mixed-Use' | 'Urban Design';
  categoryLabel: string;
  location: string;
  cityState: string;
  coverImage: string;
  heroImage: string;
  size: string;
  specs: ProjectSpec;
  conceptDescription: string;
  gallery: ProjectGalleryImage[];
  relatedProjectIds: string[];
  isFeatured?: boolean;
  isLatest?: boolean;
}

export interface CategoryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  projectCount: number;
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  projectType: string;
  location: string;
  estSize: string;
  timeline: string;
  budget: string;
  details: string;
  consent: boolean;
  fileName?: string;
}

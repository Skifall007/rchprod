export interface Project {
  slug: string;
  title: string;
  year: string;
  client: string;
  director?: string;
  category: 'Commercial' | 'Music Video' | 'Documentary' | 'Brand Content' | 'Publicite' | 'Clip' | 'Documentaire' | 'Contenu de marque' | 'Vie associative' | 'Droit de la santé' | 'Mode' | 'Musique' | 'Coloration végétale' | 'Mode · Collection';
  description: string;
  realisation?: string;
  shortDescription?: string;
  format?: string;
  videoSrc?: string;
  videoCount?: string;
  totalViews?: string;
  collaborationTime?: string;
  roles: string[];
  coverImage: string;
  youtubeId?: string;
  gallery: string[];
  award?: string;
  testimonials?: Array<{ text: string; source: string }>;
  rating?: number;
}

export interface Service {
  title: string;
  description: string;
  deliverables: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  text: string;
}

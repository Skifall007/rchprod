export interface Project {
  slug: string;
  title: string;
  year: string;
  client: string;
  category: 'Commercial' | 'Music Video' | 'Documentary' | 'Brand Content';
  description: string;
  roles: string[];
  coverImage: string;
  youtubeId?: string;
  gallery: string[];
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

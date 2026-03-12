import { Project, Service, Testimonial } from '../types';
import { supabase } from '../lib/supabase';

const ensureSupabase = () => {
  if (!supabase) {
    throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
  }

  return supabase;
};

const asStringArray = (value: unknown): string[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === 'string');
};

const asProjectTestimonials = (value: unknown): Array<{ text: string; source: string }> => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const text = 'text' in item && typeof item.text === 'string' ? item.text : null;
      const source = 'source' in item && typeof item.source === 'string' ? item.source : null;

      if (!text || !source) {
        return null;
      }

      return { text, source };
    })
    .filter((item): item is { text: string; source: string } => Boolean(item));
};

const mapProject = (row: any): Project => ({
  slug: row.slug,
  title: row.title,
  year: String(row.year),
  client: row.client,
  director: row.director ?? undefined,
  category: row.category,
  description: row.description,
  realisation: row.realisation ?? undefined,
  shortDescription: row.short_description ?? undefined,
  roles: asStringArray(row.roles),
  coverImage: row.cover_image,
  youtubeId: row.youtube_id ?? undefined,
  gallery: asStringArray(row.gallery),
  award: row.award ?? undefined,
  testimonials: asProjectTestimonials(row.testimonials),
  rating: typeof row.rating === 'number' ? row.rating : undefined,
});

export const fetchProjects = async (): Promise<Project[]> => {
  const client = ensureSupabase();
  const { data, error } = await client
    .from('projects')
    .select('*')
    .order('year', { ascending: false })
    .order('title', { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []).map(mapProject);
};

export const fetchServices = async (): Promise<Service[]> => {
  const client = ensureSupabase();
  const { data, error } = await client
    .from('services')
    .select('*')
    .order('position', { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []).map((row: any) => ({
    title: row.title,
    description: row.description,
    deliverables: asStringArray(row.deliverables),
  }));
};

export const fetchTestimonials = async (): Promise<Testimonial[]> => {
  const client = ensureSupabase();
  const { data, error } = await client
    .from('testimonials')
    .select('*')
    .order('position', { ascending: true });

  if (error) {
    throw error;
  }

  return (data ?? []).map((row: any) => ({
    name: row.name,
    role: row.role ?? '',
    company: row.company ?? '',
    text: row.text,
  }));
};

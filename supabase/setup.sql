-- Run this script in Supabase SQL Editor.
-- It creates tables for projects, services, and testimonials,
-- enables RLS, and seeds data used by the app.

create table if not exists public.projects (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  year integer not null,
  client text not null,
  director text,
  category text not null,
  description text not null,
  realisation text,
  short_description text,
  roles jsonb not null default '[]'::jsonb,
  cover_image text not null,
  youtube_id text,
  gallery jsonb not null default '[]'::jsonb,
  award text,
  testimonials jsonb not null default '[]'::jsonb,
  rating integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id bigint generated always as identity primary key,
  position integer not null unique,
  title text not null,
  description text not null,
  deliverables jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  position integer not null unique,
  name text not null,
  role text,
  company text,
  text text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;

-- Public read for website visitors.
drop policy if exists "Public read projects" on public.projects;
create policy "Public read projects"
  on public.projects for select
  using (true);

drop policy if exists "Public read services" on public.services;
create policy "Public read services"
  on public.services for select
  using (true);

drop policy if exists "Public read testimonials" on public.testimonials;
create policy "Public read testimonials"
  on public.testimonials for select
  using (true);

-- Optional admin write policies: authenticated users can write.
drop policy if exists "Authenticated write projects" on public.projects;
create policy "Authenticated write projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated write services" on public.services;
create policy "Authenticated write services"
  on public.services for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Authenticated write testimonials" on public.testimonials;
create policy "Authenticated write testimonials"
  on public.testimonials for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

insert into public.projects (
  slug, title, year, client, director, category, description, realisation, short_description,
  roles, cover_image, youtube_id, gallery, award, testimonials, rating
)
values
(
  'neon-drifter', 'Neon Drifter', 2024, 'Porsche', 'Come Guesclin', 'Publicite',
  'Un spot publicitaire nerveux mettant en scene la nouvelle gamme electrique dans une ville dystopique au neon. L''objectif etait de marier heritage et futurisme.',
  'Pre-production avec storyboard et reperage de nuit, tournage en camera mobile avec eclairage contraste, puis post-production axee sur le rythme, le sound design et l''etalonnage neon.',
  'Spot publicitaire nerveux mettant en scene la nouvelle gamme electrique dans une ville dystopique.',
  '["Realisateur", "Chef operateur", "Monteur"]'::jsonb,
  'https://picsum.photos/id/1/1920/1080', 'FbyWNAXJoJU',
  '["https://picsum.photos/id/2/800/600", "https://picsum.photos/id/3/800/600", "https://picsum.photos/id/4/800/600"]'::jsonb,
  'Automotive Innovation Award',
  '[{"text":"Innovation visuelle et design futuriste impeccable.","source":"Porsche Marketing Team"}]'::jsonb,
  5
),
(
  'echoes-of-silence', 'Echoes of Silence', 2023, 'Sony Music', 'Come Guesclin', 'Clip',
  'Un voyage visuel abstrait explorant le deuil et l''acceptation a travers la danse et des compositions architecturales tranchantes.',
  'Direction artistique minimaliste, choregraphie preparee en pre-vis, captation en plans longs puis montage elliptique pour soutenir la progression emotionnelle.',
  'Un voyage visuel abstrait explorant le deuil et l''acceptation a travers la danse.',
  '["Realisateur", "Etalonneur"]'::jsonb,
  'https://picsum.photos/id/10/1920/1080', '_QmTybI_Odc',
  '["https://picsum.photos/id/11/800/600", "https://picsum.photos/id/12/800/600"]'::jsonb,
  'Best Music Video - Cannes Short Festival',
  '[{"text":"Emotion brute et direction artistique exceptionnelle.","source":"Sony Music Creative Director"}]'::jsonb,
  5
),
(
  'urban-flow', 'Urban Flow', 2024, 'Nike', 'Come Guesclin', 'Contenu de marque',
  'Capturer l''energie brute des coureurs urbains a Tokyo a l''aube. Coupes rapides, camera a l''epaule et design sonore authentique.',
  'Repere des parcours avant l''aube, tournage run-and-gun a l''epaule, plans details en haute cadence, puis montage dynamique synchronise sur la respiration des athletes.',
  'Capturer l''energie brute des coureurs urbains a Tokyo a l''aube.',
  '["Realisateur", "Monteur"]'::jsonb,
  'https://picsum.photos/id/20/1920/1080', 'kJQP7kiw5Fk',
  '["https://picsum.photos/id/21/800/600", "https://picsum.photos/id/22/800/600"]'::jsonb,
  'Spirit of Sport Recognition',
  '[{"text":"Authenticite et dynamisme captes avec precision.","source":"Nike Sports Marketing"}]'::jsonb,
  5
),
(
  'craftsman', 'The Craftsman', 2022, 'Rolex', 'Come Guesclin', 'Documentaire',
  'Un court documentaire calme et observateur sur un maitre horloger. Macro cinematographie et ambiances sonores ASMR.',
  'Preparation technique macro, lumiere douce en source unique, prise de son de precision en atelier, et montage contemplatif pour valoriser chaque geste.',
  'Un court documentaire calme et observateur sur un maitre horloger.',
  '["Chef operateur", "Realisateur"]'::jsonb,
  'https://picsum.photos/id/30/1920/1080', '3JZ_D3ELwOQ',
  '["https://picsum.photos/id/31/800/600", "https://picsum.photos/id/32/800/600"]'::jsonb,
  'Heritage Film Award - Berlin',
  '[{"text":"Excellence technique et respect du sujet.","source":"Rolex Production"}]'::jsonb,
  5
),
(
  'midnight-sun', 'Midnight Sun', 2023, 'Visit Norway', 'Come Guesclin', 'Publicite',
  'Campagne touristique promouvant les aurores boreales. Tourne sur place dans des conditions extremes.',
  'Planification meteo quotidienne, tournage hybride sol et drone en environnement froid, puis etalonnage pour conserver la texture naturelle des nuits polaires.',
  'Campagne touristique promouvant les aurores boreales en conditions extremes.',
  '["Realisateur", "Pilote drone"]'::jsonb,
  'https://picsum.photos/id/40/1920/1080', 'V-_O7nl0Ii0',
  '["https://picsum.photos/id/41/800/600", "https://picsum.photos/id/42/800/600"]'::jsonb,
  'Tourism Excellence Award',
  '[{"text":"Paysages epoustouflants et storytelling captivant.","source":"Visit Norway Board"}]'::jsonb,
  5
),
(
  'vogue-cover', 'September Issue', 2023, 'Vogue', 'Come Guesclin', 'Contenu de marque',
  'Les coulisses du shooting de couverture. Mode, elegance et rythme.',
  'Coordination avec l''equipe editoriale, eclairage beauty controle, mouvements de camera fluides et montage cadence pour melanger backstage et images finalisees.',
  'Les coulisses du shooting de couverture avec elegance et rythme.',
  '["Monteur", "Etalonneur"]'::jsonb,
  'https://picsum.photos/id/50/1920/1080', 'fJ9rUzIMcZQ',
  '["https://picsum.photos/id/51/800/600", "https://picsum.photos/id/52/800/600"]'::jsonb,
  'Fashion Film of the Year',
  '[{"text":"Cinematographie luxueuse et direction d''art irreprochable.","source":"Vogue Editorial"}]'::jsonb,
  5
),
(
  'tech-vision', 'Tech Vision', 2024, 'Samsung', 'Come Guesclin', 'Publicite',
  'Reveal produit pour la nouvelle gamme pliable. Integration CGI et eclairage studio propre.',
  'Previs technique des mouvements, tournage packshot en studio, integration CGI sur tracking propre et compositing final avec textures produit fideles.',
  'Reveal produit pour la nouvelle gamme pliable avec CGI et precision studio.',
  '["Realisateur"]'::jsonb,
  'https://picsum.photos/id/60/1920/1080', 'l9PxOanFjxQ',
  '["https://picsum.photos/id/61/800/600", "https://picsum.photos/id/62/800/600"]'::jsonb,
  'Tech Product Launch Excellence',
  '[{"text":"Innovation VFX et presentation produit paradigmatique.","source":"Samsung Global Marketing"}]'::jsonb,
  5
),
(
  'roots', 'Roots', 2022, 'Indie Artist', 'Come Guesclin', 'Clip',
  'Clip narratif tourne en 16 mm.',
  'Decoupage narratif scene par scene, tournage argentique 16 mm avec ratio maitrise, puis telecine et etalonnage pour conserver le grain organique.',
  'Clip narratif tourne en 16mm avec une approche cinematographique intemporelle.',
  '["Realisateur", "Chef operateur"]'::jsonb,
  'https://picsum.photos/id/70/1920/1080', 'hTWKbfoikeg',
  '["https://picsum.photos/id/71/800/600", "https://picsum.photos/id/72/800/600"]'::jsonb,
  'Indie Film Recognition',
  '[{"text":"Authenticite du format 16mm et sensibilite narrative.","source":"Indie Artist Collective"}]'::jsonb,
  5
)
on conflict (slug) do update
set
  title = excluded.title,
  year = excluded.year,
  client = excluded.client,
  director = excluded.director,
  category = excluded.category,
  description = excluded.description,
  realisation = excluded.realisation,
  short_description = excluded.short_description,
  roles = excluded.roles,
  cover_image = excluded.cover_image,
  youtube_id = excluded.youtube_id,
  gallery = excluded.gallery,
  award = excluded.award,
  testimonials = excluded.testimonials,
  rating = excluded.rating,
  updated_at = now();

insert into public.services (position, title, description, deliverables)
values
(1, 'Realisation', 'Direction artistique du concept au montage final. Je tiens la barre creative pour garantir impact et emotion.', '["Concept creatif", "Storyboard", "Direction plateau"]'::jsonb),
(2, 'Direction de la photographie', 'Construire le langage visuel avec la lumiere, la composition et le mouvement. Chaque plan est une image.', '["Plan lumiere", "Operation camera", "Choix des optiques"]'::jsonb),
(3, 'Post-production', 'Le moment ou tout se joue. Rythme, montage, etalonnage et design sonore pour sublimer les images.', '["Montage", "Etalonnage", "Design sonore"]'::jsonb)
on conflict (position) do update
set
  title = excluded.title,
  description = excluded.description,
  deliverables = excluded.deliverables,
  updated_at = now();

insert into public.testimonials (position, name, role, company, text)
values
(1, 'Clefs d''Or', '', '', 'Coucou Come, Je ne sais pas comment te remercier pour tout ! La video est extraordinaire. Bravo !!! MERCI'),
(2, 'Comite Miss Rhone-Alpes', 'pour', 'Miss France', 'Je suis vraiment ravie de cette collaboration. Tes videos ont ete totalement a la hauteur de nos attentes, nous sommes entierement satisfaits. Merci.'),
(3, 'Nessa Buonomo', '', '', 'J''ai fait appel a Come pour realiser la video de presentation de mon studio et je suis ravie du resultat. Il a su comprendre notre univers et le traduire en images avec beaucoup de justesse. La qualite du rendu est impeccable, et le processus de travail a ete fluide et agreable. Je recommande vivement ses services.'),
(4, 'VALORIA', '', '', 'Je tenais a vous remercier pour la qualite de votre travail tant sur le plan artistique que sur le plan organisationnel. Les premiers retours que nous avons eu de vos videos sont tres positifs, le format, la mise en scene, et le contenu ayant ete mis en avant.')
on conflict (position) do update
set
  name = excluded.name,
  role = excluded.role,
  company = excluded.company,
  text = excluded.text,
  updated_at = now();

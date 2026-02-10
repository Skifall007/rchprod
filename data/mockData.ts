import { Project, Service, Testimonial } from '../types';

export const projects: Project[] = [
  {
    slug: 'neon-drifter',
    title: 'Neon Drifter',
    year: '2024',
    client: 'Porsche',
    category: 'Publicite',
    description: "Un spot publicitaire nerveux mettant en scene la nouvelle gamme electrique dans une ville dystopique au neon. L'objectif etait de marier heritage et futurisme.",
    roles: ['Realisateur', 'Chef operateur', 'Monteur'],
    coverImage: 'https://picsum.photos/id/1/1920/1080',
    youtubeId: 'dQw4w9WgXcQ',
    gallery: [
      'https://picsum.photos/id/2/800/600',
      'https://picsum.photos/id/3/800/600',
      'https://picsum.photos/id/4/800/600'
    ]
  },
  {
    slug: 'echoes-of-silence',
    title: 'Echoes of Silence',
    year: '2023',
    client: 'Sony Music',
    category: 'Clip',
    description: "Un voyage visuel abstrait explorant le deuil et l'acceptation a travers la danse et des compositions architecturales tranchantes.",
    roles: ['Realisateur', 'Etalonneur'],
    coverImage: 'https://picsum.photos/id/10/1920/1080',
    youtubeId: '9bZkp7q19f0',
    gallery: [
      'https://picsum.photos/id/11/800/600',
      'https://picsum.photos/id/12/800/600'
    ]
  },
  {
    slug: 'urban-flow',
    title: 'Urban Flow',
    year: '2024',
    client: 'Nike',
    category: 'Contenu de marque',
    description: "Capturer l'energie brute des coureurs urbains a Tokyo a l'aube. Coupes rapides, camera a l'epaule et design sonore authentique.",
    roles: ['Realisateur', 'Monteur'],
    coverImage: 'https://picsum.photos/id/20/1920/1080',
    youtubeId: 'kJQP7kiw5Fk',
    gallery: [
      'https://picsum.photos/id/21/800/600',
      'https://picsum.photos/id/22/800/600'
    ]
  },
  {
    slug: 'craftsman',
    title: 'The Craftsman',
    year: '2022',
    client: 'Rolex',
    category: 'Documentaire',
    description: "Un court documentaire calme et observateur sur un maitre horloger. Macro cinematographie et ambiances sonores ASMR.",
    roles: ['Chef operateur', 'Realisateur'],
    coverImage: 'https://picsum.photos/id/30/1920/1080',
    youtubeId: '3JZ_D3ELwOQ',
    gallery: [
      'https://picsum.photos/id/31/800/600',
      'https://picsum.photos/id/32/800/600'
    ]
  },
  {
    slug: 'midnight-sun',
    title: 'Midnight Sun',
    year: '2023',
    client: 'Visit Norway',
    category: 'Publicite',
    description: "Campagne touristique promouvant les aurores boreales. Tourne sur place dans des conditions extremes.",
    roles: ['Realisateur', 'Pilote drone'],
    coverImage: 'https://picsum.photos/id/40/1920/1080',
    youtubeId: 'V-_O7nl0Ii0',
    gallery: [
      'https://picsum.photos/id/41/800/600',
      'https://picsum.photos/id/42/800/600'
    ]
  },
  {
    slug: 'vogue-cover',
    title: 'September Issue',
    year: '2023',
    client: 'Vogue',
    category: 'Contenu de marque',
    description: "Les coulisses du shooting de couverture. Mode, elegance et rythme.",
    roles: ['Monteur', 'Etalonneur'],
    coverImage: 'https://picsum.photos/id/50/1920/1080',
    youtubeId: 'fJ9rUzIMcZQ',
    gallery: [
      'https://picsum.photos/id/51/800/600',
      'https://picsum.photos/id/52/800/600'
    ]
  },
    {
    slug: 'tech-vision',
    title: 'Tech Vision',
    year: '2024',
    client: 'Samsung',
    category: 'Publicite',
    description: "Reveal produit pour la nouvelle gamme pliable. Integration CGI et eclairage studio propre.",
    roles: ['Realisateur'],
    coverImage: 'https://picsum.photos/id/60/1920/1080',
    youtubeId: 'l9PxOanFjxQ',
    gallery: [
      'https://picsum.photos/id/61/800/600',
      'https://picsum.photos/id/62/800/600'
    ]
  },
    {
    slug: 'roots',
    title: 'Roots',
    year: '2022',
    client: 'Indie Artist',
    category: 'Clip',
    description: "Clip narratif tourne en 16 mm.",
    roles: ['Realisateur', 'Chef operateur'],
    coverImage: 'https://picsum.photos/id/70/1920/1080',
    youtubeId: 'hTWKbfoikeg',
    gallery: [
      'https://picsum.photos/id/71/800/600',
      'https://picsum.photos/id/72/800/600'
    ]
  }
];

export const services: Service[] = [
  {
    title: 'Realisation',
    description: "Direction artistique du concept au montage final. Je tiens la barre creative pour garantir impact et emotion.",
    deliverables: ['Concept creatif', 'Storyboard', 'Direction plateau']
  },
  {
    title: 'Direction de la photographie',
    description: "Construire le langage visuel avec la lumiere, la composition et le mouvement. Chaque plan est une image.",
    deliverables: ['Plan lumiere', 'Operation camera', 'Choix des optiques']
  },
  {
    title: 'Post-production',
    description: "Le moment ou tout se joue. Rythme, montage, etalonnage et design sonore pour sublimer les images.",
    deliverables: ['Montage', 'Etalonnage', 'Design sonore']
  }
];

export const testimonials: Testimonial[] = [
  {
    name: 'Clefs d\'Or',
    role: '',
    company: '',
    text: "Coucou Côme, Je ne sais pas comment te remercier pour tout ! La vidéo est extraordinaire. Bravo !!! MERCI"
  },
  {
    name: 'Comité Miss Rhône-Alpes',
    role: 'pour',
    company: 'Miss France',
    text: "Je suis vraiment ravie de cette collaboration. Tes vidéos ont été totalement à la hauteur de nos attentes, nous sommes entièrement satisfaits. Merci 🙏"
  },
  {
    name: 'Nessa Buonomo',
    role: '',
    company: '',
    text: "J'ai fait appel à Côme pour réaliser la vidéo de présentation de mon studio et je suis ravie du résultat. Il a su comprendre notre univers et le traduire en images avec beaucoup de justesse. La qualité du rendu est impeccable, et le processus de travail a été fluide et agréable. Je recommande vivement ses services."
  },
  {
    name: 'VALORIA',
    role: '',
    company: '',
    text: "Je tenais à vous remercier pour la qualité de votre travail tant sur le plan artistique que sur le plan organisationnel. Les premiers retours que nous avons eu de vos vidéos sont très positifs, le format, la mise en scène, et le contenu ayant été mis en avant."
  }
];

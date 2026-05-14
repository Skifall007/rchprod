import { Project, Service, Testimonial } from '../types';

export const projects: Project[] = [
  {
    slug: 'neon-drifter',
    title: 'Odres',
    year: '2026',
    client: 'Odres',
    director: 'Côme Guesclin',
    category: 'Droit de la santé',
    format: 'Film de marque · LinkedIn',
    shortDescription: "Film de marque pour Odres, diffusé sur LinkedIn.",
    description: "L'Odres (Observatoire du droit de la recherche en santé) travaille sur des sujets complexes et essentiels. Des enjeux qui concernent tout le monde mais que peu de gens comprennent vraiment. Le défi vidéo était là : rendre accessible ce qui est technique, et vivant ce qui est juridique.",
    realisation: "Pre-production avec storyboard et reperage de nuit, tournage en camera mobile avec eclairage contraste, puis post-production axee sur le rythme, le sound design et l'etalonnage neon.",
    roles: ['Realisateur', 'Chef operateur', 'Monteur'],
    videoCount: '4 videos LinkedIn',
    totalViews: '5 000',
    collaborationTime: '3 mois',
    videoSrc: '/videos/odres-reels.mp4',
    coverImage: '/images/odres-logo.jpg',
    youtubeId: 'FbyWNAXJoJU',
    gallery: [
      'https://picsum.photos/id/2/800/600',
      'https://picsum.photos/id/3/800/600',
      'https://picsum.photos/id/4/800/600'
    ],
    award: 'Automotive Innovation Award',
    rating: 5,
    testimonials: [
      {
        text: "Innovation visuelle et design futuriste impeccable.",
        source: "Porsche Marketing Team"
      }
    ]
  },
  {
    slug: 'morgan-kirch',
    title: 'Morgan Kirch',
    year: '2024',
    client: 'Morgan Kirch',
    director: 'Côme Roche',
    category: 'Mode',
    shortDescription: "Série de reels mode pour Morgan Kirch — direction artistique, montage et étalonnage.",
    description: "Morgan Kirch, c'est une maison de mode installée dans le 6e arrondissement de Lyon. Un univers précis, des collections qui ont un point de vue. Le genre d'endroit où l'image doit être irréprochable parce que tout le reste l'est aussi.",
    realisation: "Tournage en lumière naturelle et artificielle, écriture des formats pensée pour le scroll vertical, montage rythmique et étalonnage soigné pour coller à l'univers de la marque.",
    roles: ['Realisateur', 'Etalonneur', 'Monteur'],
    videoCount: '70',
    totalViews: '450 000',
    collaborationTime: '2 ans et demi',
    videoSrc: '/videos/morgan-kirch-reels.mp4',
    coverImage: '/images/morgan-kirch-logo.png',
    youtubeId: '_QmTybI_Odc',
    gallery: [
      'https://picsum.photos/id/11/800/600',
      'https://picsum.photos/id/12/800/600'
    ],
    award: '',
    rating: 5,
    testimonials: []
  },
  {
    slug: 'urban-flow',
    title: 'Filos',
    year: '2023',
    client: 'Filos',
    director: 'Côme Guesclin',
    category: 'Vie associative',
    shortDescription: "Filos n'est pas un client comme les autres, j'en suis co-fondateur.",
    description: "Filos n'est pas un client comme les autres, j'en suis co-fondateur. Avec une dizaine de personnes, on a construit l'association depuis le debut. Aujourd'hui, je gere toute la communication video et les reseaux sociaux : ce qui se voit, ce qui se partage, ce qui donne envie de rejoindre la communaute.",
    realisation: "La direction artistique visuelle, c'est mon terrain. Chaque Reel, chaque film de marque est pense pour que Filos ressemble a ce qu'elle est vraiment, vivante, collective, ancree dans le sport et la culture a Annecy.",
    roles: ['Responsable de communication', 'Realisateur video'],
    videoCount: '65',
    totalViews: '270 000',
    collaborationTime: '1 an et demi',
    videoSrc: '/videos/urbanflow-reels.mp4',
    coverImage: '/images/filos/logo-typo-blanc.png',
    youtubeId: 'kJQP7kiw5Fk',
    gallery: [
      'https://picsum.photos/id/21/800/600',
      'https://picsum.photos/id/22/800/600'
    ],
    award: 'Spirit of Sport Recognition',
    rating: 5,
    testimonials: [
      {
        text: "Pas une association qui communique. Une association qui raconte.",
        source: "Association Filos"
      }
    ]
  },
  {
    slug: 'craftsman',
    title: 'Layko',
    year: '2019',
    client: 'Layko',
    director: 'Côme Guesclin',
    category: 'Musique',
    format: 'Clip musical · Contenu réseaux · Lyon',
    shortDescription: "Clip musical et contenus réseaux pour Layko, artiste rap lyonnais.",
    description: "Un artiste rap, c'est une vision. Un clip, c'est la traduction de cette vision en images, et ça ne s'improvise pas. Le travail avec Layko a commencé par une écoute : comprendre l'univers, les références, ce que la musique dit avant même que les mots arrivent.",
    realisation: "Preparation technique macro, lumiere douce en source unique, prise de son de precision en atelier, et montage contemplatif pour valoriser chaque geste.",
    roles: ['Chef operateur', 'Realisateur'],
    videoCount: '3 clips + 10 reels',
    totalViews: '100 000',
    collaborationTime: '2 ans',
    videoSrc: '/videos/layko-reels.mp4',
    coverImage: '/images/layko-cover.png',
    youtubeId: '3JZ_D3ELwOQ',
    gallery: [
      '/images/layko-gallery-1.jpg',
      '/images/layko-gallery-2.jpg'
    ],
    award: 'Heritage Film Award - Berlin',
    rating: 5,
    testimonials: [
      {
        text: "Excellence technique et respect du sujet.",
        source: "Rolex Production"
      }
    ]
  },
  {
    slug: 'marcapar',
    title: 'marcapar',
    year: '2024',
    client: 'marcapar',
    director: 'Côme Guesclin',
    category: 'Coloration végétale',
    format: 'Reels · Interviews · Vidéos e-learning',
    shortDescription: "Marcapar est le pionnier français de la coloration végétale professionnelle.",
    description: "Marcapar est le pionnier français de la coloration végétale professionnelle , une marque fondée en 1991, basée dans l'ouest lyonnais, avec plus de 850 coiffeurs partenaires en France. Un univers technique, exigeant, et profondément humain.",
    realisation: "Depuis 2 ans, j'interviens régulièrement à chaque étape de leur communication vidéo.",
    roles: ['Realisateur', 'Chef operationelle', 'Monteur'],
    videoCount: '10 reels + 15 tutos pro site',
    totalViews: '150 000',
    collaborationTime: '2 ans et demi',
    videoSrc: '/videos/marcapar-reels.mp4',
    coverImage: '/images/marcapar-logo.png',
    youtubeId: 'V-_O7nl0Ii0',
    gallery: [
      'https://picsum.photos/id/41/800/600',
      'https://picsum.photos/id/42/800/600'
    ],
    award: 'Coloration vegetale communication',
    rating: 5,
    testimonials: [
      {
        text: "Des contenus pédagogiques clairs et une image de marque fidèle à notre exigence.",
        source: "marcapar"
      }
    ]
  },
  {
    slug: 'vogue-cover',
    title: 'Tatiane de Freitas',
    year: '2024',
    client: 'Tatiane de Freitas',
    director: 'Côme Guesclin',
    category: 'Mode',
    format: 'Film de marque · Reels',
    shortDescription: "Tatiane de Freitas crée des maillots de bain depuis 2015 depuis son showroom du 6e arrondissement de Lyon.",
    description: "Tatiane de Freitas crée des maillots de bain depuis 2015 depuis son showroom du 6e arrondissement de Lyon. Derrière la marque, il y a une vraie histoire, celle d'une Brésilienne arrivée à Lyon qui a construit quelque chose qui lui ressemble : solaire, exigeant, féminin. 10 ans de marque, une clientèle fidèle, et un univers visuel fort à restituer.",
    realisation: "L'enjeu était de faire coexister deux identités dans une seule image, l'énergie brésilienne et l'élégance lyonnaise. Un film de marque pour poser l'univers, des Reels pour alimenter les réseaux et donner envie de passer au showroom.",
    roles: ['Realisateur', 'Monteur'],
    videoCount: '5',
    totalViews: '20 000',
    collaborationTime: '1 an',
    videoSrc: '/videos/tatiane-reels.mp4',
    coverImage: '/images/tatiane-cover.jpg',
    youtubeId: 'fJ9rUzIMcZQ',
    gallery: [
      'https://picsum.photos/id/51/800/600',
      'https://picsum.photos/id/52/800/600'
    ],
    award: 'Fashion Film of the Year',
    rating: 5,
    testimonials: [
      {
        text: "Une vision authentique de la marque, entre Rio et Lyon.",
        source: "Tatiane de Freitas"
      }
    ]
  },
  {
    slug: 'tech-vision',
    title: "Carnet d'une Couturière",
    year: '2024',
    client: "Carnet d'une Couturière",
    director: 'Côme Guesclin',
    category: 'Mode',
    format: 'Film de collection · Reels',
    shortDescription: "Film de collection et Reels pour Carnet d'une Couturière.",
    description: "Une couturière qui sort une collection, c'est des mois de travail qui aboutissent en quelques pièces. Ce film avait une mission simple : leur donner la meilleure image possible.",
    realisation: "Pas un documentaire sur le métier mais un film de collection, au sens propre. Le vêtement au centre, filmé avec attention et une direction visuelle claire.",
    roles: ['Realisateur', 'Monteur'],
    videoCount: '5',
    totalViews: '80 000',
    collaborationTime: '1 an et demi',
    videoSrc: '/videos/couturiere-reels.mp4',
    coverImage: '/images/couturiere-cover.jpg',
    youtubeId: 'l9PxOanFjxQ',
    gallery: [
      'https://picsum.photos/id/61/800/600',
      'https://picsum.photos/id/62/800/600'
    ],
    award: 'Tech Product Launch Excellence',
    rating: 5,
    testimonials: [
      {
        text: "Un film qui rend vraiment justice au travail derrière chaque pièce.",
        source: "Carnet d'une Couturière"
      }
    ]
  },
  {
    slug: 'roots',
    title: 'Roots',
    year: '2022',
    client: 'Indie Artist',
    director: 'Côme Guesclin',
    category: 'Clip',
    shortDescription: "Clip narratif tourné en 16mm avec une approche cinématographique intemporelle.",
    description: "Clip narratif tourne en 16 mm.",
    realisation: "Decoupage narratif scene par scene, tournage argentique 16 mm avec ratio maitrise, puis telecine et etalonnage pour conserver le grain organique.",
    roles: ['Realisateur', 'Chef operateur'],
    coverImage: 'https://picsum.photos/id/70/1920/1080',
    youtubeId: 'hTWKbfoikeg',
    gallery: [
      'https://picsum.photos/id/71/800/600',
      'https://picsum.photos/id/72/800/600'
    ],
    award: 'Indie Film Recognition',
    rating: 5,
    testimonials: [
      {
        text: "Authenticité du format 16mm et sensibilité narrative.",
        source: "Indie Artist Collective"
      }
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

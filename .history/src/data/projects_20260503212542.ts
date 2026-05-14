export type ClientProject = {
  id: string;
  slug: string;
  name: string;
  tags: string[];
  deliverables: string;
  city: string | null;
  duration: string | null;
  tagline: string;
  intro: string;
  description: string;
  highlight: string;
  videoMain: string | null;
  videoReels: string | null;
  poster?: string;
};

export const projects: ClientProject[] = [
  {
    id: 'filos',
    slug: 'filos',
    name: 'Filos',
    tags: ['Sport', 'Association', 'Annecy'],
    deliverables: 'Reels · TikTok',
    city: 'Annecy',
    duration: null,
    tagline: "Une association qui raconte, pas qui communique.",
    intro:
      "Filos n'est pas un client comme les autres, j'en suis co-fondateur.",
    description:
      "Avec une dizaine de personnes, on a construit l'association depuis le debut. Aujourd'hui, je gere toute la communication video et les reseaux sociaux : ce qui se voit, ce qui se partage, ce qui donne envie de rejoindre la communaute. La direction artistique visuelle, c'est mon terrain. Chaque Reel, chaque film de marque est pense pour que Filos ressemble a ce qu'elle est vraiment, vivante, collective, ancree dans le sport et la culture a Annecy.",
    highlight: 'Co-fondateur - direction artistique complete',
    videoMain: '/videos/filos-hero.mp4',
    videoReels: '/videos/filos-reels.mp4',
    poster: '/posters/filos.jpg',
  },
  {
    id: 'layko',
    slug: 'layko',
    name: 'Layko',
    tags: ['Musique', 'Rap', 'Lyon'],
    deliverables: 'Clip musical · Contenu reseaux',
    city: 'Lyon',
    duration: null,
    tagline: 'Une vision traduite en images.',
    intro:
      "Un artiste rap, c'est une vision. Un clip, c'est la traduction de cette vision en images - et ca ne s'improvise pas.",
    description:
      "Le travail avec Layko a commence par une ecoute : comprendre l'univers, les references, ce que la musique dit avant meme que les mots arrivent. L'objectif n'etait pas de faire un clip qui ressemble a tous les autres clips. C'etait de creer quelque chose d'immediatement reconnaissable - dans la lumiere, le montage, le rythme des coupes. Des contenus reseaux en parallele : extraits, teasers, formats courts penses pour vivre sur Instagram.",
    highlight: "Direction artistique d'un univers musical",
    videoMain: '/videos/layko-hero.mp4',
    videoReels: '/videos/layko-reels.mp4',
    poster: '/posters/layko.jpg',
  },
  {
    id: 'lcdc',
    slug: 'le-carnet-d-une-couturiere',
    name: "Le carnet d'une couturiere",
    tags: ['Mode', 'Collection'],
    deliverables: 'Film de collection · Reels',
    city: null,
    duration: null,
    tagline: 'Le vetement au centre.',
    intro:
      "Une couturiere qui sort une collection, c'est des mois de travail qui aboutissent en quelques pieces. Ce film avait une mission simple : leur donner la meilleure image possible.",
    description:
      "Pas un documentaire sur le metier - un film de collection, au sens propre. Le vetement au centre, filme avec attention et une direction visuelle claire. Des Reels en declinaison pour les reseaux, penses pour capter l'attention et donner envie d'en voir plus.",
    highlight: 'Film de collection couture',
    videoMain: '/videos/lcdc-hero.mp4',
    videoReels: '/videos/lcdc-reels.mp4',
    poster: '/posters/lcdc.jpg',
  },
  {
    id: 'marcapar',
    slug: 'marcapar',
    name: 'Marcapar',
    tags: ['Coloration vegetale', 'Lyon', 'B2B'],
    deliverables: 'Reels · Interviews · Videos e-learning',
    city: 'Lyon',
    duration: '2 ans de collaboration',
    tagline: 'Pionnier francais de la coloration vegetale.',
    intro:
      "Marcapar est le pionnier francais de la coloration vegetale professionnelle - une marque fondee en 1991, basee dans l'ouest lyonnais, avec plus de 850 coiffeurs partenaires en France.",
    description:
      "Un univers technique, exigeant, et profondement humain. Depuis 2 ans, j'interviens regulierement a chaque etape de leur communication video. Sorties produit, interviews de coiffeurs partenaires, interviews clients - autant de formats differents qui racontent l'expertise et les gens derriere la marque. Et en parallele, toute une serie de videos e-learning destinees aux futurs coiffeurs coloristes vegetaux en formation au sein de l'Institution Vegetale.",
    highlight: '2 ans · 850 coiffeurs partenaires · multi-formats',
    videoMain: '/videos/marcapar-hero.mp4',
    videoReels: '/videos/marcapar-reels.mp4',
    poster: '/posters/marcapar.jpg',
  },
  {
    id: 'morgan-kirch',
    slug: 'morgan-kirch',
    name: 'Morgan Kirch',
    tags: ['Mode', 'Maison lyonnaise', 'Lyon 6e'],
    deliverables: 'Film de collection · Reels',
    city: 'Lyon 6e',
    duration: '2,5 ans',
    tagline: 'Une collaboration qui dure.',
    intro:
      "Morgan Kirch, c'est une maison de mode installee dans le 6e arrondissement de Lyon. Un univers precis, des collections qui ont un point de vue.",
    description:
      "Le genre d'endroit ou l'image doit etre irreprochable parce que tout le reste l'est aussi. Depuis deux ans et demi, j'accompagne chaque sortie de collection - on en est a la sixieme ensemble. Ce n'est pas une mission ponctuelle : c'est une relation de confiance qui se renforce a chaque projet.",
    highlight: '6 collections accompagnees sur 2,5 ans',
    videoMain: '/videos/morgan-kirch-hero.mp4',
    videoReels: '/videos/morgan-kirch-reels.mp4',
    poster: '/posters/morgan-kirch.jpg',
  },
  {
    id: 'odres',
    slug: 'odres',
    name: 'Odres',
    tags: ['Droit', 'Sante', 'Association'],
    deliverables: 'Film de marque · LinkedIn',
    city: null,
    duration: null,
    tagline: 'Rendre accessible ce qui est technique.',
    intro:
      "L'Odres - Observatoire du droit de la recherche en sante - travaille sur des sujets complexes et essentiels.",
    description:
      "Des enjeux qui concernent tout le monde mais que peu de gens comprennent vraiment. Le defi video etait la : rendre accessible ce qui est technique, et vivant ce qui est juridique. Le film de marque devait donner un visage humain a l'association, poser sa mission en termes clairs, et donner envie d'en savoir plus.",
    highlight: "Vulgarisation d'un sujet juridique complexe",
    videoMain: '/videos/odres-hero.mp4',
    videoReels: '/videos/odres-reels.mp4',
    poster: '/posters/odres.jpg',
  },
  {
    id: 'tatiane-de-freitas',
    slug: 'tatiane-de-freitas',
    name: 'Tatiane de Freitas',
    tags: ['Mode', 'Beachwear', 'Lyon 6e'],
    deliverables: 'Film de marque · Reels',
    city: 'Lyon 6e',
    duration: '10 ans de marque',
    tagline: "L'energie bresilienne et l'elegance lyonnaise.",
    intro:
      "Tatiane de Freitas cree des maillots de bain depuis 2015 depuis son showroom du 6e arrondissement de Lyon.",
    description:
      "Derriere la marque, il y a une vraie histoire - celle d'une Bresilienne arrivee a Lyon qui a construit quelque chose qui lui ressemble : solaire, exigeant, feminin. 10 ans de marque, une clientele fidele, et un univers visuel fort a restituer. L'enjeu etait de faire coexister deux identites dans une seule image - l'energie bresilienne et l'elegance lyonnaise.",
    highlight: 'Film de marque + Reels showroom',
    videoMain: '/videos/tatiane-hero.mp4',
    videoReels: '/videos/tatiane-reels.mp4',
    poster: '/posters/tatiane.jpg',
  },
];

export type TrustedLogo = { name: string; src: string; alt: string };

export const trustedLogos: TrustedLogo[] = [
  { name: 'Marcapar', src: '/logos/uniform/marcapar.png', alt: 'Marcapar' },
  {
    name: 'Morgan Kirch',
    src: '/logos/uniform/morgan-kirch.png',
    alt: 'Morgan Kirch - Maison francaise',
  },
  {
    name: 'ODRES',
    src: '/logos/uniform/odres.png',
    alt: 'Observatoire du droit de la recherche en sante',
  },
  { name: 'Tatiane de Freitas', src: '/logos/uniform/tatiane.png', alt: 'Tatiane de Freitas' },
  {
    name: 'Credit Mutuel SE',
    src: '/logos/uniform/credit-mutuel.png',
    alt: 'Credit Mutuel Sud-Est',
  },
  { name: 'GL Events', src: '/logos/uniform/gl-events.png', alt: 'GL Events' },
  { name: "L'Acairie", src: '/logos/uniform/acairie.png', alt: "L'Acairie" },
  { name: 'INTL', src: '/logos/uniform/intl.png', alt: 'INTL' },
  {
    name: 'Miss Rhone-Alpes PMF',
    src: '/logos/uniform/miss-rhone-alpes.png',
    alt: 'Miss Rhone-Alpes PMF',
  },
  { name: 'Deschamps', src: '/logos/uniform/deschamps.png', alt: 'Deschamps' },
];
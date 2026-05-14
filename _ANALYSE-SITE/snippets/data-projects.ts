// src/data/projects.ts
// Données typées prêtes à l'emploi pour ton site Next.js / React.
// Les chemins partent de /public — copie tes assets dans public/videos et public/logos
// puis renomme-les en kebab-case (voir ANALYSE-DOSSIER.md §5.1).

export type Project = {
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

export const projects: Project[] = [
  {
    id: "filos",
    slug: "filos",
    name: "Fílos",
    tags: ["Sport", "Association", "Annecy"],
    deliverables: "Reels · TikTok",
    city: "Annecy",
    duration: null,
    tagline: "Une association qui raconte, pas qui communique.",
    intro:
      "Fílos n'est pas un client comme les autres, j'en suis co-fondateur.",
    description:
      "Avec une dizaine de personnes, on a construit l'association depuis le début. Aujourd'hui, je gère toute la communication vidéo et les réseaux sociaux : ce qui se voit, ce qui se partage, ce qui donne envie de rejoindre la communauté. La direction artistique visuelle, c'est mon terrain. Chaque Reel, chaque film de marque est pensé pour que Fílos ressemble à ce qu'elle est vraiment, vivante, collective, ancrée dans le sport et la culture à Annecy.",
    highlight: "Co-fondateur — direction artistique complète",
    videoMain: "/videos/filos-hero.mp4",
    videoReels: "/videos/filos-reels.mp4",
    poster: "/posters/filos.jpg",
  },
  {
    id: "layko",
    slug: "layko",
    name: "Layko",
    tags: ["Musique", "Rap", "Lyon"],
    deliverables: "Clip musical · Contenu réseaux",
    city: "Lyon",
    duration: null,
    tagline: "Une vision traduite en images.",
    intro:
      "Un artiste rap, c'est une vision. Un clip, c'est la traduction de cette vision en images — et ça ne s'improvise pas.",
    description:
      "Le travail avec Layko a commencé par une écoute : comprendre l'univers, les références, ce que la musique dit avant même que les mots arrivent. L'objectif n'était pas de faire un clip qui ressemble à tous les autres clips. C'était de créer quelque chose d'immédiatement reconnaissable — dans la lumière, le montage, le rythme des coupes. Des contenus réseaux en parallèle : extraits, teasers, formats courts pensés pour vivre sur Instagram.",
    highlight: "Direction artistique d'un univers musical",
    videoMain: "/videos/layko-hero.mp4",
    videoReels: "/videos/layko-reels.mp4",
    poster: "/posters/layko.jpg",
  },
  {
    id: "lcdc",
    slug: "le-carnet-d-une-couturiere",
    name: "Le carnet d'une couturière",
    tags: ["Mode", "Collection"],
    deliverables: "Film de collection · Reels",
    city: null,
    duration: null,
    tagline: "Le vêtement au centre.",
    intro:
      "Une couturière qui sort une collection, c'est des mois de travail qui aboutissent en quelques pièces. Ce film avait une mission simple : leur donner la meilleure image possible.",
    description:
      "Pas un documentaire sur le métier — un film de collection, au sens propre. Le vêtement au centre, filmé avec attention et une direction visuelle claire. Des Reels en déclinaison pour les réseaux, pensés pour capter l'attention et donner envie d'en voir plus.",
    highlight: "Film de collection couture",
    videoMain: "/videos/lcdc-hero.mp4",
    videoReels: "/videos/lcdc-reels.mp4",
    poster: "/posters/lcdc.jpg",
  },
  {
    id: "marcapar",
    slug: "marcapar",
    name: "Marcapar",
    tags: ["Coloration végétale", "Lyon", "B2B"],
    deliverables: "Reels · Interviews · Vidéos e-learning",
    city: "Lyon",
    duration: "2 ans de collaboration",
    tagline: "Pionnier français de la coloration végétale.",
    intro:
      "Marcapar est le pionnier français de la coloration végétale professionnelle — une marque fondée en 1991, basée dans l'ouest lyonnais, avec plus de 850 coiffeurs partenaires en France.",
    description:
      "Un univers technique, exigeant, et profondément humain. Depuis 2 ans, j'interviens régulièrement à chaque étape de leur communication vidéo. Sorties produit, interviews de coiffeurs partenaires, interviews clients — autant de formats différents qui racontent l'expertise et les gens derrière la marque. Et en parallèle, toute une série de vidéos e-learning destinées aux futurs coiffeurs coloristes végétaux en formation au sein de l'Institution Végétale.",
    highlight: "2 ans · 850 coiffeurs partenaires · multi-formats",
    videoMain: "/videos/marcapar-hero.mp4",
    videoReels: "/videos/marcapar-reels.mp4",
    poster: "/posters/marcapar.jpg",
  },
  {
    id: "morgan-kirch",
    slug: "morgan-kirch",
    name: "Morgan Kirch",
    tags: ["Mode", "Maison lyonnaise", "Lyon 6e"],
    deliverables: "Film de collection · Reels",
    city: "Lyon 6e",
    duration: "2,5 ans",
    tagline: "Une collaboration qui dure.",
    intro:
      "Morgan Kirch, c'est une maison de mode installée dans le 6e arrondissement de Lyon. Un univers précis, des collections qui ont un point de vue.",
    description:
      "Le genre d'endroit où l'image doit être irréprochable parce que tout le reste l'est aussi. Depuis deux ans et demi, j'accompagne chaque sortie de collection — on en est à la sixième ensemble. Ce n'est pas une mission ponctuelle : c'est une relation de confiance qui se renforce à chaque projet.",
    highlight: "6 collections accompagnées sur 2,5 ans",
    videoMain: "/videos/morgan-kirch-hero.mp4",
    videoReels: "/videos/morgan-kirch-reels.mp4",
    poster: "/posters/morgan-kirch.jpg",
  },
  {
    id: "odres",
    slug: "odres",
    name: "Odres",
    tags: ["Droit", "Santé", "Association"],
    deliverables: "Film de marque · LinkedIn",
    city: null,
    duration: null,
    tagline: "Rendre accessible ce qui est technique.",
    intro:
      "L'Odres — Observatoire du droit de la recherche en santé — travaille sur des sujets complexes et essentiels.",
    description:
      "Des enjeux qui concernent tout le monde mais que peu de gens comprennent vraiment. Le défi vidéo était là : rendre accessible ce qui est technique, et vivant ce qui est juridique. Le film de marque devait donner un visage humain à l'association, poser sa mission en termes clairs, et donner envie d'en savoir plus.",
    highlight: "Vulgarisation d'un sujet juridique complexe",
    videoMain: "/videos/odres-hero.mp4",
    videoReels: "/videos/odres-reels.mp4",
    poster: "/posters/odres.jpg",
  },
  {
    id: "tatiane-de-freitas",
    slug: "tatiane-de-freitas",
    name: "Tatiane de Freitas",
    tags: ["Mode", "Beachwear", "Lyon 6e"],
    deliverables: "Film de marque · Reels",
    city: "Lyon 6e",
    duration: "10 ans de marque",
    tagline: "L'énergie brésilienne et l'élégance lyonnaise.",
    intro:
      "Tatiane de Freitas crée des maillots de bain depuis 2015 depuis son showroom du 6e arrondissement de Lyon.",
    description:
      "Derrière la marque, il y a une vraie histoire — celle d'une Brésilienne arrivée à Lyon qui a construit quelque chose qui lui ressemble : solaire, exigeant, féminin. 10 ans de marque, une clientèle fidèle, et un univers visuel fort à restituer. L'enjeu était de faire coexister deux identités dans une seule image — l'énergie brésilienne et l'élégance lyonnaise.",
    highlight: "Film de marque + Reels showroom",
    videoMain: "/videos/tatiane-hero.mp4",
    videoReels: "/videos/tatiane-reels.mp4",
    poster: "/posters/tatiane.jpg",
  },
];

// -----------------------------------------------------------------------------
// Logos pour la grille "Ils m'ont fait confiance"
// (utiliser les versions UNIFORMES pour un alignement parfait)
// -----------------------------------------------------------------------------
export type TrustedLogo = { name: string; src: string; alt: string };

export const trustedLogos: TrustedLogo[] = [
  { name: "Marcapar",            src: "/logos/uniform/marcapar.png",       alt: "Marcapar" },
  { name: "Morgan Kirch",        src: "/logos/uniform/morgan-kirch.png",   alt: "Morgan Kirch — Maison française" },
  { name: "ODRES",               src: "/logos/uniform/odres.png",          alt: "Observatoire du droit de la recherche en santé" },
  { name: "Tatiane de Freitas",  src: "/logos/uniform/tatiane.png",        alt: "Tatiane de Freitas" },
  { name: "Crédit Mutuel SE",    src: "/logos/uniform/credit-mutuel.png",  alt: "Crédit Mutuel Sud-Est" },
  { name: "GL Events",           src: "/logos/uniform/gl-events.png",      alt: "GL Events" },
  { name: "L'Açaïrie",           src: "/logos/uniform/acairie.png",        alt: "L'Açaïrie" },
  { name: "INTL",                src: "/logos/uniform/intl.png",           alt: "INTL" },
  { name: "Miss Rhône-Alpes PMF",src: "/logos/uniform/miss-rhone-alpes.png", alt: "Miss Rhône-Alpes PMF" },
  { name: "Deschamps",           src: "/logos/uniform/deschamps.png",      alt: "Deschamps" },
];

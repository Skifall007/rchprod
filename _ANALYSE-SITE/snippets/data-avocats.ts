// src/data/avocats.ts
// Contenu intégral de l'offre "Cabinets d'avocats" extrait de offre_avocats_v2.pdf

export const avocats = {
  hero: {
    eyebrow: "Offre cabinets d'avocats",
    title: "Votre expertise mérite d'être vue.",
    subtitle:
      "Une demi-journée de tournage. Des contenus LinkedIn professionnels, calibrés pour votre spécialité, prêts à publier pendant des semaines. Vous n'avez plus qu'à exercer.",
    cta: { label: "Prendre contact", href: "#contact" },
  },

  painPoints: [
    { title: "Des réseaux délaissés",          text: "Un compte créé il y a deux ans, trois posts publiés, puis plus rien. Le quotidien a repris le dessus." },
    { title: "Pas le temps d'y penser",        text: "Entre les dossiers, les audiences et les clients, la communication passe toujours en dernier." },
    { title: "Ne pas savoir quoi dire",        text: "Filmer quoi ? Parler de quoi ? Sans méthode, la page blanche s'installe." },
    { title: "Une image qui ne rassure pas",   text: "Des vidéos floues, mal cadrées, sans son — qui font plus de mal que de bien." },
  ],

  process: [
    {
      step: "01",
      title: "Avant le tournage — On apprend à vous connaître.",
      text: "Avant de poser une caméra, on travaille ensemble sur ce qui fait votre différence : spécialité, clients types, sujets de prédilection. On construit la stratégie éditoriale — thèmes, angles, hooks — pour que chaque vidéo serve un objectif précis.",
      tags: ["Questionnaire de cadrage", "Stratégie éditoriale", "Sélection des thèmes", "Écriture des hooks"],
    },
    {
      step: "02",
      title: "Le jour J — Une demi-journée dans votre cabinet.",
      text: "On vient à vous. La session est structurée pour maximiser le volume de contenus filmés — sans improvisation de votre part. Vous savez exactement ce qu'on filme, dans quel ordre, et pourquoi.",
      tags: ["Tournage au cabinet", "Cadrage professionnel", "Son traité", "Lumière maîtrisée"],
    },
    {
      step: "03",
      title: "Post-production — Montage, étalonnage, son. Vous ne touchez à rien.",
      text: "Chaque vidéo est montée, étalonnée et sonorisée. Livrée au format LinkedIn, prête à publier — avec légendes et planning de publication suggéré.",
      tags: ["Montage", "Étalonnage", "Sound design", "Sous-titres", "Format LinkedIn", "Planning fourni"],
    },
  ],

  dataMethod: {
    title: "Ce que LinkedIn ne vous dit pas. Nous, si.",
    intro:
      "Les statistiques basiques de LinkedIn (impressions, vues) ne suffisent pas pour savoir ce qui fonctionne vraiment. Notre outil d'analyse va plus loin — et c'est là que commence la vraie différence.",
    scriptsPitch:
      "Avant chaque session, on identifie les sujets les plus discutés dans votre branche juridique. Les scripts sont écrits à partir de ces données, puis adaptés à la voix et aux cas réels de votre cabinet.",
    linkedinGives: ["Nombre d'impressions", "Nombre de vues", "Taux d'engagement global", "Évolution dans le temps"],
    weAdd: [
      "Quel format performe le mieux pour vous",
      "Quel thème génère le plus d'engagement",
      "Quel hook accroche votre audience",
      "Ce qui marche en ce moment dans votre branche",
    ],
    stats: {
      formats: [{ label: "Pédagogique", rate: 6.1 }, { label: "Storytelling", rate: 4.8 }, { label: "Facecam", rate: 3.2 }],
      themes:  [{ label: "Droit du sport", rate: 5.9 }, { label: "Contrats logiciels", rate: 4.4 }, { label: "Rupture de contrat", rate: 3.7 }],
      hooks:   [{ label: "3 erreurs à éviter", rate: 6.3 }, { label: "Vrai ou faux", rate: 5.1 }, { label: "Combien vaut...", rate: 4.2 }],
    },
    insight:
      'Le format pédagogique avec un hook "3 erreurs à éviter" surperforme de 38 % sur votre audience. La prochaine session de tournage est calibrée en conséquence.',
    trendingTopics: [
      { topic: "Un joueur peut-il signer un contrat sans son agent ?",            domain: "Droit du sport · Contrats de représentation", format: "storytelling", hook: "beaucoup de gens se demandent..." },
      { topic: "3 erreurs à éviter dans un contrat de licence logicielle",        domain: "Droit numérique · Propriété intellectuelle",   format: "pédagogique",  hook: "3 erreurs à éviter" },
      { topic: "Saisir le juge, c'est gratuit ?",                                  domain: "Accès au droit · Idées reçues",                format: "vrai ou faux", hook: "idée reçue" },
      { topic: "Comment faire face à une rupture brutale de relation commerciale", domain: "Droit commercial · Contentieux",              format: "storytelling", hook: "comment faire face à..." },
    ],
  },

  benefits: [
    { title: "Une présence régulière",          text: "Des contenus publiés sur la durée, sans effort de votre part." },
    { title: "Une image qui inspire confiance", text: "Des vidéos professionnelles qui reflètent votre niveau d'expertise." },
    { title: "Des contenus qui s'améliorent",   text: "Chaque session suivante est calibrée sur ce qui a fonctionné." },
    { title: "Une spécialité visible",          text: "Vous devenez la référence LinkedIn de votre domaine juridique." },
    { title: "De nouveaux clients",             text: "Des prospects qui vous connaissent avant même le premier appel." },
    { title: "Zéro gestion de votre part",      text: "Tournage, montage, analyse, scripts. Vous vous concentrez sur le droit." },
  ],

  pricing: {
    eyebrow: "Tarifs",
    title: "Simple. Transparent. Sans surprise.",
    offerName: "Offre cabinet",
    summary: "½ journée de tournage · Analyse data · Scripts · Contenus LinkedIn clé en main",
    price: "— € HT",
    priceNote: "À compléter selon ta grille tarifaire",
    included: [
      "Cadrage stratégique éditorial",
      "Analyse des sujets tendance dans votre branche",
      "Écriture des scripts adaptés à votre cabinet",
      "½ journée de tournage au cabinet",
      "Montage + étalonnage + son",
      "Formats LinkedIn prêts à publier",
      "Tableau de bord d'analyse des performances",
      "Planning de publication fourni",
    ],
    footer: "Déplacement inclus région lyonnaise · Devis sur mesure autres régions",
    cta: { label: "Demander un devis", href: "#contact" },
  },

  testimonial: {
    name: "Advaloria",
    subtitle: "Cabinet d'avocats · Lyon",
    quote:
      "À compléter avec le témoignage d'Advaloria — en une ou deux phrases sur ce que la collaboration a changé concrètement pour eux.",
    todo: true,
  },

  faq: [
    { q: "Faut-il avoir de l'expérience devant une caméra ?", a: "Non. On construit ensemble ce que vous allez dire, dans un cadre qui vous met à l'aise. Le tournage est guidé du début à la fin." },
    { q: "Comment vous trouvez les sujets qui marchent pour ma spécialité ?", a: "On analyse les contenus juridiques les plus performants sur LinkedIn par domaine, format et hook. Combinée aux données réelles de votre compte, cette méthode identifie ce qui fait débat dans votre branche en ce moment." },
    { q: "Combien de vidéos sont livrées ?", a: "Entre 10 et 20 contenus courts exploitables, selon votre spécialité, le nombre d'avocats filmés et les formats retenus." },
    { q: "Est-ce compatible avec les règles déontologiques des avocats ?", a: "Oui. On travaille sur des contenus pédagogiques et informatifs dans le strict respect des règles de la profession. Pas de démarchage, pas de promesses de résultats." },
    { q: "Et après la première session, comment ça évolue ?", a: "Les performances des premières vidéos alimentent la session suivante. Plus la collaboration dure, plus les contenus sont précis et performants." },
  ],

  finalCta: {
    title: "Prêt à construire votre présence ?",
    text: "Une demi-journée suffit. On s'occupe du reste — du script à la publication.",
    label: "Prendre contact",
    href: "#contact",
  },

  showreel: [
    { id: "olivier",    name: "Olivier",    src: "/videos/avocats/olivier.mp4",    poster: "/posters/avocats-olivier.jpg" },
    { id: "mathieu",    name: "Mathieu",    src: "/videos/avocats/mathieu.mp4",    poster: "/posters/avocats-mathieu.jpg" },
    { id: "anne-laure", name: "Anne-Laure", src: "/videos/avocats/anne-laure.mp4", poster: "/posters/avocats-anne-laure.jpg" },
    { id: "kenny",      name: "Kenny",      src: "/videos/avocats/kenny.mp4",      poster: "/posters/avocats-kenny.jpg" },
    { id: "marie",      name: "Marie",      src: "/videos/avocats/publicimes-marie.mp4",   poster: "/posters/avocats-marie.jpg",   context: "Publicimes" },
    { id: "candice",    name: "Candice",    src: "/videos/avocats/publicimes-candice.mp4", poster: "/posters/avocats-candice.jpg", context: "Publicimes" },
  ],
};

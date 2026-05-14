export const avocats = {
  hero: {
    eyebrow: "Offre cabinets d'avocats",
    title: 'Votre expertise merite d\'etre vue.',
    subtitle:
      "Une demi-journee de tournage. Des contenus LinkedIn professionnels, calibres pour votre specialite, prets a publier pendant des semaines. Vous n'avez plus qu'a exercer.",
    cta: { label: 'Prendre contact', href: '/contact' },
  },

  painPoints: [
    {
      title: 'Des reseaux delaisses',
      text: 'Un compte cree il y a deux ans, trois posts publies, puis plus rien. Le quotidien a repris le dessus.',
    },
    {
      title: "Pas le temps d'y penser",
      text: 'Entre les dossiers, les audiences et les clients, la communication passe toujours en dernier.',
    },
    {
      title: 'Ne pas savoir quoi dire',
      text: 'Filmer quoi ? Parler de quoi ? Sans methode, la page blanche s\'installe.',
    },
    {
      title: 'Une image qui ne rassure pas',
      text: 'Des videos floues, mal cadrees, sans son - qui font plus de mal que de bien.',
    },
  ],

  process: [
    {
      step: '01',
      title: 'Avant le tournage - On apprend a vous connaitre.',
      text: "Avant de poser une camera, on travaille ensemble sur ce qui fait votre difference : specialite, clients types, sujets de predilection. On construit la strategie editoriale - themes, angles, hooks - pour que chaque video serve un objectif precis.",
      tags: ['Questionnaire de cadrage', 'Strategie editoriale', 'Selection des themes', 'Ecriture des hooks'],
    },
    {
      step: '02',
      title: 'Le jour J - Une demi-journee dans votre cabinet.',
      text: "On vient a vous. La session est structuree pour maximiser le volume de contenus filmes - sans improvisation de votre part. Vous savez exactement ce qu'on filme, dans quel ordre, et pourquoi.",
      tags: ['Tournage au cabinet', 'Cadrage professionnel', 'Son traite', 'Lumiere maitrisee'],
    },
    {
      step: '03',
      title: 'Post-production - Montage, etalonnage, son. Vous ne touchez a rien.',
      text: 'Chaque video est montee, etalonnee et sonorisee. Livree au format LinkedIn, prete a publier - avec legendes et planning de publication suggere.',
      tags: ['Montage', 'Etalonnage', 'Sound design', 'Sous-titres', 'Format LinkedIn', 'Planning fourni'],
    },
  ],

  dataMethod: {
    title: 'Ce que LinkedIn ne vous dit pas. Nous, si.',
    intro:
      "Les statistiques basiques de LinkedIn (impressions, vues) ne suffisent pas pour savoir ce qui fonctionne vraiment. Notre outil d'analyse va plus loin - et c'est la que commence la vraie difference.",
    scriptsPitch:
      'Avant chaque session, on identifie les sujets les plus discutes dans votre branche juridique. Les scripts sont ecrits a partir de ces donnees, puis adaptes a la voix et aux cas reels de votre cabinet.',
    linkedinGives: ['Nombre d\'impressions', 'Nombre de vues', "Taux d'engagement global", 'Evolution dans le temps'],
    weAdd: [
      'Quel format performe le mieux pour vous',
      "Quel theme genere le plus d'engagement",
      'Quel hook accroche votre audience',
      'Ce qui marche en ce moment dans votre branche',
    ],
    stats: {
      formats: [
        { label: 'Pedagogique', rate: 6.1 },
        { label: 'Storytelling', rate: 4.8 },
        { label: 'Facecam', rate: 3.2 },
      ],
      themes: [
        { label: 'Droit du sport', rate: 5.9 },
        { label: 'Contrats logiciels', rate: 4.4 },
        { label: 'Rupture de contrat', rate: 3.7 },
      ],
      hooks: [
        { label: '3 erreurs a eviter', rate: 6.3 },
        { label: 'Vrai ou faux', rate: 5.1 },
        { label: 'Combien vaut...', rate: 4.2 },
      ],
    },
    insight:
      'Le format pedagogique avec un hook "3 erreurs a eviter" surperforme de 38 % sur votre audience. La prochaine session de tournage est calibree en consequence.',
    trendingTopics: [
      {
        topic: 'Un joueur peut-il signer un contrat sans son agent ?',
        domain: 'Droit du sport · Contrats de representation',
        format: 'storytelling',
        hook: 'beaucoup de gens se demandent...',
      },
      {
        topic: '3 erreurs a eviter dans un contrat de licence logicielle',
        domain: 'Droit numerique · Propriete intellectuelle',
        format: 'pedagogique',
        hook: '3 erreurs a eviter',
      },
      {
        topic: 'Saisir le juge, c\'est gratuit ?',
        domain: 'Acces au droit · Idees recues',
        format: 'vrai ou faux',
        hook: 'idee recue',
      },
      {
        topic: 'Comment faire face a une rupture brutale de relation commerciale',
        domain: 'Droit commercial · Contentieux',
        format: 'storytelling',
        hook: 'comment faire face a...',
      },
    ],
  },

  benefits: [
    {
      title: 'Une presence reguliere',
      text: 'Des contenus publies sur la duree, sans effort de votre part.',
    },
    {
      title: 'Une image qui inspire confiance',
      text: 'Des videos professionnelles qui refletent votre niveau d\'expertise.',
    },
    {
      title: "Des contenus qui s'ameliorent",
      text: 'Chaque session suivante est calibree sur ce qui a fonctionne.',
    },
    {
      title: 'Une specialite visible',
      text: 'Vous devenez la reference LinkedIn de votre domaine juridique.',
    },
    {
      title: 'De nouveaux clients',
      text: 'Des prospects qui vous connaissent avant meme le premier appel.',
    },
    {
      title: 'Zero gestion de votre part',
      text: 'Tournage, montage, analyse, scripts. Vous vous concentrez sur le droit.',
    },
  ],

  pricing: {
    eyebrow: 'Tarifs',
    title: 'Simple. Transparent. Sans surprise.',
    offerName: 'Offre cabinet',
    summary: '1/2 journee de tournage · Analyse data · Scripts · Contenus LinkedIn cle en main',
    price: '- EUR HT',
    priceNote: 'A completer selon ta grille tarifaire',
    included: [
      'Cadrage strategique editorial',
      'Analyse des sujets tendance dans votre branche',
      'Ecriture des scripts adaptes a votre cabinet',
      '1/2 journee de tournage au cabinet',
      'Montage + etalonnage + son',
      'Formats LinkedIn prets a publier',
      "Tableau de bord d'analyse des performances",
      'Planning de publication fourni',
    ],
    footer: 'Deplacement inclus region lyonnaise · Devis sur mesure autres regions',
    cta: { label: 'Demander un devis', href: '/contact' },
  },

  testimonial: {
    name: 'Valoria',
    subtitle: "Cabinet d'avocats · Lyon",
    quote:
      "Je tenais à vous remercier pour la qualité de votre travail tant sur le plan artistique que sur le plan organisationnel. Les premiers retours que nous avons eu de vos vidéos sont très positifs, le format, la mise en scène, et le contenu ayant été mis en avant.",
    todo: false,
  },

  faq: [
    {
      q: "Faut-il avoir de l'experience devant une camera ?",
      a: "Non. On construit ensemble ce que vous allez dire, dans un cadre qui vous met a l'aise. Le tournage est guide du debut a la fin.",
    },
    {
      q: 'Comment vous trouvez les sujets qui marchent pour ma specialite ?',
      a: "On analyse les contenus juridiques les plus performants sur LinkedIn par domaine, format et hook. Combinee aux donnees reelles de votre compte, cette methode identifie ce qui fait debat dans votre branche en ce moment.",
    },
    {
      q: 'Combien de videos sont livrees ?',
      a: 'Entre 10 et 20 contenus courts exploitables, selon votre specialite, le nombre d\'avocats filmes et les formats retenus.',
    },
    {
      q: 'Est-ce compatible avec les regles deontologiques des avocats ?',
      a: 'Oui. On travaille sur des contenus pedagogiques et informatifs dans le strict respect des regles de la profession. Pas de demarchage, pas de promesses de resultats.',
    },
    {
      q: 'Et apres la premiere session, comment ca evolue ?',
      a: 'Les performances des premieres videos alimentent la session suivante. Plus la collaboration dure, plus les contenus sont precis et performants.',
    },
  ],

  finalCta: {
    title: 'Pret a construire votre presence ?',
    text: "Une demi-journee suffit. On s'occupe du reste - du script a la publication.",
    label: 'Prendre contact',
    href: '/contact',
  },

  showreel: [
    {
      id: 'olivier',
      name: 'Olivier Costa',
      src: '/videos/avocats/olivier-costa-ad-valoria.mp4',
      poster: '/posters/avocats-olivier.jpg',
      context: 'AD Valoria',
    },
    {
      id: 'mathieu',
      name: 'Mathieu Martin',
      src: '/videos/avocats/mathieu-martin-ad-valoria.mp4',
      poster: '/posters/avocats-mathieu.jpg',
      context: 'AD Valoria',
    },
    {
      id: 'anne-laure',
      name: 'Anne-Laure Barou',
      src: '/videos/avocats/anne-laure-barou-ad-valoria.mp4',
      poster: '/posters/avocats-anne-laure.jpg',
      context: 'AD Valoria',
    },
    {
      id: 'kenny',
      name: 'Mathieu Martin',
      src: '/videos/avocats/kenny-ad-valoria.mp4',
      poster: '/posters/avocats-kenny.jpg',
      context: 'AD Valoria',
    },
    {
      id: 'marie',
      name: 'Marie',
      src: '/videos/avocats/publicimes-marie.mp4',
      poster: '/posters/avocats-marie.jpg',
      context: 'Publicimes',
    },
    {
      id: 'candice',
      name: 'Candice',
      src: '/videos/avocats/publicimes-candice.mp4',
      poster: '/posters/avocats-candice.jpg',
      context: 'Publicimes',
    },
  ],
};

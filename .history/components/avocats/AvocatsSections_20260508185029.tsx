import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Pause } from 'lucide-react';
import { avocats } from '@/src/data/avocats';

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 },
};

const constatPoints = [
  {
    title: 'Des réseaux délaissés.',
    text: "Un compte créé il y a deux ans, trois posts publiés, puis plus rien. Le quotidien a repris le dessus.",
  },
  {
    title: "Pas le temps d'y penser.",
    text: "Entre les dossiers, les audiences et les clients, la communication passe toujours en dernier.",
  },
  {
    title: 'Ne pas savoir quoi dire.',
    text: "Filmer quoi ? Parler de quoi ? Sans méthode, la page blanche s'installe.",
  },
  {
    title: "Une image qui ne rassure pas.",
    text: "Des vidéos floues, mal cadrées, sans son, qui font plus de mal que de bien.",
  },
];

const offres = [
  {
    id: '01',
    title: 'Avant le tournage',
    pitch:
      "On apprend à vous connaître. Avant de poser une caméra, on travaille ensemble sur ce qui fait votre différence : spécialité, clients types, sujets de prédilection. On construit la stratégie éditoriale — thèmes, angles, hooks — pour que chaque vidéo serve un objectif précis.",
    price: '',
    note: '',
    list: [
      'Questionnaire de cadrage',
      'Stratégie éditoriale',
      'Sélection des thèmes',
      'Écriture des hooks',
    ],
  },
  {
    id: '02',
    title: 'Le jour J',
    pitch:
      "Une demi-journée dans votre cabinet. La session est structurée pour maximiser le volume de contenus filmés — sans improvisation de votre part. Vous savez exactement ce qu'on filme, dans quel ordre, et pourquoi.",
    price: '',
    note: '',
    featured: true,
    list: [
      'Tournage au cabinet',
      'Cadrage professionnel',
      'Son traité',
      'Lumière maîtrisée',
    ],
  },
  {
    id: '03',
    title: 'Post-production',
    pitch:
      "Montage, étalonnage, son. Vous ne touchez à rien. Chaque vidéo est montée, étalonnée et sonorisée. Livrée au format LinkedIn, prête à publier — avec légendes et planning de publication suggéré.",
    price: '',
    note: '',
    list: [
      'Montage',
      'Étalonnage',
      'Sound design',
      'Sous-titres',
      'Format LinkedIn',
      'Planning fourni',
    ],
  },
];

const linkedinBasics = [
  "Nombre d'impressions",
  'Nombre de vues',
  "Taux d'engagement global",
  'Évolution dans le temps',
];

const methodExtras = [
  'Quel format performe le mieux pour vous',
  "Quel thème génère le plus d'engagement",
  'Quel hook accroche votre audience',
  'Ce qui marche en ce moment dans votre branche',
];

const dashboardData = {
  formats: [
    { label: 'Pédagogique', value: '6.1%', width: '100%' },
    { label: 'Storytelling', value: '4.8%', width: '79%' },
    { label: 'Facecam', value: '3.2%', width: '52%' },
  ],
  themes: [
    { label: 'Droit du sport', value: '5.9%', width: '100%' },
    { label: 'Contrats logiciels', value: '4.4%', width: '75%' },
    { label: 'Rupture de contrat', value: '3.7%', width: '63%' },
  ],
  hooks: [
    { label: '3 erreurs à éviter', value: '6.3%', width: '100%' },
    { label: 'Vrai ou faux', value: '5.1%', width: '81%' },
    { label: 'Combien vaut...', value: '4.2%', width: '67%' },
  ],
};

const faqs = [
  {
    q: 'Vous filmez nos clients dans nos locaux ?',
    a: "Jamais sans accord ecrit explicite, et jamais en dossiers actifs. La deontologie passe avant tout.",
  },
  {
    q: 'Combien de temps prend une presentation de cabinet ?',
    a: "Comptez 4 a 6 semaines entre le brief et la livraison du master final. L'ecriture est la phase la plus exigeante.",
  },
  {
    q: 'Qui redige les contenus parles ?',
    a: "La note d'intention est incluse. Vous parlez librement en interview et je structure ensuite le recit.",
  },
  {
    q: 'Les droits de diffusion sont-ils inclus ?',
    a: 'Cession web et reseaux sociaux incluse pour 5 ans (monde entier). Les diffusions TV/cinema font l\'objet d\'un avenant.',
  },
  {
    q: 'Vous travaillez en region ou seulement a Paris ?',
    a: 'Studio base a Paris. Deplacements en France metropolitaine sur frais reels.',
  },
  {
    q: "Et si on n'aime pas le film livre ?",
    a: 'Deux passes de retours sont incluses dans chaque forfait pour converger vers une version finale solide.',
  },
];

export const AvocatsHero: React.FC = () => {
  return (
    <section className="pt-32 md:pt-36 pb-24 px-6 md:px-16 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_10%_10%,rgba(0,64,255,0.18),transparent_45%),radial-gradient(circle_at_80%_20%,rgba(0,64,255,0.08),transparent_40%)]" />
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-10 items-end relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs uppercase tracking-[0.2em] text-accent mb-5 md:col-span-2"
        >
          Offre Cabinets d'avocats
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <h1 className="text-5xl md:text-7xl font-serif font-light leading-[1.02]">
            Votre expertise mérite
            <br />
            d'être <em className="text-accent">vue</em>.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="md:pl-6"
        >
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="rounded-2xl border border-white/15 bg-white/[0.02] p-4">
              <p className="text-4xl font-serif text-accent">14</p>
              <p className="text-xs uppercase tracking-[0.14em] text-secondary mt-1">Cabinets accompagnes</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.02] p-4">
              <p className="text-4xl font-serif text-accent">38</p>
              <p className="text-xs uppercase tracking-[0.14em] text-secondary mt-1">Films livres</p>
            </div>
          </div>

          <p className="text-secondary leading-relaxed mb-7">
            Une demi-journée de tournage. Des contenus LinkedIn professionnels, calibrés pour votre spécialité, prêts à publier pendant des semaines. Vous n'avez plus qu'à exercer.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 text-primary px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/25 transition-colors"
          >
            Prendre contact
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export const AvocatsPainPoints: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
      <motion.div {...reveal}>
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">002 / Le constat</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">
          Ce que vivent
          <br />
          la plupart des
          <br />
          avocats.
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4">
        {constatPoints.map((item, index) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="rounded-2xl border border-white/10 bg-background p-6"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-accent mb-3">-{` ${String(index + 1).padStart(2, '0')}`}</p>
            <h3 className="text-xl font-serif mb-3 leading-tight">{item.title}</h3>
            <p className="text-secondary leading-relaxed">{item.text}</p>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsProcess: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-6xl mx-auto">
      <motion.div {...reveal} className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
        <div>
          <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">003 / La prestation</span>
          <h2 className="text-4xl md:text-6xl font-serif font-light">Une demi-journée.<br />Des semaines de contenus.</h2>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-5">
        {offres.map((offre, idx) => (
          <motion.article
            key={offre.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={`rounded-3xl border p-7 flex flex-col ${
              offre.featured
                ? 'border-accent/45 bg-accent/10 shadow-[0_0_0_1px_rgba(0,64,255,0.2)]'
                : 'border-white/10 bg-white/[0.02]'
            }`}
          >
            {offre.featured ? (
              <span className="text-[10px] uppercase tracking-[0.2em] text-accent mb-4">Recommande</span>
            ) : null}
            <p className="text-xs uppercase tracking-[0.14em] text-accent mb-3">-{` ${offre.id}`}</p>
            <h3 className="text-3xl font-serif mb-4 leading-tight">{offre.title}</h3>
            <p className="text-secondary leading-relaxed mb-6">{offre.pitch}</p>
            <ul className="space-y-2 mb-8 text-sm text-secondary">
              {offre.list.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-5 border-t border-white/10 flex items-end justify-end gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-accent/50 hover:bg-accent/20 transition-colors"
              >
                <ArrowUpRight size={16} className="text-accent" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsDataMethod: React.FC = () => {
  return (
    <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div {...reveal} className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div>
            <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">004 / Methode</span>
            <h2 className="text-4xl md:text-6xl font-serif font-light">Ce que LinkedIn ne vous dit pas.<br />Nous, si.</h2>
          </div>
          <p className="text-secondary leading-relaxed max-w-sm text-sm">
            Les statistiques basiques de LinkedIn (impressions, vues) ne suffisent pas pour savoir ce qui fonctionne vraiment. Notre outil d'analyse va plus loin — et c'est là que commence la vraie différence.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6">
          {/* Colonne gauche — comparaison */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5"
          >
            <div className="rounded-2xl border border-white/10 bg-background p-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-secondary mb-4">Ce que LinkedIn vous donne</p>
              <ul className="space-y-2">
                {linkedinBasics.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/20 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-accent/30 bg-accent/[0.06] p-6">
              <p className="text-[10px] uppercase tracking-[0.2em] text-accent mb-4">Ce que notre méthode ajoute</p>
              <ul className="space-y-2">
                {methodExtras.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-primary">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Colonne droite — dashboard exemple */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-2xl border border-white/10 bg-background p-6 flex flex-col gap-6"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.18em] text-primary">Analyse de performance — exemple cabinet</p>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <p className="text-[10px] uppercase tracking-[0.14em] text-secondary">Données réelles · Sync automatique</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {(['formats', 'themes', 'hooks'] as const).map((key) => (
                <div key={key}>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-accent mb-3">
                    {key === 'formats' ? 'Top formats' : key === 'themes' ? 'Top thèmes' : 'Top hooks'}
                  </p>
                  <ul className="space-y-2">
                    {dashboardData[key].map((row, i) => (
                      <li key={row.label}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className={i === 0 ? 'text-primary' : 'text-secondary'}>{row.label}</span>
                          <span className={i === 0 ? 'text-accent font-medium' : 'text-secondary'}>{row.value}</span>
                        </div>
                        <div className="h-0.5 rounded-full bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${i === 0 ? 'bg-accent' : 'bg-white/30'}`}
                            style={{ width: row.width }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-5 border-t border-white/10">
              <p className="text-sm text-primary leading-relaxed">
                Le format pédagogique avec un hook{' '}
                <span className="text-accent">«&nbsp;3 erreurs à éviter&nbsp;»</span>{' '}
                surperforme de{' '}
                <span className="text-accent font-medium">38%</span>{' '}
                sur votre audience. La prochaine session de tournage est calibrée en conséquence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const scriptCards = [
  {
    tag: 'Tendance du moment',
    title: 'Un joueur peut-il signer un contrat sans son agent\u00a0?',
    domain: 'Droit du sport\u00a0\u00b7 Contrats de repr\u00e9sentation',
    format: 'Storytelling',
    hook: '\u00ab\u00a0beaucoup de gens se demandent...\u00a0\u00bb',
    adapted: false,
  },
  {
    tag: 'Tendance du moment',
    title: '3 erreurs \u00e0 \u00e9viter dans un contrat de licence logicielle',
    domain: 'Droit num\u00e9rique\u00a0\u00b7 Propri\u00e9t\u00e9 intellectuelle',
    format: 'P\u00e9dagogique',
    hook: '\u00ab\u00a03 erreurs \u00e0 \u00e9viter\u00a0\u00bb',
    adapted: false,
  },
  {
    tag: 'Adapt\u00e9 \u00e0 votre cabinet',
    title: 'Saisir le juge, c\u2019est gratuit\u00a0?',
    domain: 'Acc\u00e8s au droit\u00a0\u00b7 Id\u00e9es re\u00e7ues',
    format: 'Vrai ou faux',
    hook: 'Id\u00e9e re\u00e7ue',
    adapted: true,
  },
  {
    tag: 'Adapt\u00e9 \u00e0 votre cabinet',
    title: 'Comment faire face \u00e0 une rupture brutale de relation commerciale',
    domain: 'Droit commercial\u00a0\u00b7 Contentieux',
    format: 'Storytelling',
    hook: '\u00ab\u00a0comment faire face \u00e0...\u00a0\u00bb',
    adapted: true,
  },
];

const afterPoints = [
  { label: 'Une pr\u00e9sence r\u00e9guli\u00e8re', text: 'Des contenus publi\u00e9s sur la dur\u00e9e, sans effort de votre part.' },
  { label: 'Une image qui inspire confiance', text: 'Des vid\u00e9os professionnelles qui refl\u00e8tent votre niveau d\u2019expertise.' },
  { label: 'Des contenus qui s\u2019am\u00e9liorent', text: 'Chaque session suivante est calibr\u00e9e sur ce qui a fonctionn\u00e9.' },
  { label: 'Une sp\u00e9cialit\u00e9 visible', text: 'Vous devenez la r\u00e9f\u00e9rence LinkedIn de votre domaine juridique.' },
  { label: 'De nouveaux clients', text: 'Des prospects qui vous connaissent avant m\u00eame le premier appel.' },
  { label: 'Z\u00e9ro gestion de votre part', text: 'Tournage, montage, analyse, scripts. Vous vous concentrez sur le droit.' },
];

export const AvocatsScripts: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-6xl mx-auto">
      <motion.div {...reveal} className="mb-4">
        <p className="text-sm text-secondary leading-relaxed max-w-2xl">
          Des scripts construits sur ce qui marche maintenant. Avant chaque session, on identifie les sujets les plus
          discut\u00e9s dans votre branche juridique. Les scripts sont \u00e9crits \u00e0 partir de ces donn\u00e9es, puis adapt\u00e9s \u00e0 la
          voix et aux cas r\u00e9els de votre cabinet.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        {scriptCards.map((card, idx) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className={`rounded-2xl border p-5 flex flex-col gap-3 ${
              card.adapted
                ? 'border-accent/30 bg-accent/[0.05]'
                : 'border-white/10 bg-white/[0.02]'
            }`}
          >
            <p className={`text-[9px] uppercase tracking-[0.22em] font-medium ${card.adapted ? 'text-accent' : 'text-secondary'}`}>
              {card.tag}
            </p>
            <h3 className="font-serif text-lg leading-snug">{card.title}</h3>
            <p className="text-xs uppercase tracking-[0.12em] text-secondary">{card.domain}</p>
            <div className="mt-auto pt-4 border-t border-white/10 space-y-1">
              <p className="text-[10px] uppercase tracking-[0.16em] text-secondary">
                Format\u00a0: <span className="text-primary">{card.format}</span>
              </p>
              <p className="text-[10px] text-secondary">
                Hook\u00a0: <span className="text-primary">{card.hook}</span>
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsAfter: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
      <motion.div {...reveal}>
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">Apr\u00e8s</span>
        <h2 className="text-4xl md:text-5xl font-serif font-light leading-[1.05]">
          Ce que \u00e7a change<br />concr\u00e8tement.
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 gap-4">
        {afterPoints.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: idx * 0.07 }}
            className="rounded-2xl border border-white/10 bg-background p-5"
          >
            <p className="font-medium text-primary mb-1">{item.label}</p>
            <p className="text-sm text-secondary leading-relaxed">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsTarifs: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-4xl mx-auto">
      <motion.div {...reveal} className="mb-10">
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">Tarifs</span>
        <h2 className="text-4xl md:text-5xl font-serif font-light">Simple. Transparent. Sans surprise.</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-accent/35 bg-accent/[0.06] p-8 md:p-10"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-2">Offre cabinet</p>
            <p className="text-sm text-secondary leading-relaxed max-w-md">
              \u00bd journ\u00e9e de tournage\u00a0\u00b7 Analyse data\u00a0\u00b7 Scripts\u00a0\u00b7 Contenus LinkedIn cl\u00e9 en main
            </p>
          </div>
          <div className="text-right">
            <p className="text-5xl font-serif text-primary">\u2014 \u20ac HT</p>
            <p className="text-xs uppercase tracking-[0.14em] text-secondary mt-1">\u00c0 compl\u00e9ter selon ta grille tarifaire</p>
          </div>
        </div>

        <ul className="space-y-2 mb-8">
          {[
            'Tableau de bord d\u2019analyse des performances',
            'Planning de publication fourni',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm text-secondary">
              <span className="text-accent">•</span>
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-xs uppercase tracking-[0.14em] text-secondary">
            D\u00e9placement inclus r\u00e9gion lyonnaise\u00a0\u00b7 Devis sur mesure autres r\u00e9gions
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-accent/50 bg-accent/20 text-primary px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/30 transition-colors whitespace-nowrap"
          >
            Demander un devis
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </motion.div>
    </div>
  </section>
);

const VideoCard: React.FC<{ video: (typeof avocats.showreel)[number]; idx: number }> = ({ video, idx }) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (!ref.current) return;
    if (playing) {
      ref.current.pause();
      setPlaying(false);
    } else {
      ref.current.play();
      setPlaying(true);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] group relative"
    >
      <div className="relative aspect-[9/16] bg-black">
        <video
          ref={ref}
          src={video.src}
          poster={video.poster}
          playsInline
          preload="metadata"
          loop
          onEnded={() => setPlaying(false)}
          className="w-full h-full object-cover"
        />
        <button
          onClick={toggle}
          className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          aria-label={playing ? 'Pause' : 'Play'}
        >
          <span className="w-12 h-12 rounded-full border border-white/50 bg-black/50 flex items-center justify-center">
            {playing ? <Pause size={18} className="text-white" /> : <Play size={18} className="text-white ml-0.5" />}
          </span>
        </button>
      </div>
      <div className="px-4 py-3 border-t border-white/10">
        <p className="font-serif text-lg">{video.name}</p>
        {video.context ? (
          <p className="text-secondary text-xs uppercase tracking-[0.14em]">{video.context}</p>
        ) : null}
      </div>
    </motion.article>
  );
};

export const AvocatsShowreel: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-6xl mx-auto">
      <motion.div {...reveal} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
        <div>
          <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">005 / Quelques exemples</span>
          <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">Ils l'ont fait.</h2>
        </div>
        <p className="text-xs uppercase tracking-[0.14em] text-secondary">Tournages avocats</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {avocats.showreel.map((video, idx) => (
          <VideoCard key={video.id} video={video} idx={idx} />
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsCaseStudy: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto">
      <motion.div {...reveal} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
        <div>
          <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">006 / Etude de cas</span>
          <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">Mareuil &amp; Associes.</h2>
        </div>
        <div className="text-xs uppercase tracking-[0.14em] text-secondary space-y-1">
          <p>Paris - Droit des affaires</p>
          <p>2025</p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
        <motion.article {...reveal} className="rounded-3xl border border-white/10 bg-background p-7 flex flex-col">
          <h3 className="text-3xl font-serif mb-4">Plaider ne s'ecrit pas.</h3>
          <p className="text-secondary leading-relaxed mb-6">
            Un cabinet en croissance souhaitait un portrait d'associe pour son site refondu. Le projet est devenu un manifeste de cabinet en version longue et courte.
          </p>
          <blockquote className="text-primary/90 font-serif italic text-lg leading-relaxed border-l-2 border-accent/60 pl-4 mb-7">
            « Come a transforme un brief de portrait en manifeste. Six mois apres, nos collaborateurs nous le citent encore en RDV. »
          </blockquote>
          <p className="text-xs uppercase tracking-[0.14em] text-secondary mb-6">Maitre Antoine Mareuil, associe fondateur</p>

          <div className="grid grid-cols-3 gap-3 mt-auto">
            <div className="rounded-xl border border-white/10 p-3 bg-background">
              <p className="text-2xl font-serif text-accent">94k</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-secondary">Vues LinkedIn</p>
            </div>
            <div className="rounded-xl border border-white/10 p-3 bg-background">
              <p className="text-2xl font-serif text-accent">+38%</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-secondary">Demandes site</p>
            </div>
            <div className="rounded-xl border border-white/10 p-3 bg-background">
              <p className="text-2xl font-serif text-accent">3</p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-secondary">Recrutements</p>
            </div>
          </div>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-accent/20 via-background to-background p-6 min-h-[320px] flex items-end"
        >
          <div className="w-full rounded-2xl border border-white/15 bg-black/35 p-5">
            <p className="text-xs uppercase tracking-[0.16em] text-secondary">Mareuil &amp; Associes - Manifeste</p>
            <p className="font-serif text-3xl mt-3">01:30</p>
            <p className="text-xs uppercase tracking-[0.14em] text-accent mt-3">TC 00:00:42:08</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export const AvocatsBenefits: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
      <motion.div {...reveal}>
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">007 / Questions</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">Les questions qui reviennent.</h2>
        <p className="text-secondary mt-5 leading-relaxed max-w-md">
          Une autre interrogation? Ecris directement a{' '}
          <a href="mailto:bonjour@comeroche.fr" className="text-accent hover:underline">
            bonjour@comeroche.fr
          </a>
          .
        </p>
      </motion.div>

      <div className="space-y-3">
        {faqs.map((item, idx) => (
          <motion.details
            key={item.q}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: idx * 0.05 }}
            className="rounded-2xl border border-white/10 bg-background px-5 py-4 group"
            open={idx === 0}
          >
            <summary className="cursor-pointer font-medium text-primary flex justify-between items-center list-none">
              <span className="pr-4">{item.q}</span>
              <span className="text-accent text-xl transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="text-secondary mt-3 leading-relaxed">{item.a}</p>
          </motion.details>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsPricing: React.FC = () => {
  return (
    <section className="px-6 md:px-16 py-24 bg-background">
      <motion.div
        {...reveal}
        className="max-w-4xl mx-auto rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-white/[0.03] to-white/[0.01] p-8 md:p-12 text-center"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-accent">008 / Echange</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light mt-4 mb-4">On en parle ?</h2>
        <p className="text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
          Un cafe au cabinet, ou une visio de 30 minutes. On evoque vos enjeux et je te donne un avis sincere sur l'opportunite d'un film.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 bg-accent/20 text-primary px-7 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/30 transition-colors"
          >
            Reserver un echange
            <ArrowUpRight size={16} />
          </Link>
          <a
            href="mailto:bonjour@comeroche.fr"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3 text-xs uppercase tracking-[0.18em] text-secondary hover:text-primary hover:border-white/40 transition-colors"
          >
            bonjour@comeroche.fr
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export const AvocatsTestimonialAndFaq: React.FC = () => {
  return (
    <section className="px-6 md:px-16 py-8 bg-background">
      <div className="max-w-6xl mx-auto border-t border-white/10 pt-8 text-xs uppercase tracking-[0.14em] text-secondary flex flex-col md:flex-row md:items-center md:justify-between gap-2">
        <span>Studio base a Paris - disponible partout</span>
        <span>Reponse sous 48h</span>
      </div>
    </section>
  );
};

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
    title: 'Le client se renseigne avant le premier rendez-vous.',
    text: "Les prospects cherchent une voix, un visage et une posture avant de prendre contact. Une page statique ne suffit plus à créer la confiance.",
  },
  {
    title: "Recruter, c'est aussi montrer l'équipe.",
    text: "Les meilleurs collaborateurs choisissent une culture autant qu'un dossier. La vidéo rend visible votre manière de travailler.",
  },
  {
    title: 'LinkedIn favorise la vidéo native.',
    text: "Les formats courts et clairs prennent le dessus dans la portée organique. Encore faut-il produire des contenus solides et alignés à votre positionnement.",
  },
  {
    title: "L'écrit seul ne différencie plus un cabinet.",
    text: "Tout le monde parle d'écoute et d'excellence. La vidéo montre vos nuances, votre méthode et votre personnalité.",
  },
];

const offres = [
  {
    id: '01',
    title: "Portrait d'associé",
    pitch:
      "Un film de 60 à 90 secondes pensé pour votre site, LinkedIn et les rendez-vous prospects. Une voix claire, une posture, une intention.",
    price: '4 200 EUR',
    note: 'HT · Forfait fixe',
    list: [
      'Préparation entretien (demi-journée)',
      'Tournage en cabinet (1 jour)',
      'Montage 60/90s + version courte',
      'Masters 16:9, 9:16, 1:1',
    ],
  },
  {
    id: '02',
    title: 'Présentation de cabinet',
    pitch:
      "Le film signature: 2 à 3 minutes avec équipe, locaux et narration. Conçu pour l'accueil du site, les salons et le recrutement.",
    price: '9 800 EUR',
    note: 'HT · Forfait fixe',
    featured: true,
    list: [
      "Atelier d'écriture (1 jour)",
      'Tournage 2 jours · Equipe légère',
      'Voix off professionnelle & sound design',
      'Master + 4 capsules dérivées',
      'Etalonnage cinéma',
    ],
  },
  {
    id: '03',
    title: 'Capsules pédagogiques',
    pitch:
      "Une série de 4 à 8 vidéos courtes sur vos sujets juridiques clés, pour animer LinkedIn, newsletter et site sans perte de temps interne.",
    price: 'A partir de 3 600 EUR',
    note: 'HT · Pack de 4',
    list: [
      'Cadrage éditorial (demi-journée)',
      'Tournage groupé en 1 journée',
      'Pack de 4 ou 8 capsules',
      'Sous-titrage FR + déclinaisons sociales',
    ],
  },
];

const methodSteps = [
  {
    step: '01',
    title: 'Brief',
    timing: 'S1 · 1h',
    text: "Visio ou rendez-vous au cabinet pour cadrer enjeux, cibles et tonalité.",
  },
  {
    step: '02',
    title: "Note d'intention",
    timing: 'S2 · 5 jours',
    text: "Un document clair: angle, séquences, style et plan de tournage. Vous validez avant production.",
  },
  {
    step: '03',
    title: 'Tournage',
    timing: 'S3 · 1 à 2 jours',
    text: "Equipe légère, déroulé précis, respect strict de la déontologie et des autorisations.",
  },
  {
    step: '04',
    title: 'Montage',
    timing: 'S4-S5 · 7 jours',
    text: "Premier montage, retours, ajustements, puis finitions image et son.",
  },
  {
    step: '05',
    title: 'Livraison',
    timing: 'S6 · 1 jour',
    text: 'Masters multi-formats prêts à diffuser, archivage des sources et cadre de droits clair.',
  },
];

const faqs = [
  {
    q: 'Vous filmez des clients dans les locaux du cabinet ?',
    a: "Jamais sans accord écrit explicite. Les contenus sont construits autour de l'équipe, de la méthode et de situations validées.",
  },
  {
    q: 'Combien de temps prend une présentation de cabinet ?',
    a: "Comptez 4 à 6 semaines entre le brief et la livraison du master final, selon le périmètre choisi.",
  },
  {
    q: 'Qui rédige les contenus parlés ?',
    a: "La note d'intention est incluse. Vous parlez avec vos mots, puis le récit est structuré pour rester fidèle à votre pratique.",
  },
  {
    q: 'Les droits de diffusion sont-ils inclus ?',
    a: 'Oui, pour le web et les réseaux sociaux sur la durée prévue au devis. Les usages TV/cinéma font l’objet d’un cadre spécifique.',
  },
  {
    q: 'Vous intervenez seulement à Paris ?',
    a: 'Basé à Paris, déplacements partout en France métropolitaine selon les besoins du projet.',
  },
  {
    q: "Et si on n'aime pas la première version livrée ?",
    a: "Deux passes de retours sont incluses dans chaque formule pour ajuster le rendu final sereinement.",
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
            Filmer ce qui se plaide
            <br />
            mieux qu'il ne
            <br />
            s'écrit.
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
            Une expertise dédiée aux professions du droit. Portraits d'associés, présentations de cabinet et capsules pédagogiques, avec un rendu premium et exploitable immédiatement.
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
          Pourquoi la vidéo
          <br />
          vous regarde
          <br />
          désormais.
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
          <h2 className="text-4xl md:text-6xl font-serif font-light">Trois formats.<br />Un même niveau d'exigence.</h2>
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
              <div className="mr-auto">
                <p className="text-xl font-serif text-primary">{offre.price}</p>
                <p className="text-xs uppercase tracking-[0.12em] text-secondary">{offre.note}</p>
              </div>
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
            <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">004 / Méthode</span>
            <h2 className="text-4xl md:text-6xl font-serif font-light">Comment ça se passe.</h2>
          </div>
          <p className="text-secondary leading-relaxed max-w-sm text-sm">
            Un déroulé lisible de la prise de brief à la livraison, pour que le projet s'intègre dans votre agenda sans friction.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 xl:grid-cols-5 gap-4">
          {methodSteps.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.07 }}
              className="rounded-2xl border border-white/10 bg-background p-5"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-accent mb-2">{item.step}</p>
              <h3 className="text-xl font-serif mb-1">{item.title}</h3>
              <p className="text-[10px] uppercase tracking-[0.14em] text-secondary mb-3">{item.timing}</p>
              <p className="text-sm text-secondary leading-relaxed">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

const caseStats = [
  { value: '94k', label: 'Vues LinkedIn' },
  { value: '+38%', label: 'Demandes via le site' },
  { value: '3', label: 'Recrutements liés' },
];

const afterPoints = [
  { label: 'Cadrage éditorial', text: 'Angle, messages clés et format validés avant chaque tournage.' },
  { label: 'Production sur site', text: 'Tournage au cabinet avec une équipe légère et discrète.' },
  { label: 'Post-production premium', text: 'Montage, étalonnage, son et sous-titrage prêts à publier.' },
  { label: 'Déclinaisons multi-formats', text: 'Versions adaptées au site, à LinkedIn et aux usages internes.' },
  { label: 'Cadre juridique clair', text: 'Gestion des droits de diffusion selon le périmètre convenu.' },
  { label: 'Pilotage simplifié', text: 'Un interlocuteur unique du brief à la livraison.' },
];

export const AvocatsScripts: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-6xl mx-auto">
      <motion.div {...reveal} className="mb-10">
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">005 / Etude de cas</span>
        <h2 className="text-3xl md:text-4xl font-serif font-light mb-5">
          Mareuil & Associes.
        </h2>
        <p className="text-sm text-secondary leading-relaxed max-w-2xl">
          Un cabinet en croissance souhaitait un portrait d'associé. Le projet est devenu un manifeste de cabinet,
          décliné en version longue et en version courte pour le site.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <h3 className="font-serif text-2xl leading-snug mb-4">Plaider ne s'écrit pas.</h3>
          <blockquote className="text-secondary leading-relaxed border-l border-accent/40 pl-4 mb-6">
            Côme a transformé un brief de portrait en manifeste. Six mois après, nos collaborateurs nous le citent encore en rendez-vous.
          </blockquote>
          <p className="text-xs uppercase tracking-[0.14em] text-secondary">Maitre Antoine Mareuil · Associe fondateur</p>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-white/10 bg-background p-6"
        >
          <p className="text-[10px] uppercase tracking-[0.2em] text-secondary mb-4">Impact observe</p>
          <div className="space-y-4">
            {caseStats.map((stat) => (
              <div key={stat.label} className="border-b border-white/10 pb-3 last:border-b-0">
                <p className="text-3xl font-serif text-primary">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-secondary">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export const AvocatsAfter: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
      <motion.div {...reveal}>
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">005 / Après</span>
        <h2 className="text-4xl md:text-5xl font-serif font-light leading-[1.05]">
          Ce que ça change concrètement.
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
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">006 / Livrables</span>
        <h2 className="text-4xl md:text-5xl font-serif font-light">Ce que vous recevez exactement.</h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="rounded-3xl border border-accent/35 bg-accent/[0.06] p-8 md:p-10"
      >
        <div className="mb-8">
          <p className="text-base font-medium text-primary mb-1">Cadre de collaboration</p>
          <p className="text-sm text-secondary leading-relaxed mb-4">
            Tournage, post-production et livrables adaptés à vos objectifs de visibilité
          </p>
          <p className="text-5xl font-serif text-primary">
            Devis sous 48h
          </p>
        </div>

        <ul className="space-y-2 mb-8">
          {[
            'Masters multi-formats (site, LinkedIn, vertical)',
            'Deux passes de retours incluses',
            'Sous-titres et exports prêts à publier',
            'Archivage des sources sur la durée du projet',
          ].map((item) => (
            <li key={item} className="text-sm text-secondary">
              {item}
            </li>
          ))}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-6 border-t border-white/10">
          <p className="text-sm text-secondary">
            Basé à Paris · Déplacements France métropolitaine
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
          muted
          crossOrigin="anonymous"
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
          <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">007 / Quelques exemples</span>
          <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">Extraits de projets avocats.</h2>
        </div>
        <p className="text-xs uppercase tracking-[0.14em] text-secondary">Tournages avocats</p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {avocats.showreel.map((video, idx) => (
          <VideoCard key={video.id} video={video} idx={idx} />
        ))}
      </div>

      <motion.blockquote
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className="mt-12 rounded-2xl border border-white/10 bg-white/[0.02] p-8 md:p-10"
      >
        <p className="font-serif italic text-xl md:text-2xl leading-relaxed text-primary/80 mb-6">
          « La vidéo est devenue un vrai levier de lisibilité pour le cabinet. Les prospects arrivent déjà en confiance avant le premier échange. »
        </p>
        <footer className="text-xs uppercase tracking-[0.18em] text-secondary">
          Advaloria, Cabinet d'avocats · Lyon
        </footer>
      </motion.blockquote>
    </div>
  </section>
);

export const AvocatsBenefits: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
      <motion.div {...reveal}>
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">008 / Questions</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">Les questions qui reviennent.</h2>
        <p className="text-secondary mt-5 leading-relaxed max-w-md">
          Une autre interrogation ? Écrivez directement à{' '}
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
        <span className="text-xs uppercase tracking-[0.2em] text-accent">009 / Echange</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light mt-4 mb-4">On en parle ?</h2>
        <p className="text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
          Un échange de 30 minutes suffit pour cadrer vos enjeux et définir le bon format.
        </p>

        <div className="flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 bg-accent/20 text-primary px-7 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/30 transition-colors"
          >
            Réserver un échange
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
};



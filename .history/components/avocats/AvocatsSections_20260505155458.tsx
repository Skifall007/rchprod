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
    title: 'Le client se renseigne avant le RDV.',
    text: "72% des clients d'un cabinet consultent une video avant le premier rendez-vous. Ils cherchent une voix, un visage, une posture, pas un simple site institutionnel.",
  },
  {
    title: "Recruter, c'est vendre une equipe.",
    text: "Les meilleurs collaborateurs choisissent un cabinet pour ses associes autant que pour ses dossiers. Une video de bureau bien produite vaut souvent plusieurs pages carriere.",
  },
  {
    title: 'LinkedIn recompense la video native.',
    text: "Le format video vertical y genere nettement plus de portee que le texte seul. Encore faut-il un rendu durable qui n'abime pas votre image dans 3 mois.",
  },
  {
    title: "L'ecrit ne suffit plus a differencier.",
    text: "Tous les cabinets parlent d'ecoute, d'excellence et d'accompagnement. La video montre ce qui vous distingue reellement.",
  },
];

const offres = [
  {
    id: '01',
    title: "Portrait d'associe",
    pitch:
      "Un film de 60 a 90 secondes: une voix, un cabinet, une intention. Format pense pour le site, LinkedIn et les rendez-vous prospects.",
    price: '4 200 EUR HT',
    note: 'Forfait fixe',
    list: [
      'Preparation entretien (1/2 journee)',
      'Tournage en cabinet (1 jour)',
      'Montage 60/90s + version courte',
      'Masters 16:9, 9:16, 1:1',
    ],
  },
  {
    id: '02',
    title: 'Presentation de cabinet',
    pitch:
      "Le film signature: 2 a 3 minutes, equipe, locaux, voix off, temoignage client. Ideal pour la page d'accueil, les salons et le recrutement.",
    price: '9 800 EUR HT',
    note: 'Forfait fixe',
    featured: true,
    list: [
      "Atelier d'ecriture (1 jour)",
      'Tournage 2 jours, equipe legere',
      'Voix off pro + sound design',
      'Master + 4 capsules derivees',
      'Etalonnage cinema',
    ],
  },
  {
    id: '03',
    title: 'Capsules pedagogiques',
    pitch:
      'Une serie de 4 a 8 videos courtes (45 a 90s) sur des sujets juridiques. Pour LinkedIn, newsletter et site.',
    price: 'A partir de 3 600 EUR HT',
    note: 'Pack de 4',
    list: [
      'Cadrage editorial (1/2 journee)',
      'Tournage groupe en 1 journee',
      'Pack 4 ou 8 capsules',
      'Sous-titrage FR + declinaisons marque',
    ],
  },
];

const methodSteps = [
  {
    step: '01',
    title: 'Brief',
    time: 'S1 - 1h',
    text: 'Visio ou cafe au cabinet. On parle des dossiers, des ambitions et du ton, pas encore du film.',
  },
  {
    step: '02',
    title: "Note d'intention",
    time: 'S2 - 5 jours',
    text: 'Document ecrit: angle, sequences, ton, esthetique et planning. Vous validez, puis on tourne.',
  },
  {
    step: '03',
    title: 'Tournage',
    time: 'S3 - 1 a 2 jours',
    text: "Equipe legere et protocole clair. Aucun client n'est filme sans accord ecrit explicite.",
  },
  {
    step: '04',
    title: 'Montage',
    time: 'S4-S5 - 7 jours',
    text: 'Premier ours, deux passes de retours puis finalisation image et son.',
  },
  {
    step: '05',
    title: 'Livraison',
    time: 'S6 - 1 jour',
    text: 'Masters multi-formats et archivage des sources pendant 5 ans.',
  },
];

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
          Expertise - Cabinets d'avocats
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        >
          <h1 className="text-5xl md:text-7xl font-serif font-light leading-[1.02]">
            Filmer ce qui se <em className="text-accent">plaide</em>
            <br />
            mieux qu'il ne <strong className="font-medium">s'ecrit</strong>.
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
            Une expertise dediee aux professions du droit: portraits d'associes, presentations de cabinet et capsules pedagogiques, sans corporate fige ni cliches.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 text-primary px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/25 transition-colors"
          >
            Demarrer un projet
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
          Pourquoi la video
          <br />
          vous regarde
          <br />
          desormais.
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
          <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">003 / Trois formats</span>
          <h2 className="text-4xl md:text-6xl font-serif font-light">L'accompagnement.</h2>
        </div>
        <div className="text-xs uppercase tracking-[0.14em] text-secondary space-y-1">
          <p>Forfait fixe - 50% acompte</p>
          <p>Devis sous 48h</p>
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
            <div className="mt-auto pt-5 border-t border-white/10 flex items-end justify-between gap-4">
              <div>
                <p className="text-3xl font-serif">{offre.price}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-secondary mt-1">{offre.note}</p>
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
            <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">004 / Methode</span>
            <h2 className="text-4xl md:text-6xl font-serif font-light">Comment ca se passe.</h2>
          </div>
          <div className="text-xs uppercase tracking-[0.14em] text-secondary space-y-1">
            <p>4 a 6 semaines</p>
            <p>1 interlocuteur unique</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-4">
          {methodSteps.map((item, idx) => (
            <motion.article
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/10 bg-background p-5"
            >
              <p className="w-9 h-9 rounded-full border border-accent/50 text-accent flex items-center justify-center text-xs mb-4">
                {item.step}
              </p>
              <h3 className="text-xl font-serif mb-2">{item.title}</h3>
              <p className="text-[11px] uppercase tracking-[0.14em] text-secondary mb-3">{item.time}</p>
              <p className="text-sm text-secondary leading-relaxed">{item.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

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

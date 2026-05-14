import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.6 },
};

const constatPoints = [
  {
    title: 'Le client se renseigne avant le RDV.',
    text: "72% des clients d'un cabinet consultent une vidéo avant le premier rendez-vous. Ils cherchent une voix, un visage, une posture, pas un simple site institutionnel.",
  },
  {
    title: "Recruter, c'est vendre une équipe.",
    text: "Les meilleurs collaborateurs choisissent un cabinet pour ses associés autant que pour ses dossiers. Une vidéo de bureau bien produite vaut souvent plusieurs pages carrière.",
  },
  {
    title: 'LinkedIn récompense la vidéo native.',
    text: "Le format vidéo vertical y génère nettement plus de portée que le texte seul. Encore faut-il un rendu durable qui n'abîme pas votre image dans 3 mois.",
  },
  {
    title: "L'écrit ne suffit plus à différencier.",
    text: "Tous les cabinets parlent d'écoute, d'excellence et d'accompagnement. La vidéo montre ce qui vous distingue réellement.",
  },
];

const offres = [
  {
    id: '01',
    title: "Portrait d'associé",
    pitch:
      "Un film de 60 à 90 secondes: une voix, un cabinet, une intention. Format pensé pour le site, LinkedIn et les rendez-vous prospects.",
    price: '4 200 EUR HT',
    note: 'Forfait fixe',
    list: [
      'Préparation entretien (1/2 journée)',
      'Tournage en cabinet (1 jour)',
      'Montage 60/90s + version courte',
      'Masters 16:9, 9:16, 1:1',
    ],
  },
  {
    id: '02',
    title: 'Présentation de cabinet',
    pitch:
      "Le film signature: 2 à 3 minutes, équipe, locaux, voix off, témoignage client. Idéal pour la page d'accueil, les salons et le recrutement.",
    price: '9 800 EUR HT',
    note: 'Forfait fixe',
    featured: true,
    list: [
      "Atelier d'écriture (1 jour)",
      'Tournage 2 jours, équipe légère',
      'Voix off pro + sound design',
      'Master + 4 capsules dérivées',
      'Étalonnage cinéma',
    ],
  },
  {
    id: '03',
    title: 'Capsules pédagogiques',
    pitch:
      'Une série de 4 à 8 vidéos courtes (45 à 90s) sur des sujets juridiques. Pour LinkedIn, newsletter et site.',
    price: 'À partir de 3 600 EUR HT',
    note: 'Pack de 4',
    list: [
      'Cadrage éditorial (1/2 journée)',
      'Tournage groupé en 1 journée',
      'Pack 4 ou 8 capsules',
      'Sous-titrage FR + déclinaisons marque',
    ],
  },
];

const methodSteps = [
  {
    step: '01',
    title: 'Brief',
    time: 'S1 - 1h',
    text: 'Visio ou café au cabinet. On parle des dossiers, des ambitions et du ton, pas encore du film.',
  },
  {
    step: '02',
    title: "Note d'intention",
    time: 'S2 - 5 jours',
    text: 'Document écrit: angle, séquences, ton, esthétique et planning. Vous validez, puis on tourne.',
  },
  {
    step: '03',
    title: 'Tournage',
    time: 'S3 - 1 à 2 jours',
    text: "Équipe légère et protocole clair. Aucun client n'est filmé sans accord écrit explicite.",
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
    a: "Jamais sans accord écrit explicite, et jamais en dossiers actifs. La déontologie passe avant tout.",
  },
  {
    q: 'Combien de temps prend une présentation de cabinet ?',
    a: "Comptez 4 à 6 semaines entre le brief et la livraison du master final. L'écriture est la phase la plus exigeante.",
  },
  {
    q: 'Qui rédige les contenus parlés ?',
    a: "La note d'intention est incluse. Vous parlez librement en interview et je structure ensuite le récit.",
  },
  {
    q: 'Les droits de diffusion sont-ils inclus ?',
    a: 'Cession web et réseaux sociaux incluse pour 5 ans (monde entier). Les diffusions TV/cinéma font l’objet d’un avenant.',
  },
  {
    q: 'Vous travaillez en région ou seulement à Paris ?',
    a: 'Studio basé à Paris. Déplacements en France métropolitaine sur frais réels.',
  },
  {
    q: "Et si on n'aime pas le film livré ?",
    a: 'Deux passes de retours sont incluses dans chaque forfait pour converger vers une version finale solide.',
  },
];

/* ---------- HERO ---------- */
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
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}>
          <h1 className="text-5xl md:text-7xl font-serif font-light leading-[1.02]">
            Filmer ce qui se <em className="text-accent">plaide</em><br />
            mieux qu'il ne <strong className="font-medium">s'écrit</strong>.
          </h1>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }} className="md:pl-6">
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="rounded-2xl border border-white/15 bg-white/[0.02] p-4">
              <p className="text-4xl font-serif text-accent">14</p>
              <p className="text-xs uppercase tracking-[0.14em] text-secondary mt-1">Cabinets accompagnés</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/[0.02] p-4">
              <p className="text-4xl font-serif text-accent">38</p>
              <p className="text-xs uppercase tracking-[0.14em] text-secondary mt-1">Films livrés</p>
            </div>
          </div>
          <p className="text-secondary leading-relaxed mb-7">
            Une expertise dédiée aux professions du droit: portraits d'associés, présentations de cabinet et capsules pédagogiques, sans corporate figé ni clichés.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/15 text-primary px-6 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/25 transition-colors"
          >
            Démarrer un projet
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

/* ---------- PAIN POINTS ---------- */
export const AvocatsPainPoints: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
      <motion.div {...reveal}>
        <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">002 / Le constat</span>
        <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">
          Pourquoi la vidéo<br />
          vous regarde<br />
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

/* ---------- PROCESS ---------- */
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
              <span className="text-[10px] uppercase tracking-[0.2em] text-accent mb-4">Recommandé</span>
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
              <Link to="/contact" className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-accent/50 hover:bg-accent/20 transition-colors">
                <ArrowUpRight size={16} className="text-accent" />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

/* ---------- DATA METHOD ---------- */
export const AvocatsDataMethod: React.FC = () => {
  const { dataMethod } = avocats;
  return (
    <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-accent text-sm tracking-widest uppercase block mb-4">La methode data</span>
          <h2 className="text-3xl md:text-5xl font-serif font-light mb-4">{dataMethod.title}</h2>
          <p className="text-secondary leading-relaxed max-w-4xl mb-8">{dataMethod.intro}</p>
          <p className="text-secondary leading-relaxed max-w-4xl mb-12">{dataMethod.scriptsPitch}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <motion.article
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl border border-white/10 bg-background p-6"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-4">LinkedIn fournit</p>
            <ul className="space-y-2 text-secondary">
              {dataMethod.linkedinGives.map((point) => (
                <li key={point}>- {point}</li>
              ))}
            </ul>
          </motion.article>
          <motion.article
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl border border-accent/30 bg-accent/10 p-6"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Notre methode ajoute</p>
            <ul className="space-y-2 text-primary">
              {dataMethod.weAdd.map((point) => (
                <li key={point}>- {point}</li>
              ))}
            </ul>
          </motion.article>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[
            { title: 'Top formats', items: dataMethod.stats.formats },
            { title: 'Top themes', items: dataMethod.stats.themes },
            { title: 'Top hooks', items: dataMethod.stats.hooks },
          ].map((group, idx) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl border border-white/10 bg-background p-6"
            >
              <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-4">{group.title}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-primary">{item.label}</span>
                    <span className="text-accent">{item.rate}%</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-secondary italic"
              <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
          {dataMethod.insight}
                  <motion.div {...reveal} className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
                    <div>
                      <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">004 / Méthode</span>
                      <h2 className="text-4xl md:text-6xl font-serif font-light">Comment ça se passe.</h2>
                    </div>
                    <div className="text-xs uppercase tracking-[0.14em] text-secondary space-y-1">
                      <p>4 à 6 semaines</p>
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
    </div>
  </section>
);

/* ---------- PRICING ---------- */
export const AvocatsPricing: React.FC = () => {
  const { pricing } = avocats;
  return (
                <motion.div {...reveal} className="mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-5">
                  <div>
                    <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">005 / Étude de cas</span>
                    <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">
                      Mareuil &amp; Associés.
                    </h2>
                  </div>
                  <div className="text-xs uppercase tracking-[0.14em] text-secondary space-y-1">
                    <p>Paris - Droit des affaires</p>
                    <p>2025</p>
                  </div>
        <h2 className="text-3xl md:text-5xl font-serif font-light mb-4">{pricing.title}</h2>

                <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
                  <motion.article {...reveal} className="rounded-3xl border border-white/10 bg-white/[0.02] p-7 flex flex-col">
                    <h3 className="text-3xl font-serif mb-4">Plaider ne s'écrit pas.</h3>
                    <p className="text-secondary leading-relaxed mb-6">
                      Un cabinet en croissance souhaitait un portrait d'associé pour son site refondu. Le projet est devenu un manifeste de cabinet en version longue et courte.
                    </p>
                    <blockquote className="text-primary/90 font-serif italic text-lg leading-relaxed border-l-2 border-accent/60 pl-4 mb-7">
                      « Côme a transformé un brief de portrait en manifeste. Six mois après, nos collaborateurs nous le citent encore en RDV. »
                    </blockquote>
                    <p className="text-xs uppercase tracking-[0.14em] text-secondary mb-6">Maître Antoine Mareuil, associé fondateur</p>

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
                      <p className="text-xs uppercase tracking-[0.16em] text-secondary">Mareuil &amp; Associés - Manifeste</p>
                      <p className="font-serif text-3xl mt-3">01:30</p>
                      <p className="text-xs uppercase tracking-[0.14em] text-accent mt-3">TC 00:00:42:08</p>
                    </div>
                  </motion.div>
  return (
    <>
      {/* Témoignage */}
      <section className="px-6 md:px-16 py-20 bg-white/[0.02]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
            <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
              <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] gap-10">
                <motion.div {...reveal}>
                  <span className="text-accent text-sm tracking-[0.18em] uppercase block mb-4">006 / Questions</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-light leading-[1.02]">Les questions qui reviennent.</h2>
                  <p className="text-secondary mt-5 leading-relaxed max-w-md">
                    Une autre interrogation? Écris directement à{' '}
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
          </motion.div>
          <div className="space-y-3">
            {faq.map((item, idx) => (
              <motion.details
                key={item.q}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              <section className="px-6 md:px-16 py-24 bg-background">
              >
                  {...reveal}
                  className="max-w-4xl mx-auto rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/15 via-white/[0.03] to-white/[0.01] p-8 md:p-12 text-center"
              </motion.details>
                  <span className="text-xs uppercase tracking-[0.2em] text-accent">007 / Échange</span>
                  <h2 className="text-4xl md:text-6xl font-serif font-light mt-4 mb-4">On en parle ?</h2>
                  <p className="text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
                    Un café au cabinet, ou une visio de 30 minutes. On évoque vos enjeux et je te donne un avis sincère sur l'opportunité d'un film.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-accent/50 bg-accent/20 text-primary px-7 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/30 transition-colors"
                    >
                      Réserver un échange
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

          /* ---------- FINAL PLACEHOLDER ---------- */
          export const AvocatsTestimonialAndFaq: React.FC = () => {
            return (
              <section className="px-6 md:px-16 py-8 bg-background">
                <div className="max-w-6xl mx-auto border-t border-white/10 pt-8 text-xs uppercase tracking-[0.14em] text-secondary flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                  <span>Studio basé à Paris · disponible partout</span>
                  <span>Réponse sous 48h</span>
                </div>
              </section>
            );
          };

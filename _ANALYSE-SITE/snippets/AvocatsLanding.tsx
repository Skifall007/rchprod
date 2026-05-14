// src/app/avocats/page.tsx  (Next.js App Router)
// Landing page complète pour l'offre "Cabinets d'avocats"
// Tout le contenu provient du PDF offre_avocats_v2.pdf déjà extrait.

import { avocats } from "@/data/avocats";

export default function AvocatsPage() {
  return (
    <main className="bg-white text-slate-900">
      <Hero />
      <PainPoints />
      <Process />
      <DataMethod />
      <Showreel />
      <Benefits />
      <Pricing />
      <Testimonial />
      <Faq />
      <FinalCta />
    </main>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const { hero } = avocats;
  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-28 md:py-36 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-blue-300 mb-6">
          {hero.eyebrow}
        </p>
        <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-6">
          {hero.title}
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10">
          {hero.subtitle}
        </p>
        <a
          href={hero.cta.href}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-500 hover:bg-blue-400 text-white font-medium transition"
        >
          {hero.cta.label} <span>→</span>
        </a>
      </div>
    </section>
  );
}

/* ---------- PAIN POINTS ---------- */
function PainPoints() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-14 max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-3">
            Avant
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold">
            Ce que vivent la plupart des avocats.
          </h2>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {avocats.painPoints.map((p, i) => (
            <div
              key={i}
              className="rounded-2xl p-7 bg-white border border-slate-200"
            >
              <span className="block text-3xl font-light text-slate-300 mb-3">
                0{i + 1}
              </span>
              <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-16 max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-blue-600 mb-3">
            La prestation
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold">
            Une demi-journée. Des semaines de contenus.
          </h2>
        </header>

        <div className="space-y-12">
          {avocats.process.map((step) => (
            <div
              key={step.step}
              className="grid md:grid-cols-[120px_1fr] gap-6 md:gap-12 items-start"
            >
              <span className="text-6xl font-light text-blue-500">
                {step.step}
              </span>
              <div>
                <h3 className="text-2xl font-semibold mb-3">{step.title}</h3>
                <p className="text-slate-700 leading-relaxed mb-5">
                  {step.text}
                </p>
                <div className="flex flex-wrap gap-2">
                  {step.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1.5 rounded-full bg-slate-100 text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- DATA METHOD ---------- */
function DataMethod() {
  const { dataMethod } = avocats;
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-12 max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-blue-300 mb-3">
            La méthode data
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold mb-5">
            {dataMethod.title}
          </h2>
          <p className="text-slate-300 leading-relaxed">{dataMethod.intro}</p>
        </header>

        {/* Comparatif 2 colonnes */}
        <div className="grid md:grid-cols-2 gap-6 mb-14">
          <div className="rounded-2xl p-8 bg-slate-800/60 border border-slate-700">
            <h3 className="font-semibold uppercase text-xs tracking-widest text-slate-400 mb-5">
              Ce que LinkedIn vous donne
            </h3>
            <ul className="space-y-2 text-slate-300">
              {dataMethod.linkedinGives.map((g) => (
                <li key={g}>· {g}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl p-8 bg-blue-500/15 border border-blue-400/40">
            <h3 className="font-semibold uppercase text-xs tracking-widest text-blue-300 mb-5">
              Ce que notre méthode ajoute
            </h3>
            <ul className="space-y-2 text-white">
              {dataMethod.weAdd.map((g) => (
                <li key={g}>· {g}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {[
            { title: "Top formats", items: dataMethod.stats.formats },
            { title: "Top thèmes",  items: dataMethod.stats.themes },
            { title: "Top hooks",   items: dataMethod.stats.hooks },
          ].map(({ title, items }) => (
            <div key={title} className="rounded-2xl p-6 bg-slate-800/60 border border-slate-700">
              <h4 className="text-xs uppercase tracking-widest text-slate-400 mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {items.map((it) => (
                  <li key={it.label} className="flex justify-between text-sm">
                    <span className="text-slate-200">{it.label}</span>
                    <span className="font-mono text-blue-300">{it.rate}%</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-slate-300 italic max-w-3xl mx-auto">
          {dataMethod.insight}
        </p>
      </div>
    </section>
  );
}

/* ---------- SHOWREEL ---------- */
function Showreel() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <header className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-3">
            Ils l'ont déjà fait
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            Quelques exemples de tournages avocats.
          </h2>
        </header>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {avocats.showreel.map((v) => (
            <div key={v.id} className="rounded-xl overflow-hidden bg-slate-100 aspect-[9/16]">
              <video
                src={v.src}
                poster={v.poster}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- BENEFITS ---------- */
function Benefits() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <header className="text-center mb-14 max-w-2xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-blue-600 mb-3">
            Après
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold">
            Ce que ça change concrètement.
          </h2>
        </header>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {avocats.benefits.map((b) => (
            <div key={b.title} className="rounded-2xl p-7 bg-white border border-slate-200">
              <h3 className="text-lg font-semibold mb-2">{b.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- PRICING ---------- */
function Pricing() {
  const { pricing } = avocats;
  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <header className="text-center mb-10">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-3">
            {pricing.eyebrow}
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold">{pricing.title}</h2>
        </header>
        <div className="rounded-3xl p-10 bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-xl">
          <h3 className="text-2xl font-semibold mb-2">{pricing.offerName}</h3>
          <p className="text-slate-300 text-sm mb-8">{pricing.summary}</p>
          <div className="text-5xl font-semibold mb-2">{pricing.price}</div>
          <p className="text-xs text-slate-400 mb-8 italic">{pricing.priceNote}</p>
          <ul className="space-y-3 mb-8">
            {pricing.included.map((it) => (
              <li key={it} className="flex gap-3 text-slate-100">
                <span className="text-blue-400 shrink-0">✓</span>
                {it}
              </li>
            ))}
          </ul>
          <a
            href={pricing.cta.href}
            className="block w-full text-center px-7 py-4 rounded-full bg-blue-500 hover:bg-blue-400 font-medium transition"
          >
            {pricing.cta.label}
          </a>
          <p className="text-xs text-slate-400 mt-6 text-center">
            {pricing.footer}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIAL ---------- */
function Testimonial() {
  const { testimonial } = avocats;
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <p className="text-sm uppercase tracking-widest text-slate-500 mb-3">
          Référence
        </p>
        <h2 className="text-3xl md:text-4xl font-semibold mb-10">
          Ils l'ont fait avant vous.
        </h2>
        <blockquote className="text-xl text-slate-700 italic leading-relaxed mb-6">
          « {testimonial.quote} »
        </blockquote>
        <p className="font-semibold">{testimonial.name}</p>
        <p className="text-sm text-slate-500">{testimonial.subtitle}</p>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function Faq() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <header className="text-center mb-12">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-3">
            Questions fréquentes
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold">
            Ce qu'on nous demande souvent.
          </h2>
        </header>
        <div className="divide-y divide-slate-200">
          {avocats.faq.map((f) => (
            <details key={f.q} className="py-5 group">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="font-medium pr-6">{f.q}</span>
                <span className="text-2xl text-slate-400 group-open:rotate-45 transition">+</span>
              </summary>
              <p className="mt-3 text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCta() {
  const { finalCta } = avocats;
  return (
    <section id="contact" className="py-28 bg-slate-900 text-white text-center">
      <div className="max-w-2xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-semibold mb-5">
          {finalCta.title}
        </h2>
        <p className="text-slate-300 mb-10">{finalCta.text}</p>
        <a
          href={finalCta.href}
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-blue-500 hover:bg-blue-400 font-medium transition"
        >
          {finalCta.label} <span>→</span>
        </a>
      </div>
    </section>
  );
}

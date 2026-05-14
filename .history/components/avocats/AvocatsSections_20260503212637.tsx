import React from 'react';
import { Link } from 'react-router-dom';
import { avocats } from '@/src/data/avocats';

export const AvocatsHero: React.FC = () => {
  const { hero } = avocats;
  return (
    <section className="pt-32 md:pt-36 pb-20 px-6 md:px-16 bg-background">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-5">{hero.eyebrow}</p>
        <h1 className="text-5xl md:text-7xl font-serif font-light leading-tight mb-6">{hero.title}</h1>
        <p className="text-secondary text-lg md:text-xl leading-relaxed max-w-3xl mx-auto mb-10">{hero.subtitle}</p>
        <Link
          to={hero.cta.href}
          className="inline-flex items-center rounded-full border border-accent/40 bg-accent/15 text-primary px-8 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/25 transition-colors"
        >
          {hero.cta.label}
        </Link>
      </div>
    </section>
  );
};

export const AvocatsPainPoints: React.FC = () => (
  <section className="px-6 md:px-16 py-20 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-serif font-light mb-12">Ce que vivent la plupart des avocats</h2>
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {avocats.painPoints.map((item, index) => (
          <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <p className="text-5xl font-serif text-white/20 mb-4">0{index + 1}</p>
            <h3 className="text-xl font-serif mb-3">{item.title}</h3>
            <p className="text-secondary leading-relaxed text-sm">{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsProcess: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-serif font-light mb-14">Une demi-journee. Des semaines de contenus.</h2>
      <div className="space-y-10">
        {avocats.process.map((step) => (
          <article key={step.step} className="grid md:grid-cols-[100px_1fr] gap-6 md:gap-10 border-b border-white/10 pb-10">
            <p className="text-6xl font-serif text-accent/75">{step.step}</p>
            <div>
              <h3 className="text-2xl font-serif mb-4">{step.title}</h3>
              <p className="text-secondary leading-relaxed mb-5">{step.text}</p>
              <div className="flex flex-wrap gap-2">
                {step.tags.map((tag) => (
                  <span key={tag} className="text-xs uppercase tracking-[0.12em] rounded-full border border-white/15 px-3 py-1.5 text-secondary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsDataMethod: React.FC = () => {
  const { dataMethod } = avocats;
  return (
    <section className="px-6 md:px-16 py-24 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif font-light mb-4">{dataMethod.title}</h2>
        <p className="text-secondary leading-relaxed max-w-4xl mb-8">{dataMethod.intro}</p>
        <p className="text-secondary leading-relaxed max-w-4xl mb-12">{dataMethod.scriptsPitch}</p>

        <div className="grid md:grid-cols-2 gap-4 mb-10">
          <article className="rounded-2xl border border-white/10 bg-background p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-4">LinkedIn fournit</p>
            <ul className="space-y-2 text-secondary">
              {dataMethod.linkedinGives.map((point) => (
                <li key={point}>- {point}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-accent/30 bg-accent/10 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4">Notre methode ajoute</p>
            <ul className="space-y-2 text-primary">
              {dataMethod.weAdd.map((point) => (
                <li key={point}>- {point}</li>
              ))}
            </ul>
          </article>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {[
            { title: 'Top formats', items: dataMethod.stats.formats },
            { title: 'Top themes', items: dataMethod.stats.themes },
            { title: 'Top hooks', items: dataMethod.stats.hooks },
          ].map((group) => (
            <article key={group.title} className="rounded-2xl border border-white/10 bg-background p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-secondary mb-4">{group.title}</p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-primary">{item.label}</span>
                    <span className="text-accent">{item.rate}%</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <blockquote className="text-secondary italic">{dataMethod.insight}</blockquote>
      </div>
    </section>
  );
};

export const AvocatsShowreel: React.FC = () => (
  <section className="px-6 md:px-16 py-24 bg-background">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-serif font-light mb-12">Exemples de tournages avocats</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {avocats.showreel.map((video) => (
          <article key={video.id} className="rounded-xl overflow-hidden border border-white/10 bg-white/[0.02]">
            <video
              src={video.src}
              poster={video.poster}
              controls
              playsInline
              preload="metadata"
              className="w-full aspect-[9/16] object-cover"
            />
            <div className="px-4 py-3 border-t border-white/10">
              <p className="font-serif text-lg">{video.name}</p>
              {video.context ? <p className="text-secondary text-xs uppercase tracking-[0.14em]">{video.context}</p> : null}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsBenefits: React.FC = () => (
  <section className="px-6 md:px-16 py-20 bg-white/[0.02]">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-serif font-light mb-12">Ce que ca change concretement</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {avocats.benefits.map((item) => (
          <article key={item.title} className="rounded-2xl border border-white/10 bg-background p-6">
            <h3 className="text-xl font-serif mb-2">{item.title}</h3>
            <p className="text-secondary text-sm leading-relaxed">{item.text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const AvocatsPricing: React.FC = () => {
  const { pricing } = avocats;
  return (
    <section className="px-6 md:px-16 py-24 bg-background">
      <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.2em] text-accent mb-3">{pricing.eyebrow}</p>
        <h2 className="text-3xl md:text-5xl font-serif font-light mb-4">{pricing.title}</h2>
        <p className="text-secondary mb-8">{pricing.summary}</p>
        <p className="text-5xl font-serif mb-2">{pricing.price}</p>
        <p className="text-secondary text-sm mb-6">{pricing.priceNote}</p>
        <ul className="space-y-3 mb-8">
          {pricing.included.map((item) => (
            <li key={item} className="text-secondary">- {item}</li>
          ))}
        </ul>
        <Link
          to={pricing.cta.href}
          className="inline-flex items-center rounded-full border border-accent/40 bg-accent/15 text-primary px-8 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/25 transition-colors"
        >
          {pricing.cta.label}
        </Link>
        <p className="text-secondary text-sm mt-5">{pricing.footer}</p>
      </div>
    </section>
  );
};

export const AvocatsTestimonialAndFaq: React.FC = () => {
  const { testimonial, faq, finalCta } = avocats;
  return (
    <>
      <section className="px-6 md:px-16 py-20 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-light mb-8">Ils l'ont fait avant vous</h2>
          <blockquote className="text-xl text-secondary italic mb-6">"{testimonial.quote}"</blockquote>
          <p className="font-serif text-xl">{testimonial.name}</p>
          <p className="text-secondary text-sm">{testimonial.subtitle}</p>
        </div>
      </section>

      <section className="px-6 md:px-16 py-24 bg-background">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-serif font-light mb-10 text-center">Questions frequentes</h2>
          <div className="space-y-3">
            {faq.map((item) => (
              <details key={item.q} className="rounded-2xl border border-white/10 bg-white/[0.02] px-5 py-4">
                <summary className="cursor-pointer font-medium text-primary">{item.q}</summary>
                <p className="text-secondary mt-3 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 md:px-16 py-20 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-light mb-5">{finalCta.title}</h2>
          <p className="text-secondary mb-8">{finalCta.text}</p>
          <Link
            to={finalCta.href}
            className="inline-flex items-center rounded-full border border-accent/40 bg-accent/15 text-primary px-8 py-3 text-xs uppercase tracking-[0.18em] hover:bg-accent/25 transition-colors"
          >
            {finalCta.label}
          </Link>
        </div>
      </section>
    </>
  );
};

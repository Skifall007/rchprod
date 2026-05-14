// src/components/VideoHero.tsx
// Hero plein écran avec vidéo en background — pour la home.

export default function VideoHero() {
  return (
    <section className="relative h-screen min-h-[640px] w-full overflow-hidden text-white">
      <video
        src="/videos/morgan-kirch-hero.mp4" // ← change selon ton showreel
        poster="/posters/morgan-kirch.jpg"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Voile pour la lisibilité du texte */}
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 flex h-full items-end pb-20 md:pb-28">
        <div className="max-w-6xl mx-auto px-6 w-full">
          <p className="text-sm uppercase tracking-[0.3em] mb-5 opacity-80">
            Hugo Fernandes — Réalisateur · Lyon
          </p>
          <h1 className="text-5xl md:text-7xl font-semibold leading-tight max-w-3xl">
            Des films qui ressemblent
            <br />
            à ce que vous êtes vraiment.
          </h1>
          <p className="mt-6 max-w-xl text-lg opacity-90">
            Films de marque, clips, contenus réseaux. Lyon &amp; Annecy.
          </p>
          <div className="mt-10 flex gap-4">
            <a
              href="#projets"
              className="px-7 py-3 rounded-full bg-white text-slate-900 font-medium hover:bg-slate-100 transition"
            >
              Voir les projets
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-full border border-white/40 hover:bg-white/10 transition"
            >
              Me contacter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

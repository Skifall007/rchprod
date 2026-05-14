// src/components/LogoMarquee.tsx
// Carrousel infini "Ils m'ont fait confiance" — utilise la version uniforme des logos.
// Tailwind requis. Si tu n'utilises pas Tailwind, copie les classes dans ton CSS.

import Image from "next/image"; // si tu n'es pas en Next.js, remplace par <img />
import { trustedLogos } from "@/data/projects";

export default function LogoMarquee() {
  // On duplique la liste pour créer la boucle infinie
  const loop = [...trustedLogos, ...trustedLogos];

  return (
    <section className="bg-white py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 mb-10 text-center">
        <p className="text-sm uppercase tracking-widest text-slate-500">
          Ils m'ont fait confiance
        </p>
      </div>

      <div className="relative">
        {/* fades latéraux */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="flex gap-16 animate-marquee whitespace-nowrap">
          {loop.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="flex items-center justify-center h-16 min-w-[140px] shrink-0"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={160}
                height={64}
                className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>

      {/* À placer dans globals.css :
          @keyframes marquee {
            from { transform: translateX(0); }
            to   { transform: translateX(-50%); }
          }
          .animate-marquee { animation: marquee 40s linear infinite; }
      */}
    </section>
  );
}

// src/components/ProjectsGrid.tsx
// Grille de projets clients — cartes vidéo avec autoplay au survol.

"use client";

import Link from "next/link";
import { useRef } from "react";
import { projects } from "@/data/projects";

export default function ProjectsGrid() {
  return (
    <section id="projets" className="bg-slate-50 py-24">
      <div className="max-w-6xl mx-auto px-6">
        <header className="mb-14 max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-slate-500 mb-3">
            Projets
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold text-slate-900">
            Ce que je fais, et pour qui.
          </h2>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          {projects
            .filter((p) => p.videoMain) // on cache les projets sans vidéo (Mes projets)
            .map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group block rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all"
      onMouseEnter={() => ref.current?.play()}
      onMouseLeave={() => {
        if (ref.current) {
          ref.current.pause();
          ref.current.currentTime = 0;
        }
      }}
    >
      <div className="relative aspect-video bg-slate-900 overflow-hidden">
        <video
          ref={ref}
          src={project.videoMain ?? undefined}
          poster={project.poster}
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="text-xs uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/90 text-slate-800"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-baseline justify-between mb-2">
          <h3 className="text-2xl font-semibold text-slate-900">
            {project.name}
          </h3>
          {project.duration && (
            <span className="text-xs text-slate-500">{project.duration}</span>
          )}
        </div>
        <p className="text-sm text-slate-500 mb-3">{project.deliverables}</p>
        <p className="text-slate-700 italic">"{project.tagline}"</p>
      </div>
    </Link>
  );
}

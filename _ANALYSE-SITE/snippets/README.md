# Snippets prêts à coller — VS Code

Voici comment intégrer ces fichiers dans ton projet React / Next.js existant.

## 1. Copier les assets dans `/public`

Depuis le dossier `Come site/`, copie (et **renomme en kebab-case sans accents**) :

```bash
# Logos pour la grille "Ils m'ont fait confiance"
mkdir -p public/logos/uniform
cp "-LOGO ++/blue/uniforme/Marcapar - Logo Noir RVB_BLEU_UNIFORME.png" public/logos/uniform/marcapar.png
cp "-LOGO ++/blue/uniforme/Logo en te╠éte Morgan Kirch Maison Franc╠ºaise_BLEU_UNIFORME.png" public/logos/uniform/morgan-kirch.png
# ... etc pour chaque logo (voir assets-inventory.json)

# Vidéos (à compresser avant via ffmpeg !)
mkdir -p public/videos public/videos/avocats public/posters
ffmpeg -i "MARCAPAR/SITE - MARCAPAR.mov" -vcodec libx264 -crf 23 -preset slow -vf "scale=1920:-2" -acodec aac -b:a 128k public/videos/marcapar-hero.mp4
ffmpeg -i "MARCAPAR/Macapar - site  - reels.mp4" -vcodec libx264 -crf 23 -preset slow -vf "scale=1080:-2" -acodec aac -b:a 128k public/videos/marcapar-reels.mp4
# ... etc

# Posters (image fixe à la seconde 1 de chaque vidéo)
ffmpeg -ss 00:00:01 -i public/videos/marcapar-hero.mp4 -frames:v 1 -q:v 2 public/posters/marcapar.jpg
```

## 2. Placer les fichiers TS dans `src/data/`

```
src/data/projects.ts   ← contenu de data-projects.ts
src/data/avocats.ts    ← contenu de data-avocats.ts
```

## 3. Placer les composants dans `src/components/`

```
src/components/LogoMarquee.tsx   ← contenu de LogoMarquee.tsx
src/components/ProjectsGrid.tsx  ← contenu de ProjectsGrid.tsx
src/components/VideoHero.tsx     ← contenu de VideoHero.tsx
```

## 4. Placer la page avocats

**Next.js App Router :** `src/app/avocats/page.tsx` ← contenu de `AvocatsLanding.tsx`
**Next.js Pages Router :** `src/pages/avocats.tsx`
**Vite/React Router :** crée une route `/avocats` qui rend ce composant.

## 5. Ajouter le CSS global

Copie le contenu de `globals.css` à la fin de ton fichier global existant
(`src/app/globals.css` en Next, `src/index.css` en Vite).

## 6. Composer la home

```tsx
// src/app/page.tsx
import VideoHero from "@/components/VideoHero";
import ProjectsGrid from "@/components/ProjectsGrid";
import LogoMarquee from "@/components/LogoMarquee";

export default function Home() {
  return (
    <>
      <VideoHero />
      <LogoMarquee />
      <ProjectsGrid />
    </>
  );
}
```

## Dépendances requises

- **Tailwind CSS** (les composants utilisent Tailwind partout). Si tu n'en as pas :
  ```bash
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  ```
- Si tu n'es **pas en Next.js**, remplace `import Image from "next/image"` par un simple `<img />` dans `LogoMarquee.tsx`, et `import Link from "next/link"` par `<a href="...">` ou React Router dans `ProjectsGrid.tsx`.

## Points d'attention

- **`@/data/...` et `@/components/...`** : ces alias supposent un `tsconfig.json` avec `"paths": { "@/*": ["src/*"] }`. Adapte selon ta config.
- **Vidéos lourdes :** héberge plutôt sur Mux / Cloudflare Stream / Bunny pour éviter d'alourdir ton build (vidéos brutes = 5 Go).
- **Témoignage Advaloria + tarif** sont marqués comme `todo` dans les données — pense à les compléter.

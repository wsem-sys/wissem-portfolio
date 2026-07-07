# 🚀 WISSEM KHLIFI — Portfolio Futuriste

Portfolio immersif de **Wissem Khlifi**, développeur Full-Stack & IA.
Une expérience spatiale : univers cosmique interactif, cœur holographique 3D,
assistant IA intégré et animations cinématiques à 60 FPS.

## Stack technique

| Domaine    | Technologies                                  |
| ---------- | --------------------------------------------- |
| Framework  | Next.js 15 (App Router, Turbopack)            |
| Langage    | TypeScript                                    |
| UI         | Tailwind CSS v4 + shadcn/ui                   |
| Animations | Framer Motion, GSAP (ScrollTrigger), Lenis    |
| 3D         | Three.js + React Three Fiber + Drei           |

## Démarrage

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de production
npm start       # sert le build
```

## Structure

```
app/
  layout.tsx            # Fonts, SEO, JSON-LD, providers
  page.tsx              # Assemblage des sections
  globals.css           # Thème, glassmorphism, keyframes
  opengraph-image.tsx   # Image OG générée
  robots.ts / sitemap.ts
components/
  sections/             # Hero, À propos, Compétences, Projets,
                        # WISSEM AI, Roadmap, Contact
  three/hero-core.tsx   # Noyau IA holographique (R3F + shaders)
  cosmic/               # Fond spatial (étoiles, nébuleuses, météores)
  fx/                   # Typewriter, compteurs, reveal, tilt 3D…
  providers/            # Lenis + GSAP + MotionConfig
  ui/                   # Composants shadcn/ui
lib/
  site.ts               # ⚙️ URL, email, réseaux sociaux
  data.ts               # ⚙️ Tout le contenu (projets, skills, timeline…)
  wissem-ai.ts          # Cerveau local de l’assistant WISSEM_AI
```

## Personnalisation

Tout le contenu est centralisé — aucun besoin de toucher aux composants :

1. **[lib/site.ts](lib/site.ts)** : URL du site, email, liens GitHub/LinkedIn.
2. **[lib/data.ts](lib/data.ts)** : projets (liens `github`/`demo`), compétences,
   timeline, roadmap, statistiques.
3. **[lib/wissem-ai.ts](lib/wissem-ai.ts)** : réponses de l’assistant IA.

## Performance & accessibilité

- Canvas 3D suspendu hors écran (`frameloop="never"`), DPR plafonné.
- Fond étoilé en Canvas 2D (coût minimal), pause quand l’onglet est masqué.
- `prefers-reduced-motion` respecté partout (Framer, GSAP, CSS, canvas).
- Navigation clavier, labels ARIA, skip-link, contrastes vérifiés.
- SEO : metadata Open Graph, image OG générée, sitemap, robots, JSON-LD.

## Déploiement

Prêt pour [Vercel](https://vercel.com) : importez le repo, aucun réglage requis.
Pensez à mettre à jour `SITE.url` dans `lib/site.ts` avec votre domaine final.

---

_Probabilité de réussite : 10 000 000 000 %._

# Cairn landing page

Marketing site for [Cairn](https://github.com/Doritosaur/cairn), a local-first desktop workspace for projects.

**Stack:** Next.js (App Router) · Tailwind CSS 4 · shadcn/ui (Button) · Paper Mono

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # production build
npm start       # serve the production build
```

## Layout

```
src/app/page.tsx            the page (all sections)
src/app/motion.css          entrance, scroll-reveal and hover animations
src/components/reveal.tsx   scroll-reveal wrapper (IntersectionObserver)
src/components/os-icons.tsx macOS, Windows and Linux SVG icons
public/*.webp               product screenshots (lossless WebP)
src/fonts/                  Paper Mono (SIL OFL, see OFL.txt)
```

Motion respects `prefers-reduced-motion`, and content stays visible without JavaScript.

## License

MIT, see [LICENSE](./LICENSE). Paper Mono is licensed separately under the SIL Open Font License.

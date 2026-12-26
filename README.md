# Justin Lewis — portfolio

A one-page personal site: a colour-field hero with the name, an about
section, and a contact footer. Each section fills one screen.

- React 19 + Vite, Tailwind CSS 4, Motion for the small animations.
- Vite builds plain static files into `dist/`. Vercel serves them.
- `api/[...path].ts` is one small Vercel function. `/api/health` answers
  `{"ok":true}`. Any other `/api/*` path answers JSON, never the HTML page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173
bun run build      # dist/
bun run typecheck
bun run test
```

## Make it yours

- `src/data/site.ts` holds the name, intro, location, time zone and the three
  contact links. The pages read from this file.
- `src/app/pages/Home.tsx` holds the hero and the about section. The footer
  and the contact button are in `src/app/components/Footer.tsx`.
- `src/app/components/Nav.tsx` is the top bar: the clock, the About link and
  the hover and tap contact menu.
- `src/styles.css` holds the colour tokens and the type, in paper and ink with
  one warm accent.
- `public/images/gallery.webp` is the about photo. Change the `src` in
  `Home.tsx` to use another file.

Motion respects `prefers-reduced-motion`. The preloader runs once per tab.

## Put it on GitHub

Create an empty repository on GitHub (no README, no `.gitignore`), then run:

```sh
git remote add origin https://github.com/<your-name>/<repo-name>.git
git push -u origin main
```

## Deploy on Vercel

1. Sign in to Vercel with GitHub.
2. Select **Add New → Project** and pick the repository.
3. Keep the detected settings. `vercel.json` already sets them: install with
   `bun install`, build with `bun run build`, output folder `dist`.
4. Select **Deploy**.

`vercel.json` sends every page path to `index.html`, so deep links work. The
`api` folder is not part of that rule, so `/api/*` always answers JSON.

Add your own domain in **Settings → Domains**. After that, put the domain in
`index.html` (canonical URL and `og:image`) if you want link previews.

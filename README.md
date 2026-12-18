# CaretEDA website

Source for [careteda.com](https://careteda.com): an Angular 21 single-page site styled with Tailwind CSS, hosted on GitHub Pages.

## Requirements

- Node.js 20.19+, 22.12+ or 24+
- npm (the project pins npm 11)

## Run it locally

```bash
npm install
npm start          # http://localhost:4200, reloads on save
```

## Test

```bash
npm test           # Vitest unit tests (src/app/**/*.spec.ts)
```

## Deploy

```bash
npm run deploy
```

This builds for production, runs `scripts/inject-og.mjs`, then publishes `dist/corporate-website/browser`
to the `gh-pages` branch, which GitHub Pages serves at careteda.com (`src/CNAME`).
Do not edit `gh-pages` by hand. Develop on `main` or a feature branch.

`scripts/inject-og.mjs` writes, for each route in its `routes` list:

- a static page with its own LinkedIn/Twitter preview tags and canonical URL, so the page answers
  HTTP 200 instead of GitHub Pages' 404 fallback;
- an entry in `sitemap.xml`, for blog posts, news releases and job pages. Section shortcuts such as
  `/about` get a page too, but their canonical URL is the homepage and they stay out of the sitemap.

When you add a blog post, a news page or a job role, also add it to that `routes` list, so its
shared links get a preview card and search engines can find it.

## Where things live

| Path | What |
|---|---|
| `src/app/home/` | The single long homepage. Sections are the components below |
| `src/app/about`, `blog`, `news`, `team`, `ifaq`, `startup-program`, `careers` | One component per homepage section |
| `src/app/blog/blog-posts.ts` | Blog card data, newest first. The Blog section and the hero's briefing cards both read it. `card` is an 800px WebP of the post image, used on cards |
| `src/app/blog/blog-detail.component.ts` | Full text of every blog post, keyed by URL slug |
| `src/app/news/news-items.ts` | News list data, newest first. The News section and the hero's briefing cards both read it |
| `src/app/news/*.component.ts` | One component per press release page |
| `src/app/home/press.ts` | Press coverage, newest first. The hero shows the first two (`PRESS_IN_HERO`) |
| `src/app/careers/jobs.ts` | Open roles. Each entry makes the role's tile in Careers, its page at `/careers/<slug>` and its apply email |
| `src/app/shared/date-filter*.ts` | Date filter (past month, 6 months, year or a custom month range) used by the Blog and News lists |
| `src/app/shared/list-jump.component.ts`, `list-batches.ts` | The floating ↑/↓ jump button and the "Show more" batching for the Blog and News lists |
| `src/app/shared/navbar.component.ts` | Header, menu and back-to-top button |
| `src/styles.css`, `tailwind.config.js` | Design tokens (colors, type) and global styles |
| `src/assets/` | Images. Keep photos as JPEG/WebP, roughly 2x their display size |
| `src/assets/blogs/cards/`, `src/assets/press/` | Card images for blog posts and press items (WebP) |
| `src/assets/icons/` | Line icons from Hugeicons (stroke-rounded, 24px, 1.5 stroke), drawn in CSS as masks so they take the text color |
| `src/404.html` | GitHub Pages fallback that hands deep links back to the Angular router |

Old URLs such as `/team`, `/blogs` and `/about` redirect to their section on the homepage.

## Hero briefing cards

Four cards under the hero headline: the newest news item, the newest blog post and the two newest press
items. They update themselves from the first entries of `news-items.ts`, `blog-posts.ts` and `press.ts`,
so to publish something new, add it at the top of the right list.

- Each card opens with an image strip cropped to a short band. On a screen with a pointer, hovering
  (or keyboard focus) unfolds the whole picture upward and shows the card's link in place of its tag line.
  Touch screens show the strip and the link as they are.
- The newest press card is marked "Latest" (a pulsing red dot). The mark moves to whichever item is
  first in `press.ts`.
- Image fields:
  - News items: `image`, an optional picture, and `focusY`, the band of it shown in the strip, from
    0 (top) to 1 (bottom), default 0.5.
  - Press items: `image` and `focusY` as above, plus `ratio` (the picture's width / height, default 16 / 9,
    so it unfolds in its own shape) and `strip` (an optional tighter crop shown at rest instead of a band
    of `image`).
  - Blog cards: the post's `card` image.

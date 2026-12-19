# Project memory

## Product intent & audience

- One-page, mobile-first short-form video reels portfolio for a video editor ("Abel Reels") targeting potential clients.
- Sections: hero with CTA, responsive 9:16 YouTube Shorts grid (10 videos across 10 categories), category filter bar, process/approach section, 3-card testimonials, contact/footer section with "Leave a Testimonial" Google Form CTA.
- No backend, database, or authentication — static frontend only.

## Brand personality & voice

- Bold, high-impact, crisp, and polished; viral-editorial feel.
- Voice is confident and direct; concise value proposition in hero.

## Visual design & UX direction

- Dark theme with warm orange accent palette; starry/particle hero background.
- 9:16 reel cards with rounded corners, subtle hover lift; keep existing theme through upgrades.
- Category filter: horizontal scrollable pill bar, "All" default, 10 fixed categories (Talking Head/Authority, Viral Hooks & Clips, Cinematic/B-Roll, E-Commerce & Product Ads, Fitness & Lifestyle, Real Estate & Luxury, Motion Graphics/Edits, Tutorials & Educational, UGC & Testimonials, Event & Highlight Recaps); smooth animated filtering.
- Reel cards: crisp YouTube thumbnail (`img.youtube.com/vi/{id}/hqdefault.jpg`) with play icon + category badge; desktop hover mounts muted autoplaying embed (`autoplay=1&mute=1&controls=0&loop=1&playlist={id}`), unmounts on mouse-leave; click/tap opens modal lightbox with sound; Escape + close-button dismissal.
- Contact modal: clean chooser with Telegram link, mailto link, and Copy Email button with "Copied!" confirmation; all external links use `target="_blank" rel="noopener noreferrer"`.
- Footer/contact section: clickable email, Telegram, TikTok links plus subtle availability status badge ("Available for new projects • Replies within 2 hours • Worldwide remote").
- Strictly mobile-first; all links verified working on desktop and mobile.
- Lucide React icons only (per `.bolt/prompt`); avoid extra UI/icon packages.

## Decisions, constraints & rationale

- Framework: Vite + React, Tailwind CSS, `@/` path alias for imports.
- Single-page architecture; no routing needed.
- Brand identity is "Abel Reels" — applied to header logo/text, index.html `<title>`, footer copyright, and metadata. Layout, theme, categories, and hover-preview functionality are frozen; do not alter them.
- Footer copyright uses dynamic `{new Date().getFullYear()}` — never hardcode a year.
- All "Hire Me"/"Let's Talk"/contact buttons route through one shared contact modal (zero dead links). Live contact channels: Telegram and email (values stored in source; do not treat as secrets).
- Reels centralized in `src/data/reels.ts` as a typed array (`id`, `title`, `category`, `youtubeId`) with inline instructions for adding videos; one placeholder video per category.
- Grid is stateful, driven by shared data + active filter; iframes mount only on demand for performance.
- Quality bar: production-ready — type-check, lint, and build must pass.

## Open questions & assumptions

- Placeholder reel YouTube IDs and testimonial content may still need real owner data (contact channels are now final).
- Assumes no CMS or dynamic content; testimonials and reels are hardcoded in source.
- Exact colors/typography inferred from a reference screenshot, not a formal design system — may need tuning.
- Filter bar uses the exact 10 requested categories; confirm whether more categories should be data-driven later.
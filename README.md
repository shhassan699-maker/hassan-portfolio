# Hassan Sheikh — SQA portfolio

A Next.js App Router portfolio using React, TypeScript, Geist, and a warm neutral / deep teal design. Static sections render on the server; small client components handle navigation, the QA workflow, project dialogs, an illustrative checkout scenario, and clipboard feedback.

## Run locally

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Edit content

- `src/data/portfolio.ts` centralizes professional facts, featured products, expertise, experience, workflow explanations, and illustrative scenarios.
- `src/data/organizations.ts` defines locally hosted employer and university logos; `public/brands/SOURCES.md` records their official sources.
- `src/app/globals.css` contains the design tokens and responsive styles.
- The hero's project shortcuts link directly to keyboard-focusable work entries. Project dialogs keep close and previous/next controls visible while their content scrolls, support a full keyboard focus loop, and reopen at the originally selected project.
- Mobile navigation dismisses on Escape, an outside tap, focus leaving the header, or a switch to the desktop layout.
- `src/app/motion.css` defines shared entrances, sliding indicators, fixed-size panel transitions, and reduced-motion overrides. Feedback uses 180ms, state changes 260ms, entrances 560ms, and staggers 75ms; the hero sequence finishes in 860ms.
- The illustrative workflow walkthrough runs once when requested, with pause, resume, and reset controls. The checkout demo associates its sample fields with expected validation notes and preserves panel height between conditions.
- `public/hassan-sheikh-resume.pdf` is the ATS-friendly resume, generated from `resume/resume.html` with `npm run resume` (Chromium prints a tagged, text-based PDF: one column, standard section headings, no images, tables, or header/footer regions). Edit the HTML, then rebuild; the download path stays stable.
- The hero headline reveals line by line, then a one-time scan line sweeps across it. A CSS scroll-driven progress bar sits under the header, and a looping toolkit band lists every tool from Expertise. Project and expertise entries carry a pointer-following spotlight on fine pointers. With reduced motion, all of these stop and the toolkit becomes a static list.
- Advanced motion: hero stats count up through a registered `--num` CSS property (the real values stay in screen-reader text); section titles use `RevealWords` to rise word by word as their section enters; project testing flows light up step by step; expertise tool labels cascade; the experience timeline draws per role with a scroll-driven view timeline; and the header turns to frosted glass once scrolled. `PointerEffects` runs one frame-throttled pointer listener for the spotlight, magnetic controls (`data-magnetic`), and 3D tilt (`data-tilt`) on fine pointers only. Reveals use transforms and clip-path rather than opacity, so text contrast never drops mid-animation. Reduced motion disables every movement and shows final values.
- `src/app/cinematic.css` is the motion-design layer, with its full choreography timeline at the top of the file:
  - A ~1.7s opening title sequence (`Intro`): a typed "quality run" log, a 0→100% counter, and a double curtain wipe.
  - Per-letter 3D kinetic headline (`KineticHeadline`) on a sampled spring curve. The "every angle." letters settle from assorted angles and tilt again on hover.
  - A dark `Manifesto` stage whose words light up with scroll.
  - Outline depth numerals behind section titles, full-bleed sections that open from a rounded inset, per-letter text-roll hovers (`RollText`), and a spring-lagged cursor ring.
  - Pacing: `--intro` holds the hero choreography until the curtains clear. An inline pre-paint script in `layout.tsx` sets `data-intro="skip"` on repeat visits in a session (no sequence) and `data-intro="cut"` on any input (the overlay disappears while the hero keeps its timing, so nothing moves under a click).
  - Entrances are cancelled only for keyboard focus (`:has(:focus-visible)`), never by a mouse press.
  - `SectionMotion` sets `html[data-ready]` once the page is interactive; browser tests that act immediately wait for it.
- `src/app/page.tsx` publishes schema.org `Person` structured data (role, employer, university, LinkedIn, skills).
- Legacy `/projects`, `/skills`, `/experience`, `/about`, and `/contact` routes redirect to their corresponding home-page sections.

Content is verified against the resume. The original resume (`Hassan SQA .pdf`) was extended on 2026-12-17 with facts Hassan confirmed directly: Playwright automation, MongoDB Compass, Mixpanel, GitHub, VS Code, AI agents, 2+ years, and 50+ apps. The generated resume and the site now state the same facts. Product diagrams represent testing focus, not product screenshots. Project examples and the checkout demonstration are labeled illustrative; they do not execute tests or claim real defects. No project-specific tools are attributed where the resume does not identify them.

Contact uses real email, telephone, and LinkedIn links. Clipboard success is only shown after a successful browser write. There is no contact backend or simulated form submission.

The LinkedIn destination is `hassan-sheikh-1a2b72185`, the original PDF's embedded hyperlink; the generated resume prints this full address.

## Validate

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Browser checks start a local production server on port 3001 and cover 360, 390, 768, and 1440px layouts, overflow, WCAG A/AA checks with axe, mobile navigation, keyboard focus, native dialog behavior, reduced motion, clipboard success/failure, all PDF download links, legacy routes, and metadata assets. Full-page screenshots are written to ignored `test-results/`. `PLAYWRIGHT_EXECUTABLE_PATH` can select an existing Chromium executable.

The production dependency audit is clean. Five development-only advisories remain in the `braces` / `micromatch` dependency chain used by the Next.js ESLint plugin. The audit's forced downgrade would install an incompatible Next.js 14 lint configuration; it has not been applied.

## Deployment configuration

No external deployment is performed by this redesign. Set `SITE_URL` to the actual public origin when deploying so social preview image URLs resolve to the public website. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically when available. Without a deployment URL, Next.js uses its local origin for development previews. The social image and initials favicon are generated from verified portfolio content.

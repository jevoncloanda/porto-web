# ParcelFlow integration verification

Verified 2026-10-24. No commit, push, deployment, or ParcelFlow source edits.

## Delivered files

- `content/projects/parcel-flow.mdx`: nine narrative sections, verified 2026
  metadata, source URL, distributed-systems category, stack, cover and six inline
  figures. Automatically integrates with listing, filters, homepage, case-study
  routing, metadata, neighboring projects, and sitemap.
- `public/projects/parcel-flow/`: seven original PNGs, 555,217 bytes total.
- `content/extraction/parcel-flow/extraction-notes.md`: source/claim mapping,
  image provenance and omissions, privacy review and optional editorial gaps.
- `src/components/mdx/mdx-components.tsx`: optional native figure dimensions
  and accessible full-size source links. Existing figures retain their 16:10
  default and current behavior. No new lightbox or dependency.
- `src/components/projects/ProjectBrowser.tsx`: fixes the reduced-motion
  hydration mismatch discovered during QA. Previously SSR emitted a motion div
  while reduced-motion clients emitted the grid without that wrapper. The
  existing `.rise` CSS animation now keeps markup stable and honors the existing
  reduced-motion rule.
- `README.md`: documents figure dimensions/source links and the filter animation.
- Generated files: `src/generated/project-sources.ts`, `project-bodies.ts`,
  `project-bodies/project-3.tsx`, `project-4.tsx`, and new `project-5.tsx`.
  The existing alphabetical generator assigns numeric module names, so adding
  ParcelFlow shifts Portal HSE and TAYO bodies. No existing MDX was edited.

ParcelFlow is first within 2026 (`order: 0`) and fourth in featured work
(`featuredOrder: 4`). Existing projects keep their relative order.

## Executed checks

| Check | Result |
| --- | --- |
| `npm run lint` | Passed after temporary QA scripts were removed |
| `npm run typecheck` | Passed |
| MDX generation / compilation | All six project files compile through the existing generator |
| `npm run build` | First attempt blocked by Google Fonts network access; retry encountered a Turbopack CSS worker connection failure |
| `npm run build -- --webpack` | Passed, including TypeScript and static generation of all 18 pages; rerun after the hydration fix passed |
| Existing automated tests | No test script or repository test suite is configured; focused browser assertions were executed instead |
| Asset integrity | All seven public PNGs match SHA-256 hashes in the original export asset index |

No dependency or build-configuration changes were made to work around local
Turbopack behavior. The successful build uses Next.js's supported Webpack option.
Default Turbopack should be rechecked in the normal developer/CI environment.

## Browser and responsive proof

Used an isolated headed Chrome session with Playwright CLI. Development server
was on loopback port 3100; the built production site ran on port 3200.

- Captured and visually inspected desktop 1440x1000, laptop 1024x900, tablet
  768x1024, and mobile 390x844 case-study layouts. Header, typography, captions,
  screenshot ratios, architecture, benchmark and Kubernetes sections preserve
  the existing portfolio identity. DOM assertions found no horizontal overflow
  at any width; all seven images decoded successfully at every width.
- Checked listing/card at desktop and mobile, Personal filter inclusion and
  professional-project exclusion, card-to-case-study navigation, and featured
  ordering: Email Migration, Notification Center, Portal HSE, ParcelFlow.
- Six inline figures expose full-size source links. Opened the first link in a
  separate tab and verified it resolves to the original detail PNG. The existing
  portfolio has no lightbox; browser-native full-size viewing is provided.
- Opened Source in a new tab and verified the GitHub destination. Source/image
  links retain `noreferrer noopener` and new-tab labeling for figure links.
- Verified mobile menu opening, expanded state, Escape dismissal, menu navigation
  to Projects, and collapse after navigation. Reduced-motion mode was exercised.
- Production HTTP checks: ParcelFlow, TAYO, PadelPrice, Portal HSE, resume and
  sitemap returned 200; an unknown project returned 404. Sitemap contains
  ParcelFlow. Existing TAYO figures retain the computed `16 / 10` aspect ratio.
- Resume route and print-media rendering received a smoke check; this integration
  does not modify resume content or print geometry. A4 PDF pagination was not
  revalidated because the change does not affect the resume.
- Final production interaction run recorded zero page errors. Earlier QA
  reproduced the listing hydration error and confirmed it was absent after the
  fix. Development tooling still emits informational reduced-motion/LCP advice
  during aggressive scripted scrolling; no image requests failed.

## Editorial boundaries and manual review

Seven redundant or less useful PNGs were omitted; exact filenames and reasons
are in extraction notes. Published claims preserve local hardware/workload
caveats, expected outage responses, asynchronous projections, at-least-once
delivery, atomic effects, operator-driven repair and unbenchmarked scaling.

No blocking content gaps. Role and period are intentionally absent because no
verified personal attribution or duration was supplied. KarbonKU is absent from
this checkout, so it could not be used as a reference. Optional final owner
review: narrative tone, role/period if desired, and default Turbopack in CI.

# Portfolio Cover Image Workflow

This guide documents how the hero cover images for **Poros** (`public/projects/poros/cover.png`) and **Baso Kang Gito** (`public/projects/baso-kang-gito/cover.png`) were produced, and how to reproduce the same workflow for future portfolio case studies.

## Method: Programmatic Composition (No Image-Generation Models)

Both cover images were **composed programmatically from genuine application screenshots and approved brand artwork**.

- **No AI image-generation models were used.** No diffusion, text-to-image, or synthetic UI generation was involved.
- **No Synara-specific design or image-generation capabilities were involved.** Synara's integrated browser was used only to open the locally running Poros Web companion (`1280×860`) and capture genuine viewport screenshots of the real web application; all cropping and cover composition ran locally with standard OS graphics libraries.

## Tools and Libraries Used

- **Android capture:** Standard Android Debug Bridge (`adb exec-out screencap -p`) against isolated debug/development builds populated with synthetic demo data.
- **Desktop web capture:** Local browser viewport screenshot (`1280×860`) of the unmodified web application running against an isolated local demo backend.
- **Cropping & cover composition:** PowerShell using the built-in .NET `System.Drawing` (GDI+) APIs (`Bitmap`, `Graphics`, `LinearGradientBrush`, `PathGradientBrush`, `GraphicsPath`, `Pen`, `SolidBrush`, `Font`) with `SmoothingMode.AntiAlias`, `InterpolationMode.HighQualityBicubic`, and `PixelOffsetMode.HighQuality`.
- **Cross-platform alternatives:** The exact same canvas geometry and drawing primitives can be reproduced on macOS or Linux using Node.js (`sharp` with SVG overlays or `@napi-rs/canvas`), Python (`Pillow`), or ImageMagick.

## Preserving Original Screenshots

To keep every screenshot authentic and legible:

1. **Minimal status-bar crop only:** Mobile captures (`1080×2340`) had only the top OS status bar (`108px`) removed (`1080×2232`) to exclude carrier icons, clock, battery, and system notification indicators. No application content was cropped, blurred, edited, or redrawn.
2. **Exact aspect-ratio scaling:** Every embedded screenshot in the cover was scaled proportionally to its native pixel ratio (for example, `1280×860 → 1140×766` and `1080×2232 → 394×814` or `326×674` / `362×748`) using high-quality bicubic resampling.
3. **Zero UI manipulation:** Text, numbers, balances, icons, and layouts inside each screenshot remain untouched pixels from the running applications.
4. **Clean synthetic data:** Screenshots were captured from isolated development builds using fictional datasets rather than production or personal records.

## Composition and Layout Approach

All portfolio covers target a **`1600×1000` (16:10) PNG** canvas matching the portfolio card and project header aspect ratio (`aspect-16/10`), using restrained dark backdrops, subtle drop shadows, rounded clipping masks, and crisp `2.5px` frame borders:

### 1. Cross-Platform Split Composition (Poros)

Used when a project spans both desktop web and mobile surfaces:

- **Backdrop:** Diagonal linear gradient in the product's Obsidian palette (`#0D0E16 → #171927`) with a soft Electric Indigo radial glow (`rgba(141, 127, 255, 0.16)`) behind the foreground focal area.
- **Left layer (Desktop):** Genuine desktop web dashboard (`1140×766` at `x=76, y=104`, `18px` corner radius, subtle slate border) anchored as the wide primary canvas.
- **Right foreground layer (Mobile):** Genuine dark-mode Android screen (`394×814` at `x=1134, y=94`, `30px` corner radius, Electric Indigo accent border, offset soft shadow) overlapping the right edge of the web frame to visually convey live cross-platform sync.

### 2. Brand + Multi-Screen Showcase Composition (Baso Kang Gito)

Used for mobile-first products with an established brand mark and multiple key operational views:

- **Backdrop:** Diagonal Warm Slate gradient (`#191F2C → #272F42`) with a restrained Terracotta radial highlight (`rgba(189, 98, 84, 0.16)`) behind the brand column.
- **Left column (Identity):** Approved original logo centered inside a light circular badge (`210×210` with a terracotta ring), paired with a short eyebrow label, project title, and one-sentence summary set in clean sans-serif typography.
- **Right column (Three Live Screens):** Three proportionally scaled Android screens arranged in a balanced hierarchy — two flanking screens (`326×674` at `y=162`, `26px` radius, neutral slate border) framing a slightly larger centered hero screen (`362×748` at `y=126`, `28px` radius, terracotta accent border).

### 3. Desktop Primary + Overlapping Detail Panel Composition (Nexus)

Used for desktop-first web platforms where both the multi-pane overview and a specialized interactive workflow need immediate visibility:

- **Backdrop:** Deep Carbon diagonal gradient (`#141413 → #24221F`) with a warm Amber radial glow (`rgba(255, 181, 71, 0.17)`) behind the foreground overlap.
- **Primary desktop surface:** Genuine full-workspace viewport capture (`1425×900` with only the `15px` desktop browser scrollbar trimmed, scaled proportionally to `1188×750` at `x=62, y=72`, `18px` radius, subtle graphite border).
- **Secondary focal panel:** Genuine cropped interactive detail pane (`742×688` extracted cleanly from the live mixed-item review screen, scaled proportionally to `580×538` at `x=962, y=396`, `18px` radius, warm Amber accent border, dual-layer drop shadow).

## Reproducing for Future Portfolio Projects

1. **Capture clean source screens:**
   - Run an isolated development build populated with coherent, fictional data.
   - Verify no debug banners, personal notifications, or private data appear in frame.
   - Remove only the OS status bar from mobile screenshots and keep raw full-resolution captures outside the repository.
2. **Place optimized screenshots in `public/projects/<slug>/`:**
   - Save cropped mobile screens (preserving native aspect ratio such as `1080×2232`) and desktop screenshots (`1280×860` or `1440×900`) as PNG or WebP.
3. **Compose the `1600×1000` cover programmatically:**
   - Choose the layout template that best fits the product (desktop + mobile overlap, three-screen mobile showcase with brand column, or single desktop hero with restrained padding).
   - Derive the dark canvas gradient and `2.5px` accent frame directly from the product's real palette.
   - Draw a subtle drop shadow, clip each screenshot with a rounded rectangle path, blit at an exact proportional size with high-quality resampling, and stroke the border.
   - Export to `public/projects/<slug>/cover.png` (typically `200–400 KB`).
4. **Wire into MDX and visually inspect:**
   - Reference `cover: /projects/<slug>/cover.png` and an accurate `coverAlt` in `content/projects/<slug>.mdx`.
   - Run `npm run projects:generate` and inspect the rendered cover on `/` and `/projects/<slug>` at desktop and mobile viewports (clearing `.next/dev/cache/images` if overwriting an existing filename during local development).

---
name: web-04-design
description: "Step 04 of the 7-part website workflow (Design): build color and typography systems, grid and spacing rules, and desktop/mobile compositions by triggering substep skills."
---

# Step 04 — Design

Corresponds to **04 — Design** in `docs/website-systems-inventory.md` (§1C–D, §5.04), **Stages 06–07** in `docs/development-sequence.md`, and **§2 & §4** in `docs/art-direction.md`.

> Validate one real page/vertical slice before over-engineering a full design system (`docs/development-sequence.md` §5).

## 1. Philosophy & Colour Selection Justification (Do This First)

Before choosing colours, fonts, or grids, **select ONE primary design philosophy** (§2) and **ONE primary colour theory philosophy** (§3). You MUST state:

1. **Selected design philosophy & colour theory** (and any controlled contrast)
2. **Product / website type** you are designing and what the user must feel in the first 3 seconds
3. **Why this combination fits** (and why competing philosophies/palettes were rejected)
4. **Concrete rules you are enforcing** (colour ratio, lightness/chroma scale, type scale, grid treatment, surface/spacing rules)
5. **Reference docs / blogs** you are consulting during this step

## 2. Concrete Design Philosophies, Rules & Product Fit

| Philosophy | What it is about | Concrete visual & layout rules | Best-suited product / website types | Reference docs, blogs & galleries |
| :--- | :--- | :--- | :--- | :--- |
| **Swiss / International Typographic Style** | Mathematical precision, objective clarity, and communication without ornament. | Strict modular/asymmetric grid; flush-left/ragged-right neutral grotesque type; extreme scale contrast between display and body; generous negative space; colour used functionally, not decoratively. | Developer tools, fintech, B2B SaaS, architecture, documentation, design systems | [Josef Müller-Brockmann (*Grid Systems*)](https://www.thinkingwithtype.com/), [siteinspire](https://www.siteinspire.com/), [Utopia fluid scales](https://utopia.fyi/) |
| **Dieter Rams / Functional Minimalism** | *"Less, but better"*—every element must earn its place through utility and restraint. | Strip non-essential borders, badges, and decoration; 60-30-10 neutral-to-accent colour ratio; quiet hierarchy via weight/spacing before colour; calm, predictable affordances. | Productivity apps, hardware/product pages, minimalist portfolios, dashboards | [Vitsœ: Good Design (Dieter Rams' 10 Principles)](https://www.vitsoe.com/us/about/good-design), [Minimal Gallery](https://minimal.gallery/) |
| **Editorial / Magazine Art Direction** | Storytelling through print-inspired spreads, pacing, and expressive typography. | Typographic/asymmetric grid with deliberate full-bleed breaks; expressive serif or display face + quiet body face; strong photography crops, pull quotes, captions, and generous margins. | Media/publications, creative studios, fashion, personal brands, case-study portfolios | [Butterick's Practical Typography](https://practicaltypography.com/), [Fonts In Use](https://www.fontsinuse.com/), [Typewolf](https://typewolf.com/) |
| **Cinematic / Narrative Scrollytelling** | Pacing the page like a film—scenes, atmosphere, and controlled reveals. | Dark or deeply graded surfaces; full-bleed alternating with inset frames; 16:9/letterboxed framing; slow, deliberate transitions; single-column or pinned-scene narrative flow. | Product launches, brand films, documentaries, interactive essays, entertainment | [The Pudding (scrollytelling)](https://pudding.cool/), [ShotDeck](https://shotdeck.com/), [Awwwards Film & TV](https://www.awwwards.com/) |
| **Bento / Modular Product Architecture** | Scannable, self-contained compartments that turn complex capabilities into one cohesive mosaic. | Mixed-span CSS Grid compartments with consistent 8px/12px/16px gap rhythm; strict internal padding; one focal metric/visual per tile; subtle 1px structural borders over heavy shadows. | SaaS feature overviews, AI products, hardware specs, developer platforms, consumer apps | [Grid by Example (Rachel Andrew)](https://gridbyexample.com/), [Land-book](https://land-book.com/), [Lapa Ninja](https://www.lapa.ninja/) |
| **Brutalist / Raw Structural Honesty** | Exposing the medium itself—visible grids, raw type, and anti-polish directness. | Exposed 1px gridlines or gutterless collisions; heavy grotesques or monospace system faces; high-contrast monochrome + one harsh accent; zero decorative gradients or soft shadows. | Independent culture, music/events, experimental portfolios, youth/streetwear brands | [Brutalist Websites](https://brutalistwebsites.com/), [Jen Simmons' Layout Lab](https://labs.jensimmons.com/) |
| **Tactile / Analog & Print Craft** | Bringing physical materiality—paper, ink, grain, and human imperfection—onto the screen. | Warm off-white/cream or ink palettes instead of pure `#FFFFFF`/`#000000`; subtle grain/paper surface overlays; stamp/label details; editorial or collage-like overlapping layers. | Boutique brands, hospitality, food/craft, independent books/zines, personal essays | [It's Nice That](https://www.itsnicethat.com/), [AIGA Eye on Design](https://eyeondesign.aiga.org/), [Are.na](https://www.are.na/) |
| **Avant-Garde / Experimental Interactive** | The interface itself is the artwork—breaking web conventions on purpose to create memorability. | Spatial (z-axis), radial, diagonal, or morphing grids; kinetic/masked typography; pointer- or scroll-reactive surfaces; must still preserve a clear entry point and usable navigation. | Creative agencies, digital art exhibitions, interactive campaigns, WebGL showcases | [Godly](https://godly.website/), [Codrops Articles (`snippet-only`)](https://tympanus.net/codrops/), [Awwwards Experimental](https://www.awwwards.com/) |
| **Organised Chaos / Broken-Grid Rebel** | Mastering traditional grid order just enough to bend it—elements collide, overlap, and break column edges purposefully while keeping hierarchy intact. | Off-axis asymmetric placement; oversized display type crossing photography boundaries; mixed aspect ratios; tilted/diagonal accents; never sacrifice legibility or wayfinding. | Creative studios, bold product launches, fashion/culture brands, interactive portfolios | [KOTA: Rebelling Against the Grid](https://kota.co.uk/blog/rebelling-against-the-grid-unconventional-layouts-in-web-design), [Jen Simmons' Layout Lab](https://labs.jensimmons.com/) |
| **Full 3D Spatial Worldbuilding** | Leaving flat 2D columns behind for a camera-driven 3D environment where visitors navigate space, depth, and objects directly. | WebGL/Three.js camera rails or orbit navigation; HTML/UI HUD anchored cleanly over the 3D scene; strict asset weight & DPR (`<= 2`) budgets; clear entry/exit controls. | Digital exhibitions, flagship 3D product worlds, architecture, entertainment universes | [Three.js](https://threejs.org/), [React Three Fiber](https://r3f.docs.pmnd.rs/), [Codrops (`snippet-only`)](https://tympanus.net/codrops/) |

## 3. Colour Theory Philosophies, Harmonies & Rules

| Colour philosophy / harmony | What it is about | Concrete rules | Best-suited product / website types | Reference docs & tools |
| :--- | :--- | :--- | :--- | :--- |
| **Monochromatic + Tinted Neutrals (HSB Variation)** | One base hue stretched across lightness and saturation, anchored by warm/cool-tinted neutrals instead of sterile pure grey. | Shift **saturation and brightness together** (darker = richer saturation, lighter = lower saturation); avoid pure `#000000`/`#FFFFFF`; keep 90% of UI in tinted neutrals + 10% brand hue. | SaaS, fintech, developer tools, minimalist portfolios, documentation | [Learn UI Design: Color in UI Design](https://learnui.design/blog/color-in-ui-design-a-practical-framework.html) |
| **Perceptual Uniformity (OKLCH Scale)** | Designing palettes in perceptual lightness (`L`), chroma (`C`), and hue (`H`) rather than deceptive HSL/RGB. | Define tokens in `oklch()`; keep `L` consistent across semantic variants (info/success/warning) so buttons/badges share identical visual weight; guarantee WCAG/APCA contrast across steps. | Design systems, data-heavy apps, multi-theme products (light/dark mode) | [Evil Martians: OKLCH in CSS](https://evilmartians.com/chronicles/oklch-in-css-why-we-moved-from-rgb-and-hsl) |
| **12-Step Functional Scale (Radix Model)** | Assigning every colour step a strict UI job (canvas, surface, border, solid, text) instead of picking ad-hoc hex codes. | Steps 1–2 = app/card backgrounds; 3–5 = interactive states; 6–8 = borders/focus rings; 9–10 = solid CTAs; 11–12 = muted & high-contrast text. | Complex web apps, dashboards, component libraries, accessibility-first products | [Radix Colors: Understanding the Scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) |
| **Analogous Harmony (Adjacent Hues)** | Neighbouring hues on the colour wheel (within ~30°–60°) that feel cohesive, natural, and calm. | Pick 1 dominant hue, 1 supporting neighbour for depth/gradients, and 1 high-contrast neutral text ink; avoid introducing competing warm/cool accents. | Wellness, nature, hospitality, editorial storytelling, lifestyle brands | [Adobe Color](https://color.adobe.com/) |
| **Complementary & Split-Complementary** | High-energy tension created by pairing opposite (180°) or near-opposite hues on the wheel. | Never split 50/50 (causes visual vibration); let one hue dominate 80–90% (or desaturate it) and reserve the complement strictly for primary CTAs and focal moments. | Product launches, sports/fitness, youth brands, high-conversion landing pages | [Adobe Color](https://color.adobe.com/), [Realtime Colors](https://www.realtimecolors.com/) |
| **Achromatic + Single Electric Accent** | Near-monochrome canvas (charcoal, ink, bone, or off-white) interrupted by one unmistakable signal colour. | 95% achromatic/tinted neutral surfaces and typography; 5% single saturated accent (acid lime, vermilion, cobalt) used only for interactive triggers and key status markers. | Creative studios, brutalist/Swiss sites, photography portfolios, luxury hardware | [Brutalist Websites](https://brutalistwebsites.com/), [Minimal Gallery](https://minimal.gallery/) |
| **Earth / Atmospheric & Film-Graded** | Palettes pulled from photography, cinema, or physical materials (stone, clay, paper, dusk). | Sample 2–3 muted tones directly from the hero photography/film grade; pair with warm cream/sepia or deep charcoal ink so text and imagery feel shot in the same light. | Architecture, boutique craft, fashion lookbooks, documentary/film sites | [ShotDeck](https://shotdeck.com/), [Coolors](https://coolors.co/) |

**Non-negotiable colour rules:**
- **Philosophy-driven colour balance:** Follow the ratio of your chosen Colour Theory (§3)—for example, `60-30-10` for balanced UI, `95 / 5` for Achromatic + Electric Accent, or stark high-contrast splits for Brutalism.
- **Shadow & tint realism:** Tint shadows and borders with your canvas hue rather than neutral grey, and avoid `#000000` / `#FFFFFF` extremes unless doing strict Swiss/brutalist high-contrast.
- **Accessible contrast floor:** Verify body text, muted labels, and interactive states meet contrast thresholds (validated later by `antislop-human` `contrast-check.py`).

## 4. Typography Rules & Reference Notes

Apply these reference notes according to your chosen Design Philosophy (§2):

- **Body prose reading baseline ([Butterick's Practical Typography](https://practicaltypography.com/)):** For long-form body copy, set web body at **15–25px** (never below 15px); cap line length at **45–90 characters** (~2–3 lowercase alphabets, ideally `55ch–75ch`); set body `line-height` to **1.3–1.45** (unitless); avoid default system standbys (Arial, Times New Roman).
- **Display tracking, leading & contrast ([The Creative Website Manual](https://www.creativewebmanual.com/)):** For modern grotesque/editorial display headlines, tight tracking (e.g., `-0.03em` / `-3%`) and compact leading (`1.05–1.15`) create engineered tension; for luxury serif, wide uppercase labels, or technical mono, use looser tracking instead. Pair expressive display faces or contemporary grotesques with a monospace or quiet body face to express dualities.
- **Spacing & hierarchy ([Thinking with Type](https://www.thinkingwithtype.com/)):** *"Design is as much an act of spacing as it is of marking."* Build hierarchy through clear scale jumps, deliberate weight/style shifts, and active whitespace—never make everything bold. When pairing fonts, choose **contrast over similarity**.
- **Pairing & variable axes ([Google Fonts Knowledge](https://fonts.google.com/knowledge)):** Achieve contrast without conflict by pairing across classifications (e.g., geometric/humanist sans + serif), sharing a foundry, or using a superfamily. Use variable axes (`opsz` for optical sizing, `GRAD` for dark-mode weight compensation without layout reflow).
- **Fluid scales without brittle breakpoints ([Utopia](https://utopia.fyi/)):** Generate `--step-*` type tokens and `--space-*` spacing tokens via CSS `clamp()` using `vw` (or `cqi` container query units for component-level scaling).
- **Tilted & Diagonal Typography Options (use deliberately on display/labels, keep body copy upright):**
  - *Slight editorial cant (`-2deg` to `-5deg`):* Breaks rigid horizontal horizontals on poster statements or marquee bands.
  - *Steep diagonal slash (`-12deg` to `-25deg`):* High-energy sports, music, youth, or brutalist statements spanning edge-to-edge.
  - *Vertical / 90° side-rail (`writing-mode: vertical-rl` or `-90deg`):* Compact mono index numbers, dates, or section markers running along a margin.
  - *Scroll-velocity skew (`skewX` / `skewY`):* Kinetic bands that tilt dynamically with scroll speed and settle back to `0deg` at rest.
  - *3D perspective plane tilt (`rotateX` / `rotateY`):* Receding or floating typographic layers in spatial/WebGL compositions.
- **Real-world pairing verification:** Check [Fonts In Use](https://www.fontsinuse.com/) and [Typewolf](https://typewolf.com/) for proven proportions and industry context before locking a pair.

## 5. Grid Containment vs. Breakout Rules

Decide explicitly whether the current product stays **strictly inside the grid** or uses **intentional breakouts**:

- **Stay strictly inside the grid when:** Clarity, trust, and scanning speed are the product (fintech, developer docs, B2B SaaS, dashboards, long-form reading, or Swiss/exposed-grid sites where visible 1px alignment *is* the aesthetic). A breakout here reads like a CSS bug.
- **Break out of the grid when:** Emotion, scale, and narrative pacing matter (brand launches, editorial features, portfolios, storytelling). Alternate contained text columns with full-bleed media ("tight → wide → tight") or overlap elements across column lines for editorial tension.
- **Leave 2D grids for Full 3D Spatial Environments when:** Exploring a physical place, 3D product world, or interactive exhibition is the core metaphor (requires `threejs-shaders` / WebGL and a clean HUD overlay—never use a 3D world when high-craft 2D editorial + shaders communicates the product faster).
- **The golden rule:** **A break only has power if there is a strict grid to break *against*.** Keep 80–90% of the page on one primary grid and reserve breakouts for 1–2 signature moments.
- **CSS implementation rule:** Implement breakouts with named CSS Grid tracks (`[full-start] minmax(1rem, 1fr) [content-start] min(72ch, 100% - 2rem) [content-end] minmax(1rem, 1fr) [full-end]`). Never use `width: 100vw` or negative horizontal margins, which cause horizontal scrollbar bugs.

## 6. Universal Visual Craft Rules (Apply Across All Philosophies)

- **Philosophy-consistent colour & type:** Derive colour ratios, tracking, and surface treatments from your chosen Design Philosophy (§2) and Colour Theory (§3)—never hardcode a single template ratio.
- **Type scale contrast:** Avoid timid 1.1x–1.2x jumps between headings and body; use a clear modular/fluid ratio ([Utopia](https://utopia.fyi/)).
- **Spacing & negative space:** Use a consistent spacing scale; let important elements breathe rather than boxing everything inside cards.
- **Usability floor:** Even the most expressive visual design must obey perceptual grouping, visual hierarchy, and cognitive-load limits ([Laws of UX](https://lawsofux.com/)) plus [Every Layout](https://every-layout.dev/) intrinsic responsiveness.

## Substeps & Triggered Skills

Execute these substeps in order, reading and applying each triggered skill's `SKILL.md`:

1. **Substep 4.1 — Colour, Typography & Design Tokens**
   - **Trigger:** `antislop` + `antislop-ui` (`.agent/skills/antislop-ui/SKILL.md`) + `style-animaxxing` tokens (`.agent/skills/style-animaxxing/references/tokens.md`)
   - **Goal:** Establish colour roles, fluid type scale, spacing scale, surface/border rules, and design tokens that express the Step 01 concept.
2. **Substep 4.2 — Grid, Deliberate Break & Responsive Composition**
   - **Trigger:** `antislop-layoutmobile` (`.agent/skills/antislop-layoutmobile/SKILL.md`) + `frontend-design` (`.agent/skills/frontend-design/SKILL.md`)
   - **Goal:** Pick one primary grid treatment + one deliberate break (`docs/art-direction.md` §2), and design both desktop and mobile compositions (recomposed, not merely shrunk).
3. **Substep 4.3 — Site Content & Choreography Blueprint**
   - **Trigger:** `web-04a-site-blueprint` (`.agent/skills/web-04a-site-blueprint/SKILL.md`) + `.agent/skills/web-04a-site-blueprint/references/showcase-patterns.md`
   - **Goal:** Write `docs/site-blueprint.md` in plain English detailing every page, exact section content, chosen component treatments, transformations, and director-level choreography before coding.

## Exit Criteria (Checklist)

- [ ] Primary design philosophy and colour theory philosophy selected, justified for the product type, and linked to their reference resources
- [ ] Colour and typography systems defined
- [ ] Grid and spacing rules established
- [ ] Desktop and mobile compositions designed
- [ ] Page and section designs aligned with concept
- [ ] `docs/site-blueprint.md` written and approved before building components or motion

**Next Step:** Proceed to `web-05-components`.

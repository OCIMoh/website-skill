# Hero sections that win: philosophies, methodologies, types and examples
---

## 0. Short answer

A stunning hero is rarely "a cool effect". It is **one clear idea, staged like a film shot, with one memorable interaction, that loads fast and still works on a phone.**

The order that matters:

1. **Idea** (what should the first 3 seconds make you feel?)
2. **Focal point + hierarchy** (where does the eye land, what is read second?)
3. **Art direction** (type, image, colour, texture that carry the idea)
4. **Motion language** (how it enters, idles and reacts)
5. **Tech** (what's the cheapest way to get that effect at 60fps?)

Most weak heroes do 5 first, then 4, and never get to 1.

> Trend note (from a 2026 trend article, treat as one opinion): full-page image/video hero with overlay text is now so common it no longer differentiates; interactive 3D that reacts to scroll, cursor and device orientation is what's replacing it. Source: [Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/).

---

## 1. Philosophies (the mindset)

### 1. One idea, one focal point
A hero is a poster. It gets **one** dominant element (a headline, an object, a face, a scene). Everything else supports it. If you can't point at the focal point in a squint test, it's not done.

### 2. Concept before effect
The effect must express the brand's idea, not just look expensive. Example from a Codrops case study: the Dash Creative rebrand idea was "magnetic commerce", so the logo is a 3D object that pulls toward the cursor and the hero background reacts to the pointer. The interaction *is* the concept. ([Codrops: Dash Creative](https://tympanus.net/codrops/?p=116910))

### 3. Cinematography thinking (my framing, not a source)
Treat the hero like the opening shot of a film:
- **Framing:** where is the subject, how much negative space?
- **Depth:** foreground / midground / background layers moving at different speeds.
- **Light:** where does the light come from, what is lit vs. dark?
- **Camera:** static, slow push-in, or scroll-driven move.
- **Cut:** how does the hero hand off to the next section (this is the transition people forget).

### 4. Scale and contrast create drama
Huge vs. tiny type, dark vs. light, still vs. moving. The best heroes have one extreme choice (giant type, near-black palette, single object in void) and commit to it.

### 5. Restraint
Dash Creative's team noted that small refinements to timing, easing and copy mattered more than adding effects. Fewer effects, better tuned. ([Codrops: Dash Creative](https://tympanus.net/codrops/?p=116910))

### 6. The first 3 seconds are a sequence, not a state
Preloader → reveal → idle motion → first interaction. Design the **sequence**, including what happens while assets load. Handing a preloader off into the hero (rather than cutting) is a classic immersive move.

### 7. Immersion = responsiveness
Immersion comes when the world **responds to you**: cursor, scroll velocity, device tilt. A 2026 trend write-up lists scroll-velocity pacing (fast scroll shortens transitions, slow scroll reveals detail) as one technique. ([Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/))

### 8. Performance and accessibility are part of the design
Heavy heroes die on mid-range Android. Adaptive quality by device tier, front-loading heavy computation at load, and reduced-motion fallbacks are what separate a winner from a laggy demo. The Codrops HAOQI write-up explicitly lists skipping transitions for `prefers-reduced-motion`. ([Codrops: HAOQI.DESIGN](https://tympanus.net/codrops/?p=118395))

### 9. Know when a conventional hero is right
LogRocket's guidance: skip the hero when it adds no value (browse-first products, dashboards, simple tools, returning users). Immersive is for brand/portfolio/campaign sites, not every product. ([LogRocket](https://blog.logrocket.com/ux-design/hero-section-examples-best-practices/))

---

## 2. Design methodologies (the process)

A workable pipeline for a hero:

1. **Brief in one sentence:** "The hero should make people feel ___ and understand ___ in 3 seconds."
2. **Moodboard + style tile:** colour, type, texture, imagery. ([styletil.es](https://styletil.es), [are.na](https://www.are.na))
3. **Thumbnail 10 hero ideas** on paper, 5 minutes each. Pick one focal point per thumbnail.
4. **Static key frame** in Figma at desktop and mobile. If it's not striking *still*, motion won't save it.
5. **Motion storyboard:** 4–6 frames: loading → reveal → idle → hover/scroll → exit to next section. Write the motion language (personality, 2–3 easings, durations). See `motion-philosophies.md`.
6. **Prototype the riskiest effect first** (shader, 3D, scroll scene) in isolation, measure fps on a mid-range phone.
7. **Build the DOM first** (real text, semantic, accessible), then layer canvas/WebGL on top.
8. **Performance + reduced-motion pass.**
9. **Test cold:** show it to someone for 3 seconds, ask what they remember.

### Core theory to know
| Topic | Why it matters for heroes | Reference |
| --- | --- | --- |
| Visual hierarchy | Decides what's seen first, second, third | [NN/g: Visual hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/), [IxDF: Visual hierarchy](https://ixdf.org/literature/topics/visual-hierarchy) |
| Typography | Type *is* the hero in many winning sites | [Practical Typography](https://practicaltypography.com), [Thinking with Type](https://thinkingwithtype.com) |
| Hero best practice | Core elements, clear flow, whitespace, device/perf limits | [LogRocket: hero section examples and best practices](https://blog.logrocket.com/ux-design/hero-section-examples-best-practices/), [Progress: hero best practices](https://www.progress.com/blogs/web-design-best-practices-hero-section) |
| UX laws | Why too many things in a hero fail | [Laws of UX](https://lawsofux.com) |
| Motion principles | Easing, timing, choreography | [IxDF: Disney's 12 principles for UI](https://ixdf.org/literature/article/ui-animation-how-to-apply-disney-s-12-principles-of-animation-to-ui-design), [Making Motion Meaningful](https://design.google/library/making-motion-meaningful) |
| Reduced motion | Required fallback | [web.dev: prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion) |

---

## 3. Types of immersive hero sections

Each type lists the idea, how it's built, and an example **that appeared in my sources**. Descriptions of the examples come from those sources, not from me opening the sites.

### Type 1: Typographic / kinetic type hero
Giant headline is the whole hero. Split text (lines/words/chars), masked slide-ups, variable-font weight shifts, type that reacts to cursor or scroll.
- **Build:** GSAP SplitText + masks, variable fonts, optional canvas for distortion.
- **Feels:** confident, editorial, fast to load.
- **Examples:** Not tied to a specific verified site in this research. Browse the [Awwwards hero animation entries](#awwwards-hero-animation-entries-browse-list) and filter by type-led ones.

### Type 2: Cinematic full-bleed video hero
Looping video or image fills the viewport, minimal text, often behind the nav.
- **Build:** optimised short loop (WebM/MP4), poster image, lazy start, overlay gradient for legibility.
- **Source note:** LogRocket lists "full-size video background" as a standard hero type (example cited: Nissan). A 2026 trend article says video backgrounds are now standard, so they don't differentiate on their own. ([LogRocket](https://blog.logrocket.com/ux-design/hero-section-examples-best-practices/), [Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/))
- **Make it stand out:** pair it with a shader/cursor effect (Type 3) or a scroll-driven scale/mask transition.

### Type 3: Shader-distorted video/image hero (cursor-reactive)
A video or image is a WebGL texture; a fragment shader distorts it around the cursor.
- **Example:** Dash Creative website. Fullscreen video as texture, fragment shader distortion by cursor position, damped sine wave so the effect carries momentum, canvas limited to the hero, one texture + one fullscreen quad + two shaders. Built in Webflow + GSAP + custom WebGL. ([Codrops: Magnetic Commerce, Dash Creative](https://tympanus.net/codrops/?p=116910))
- **Honest caveat from the same write-up:** cursor interaction doesn't translate to touch, so plan a touch alternative early.

### Type 4: 3D object / product hero
One object in a controlled void, lit well, reacting to pointer or scroll.
- **Examples (from the Utsubo "8 Best Three.js Websites of 2026" write-up):**
  - [Oryzo](https://oryzo.ai/): a single cork coaster rendered in Three.js with inertial easing; scroll moves the camera along the Z axis.
  - [Hubtown](https://hubtown.co.in/): Three.js + GSAP hero with a glowing 3D monolith; mouse movement reveals detail in geometry and lighting.
- **Build:** Three.js or React Three Fiber, GLTF model, baked lighting where possible, damped pointer, cap pixel ratio.
- Source: [Utsubo: 8 Best Three.js Websites of 2026](https://www.utsubo.com/blog/best-threejs-websites-2026)

### Type 5: Glass / refraction 3D type hero
3D lettering with real refraction that bends what's behind it.
- **Example:** HAOQI.DESIGN. Glass "hello" modelled in Spline, exported as GLTF, rendered in Three.js with two-pass refraction (scene behind glass rendered to an FBO, then sampled with offsets for distortion/dispersion), falling stickers in one instanced draw call, pointer-driven rim highlight. Stack: Next.js, Lenis, Motion, Three.js/R3F/Drei. ([Codrops: Inside HAOQI.DESIGN](https://tympanus.net/codrops/?p=118395))
- **Why it's good teaching material:** it lists real pitfalls (see section 5).

### Type 6: Scroll-driven camera journey (3D world hero)
The hero is the start of a journey; scroll moves a camera through a scene.
- **Examples (Utsubo write-up):**
  - [Explore Primland](https://explore.ownprimland.com/): 3D terrain flythrough with atmospheric fog, camera glides over the landscape on scroll.
  - [Cartier Watches & Wonders](https://www.cartier.com/en-fr/watchesandwonders): six scroll-navigated 3D rooms (one per watch) built with GLSL, GSAP, Lenis and a Web Audio score.
  - [Sleep Well Creative](https://sleep-well-creatives.com/): scroll-driven illustrated 3D scene that advances the narrative.
- **Technique list from the trend article:** normalised scroll progress (0–1) mapped to camera keyframes, material changes and content reveals; camera spline paths; custom GLSL/post-processing; adaptive quality by device tier. ([Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/))

### Type 7: Scroll-sequenced launch / campaign hero
Product reveal driven by scroll, with type that scatters into particles and depth-layered panels.
- **Example:** [Shopify Editions Spring '26](https://www.shopify.com/editions/spring2026) (per Utsubo). A Codrops engineering write-up exists: [Engineering the Web Experience Behind Shopify's Spring '26 Edition](https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition-everywhere/) (I could not load this page, so I can't summarise it; read it yourself).

### Type 8: Playful / game hero
The hero is a toy or a game, so engagement is the point.
- **Example:** [Lacoste Ace Breaker](https://members-play.lacoste.com/ace-breaker-rg/gb/en/): playable tennis-themed brick-breaker in Three.js/WebGL (per Utsubo).
- Best for campaigns; heavy for a normal brand site.

### Type 9: Next-gen graphics hero (WebGPU)
Shaders written once and run on WebGPU with WebGL fallback.
- **Example:** [IVRESS](https://brand.ivress.co.jp/): Three.js WebGPURenderer with WebGL fallback, shaders written once in TSL (per Utsubo).
- Only worth it if you need the effect; otherwise WebGL is simpler.

### Type 10: Award-winning portfolio-style hero (studio showcase)
Heroes where the whole site is the experiment: custom cursor, preloader, transitions, WebGL scenes.
- **[Lusion v3](https://awwwards.com/sites/lusion-v3):** Awwwards Site of the Year 2023 and Site of the Day (2 Oct 2023, 8.25 overall; Developer Award 8.41 with a 10.00 for Animations/Transitions). Tags include WebGL, Loading Animations, Transitions, Hovers/Cursors/Interactions.
- **[Igloo Inc](https://www.awwwards.com/annual-awards-2024/site-of-the-year):** Awwwards Site of the Year 2024, built by abeto.
- **[Lando Norris](https://www.awwwards.com/sites/lando-norris) ([live site](https://landonorris.com)):** Site of the Day 17 Nov 2025 (8.18 overall, Creativity 8.71, Dev Award 7.58 with Animations/Transitions 8.60 but Accessibility 7.00). Palette is two colours: `#D2FF00` lime and `#111112` near-black. Note the bold two-colour constraint.
- **Takeaway:** these pages tell you *that* they win and the scores, not *how the hero works*. To learn how, open them, screen-record, and dissect (section 4).

### Conventional hero types (for product / SaaS sites)
From LogRocket, with their example sites: minimalistic (Medium), input-capture (GitHub), split-column (Sketch), product preview (Cursor), product showcase (Zoom), animated (Contiant), typing-effect (Codecademy), full-size video (Nissan), utility strip (Krisp), carousel (Tesla). Useful as a baseline, but this is not Awwwards-level on its own. ([LogRocket](https://blog.logrocket.com/ux-design/hero-section-examples-best-practices/))

### Awwwards hero animation entries (browse list)
These came up when I searched for "Awwwards hero section examples". I did **not** open them, so I can't tell you what each does. Treat as a browse list:
- [Mosey](https://www.awwwards.com/inspiration/hero-section-animations-mosey)
- [Mannsales Co](https://www.awwwards.com/inspiration/hero-animation-mannsales-co)
- [Kerna Studio](https://www.awwwards.com/inspiration/hero-section-kerna-studio)
- [Fourmula AI](https://www.awwwards.com/inspiration/dynamic-hero-fourmula-ai)
- [Redmango Agency](https://www.awwwards.com/inspiration/hero-section-redmango-agency)
- [Squareone](https://www.awwwards.com/inspiration/hero-animation-squareone)
- [Awwwards 2026 annual awards page](https://www.awwwards.com/annual-awards/) (explains the jury and Users' Choice process; it doesn't list winners)

---

## 4. How to learn from a site you love (dissection routine)

1. Screen-record the first 10 seconds and scroll, watch at 0.25x.
2. Write the **sequence**: load → reveal → idle → interaction → exit.
3. Identify layers: DOM text, canvas, video, images. Right-click → Inspect. Is there a `<canvas>`?
4. Network tab and page source: look for `three`, `gsap`, `lenis`, `ogl`, `pixi`, shader files, `.glb`/`.gltf`, `.webm`.
5. Performance panel: what's animating, what's the fps, any long tasks.
6. Write the hero's **one-line idea** and its **motion language** (personality, easings, durations).
7. Rebuild a stripped version yourself, then replace the concept with your own.

---

## 5. Implementation lessons (from the Codrops write-ups)

### A shader hero that behaves (Dash Creative approach)
- One texture (the video), one fullscreen quad, two shaders; no scene graph, no post-processing.
- Limit the canvas to the hero section.
- Only upload video frames once `video.readyState >= 2`.
- Smooth and decay the pointer in JavaScript (damped sine in the shader) so the effect has momentum instead of a hard stop.
- Soft falloff and vertical damping keep text readable.
- Plan touch behaviour from day one. ([source](https://tympanus.net/codrops/?p=116910))

### DOM + WebGL on one stage (HAOQI pitfalls)
- **Scroll lag:** if Lenis and R3F each run their own animation frame loop, WebGL reads the previous frame's scroll. Use **one shared loop** and a scroll snapshot both read.
- Don't trust `window.scrollY` with a custom scroll container; read Lenis's value.
- One central pointer store instead of per-effect coordinate conversion.
- Avoid `getBoundingClientRect` on every item every frame; cache rects.
- Only render images near the viewport (overdraw).
- Use instancing/atlases to cut draw calls.
- Smooth velocity-driven effects (fast attack, slow release, clamped delta) for trackpad noise.
- Skip transitions for reduced-motion users. ([source](https://tympanus.net/codrops/?p=118395))

### Scroll journeys
- Map normalised scroll progress (0–1) to camera keyframes and content reveals.
- Front-load heavy computation at load; keep per-scroll updates light.
- Adaptive quality by device tier. ([Digital Strategy Force](https://digitalstrategyforce.com/journal/why-are-immersive-experiences-dominating-the-2026-awwwards/))

---

## 6. Where to study more

| Resource | Use |
| --- | --- |
| [Codrops](https://tympanus.net/codrops/) | Making-of case studies with code, the best free source for hero techniques |
| [Awwwards](https://www.awwwards.com) | See winners, scores, tags and collections (parts of the site need a paid pass) |
| [Utsubo: Best Three.js websites 2026](https://www.utsubo.com/blog/best-threejs-websites-2026) | Technique-by-technique breakdown of 3D sites |
| [GSAP ScrollTrigger docs](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Scroll-driven hero scenes |
| [Lenis](https://github.com/darkroomengineering/lenis) | Smooth scroll that pairs with GSAP/R3F |
| [Codrops: Brandon Yasin portfolio making-of](https://tympanus.net/codrops/?p=124097) | Motion-heavy portfolio write-up |
| [Codrops: Designing TrueKind](https://tympanus.net/codrops/2025/06/25/designing-truekind-a-skincare-brands-journey-through-moodboards-motion-and-meaning/) | Moodboard → motion → meaning workflow |
| `motion-philosophies.md` and `art-direction-grids-and-metaphors.md` | Your earlier notes, the motion language and art direction that heroes sit on |

---

## 7. Blunt checklist before you call a hero done

- [ ] Can I state the idea in one sentence?
- [ ] Is there exactly one focal point?
- [ ] Is it striking as a **static** frame?
- [ ] Is there one signature interaction (not five)?
- [ ] Is the load → reveal sequence designed?
- [ ] Is text readable over every frame of the motion?
- [ ] Does it hit 60fps on a mid-range phone, or degrade gracefully?
- [ ] Is there a touch alternative for cursor effects?
- [ ] Is there a reduced-motion fallback?
- [ ] Does it hand off cleanly into section two?
# How an experienced creative developer thinks about a website

I would not start by asking, "What React components do I need?"

I would ask:

**What systems, assets, content, visual elements and behaviours are required to create this experience?**

A website is made of several interconnected systems. React components are only one part of it.

Think of a website as having these 8 inventories:

1. Content and information.
2. Visual assets.
3. Design system.
4. Layout and composition.
5. Interface components.
6. Experience and interaction components.
7. Motion and animation.
8. Technical infrastructure.

Let's break down what you actually need to account for.

---

## 1. Complete website component inventory

### A. Content and information system

*Foundation*

Before designing anything, know what the website needs to communicate.

| Component                | Resources needed                              |
| ------------------------ | --------------------------------------------- |
| Brand identity           | Name, logo, identity, personality             |
| Content                  | Headlines, descriptions, copywriting          |
| Information architecture | Pages, sections, hierarchy                    |
| Storytelling             | Narrative, message, emotional direction       |
| Business objectives      | Conversion goals, bookings, enquiries         |
| Navigation structure     | Pages, links, user journeys                   |
| Content hierarchy        | Primary, secondary and supporting information |

**Think about:** What information does the user need? What should they discover first? What should they do at the end?

### B. Visual asset system

*Visual material*

This is what gives the website its actual visual material.

**Photography**

Portraits, environments, products, details, editorial shots.

**Video**

Hero films, background footage, interviews, transitions.

**3D assets**

Models, environments, objects, product renders.

**Textures and graphics**

Grain, paper, patterns, illustrations, SVGs.

Other resources:

- Fonts and typefaces.
- Icons and symbols.
- Logos and brand marks.
- Audio and sound effects.
- Backgrounds and visual overlays.

**Think about:** What assets do I need to tell the story? Do they have consistent art direction? Do they have the correct dimensions, quality and licensing?

### C. Design system

*Visual language*

This is the set of rules that makes the entire website feel like one creation.

| Component        | What you need                               |
| ---------------- | ------------------------------------------- |
| Colour           | Primary, secondary, accent, background      |
| Typography       | Font families, weights, sizes, line heights |
| Spacing          | Spacing scale, margins, padding             |
| Grid             | Columns, gutters, maximum widths            |
| Shapes           | Border radius, geometry, clipping           |
| Borders          | Thickness, opacity, styles                  |
| Surfaces         | Backgrounds, textures, overlays             |
| Iconography      | Icon style and sizing                       |
| Responsive rules | Mobile, tablet, desktop behaviour           |

**Think about:** What are the visual rules? Which rules are consistent? Where should the design deliberately break those rules?

### D. Layout and composition system

*Visual structure*

This determines how the website is constructed visually.

**Grid composition**

**Typography composition**

**Negative space**

**Layering**

Resources and concepts:

- CSS Grid.
- Flexbox.
- Absolute and relative positioning.
- Sticky positioning.
- Asymmetric layouts.
- Overlapping layouts.
- Full-bleed compositions.
- Z-index and stacking contexts.
- Container and viewport-based sizing.

**Think about:** Where does each element sit? What is its visual weight? How does its position relate to the elements around it?

### E. Interface components

*UI building blocks*

These are the components a developer usually means when they say React components.

| Component group | Components                             |
| --------------- | -------------------------------------- |
| Navigation      | Header, footer, menu, breadcrumbs      |
| Typography      | Heading, paragraph, label, caption     |
| Actions         | Button, text link, icon button         |
| Containers      | Section, wrapper, grid, stack          |
| Cards           | Image card, content card, feature card |
| Media           | Image, video, gallery, player          |
| Inputs          | Input, textarea, select, checkbox      |
| Feedback        | Tooltip, toast, loading indicator      |
| Overlays        | Modal, drawer, lightbox                |
| Content         | Accordion, tabs, carousel, list        |

These are reusable building blocks.

But don't confuse reusable components with the experience itself.

A button is a component. A cinematic full-screen transition between two chapters is an experience that may involve dozens of components and several animation systems.

### F. Experience and interaction components

*What makes it feel different*

This is where you start thinking like a creative developer rather than someone building a conventional website.

These are experience modules, not necessarily reusable UI elements.

**Hero experience**

Full-screen visuals, animated typography, video backgrounds, interactive introductions.

Resources: photography/video, typography, GSAP or CSS.

**Scroll narrative**

Pinned sections, changing compositions, sequential storytelling, horizontal movement.

Resources: GSAP ScrollTrigger, CSS sticky, scroll progress.

**Interactive galleries**

Image transitions, draggable galleries, hover previews, image expansion.

Resources: images, image masks, GSAP, pointer/touch interactions.

**WebGL experiences**

Distortion, liquid transitions, shader-based image reveals, 3D scenes.

Resources: Three.js, shaders, textures, GPU rendering.

**Microinteractions**

Magnetic buttons, custom cursors, hover responses, interactive typography.

Resources: JavaScript, CSS transforms, GSAP, pointer events.

**Page transitions**

Shared-element transitions, animated route changes, overlapping scenes.

Resources: GSAP timelines, router integration, transition states.

### G. Motion and animation system

Don't treat animation as something you add at the end. Give it its own system.

| Motion component           | Purpose                                   |
| -------------------------- | ----------------------------------------- |
| Entrance animation         | Introduce elements                        |
| Exit animation             | Remove elements gracefully                |
| Scroll-triggered animation | Respond to scrolling                      |
| Scroll-scrub animation     | Tie animation progress to scroll progress |
| Hover animation            | Respond to pointer interaction            |
| Drag animation             | Respond to user-controlled movement       |
| Text animation             | Animate typography                        |
| Image animation            | Reveal, crop, zoom, distort               |
| Page transition            | Connect different pages                   |
| Loading animation          | Communicate loading state                 |

Every animation should have these properties:

- **Trigger:** What starts it?
- **Duration:** How long does it take?
- **Easing:** How does its speed change?
- **Delay:** When does it begin?
- **Stagger:** How do multiple elements move?
- **Direction:** Where does it move?
- **Responsive behaviour:** How does it change on mobile?
- **Reduced-motion behaviour:** What happens when motion is disabled?

For implementation, GSAP and ScrollTrigger are useful because they support timelines, pinning, scrubbing, snapping and responsive animation setups.

### H. Technical infrastructure

These are the systems that make everything above work.

| System                 | What it handles                          |
| ---------------------- | ---------------------------------------- |
| Routing                | Navigation between pages                 |
| Component architecture | Reusable UI and experience modules       |
| State management       | Menus, galleries, forms, interactions    |
| Animation lifecycle    | Setup, cleanup, resize and refresh       |
| Scroll management      | Scroll behaviour and triggers            |
| Asset management       | Images, videos, fonts, 3D models         |
| Lazy loading           | Loading assets when required             |
| Rendering              | DOM, Canvas, WebGL                       |
| Responsive system      | Different screen layouts                 |
| Performance            | Loading, rendering, frame rate           |
| Accessibility          | Keyboard, screen readers, reduced motion |
| SEO                    | Metadata, semantic HTML, indexability    |

---

## 2. What does the actual website architecture look like?

Here is how I'd organise a creative website in a React/Next.js project.

**Website architecture: component hierarchy**

**01 — Application shell**

The elements shared across the website.

Header · Navigation · Footer · Global overlay · Page transition manager

**02 — Page templates**

Home page · About page · Project page · Contact page

**03 — Section modules**

Hero · Editorial section · Gallery · Story chapter · Feature section · Testimonials · CTA · Contact

**04 — Reusable UI components**

Buttons · Headings · Typography · Cards · Links · Labels · Inputs · Media containers · Icons

**05 — Experience modules**

Scroll sequences · Interactive gallery · WebGL scene · Cursor interactions · Image transitions

**06 — Shared services**

Motion engine · Asset loading · Scroll coordination · Responsive behaviour · State management

**07 — Design assets and tokens**

Fonts · Images · Videos · 3D models · Textures · Colours · Spacing · Grid · Motion tokens

One important architectural distinction: a section module can combine reusable UI components, content and a unique animation. It doesn't need to be reusable across every website to be a good component.

I would rather create one exceptional, custom-designed story section than force every section into the same generic card component.

---

## 3. Resources you should actually have

Here is a practical toolkit for researching, designing and developing these websites.

### Creative research and inspiration

| Resource                                                                | What to use it for                                 |
| ----------------------------------------------------------------------- | -------------------------------------------------- |
| [Codrops Tutorials (`snippet-only`; unverified hub removed)](https://tympanus.net/codrops/) | Experimental interaction, shaders, and creative coding studies |
| [Codrops Tutorials](https://tympanus.net/codrops/category/tutorials/)   | Learn how developers construct experiences         |
| [Awwwards](https://www.awwwards.com/)                                   | Study award-winning website direction              |
| [Are.na](https://www.are.na/)                                           | Collect visual references and build concept boards |
| [Behance](https://www.behance.net/)                                     | Study identity, branding and art direction         |
| [Pinterest](https://www.pinterest.com/)                                 | Explore photography, layouts and visual moods      |

Codrops is particularly useful because its Creative Hub collects working experiments across typography, WebGL, 3D, scroll interactions, galleries and more.

### Visual assets

| Resource                                         | What to find               |
| ------------------------------------------------ | -------------------------- |
| [Unsplash](https://unsplash.com/)                | Photography                |
| [Pexels](https://www.pexels.com/)                | Photography and video      |
| [Fontshare](https://www.fontshare.com/)          | Professional fonts         |
| [Google Fonts](https://fonts.google.com/)        | Open font families         |
| [Poly Haven](https://polyhaven.com/)             | 3D models, HDRIs, textures |
| [Lucide](https://lucide.dev/)                    | Interface icons            |
| [Phosphor Icons](https://phosphoricons.com/)     | Alternative icon family    |

Fontshare offers fonts free for personal and commercial use under its service terms. Poly Haven provides CC0 3D models, textures and HDRIs. Always check the individual terms of third-party material before shipping.

### Development and interaction

| Resource                                          | What it does                       |
| ------------------------------------------------- | ---------------------------------- |
| [GSAP](https://gsap.com/)                         | Animation and choreography         |
| [Three.js](https://threejs.org/)                  | 3D and WebGL                       |
| [React Three Fiber](https://r3f.docs.pmnd.rs/)    | Three.js in React                  |
| [Lenis](https://lenis.darkroom.engineering/)      | Optional smooth scrolling          |
| [MDN](https://developer.mozilla.org/)             | Web platform fundamentals          |
| [web.dev](https://web.dev/)                       | Performance and web best practices |

Do not use WebGL just because it looks impressive. Use it when the visual concept genuinely benefits from GPU-based rendering. DOM and WebGL can coexist, but synchronising their positions and animation requires deliberate engineering, as demonstrated in this [Codrops WebGL gallery tutorial](https://tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/).

---

## 4. The things experienced developers never forget

There are several hidden requirements that people miss when planning beautiful websites.

| Area                | What you must consider                            |
| ------------------- | ------------------------------------------------- |
| Responsive design   | Recompose, not merely shrink desktop              |
| Performance         | Image weight, video loading, GPU workload         |
| Accessibility       | Focus states, keyboard navigation, reduced motion |
| Browser behaviour   | Safari, Chrome, Firefox, mobile browsers          |
| Loading states      | Fonts, images, videos, 3D scenes                  |
| Failure states      | Missing media, network failure, unsupported WebGL |
| Navigation          | Always provide a usable way to move around        |
| Touch interaction   | Hover interactions need mobile alternatives       |
| Content flexibility | Layout must support changing text and images      |
| SEO                 | Semantic content and meaningful page structure    |

Serving appropriately sized responsive images can reduce unnecessary mobile downloads, while animation choices can affect frame rate and rendering performance. Also account for the user's reduced-motion preference.

---

## 5. Your actual pre-development checklist

This is what I would want completed before opening the code editor.

### 01 — Strategy

- [ ] Website purpose and target audience
- [ ] Central creative concept and metaphor
- [ ] Business objective and conversion path
- [ ] Content and storytelling outline

### 02 — Research

- [ ] Visual reference collection
- [ ] Website interaction references
- [ ] Typography and photography references
- [ ] Technical feasibility research

### 03 — Assets

- [ ] Photography and video inventory
- [ ] Fonts and typography
- [ ] Logos, icons and illustrations
- [ ] Textures, audio and 3D assets

### 04 — Design

- [ ] Colour and typography systems
- [ ] Grid and spacing rules
- [ ] Desktop and mobile compositions
- [ ] Page and section designs

### 05 — Components

- [ ] Application shell and navigation
- [ ] Reusable UI components
- [ ] Custom section modules
- [ ] Experience and interaction modules

### 06 — Motion

- [ ] Motion direction and principles
- [ ] Interaction and animation specifications
- [ ] Scroll and page transitions
- [ ] Reduced-motion alternatives

### 07 — Engineering

- [ ] Component and folder architecture
- [ ] Responsive implementation
- [ ] Asset optimisation
- [ ] Performance, accessibility and SEO testing

---

## 6. The most important mental shift

A Codrops-style website is not:

`Hero + Cards + Animations + Footer`

It is:

**Concept + Content + Visual Language + Composition + Interaction + Motion + Technical Craft.**

And one final rule:

Don't decide that a website needs a custom cursor, WebGL, horizontal scroll, a preloader or a 3D scene before you know the concept.

Those are available techniques, not requirements.

Your job as a creative developer is to select the right techniques to express the idea.

**I would make Codrops Creative Hub your practical laboratory:** study one demo, understand its visual concept, identify its DOM structure, assets, interaction model and animation architecture, then recreate the technique with your own creative direction. That's how you build the instincts to make genuinely original websites.
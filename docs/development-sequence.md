# Development sequence for an Awwwards / Codrops-level website

An experienced creative developer does not develop a website by building the header, then hero, then cards, then footer.

They develop it by **solving dependencies in the right order**.

For example, you shouldn't develop a complex scroll animation before deciding what the scroll experience is supposed to communicate.

Here is the sequence I'd follow for a high-end creative website.

---

## 1. The complete development pipeline

1. **Discovery and research**
   Understand the brand, audience, purpose, content and constraints.
   Output: project brief, content inventory, research board.
2. **Concept development**
   Create the central idea, metaphor, emotion and narrative.
   Output: creative concept and experience thesis.
3. **Art direction**
   Establish visual identity, photography direction, typography, colour, texture and visual references.
   Output: moodboard and art direction document.
4. **Information architecture**
   Define pages, sections, content relationships and navigation.
   Output: sitemap and content hierarchy.
5. **Experience and interaction design**
   Decide how people navigate, scroll, discover and interact.
   Output: interaction map and experience storyboard.
6. **Wireframes and composition**
   Establish layouts, visual hierarchy, grids and section relationships.
   Output: low-fidelity page layouts.
7. **Visual design**
   Turn the wireframes into actual visual compositions using typography, imagery, colour and design language.
   Output: desktop and mobile design compositions.
8. **Motion design and technical experiments**
   Define animation choreography and test difficult interactions before committing to architecture.
   Output: motion specifications and working prototypes.
9. **Technical architecture**
   Establish project structure, component architecture, asset handling, routing and animation infrastructure.
   Output: implementation foundation.
10. **Development**
    Build the website in complete sections, connecting UI, content, interaction and motion.
    Output: working website.
11. **Responsive adaptation**
    Recompose the experience for tablets and mobile, including touch interaction.
    Output: responsive experience.
12. **Testing and refinement**
    Accessibility, performance, browser compatibility, animation polish and final visual QA.
    Output: production-ready website.

Now let's discuss the important part: **why this sequence, and what alternatives do you have?**

---

## 2. Every stage: alternatives and why

### Stage 01 — Discovery and research

**Goal:** Understand what you are building before deciding how to build it.

What you do:

- Understand the brand and audience.
- Audit existing content and assets.
- Study competitors and references.
- Identify business requirements.
- Identify technical constraints.

| Approach                  | When to use it                              |
| ------------------------- | ------------------------------------------- |
| Brand-first research      | Established brands with existing identities |
| User-first research       | Products, services and platforms            |
| Competitor-first research | Competitive commercial websites             |
| Reference-first research  | Experimental and creative websites          |

**Why first?**

Because a visually outstanding website that communicates the wrong thing is still a bad website.

### Stage 02 — Concept development

**Goal:** Decide what makes this website different.

You establish:

- Central concept.
- Visual metaphor.
- Emotional direction.
- Narrative.
- Experience thesis.

Alternatives:

| Approach           | Example                                            |
| ------------------ | -------------------------------------------------- |
| Metaphor-driven    | Website behaves like a physical archive            |
| Narrative-driven   | Website unfolds like a film                        |
| Product-driven     | Product is the central visual experience           |
| Emotion-driven     | Website creates nostalgia or intimacy              |
| Interaction-driven | The user discovers the website through exploration |

**Why second?**

The concept becomes the decision-making filter for everything that follows.

Without it, developers tend to collect unrelated visual effects.

### Stage 03 — Art direction

**Goal:** Establish what the website should look and feel like.

Resources:

- Photography references.
- Typography references.
- Colour palettes.
- Texture references.
- Layout references.
- Motion references.

Alternatives:

- Editorial direction.
- Cinematic direction.
- Minimalist direction.
- Brutalist direction.
- Experimental direction.
- Product-focused direction.

**Why before detailed layouts?**

Because visual identity affects how you compose the layout.

For example, an editorial website using oversized serif typography needs a different composition from a dense technical website.

### Stage 04 — Information architecture

**Goal:** Decide what exists and how information is organised.

You define:

```
Website
├── Home
│   ├── Hero
│   ├── Introduction
│   ├── Story
│   ├── Gallery
│   └── CTA
├── About
├── Projects
└── Contact
```

Alternatives:

| Approach              | Best for                 |
| --------------------- | ------------------------ |
| Traditional sitemap   | Multi-page websites      |
| Story-based chapters  | Narrative websites       |
| Product journey       | Product websites         |
| Single-page structure | Campaigns and portfolios |
| Modular CMS structure | Content-heavy websites   |

**Why here?**

You need to know what content and sections exist before deciding how much design work and development is required.

### Stage 05 — Experience and interaction design

**Goal:** Decide how the user experiences the content.

This is where you plan:

- Navigation behaviour.
- Scroll behaviour.
- Hover interactions.
- Gallery interactions.
- Page transitions.
- Interactive storytelling.
- Custom cursor behaviour.
- Loading experiences.

Alternative approaches:

**Conventional scrolling**

Best for readability, content-heavy websites and straightforward navigation.

**Scroll-driven storytelling**

Best for sequential narratives and cinematic presentations.

**Exploratory interaction**

Best for experimental portfolios, campaigns and immersive experiences.

**Why before animation development?**

You must know what the user is supposed to do before deciding how elements animate in response.

### Stage 06 — Wireframes and composition

**Goal:** Solve the visual structure without getting distracted by decoration.

You decide:

- Where content appears.
- Element sizes.
- Grid structure.
- Section proportions.
- Image placement.
- Visual hierarchy.
- Negative space.

Alternatives:

| Layout method | When to use it                         |
| ------------- | -------------------------------------- |
| Grid-based    | Structured websites                    |
| Asymmetric    | Editorial and experimental websites    |
| Modular       | Reusable content systems               |
| Full-bleed    | Cinematic and image-heavy experiences  |
| Freeform      | Art-directed experimental compositions |

**Why before visual polish?**

It is cheaper to change a layout when it is still a wireframe than when it has finished imagery, typography and animation.

### Stage 07 — Visual design

**Goal:** Give the composition its final visual identity.

You now apply:

- Actual typography.
- Real imagery.
- Colour and texture.
- Borders and shapes.
- Visual details.
- Responsive compositions.

Alternatives:

| Approach                   | Strength                                                       |
| -------------------------- | -------------------------------------------------------------- |
| High-fidelity Figma        | Detailed planning                                              |
| Direct browser prototyping | Accurate real-world behaviour                                  |
| Hybrid                     | Design compositions in Figma, validate interactions in browser |

**My recommendation:** Hybrid.

Figma is excellent for composition. The browser is where you discover actual rendering, scrolling, responsiveness and animation behaviour.

### Stage 08 — Motion design and technical experiments

**Goal:** Prove that your ambitious ideas can actually work.

Do not immediately build the entire website.

Create isolated experiments for risky features.

For example:

| Desired experience  | Technology options                                |
| ------------------- | ------------------------------------------------- |
| Text reveals        | CSS / GSAP                                        |
| Scroll choreography | GSAP ScrollTrigger / CSS scroll-driven animations |
| Smooth scrolling    | Native scrolling / optional Lenis                 |
| Image distortion    | WebGL shaders / Three.js                          |
| 3D scene            | Three.js / React Three Fiber                      |
| Page transitions    | Router transitions / GSAP                         |
| Interactive gallery | CSS and JavaScript / GSAP / WebGL                 |

**Why at this stage?**

Some visual concepts are technically expensive or behave differently on mobile.

Test them before building an architecture around them.

### Stage 09 — Technical architecture

**Goal:** Prepare the development environment.

For your React/Next.js workflow, this could look like:

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── about/
├── components/
│   ├── ui/
│   ├── layout/
│   └── sections/
├── experiences/
│   ├── galleries/
│   ├── scroll-scenes/
│   └── webgl/
├── hooks/
├── lib/
│   ├── animations/
│   └── utilities/
├── styles/
└── data/
```

Alternatives:

| Architecture     | When to use                            |
| ---------------- | -------------------------------------- |
| Component-based  | Reusable UI and content                |
| Feature-based    | Complex independent features           |
| Page-based       | Small websites                         |
| Experience-based | Highly customised interactive sections |
| CMS-driven       | Frequently updated content             |

**My recommendation:** Combine feature-based organisation with reusable UI components.

Don't turn every paragraph into a React component or every section into a giant monolithic component.

### Stage 10 — Actual development

This is where I would use a **vertical-slice approach**.

Instead of developing all the headers, then all the cards, then all the animations, build one complete section from beginning to end.

For example:

**Build one complete hero experience**

1. Structure the HTML and React components.
2. Implement actual typography and imagery.
3. Implement responsive composition.
4. Add interactions and animation.
5. Test loading, performance and accessibility.
6. Refine until it meets the visual direction.

Then move to the next complete section.

Alternative approaches:

- **Component-first:** Build reusable buttons, cards and navigation first. Useful for large design systems.
- **Page-first:** Finish one entire page before moving to the next. Useful for simple websites.
- **Vertical slice:** Finish one section across design, functionality, motion and responsiveness. My preferred approach for experimental websites.

**Why vertical slices?**

You discover architectural and visual problems early instead of discovering them after implementing the entire site.

### Stage 11 — Responsive adaptation

**Goal:** Make the experience work across screen sizes.

Three approaches:

| Approach                | Explanation                                                |
| ----------------------- | ---------------------------------------------------------- |
| Desktop-first           | Design the full desktop composition, then adapt            |
| Mobile-first            | Start with mobile constraints, expand upwards              |
| Multi-breakpoint design | Design distinct compositions for important viewport ranges |

For your type of website, I'd recommend multi-breakpoint design with early mobile testing.

Some desktop effects may need completely different mobile equivalents.

For example, a mouse-following image preview might become a tap-to-preview interaction.

**Why not leave mobile for the end?**

Because mobile constraints can change the architecture and interaction model, not just the CSS.

### Stage 12 — Testing and refinement

**Goal:** Ensure the website is not just visually impressive but production-ready.

Test:

- Visual consistency.
- Browser compatibility.
- Mobile interaction.
- Keyboard navigation.
- Reduced motion.
- Image and video optimisation.
- Font loading.
- Scroll performance.
- WebGL fallback.
- SEO and semantic structure.

Use [PageSpeed Insights](https://pagespeed.web.dev/) and [WAVE](https://wave.webaim.org/) as part of your testing toolkit.

---

## 3. Which stages can happen in parallel?

The sequence is not a rigid waterfall. Some tasks can overlap.

**Dependency and parallel-work map**

```
Research + content audit
        │
        ▼
Concept + experience thesis
        │
        ├──────────────────────┬──────────────────────┐
        ▼                      ▼                      ▼
Art direction           Information            Interaction prototypes
(visual references,     architecture           (motion studies,
imagery, typography)    (pages, content,       technical tests)
        │               narrative structure)          │
        └──────────┬───────────┘                      │
                   ▼                                  │
            Visual design                             │
   (wireframes, layouts, compositions)                │
                   └──────────────┬───────────────────┘
                                  ▼
                 Integrate and validate the design
                                  │
                                  ▼
             Architecture + vertical-slice development
                                  │
                                  ▼
          Expand, adapt responsively, test and refine
```

The important distinction:

- Some tasks are dependent on previous decisions.
- Some tasks can happen concurrently.
- Some tasks should be continuously revisited.

For example, performance isn't something you start considering after development. You consider it during asset selection, motion experiments and implementation.

---

## 4. Technology alternatives: what should you actually choose?

For a React/Next.js creative website, I would start with this decision table.

| Requirement         | First choice          | Alternative                      |
| ------------------- | --------------------- | -------------------------------- |
| Layout              | CSS Grid / Flexbox    | Absolute positioning             |
| Transitions         | CSS                   | GSAP                             |
| Complex animation   | GSAP                  | Native Web Animations API        |
| Scroll choreography | GSAP ScrollTrigger    | CSS scroll-driven animations     |
| Smooth scrolling    | Native scroll         | Lenis                            |
| 3D                  | Three.js              | React Three Fiber                |
| Image effects       | CSS masks and filters | WebGL shaders                    |
| State               | React state           | Zustand for complex shared state |
| Content             | Static data           | CMS                              |
| Routing             | Next.js App Router    | Other React routers              |

My bias: choose the least complicated technology that produces the desired visual result.

A CSS mask is preferable to a custom WebGL shader when both achieve the same outcome.

A native anchor link is preferable to an elaborate custom navigation system when both serve the same purpose.

---

## 5. What I would actually prioritise for your development workflow

**Recommended workflow**

I would divide the work into five major phases.

| Phase         | Focus                                     | Expected result               |
| ------------- | ----------------------------------------- | ----------------------------- |
| 1. Think      | Research, concept, narrative              | A clear creative direction    |
| 2. Design     | Art direction, layout, composition        | A visual blueprint            |
| 3. Experiment | Interaction, motion, technical tests      | Proven experience ideas       |
| 4. Build      | Architecture, components, vertical slices | Working website               |
| 5. Refine     | Responsive design, performance, QA        | Production-quality experience |

**One important rule:** Don't spend two weeks perfecting a design system before you have validated one actual page. Build a small but complete experience early. Let the real design inform which reusable components and tokens you genuinely need.

---

## 6. The decision-making rule to remember

Before implementing any feature, ask these five questions:

1. **Purpose:** Why does this feature exist?
2. **Experience:** What should the visitor see or feel?
3. **Design:** What visual treatment communicates that?
4. **Technology:** What is the simplest suitable way to implement it?
5. **Trade-off:** What does it cost in performance, accessibility and maintenance?

That is the difference between following a collection of animation tutorials and developing the ability to art-direct and engineer an original website.

**My strongest recommendation:** Make the vertical slice your central development philosophy. Every ambitious section should be designed, implemented, animated, tested and refined as one complete experience before you scale the same principles across the website.
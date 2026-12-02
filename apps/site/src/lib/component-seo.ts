export interface ComponentSeoEntry {
  /** Page <title> without " · VFX UI" suffix (35–50 chars; branded title <= 60 chars). */
  title: string;
  /** Meta description, social card summary, and JSON-LD description (135–160 chars). */
  description: string;
  /** Optional H1 override when the visible heading differs from title. */
  h1?: string;
  /** Optional subtitle override below H1 (defaults to description). */
  subtitle?: string;
  /** Curated related component IDs for bottom internal linking. */
  related: readonly string[];
}

export const componentSeo: Record<string, ComponentSeoEntry> = {
  // ── Heroes (24) ──────────────────────────────────────────────────────────────
  "hero-contour": {
    title: "Hero Contour — React Topographic SVG Hero",
    description:
      "Interactive React SVG hero section with seeded topographic contour lines and pointer relief. No WebGPU needed; install editable MIT source via shadcn CLI.",
    related: ["hero-eclipse", "hero-fluid", "hero-aurora-editorial", "terrain-ridge"],
  },
  "hero-eclipse": {
    title: "Hero Eclipse — React SVG Pointer Hero Section",
    description:
      "Animated React SVG hero section with an engraved astronomical dial and pointer-driven eclipse. No WebGPU required; copy editable MIT source for Next.js.",
    related: ["hero-contour", "hero-black-hole", "hero-globe", "footer-vinyl"],
  },
  "hero-fluid": {
    title: "Hero Fluid — WebGPU Liquid Gradient React Hero",
    description:
      "Drop-in React hero section with a WebGPU liquid gradient shader, WCAG AA contrast scrim, selectable DOM text, and fallback support. Editable MIT source.",
    related: ["fluid-gradient", "hero-fluid-minimal", "hero-mesh", "hero-chroma"],
  },
  "hero-black-hole": {
    title: "Hero Black Hole — React WebGPU Space Hero",
    description:
      "Ray-traced WebGPU black hole hero section for React and Next.js with a lensed starfield, selectable DOM copy, and static fallback. Free MIT source.",
    related: ["black-hole", "hero-black-hole-cinema", "hero-starfield", "hero-vortex"],
  },
  "hero-aurora": {
    title: "Hero Aurora — React WebGPU Aurora Hero Section",
    description:
      "Animated React hero section with full-bleed WebGPU aurora curtains, bottom-left headline layout, and accessible scrim contrast. Free MIT source code.",
    related: ["aurora", "hero-aurora-editorial", "hero-iridescent", "hero-chroma"],
  },
  "hero-fiber": {
    title: "Hero Fiber — React WebGPU Silk Fiber Hero",
    description:
      "Top-weighted React hero section with luminous WebGPU silk fibers, badge row, selectable DOM typography, and reduced-motion fallback. Editable MIT source.",
    related: ["fiber-flow", "hero-fiber-top", "hero-ribbon", "silk-veil"],
  },
  "hero-globe": {
    title: "Hero Globe — React WebGL 3D Dot-Matrix Globe",
    description:
      "Split React and Next.js hero section pairing editable copy with a rotating WebGL dot-matrix globe powered by cobe. Client-loaded with MIT source code.",
    related: ["hero-starfield-split", "hero-ribbon", "astra-field", "hero-contour"],
  },
  "hero-mesh": {
    title: "Hero Mesh — React WebGPU Mesh Gradient Hero",
    description:
      "Centered React hero section over an animated Voronoi WebGPU mesh gradient shader with four-stop palette controls and static fallback. Free MIT source.",
    related: ["mesh-gradient", "hero-mesh-bold", "hero-fluid", "hero-iridescent"],
  },
  "hero-iridescent": {
    title: "Hero Iridescent — Holographic React Hero",
    description:
      "Product-launch React hero section with a WebGPU holographic thin-film shader, left-aligned DOM copy, and reduced-motion support. Free MIT source code.",
    related: ["iridescent", "hero-fluid", "hero-aurora", "spectral-card"],
  },
  "hero-vortex": {
    title: "Hero Vortex — WebGPU Spiral Galaxy React Hero",
    description:
      "Centered React hero section above an animated WebGPU spiral galaxy shader with twinkling stars and a WCAG AA contrast scrim. Editable MIT source code.",
    related: ["vortex", "hero-vortex-centered", "hero-starfield", "hero-black-hole"],
  },
  "hero-ribbon": {
    title: "Hero Ribbon — React Split WebGPU Light Hero",
    description:
      "Split-layout React hero section with three Gaussian WebGPU light ribbons sweeping across a dot-matrix grid beside DOM copy. Editable MIT source code.",
    related: ["ribbon-field", "hero-ribbon-left", "hero-globe", "hero-fiber"],
  },
  "hero-particles": {
    title: "Hero Particles — React WebGPU Particle Hero",
    description:
      "Stacked React hero section featuring a badge row and headline over an animated WebGPU particle field with reduced-motion freeze. Free MIT source code.",
    related: ["particle-field", "hero-particles-badge", "hero-starfield", "dust-motes"],
  },
  "hero-starfield": {
    title: "Hero Starfield — React WebGPU Starfield Hero",
    description:
      "React landing hero with bottom-left copy over a twinkling WebGPU starfield shader, parallax depth layers, and static fallback. Editable MIT source.",
    related: ["starfield", "hero-starfield-split", "hero-black-hole", "star-tide"],
  },
  "hero-chroma": {
    title: "Hero Chroma — Pointer-Reactive WebGPU Hero",
    description:
      "Animated React hero section with a four-edge WebGPU color field that floods toward cursor sweeps, plus readable DOM typography. Free MIT source code.",
    related: ["chroma-flow", "hero-chroma-full", "hero-fluid", "hero-iridescent"],
  },
  "hero-aurora-editorial": {
    title: "Hero Aurora Editorial — Serif React Hero",
    description:
      "Editorial React hero section pairing a centered serif masthead and standfirst with animated WebGPU aurora curtains and dual CTAs. Free MIT source.",
    related: ["hero-aurora", "aurora", "hero-contour", "hero-fluid-minimal"],
  },
  "hero-starfield-split": {
    title: "Hero Starfield Split — SaaS React Hero UI",
    description:
      "Split SaaS React hero pairing left headline copy with frosted trust-badge chips over a twinkling WebGPU starfield background. Editable MIT source.",
    related: ["hero-starfield", "starfield", "hero-globe", "hero-particles-badge"],
  },
  "hero-vortex-centered": {
    title: "Hero Vortex Centered — React Galaxy Hero",
    description:
      "Centered React hero section framed at the eye of a slow WebGPU spiral galaxy with radial scrim legibility and static fallback. Free MIT source code.",
    related: ["hero-vortex", "vortex", "hero-fluid", "hero-black-hole-cinema"],
  },
  "hero-mesh-bold": {
    title: "Hero Mesh Bold — Display Poster React Hero",
    description:
      "Poster-style React hero section with an oversized uppercase headline over a high-contrast Voronoi WebGPU mesh gradient shader. Editable MIT source.",
    related: ["hero-mesh", "mesh-gradient", "hero-fluid-minimal", "hero-chroma-full"],
  },
  "hero-fiber-top": {
    title: "Hero Fiber Top — Top-Aligned React Hero UI",
    description:
      "Top-aligned React hero section keeping a crisp left masthead above luminous WebGPU silk fiber streams and a dark contrast scrim. Free MIT source code.",
    related: ["hero-fiber", "fiber-flow", "hero-ribbon-left", "silk-veil"],
  },
  "hero-chroma-full": {
    title: "Hero Chroma Full — Full-Bleed React Hero",
    description:
      "Full-bleed React hero section with bottom-left copy over a wide-bleed four-edge WebGPU liquid color shader and cursor sweep physics. Free MIT source.",
    related: ["hero-chroma", "chroma-flow", "hero-mesh-bold", "hero-fluid"],
  },
  "hero-black-hole-cinema": {
    title: "Hero Black Hole Cinema — Letterbox React Hero",
    description:
      "Widescreen letterboxed React hero framing a ray-traced WebGPU black hole accretion disk behind a centered title card and CTAs. Free MIT source code.",
    related: ["hero-black-hole", "black-hole", "hero-vortex-centered", "solar-corona"],
  },
  "hero-particles-badge": {
    title: "Hero Particles Badge — Badge Row React Hero",
    description:
      "Badge-first React hero section placing frosted pill chips above a centered headline and animated WebGPU particle field background. Free MIT source.",
    related: ["hero-particles", "particle-field", "hero-starfield-split", "hero-fluid"],
  },
  "hero-ribbon-left": {
    title: "Hero Ribbon Left — Split Rail React Hero UI",
    description:
      "Editorial React hero section with a vertical eyebrow rail beside left-aligned copy and three Gaussian WebGPU light ribbons. Editable MIT source code.",
    related: ["hero-ribbon", "ribbon-field", "hero-fiber-top", "hero-globe"],
  },
  "hero-fluid-minimal": {
    title: "Hero Fluid Minimal — Minimalist React Hero",
    description:
      "Minimalist React hero section with one headline, a single CTA, and an animated WebGPU liquid gradient background for fast launches. Free MIT source.",
    related: ["hero-fluid", "fluid-gradient", "hero-mesh-bold", "hero-contour"],
  },

  // ── Backgrounds (24) ─────────────────────────────────────────────────────────
  "black-hole": {
    title: "Black Hole — WebGPU Black Hole React Shader",
    description:
      "Ray-traced WebGPU black hole shader component for React and Next.js with a baked geodesic G-buffer, HDR bloom, and Doppler beaming. Free MIT source.",
    related: ["hero-black-hole", "hero-black-hole-cinema", "solar-corona", "vortex"],
  },
  "silk-veil": {
    title: "Silk Veil — React WebGPU Silk Fabric Shader",
    description:
      "Draped WebGPU silk fabric background for React with anisotropic sheen folds, fine weave grain, and pointer-reactive lighting. Editable MIT source code.",
    related: ["fiber-flow", "iridescent", "ink-bloom", "hero-fiber"],
  },
  "terrain-ridge": {
    title: "Terrain Ridge — React WebGPU Mountain Shader",
    description:
      "Animated React WebGPU background of ridged fBm mountain silhouettes scrolling in parallax haze under a low sun, with static fallback. Free MIT source.",
    related: ["hero-contour", "dust-motes", "caustics-field", "aurora"],
  },
  "fluid-gradient": {
    title: "Fluid Gradient — WebGPU Liquid Shader for React",
    description:
      "Animated WebGPU fluid gradient background for React and Next.js using domain-warped fBm noise and a customizable tri-color palette. Free MIT source.",
    related: ["hero-fluid", "hero-fluid-minimal", "mesh-gradient", "plasma-sheet"],
  },
  "wave-background": {
    title: "Wave Background — React WebGPU Wave Shader",
    description:
      "Full-bleed WebGPU wave background for React rendering three layered sine bands over a tri-color gradient with cursor slosh physics. Free MIT source.",
    related: ["fluid-gradient", "caustics-field", "star-tide", "hero-fluid"],
  },
  aurora: {
    title: "Aurora — React WebGPU Northern Lights Shader",
    description:
      "Animated WebGPU aurora background for React with fBm-perturbed light curtains, customizable bands, and reduced-motion freeze. Editable MIT source.",
    related: ["hero-aurora", "hero-aurora-editorial", "halo-rings", "iridescent"],
  },
  starfield: {
    title: "Starfield — React WebGPU Starfield Shader",
    description:
      "Fast single-pass WebGPU starfield background for React with twinkling hashed stars, three parallax depth layers, and static fallback. Free MIT source.",
    related: ["hero-starfield", "hero-starfield-split", "star-tide", "astra-field"],
  },
  "particle-field": {
    title: "Particle Field — React WebGPU Particles",
    description:
      "Procedural WebGPU particle background for React with depth-layered bokeh drift, breathing dots, and zero sprite-sheet assets. Editable MIT source.",
    related: ["hero-particles", "hero-particles-badge", "dust-motes", "ember-drift"],
  },
  "astra-field": {
    title: "Astra Field — WebGL 3D Spiral Starfield React",
    description:
      "Interactive WebGL 3D star spiral component for React with seeded point-sprite glow, orbit drag controls, and zero Three.js dependency. Free MIT source.",
    related: ["starfield", "vortex", "star-tide", "hero-globe"],
  },
  "radiant-dots": {
    title: "Radiant Dots — React WebGPU Radiance Shader",
    description:
      "Multi-pass WebGPU radiance cascades component for React using jump flood signed distance fields to illuminate orbital or grid dots. Free MIT source.",
    related: ["halo-rings", "particle-field", "light-prism", "magnetic-grid"],
  },
  "mesh-gradient": {
    title: "Mesh Gradient — WebGPU Voronoi Gradient React",
    description:
      "Animated WebGPU mesh gradient background for React driven by Voronoi color cells, four customizable color stops, and cursor drift. Free MIT source.",
    related: ["hero-mesh", "hero-mesh-bold", "fluid-gradient", "chroma-flow"],
  },
  iridescent: {
    title: "Iridescent — React WebGPU Holographic Shader",
    description:
      "Single-pass WebGPU holographic background for React simulating thin-film interference silk with live hue rotation and sheen tilt. Free MIT source.",
    related: ["hero-iridescent", "silk-veil", "plasma-sheet", "spectral-card"],
  },
  vortex: {
    title: "Vortex — React WebGPU Spiral Galaxy Shader",
    description:
      "Transparent WebGPU spiral galaxy shader for React with logarithmic dust arms, starlight speckles, and pointer-steered core glow. Free MIT source code.",
    related: ["hero-vortex", "hero-vortex-centered", "black-hole", "astra-field"],
  },
  "ribbon-field": {
    title: "Ribbon Field — React WebGPU Light Ribbons",
    description:
      "WGSL WebGPU background for React rendering three Gaussian light ribbons over a pixel-sharp dot-matrix grid with bloom and film grain. Free MIT source.",
    related: ["hero-ribbon", "hero-ribbon-left", "fiber-flow", "aurora"],
  },
  "fiber-flow": {
    title: "Fiber Flow — React WebGPU Silk Strand Shader",
    description:
      "Animated WebGPU fiber shader background for React with flowing luminous strands, domain-warped ridge noise, and optional pointer glow. Free MIT source.",
    related: ["hero-fiber", "hero-fiber-top", "silk-veil", "ribbon-field"],
  },
  "chroma-flow": {
    title: "Chroma Flow — React WebGPU Liquid Edge Shader",
    description:
      "Four-edge WebGPU liquid color background for React where palette edges flood inward in response to pointer velocity and sweep angle. Free MIT source.",
    related: ["hero-chroma", "hero-chroma-full", "fluid-gradient", "mesh-gradient"],
  },
  "ember-drift": {
    title: "Ember Drift — React WebGPU Fire Sparks Shader",
    description:
      "Dark WebGPU background for React animating glowing embers rising through fBm thermal heat shimmer with optional cursor wind deflection. Free MIT source.",
    related: ["particle-field", "dust-motes", "solar-corona", "plasma-sheet"],
  },
  "caustics-field": {
    title: "Caustics Field — React WebGPU Water Shader",
    description:
      "Animated WebGPU water caustics background for React combining three Voronoi light-net octaves with sunlit depth gradients and motes. Free MIT source.",
    related: ["wave-background", "silk-veil", "glass-lens", "fluid-gradient"],
  },
  "halo-rings": {
    title: "Halo Rings — React WebGPU Light Rings Shader",
    description:
      "Concentric WebGPU halo shader background for React with breathing light rings, prismatic RGB chromatic dispersion, and cursor drift. Free MIT source.",
    related: ["radiant-dots", "aurora", "light-prism", "solar-corona"],
  },
  "plasma-sheet": {
    title: "Plasma Sheet — React WebGPU Fluid Shader",
    description:
      "Vivid WebGPU plasma background for React chaining two fBm domain warps for folding color currents and glowing filament ridges. Editable MIT source.",
    related: ["fluid-gradient", "iridescent", "chroma-flow", "mesh-gradient"],
  },
  "star-tide": {
    title: "Star Tide — React WebGPU Star Wave Shader",
    description:
      "Celestial WebGPU background for React where twinkling hashed star grids ride luminous interference waves with cursor-stirred motion. Free MIT source.",
    related: ["starfield", "astra-field", "wave-background", "hero-starfield"],
  },
  "ink-bloom": {
    title: "Ink Bloom — React WebGPU Sumi-e Ink Shader",
    description:
      "Light-background WebGPU ink wash shader for React simulating sumi-e drops blooming and feathering across warm textured paper. Editable MIT source.",
    related: ["hero-contour", "silk-veil", "fluid-gradient", "light-prism"],
  },
  "solar-corona": {
    title: "Solar Corona — React WebGPU Sun Corona Shader",
    description:
      "WebGPU solar photosphere and corona shader for React with boiling granulation, radial streamers, polar plumes, and parallax stars. Free MIT source.",
    related: ["black-hole", "ember-drift", "halo-rings", "starfield"],
  },
  "dust-motes": {
    title: "Dust Motes — React WebGPU Light Beam Shader",
    description:
      "Atmospheric WebGPU background for React rendering floating dust motes through slanted volumetric Tyndall light shafts and soft drafts. Free MIT source.",
    related: ["particle-field", "ember-drift", "terrain-ridge", "aurora"],
  },

  // ── Glass (6) ────────────────────────────────────────────────────────────────
  "glass-card": {
    title: "Glass Card — WebGPU Glassmorphism React Card",
    description:
      "Ray-marched WebGPU glassmorphism card for React with optical refraction, beveled Fresnel edges, pointer tilt, and DOM children slot. Free MIT source.",
    related: ["glass-panel", "liquid-glass", "light-prism", "spectral-card"],
  },
  "light-prism": {
    title: "Light Prism — React WebGPU Glass Prism Shader",
    description:
      "Multi-pass WebGPU optical prism component for React with beveled solid glass, spectral dispersion, caustics, and interactive orbit. Free MIT source.",
    related: ["glass-card", "glass-lens", "liquid-glass", "halo-rings"],
  },
  "liquid-glass": {
    title: "Liquid Glass — React WebGPU Liquid Glass UI",
    description:
      "Interactive WebGPU liquid glass sculpture for React featuring a ray-marched molten annulus, travelling silhouette waves, and RGB split. Free MIT source.",
    related: ["glass-card", "glass-lens", "glass-panel", "light-prism"],
  },
  "glass-lens": {
    title: "Glass Lens — React WebGPU Optical Lens Shader",
    description:
      "3D WebGPU biconvex glass lens component for React with center magnification, edge inversion, spectral fringes, and pointer tilt. Free MIT source code.",
    related: ["glass-tile", "liquid-glass", "light-prism", "glass-card"],
  },
  "glass-panel": {
    title: "Glass Panel — React WebGPU Refraction Panel",
    description:
      "Wide ray-marched WebGPU glass container for React carrying real DOM children over beveled optical refraction and Fresnel edge glow. Free MIT source.",
    related: ["glass-card", "glass-tile", "liquid-glass", "pointer-glow"],
  },
  "glass-tile": {
    title: "Glass Tile — React WebGPU Glass Grid Effect",
    description:
      "Single-renderer WebGPU glass brick grid for React where a travelling biconvex lens refracts and bulges the hovered or focused tile. Free MIT source.",
    related: ["glass-lens", "glass-panel", "glass-card", "magnetic-grid"],
  },

  // ── Interactions (7) ─────────────────────────────────────────────────────────
  "spectral-card": {
    title: "Spectral Card — React Holographic Tilt Card",
    description:
      "DOM-only holographic React card component with 3D spatial tilt, iridescent pointer glare, and automatic reduced-motion stillness. Editable MIT source.",
    related: ["tilt-card", "spotlight-card", "glass-card", "iridescent"],
  },
  magnetic: {
    title: "Magnetic — React Magnetic Button Hover Effect",
    description:
      "Lightweight React magnetic wrapper giving buttons, links, or badges a smooth pointer pull while preserving native DOM semantics. Free MIT source.",
    related: ["elastic-hover", "magnetic-grid", "pointer-glow", "spotlight-card"],
  },
  "tilt-card": {
    title: "Tilt Card — React 3D Parallax Card Component",
    description:
      "Accessible 3D tilt card for React and Next.js with raised parallax content, specular pointer glare, keyboard focus support, and MIT source code.",
    related: ["spectral-card", "spotlight-card", "pointer-glow", "glass-card"],
  },
  "pointer-glow": {
    title: "Pointer Glow — React Cursor Light Container",
    description:
      "Interactive React layout wrapper that casts a soft cursor-tracking glow across dimmed surfaces and follows keyboard focus. No WebGPU; free MIT source.",
    related: ["spotlight-card", "tilt-card", "magnetic-grid", "spectral-card"],
  },
  "spotlight-card": {
    title: "Spotlight Card — React Cursor Spotlight Card",
    description:
      "Cursor spotlight reveal card for React and Next.js with a soft radial beam, keyboard focus expansion, and full reduced-motion readability. MIT source.",
    related: ["pointer-glow", "tilt-card", "spectral-card", "elastic-hover"],
  },
  "elastic-hover": {
    title: "Elastic Hover — React Spring Squash Wrapper",
    description:
      "Spring-physics hover and press wrapper for React buttons and links featuring elastic swell, squash feedback, and reduced-motion safety. MIT source.",
    related: ["magnetic", "tilt-card", "spotlight-card", "kinetic-text"],
  },
  "magnetic-grid": {
    title: "Magnetic Grid — Interactive Dot Lattice React",
    description:
      "Interactive React dot-matrix backdrop that attracts or repels lattice points around your cursor beneath clickable DOM content. Free MIT source code.",
    related: ["magnetic", "pointer-glow", "radiant-dots", "glass-tile"],
  },

  // ── Text (4) ─────────────────────────────────────────────────────────────────
  "kinetic-text": {
    title: "Kinetic Text — React Cursor Wave Typography",
    description:
      "Interactive kinetic typography component for React that lifts letters in a wave around the cursor with accessible screen-reader text. MIT source.",
    related: ["ripple-text", "chromatic-text", "spectrum-text", "elastic-hover"],
  },
  "chromatic-text": {
    title: "Chromatic Text — React RGB Fringe Text Effect",
    description:
      "Pointer-driven chromatic aberration text component for React splitting nearby glyphs into red and blue spectrum fringes. Editable MIT source.",
    related: ["spectrum-text", "kinetic-text", "ripple-text", "light-prism"],
  },
  "ripple-text": {
    title: "Ripple Text — Click-to-Ripple React Text UI",
    description:
      "Tactile React text animation sending a wave ripple across letters on click or tap while keeping one clean screen-reader label. Free MIT source code.",
    related: ["kinetic-text", "spectrum-text", "chromatic-text", "magnetic"],
  },
  "spectrum-text": {
    title: "Spectrum Text — Animated Gradient Text React",
    description:
      "Smooth animated gradient text component for React and Next.js with continuous spectral flow, pointer tilt, and selectable DOM text. Free MIT source.",
    related: ["chromatic-text", "kinetic-text", "ripple-text", "iridescent"],
  },

  // ── Footers (4) ──────────────────────────────────────────────────────────────
  "footer-vinyl": {
    title: "Footer Vinyl — Interactive React Footer UI",
    description:
      "Record-sleeve React footer component with a pointer-spun vinyl graphic, custom brand label, nav link groups, and reduced-motion safety. Free MIT source.",
    related: ["footer-tidal", "footer-fold", "footer-phosphor", "block-cta"],
  },
  "footer-tidal": {
    title: "Footer Tidal — Animated Line Wave React Footer",
    description:
      "Responsive React footer with animated copper wave lines behind an oversized SVG brand wordmark, link columns, and offscreen sleep. Free MIT source.",
    related: ["footer-vinyl", "footer-phosphor", "footer-fold", "block-cta"],
  },
  "footer-fold": {
    title: "Footer Fold — Hinged 3D Paper React Footer",
    description:
      "Architectural React footer turning your brand wordmark into hinged 3D paper panels that angle toward the cursor without WebGPU. Free MIT source code.",
    related: ["footer-vinyl", "footer-tidal", "footer-phosphor", "hero-contour"],
  },
  "footer-phosphor": {
    title: "Footer Phosphor — Particle React Footer UI",
    description:
      "Interactive canvas React footer rendering your brand name as glowing phosphor cells that disperse around the cursor and settle home. Free MIT source.",
    related: ["footer-tidal", "footer-vinyl", "footer-fold", "particle-field"],
  },

  // ── Blocks (24) ──────────────────────────────────────────────────────────────
  "block-nav": {
    title: "Block Nav — Responsive React Navigation Bar",
    description:
      "Accessible React navbar block with sticky scroll backdrop, desktop links, action buttons, and an Escape-closable mobile menu sheet. Free MIT source.",
    related: ["block-banner", "block-cta", "example-launch", "hero-fluid"],
  },
  "block-showcase": {
    title: "Block Showcase — React Product Demo Section",
    description:
      "Product showcase React section framing screenshots or video in a browser-chrome stage with gentle pointer tilt and CTA actions. Editable MIT source.",
    related: ["block-feature-tabs", "block-comparison", "block-gallery", "example-launch"],
  },
  "block-feature-grid": {
    title: "Block Feature Grid — React Bento Grid Section",
    description:
      "Responsive React bento feature grid pairing one highlighted showcase card with supporting cells, custom icons, and full link hit areas. Free MIT source.",
    related: ["block-feature-tabs", "block-showcase", "block-stats", "example-launch"],
  },
  "block-feature-tabs": {
    title: "Block Feature Tabs — Accessible React Tabs UI",
    description:
      "WAI-ARIA React feature tabs block syncing tab selection, copy, and product visuals with arrow-key navigation and touch scrolling. Free MIT source code.",
    related: ["block-feature-grid", "block-scroll-story", "block-showcase", "block-faq"],
  },
  "block-scroll-story": {
    title: "Block Scroll Story — Sticky React Scroll UI",
    description:
      "Sticky scroll storytelling block for React using IntersectionObserver to crossfade scenes as narrative steps enter view. Editable MIT source.",
    related: ["block-process-steps", "block-timeline", "block-feature-tabs", "example-launch"],
  },
  "block-process-steps": {
    title: "Block Process Steps — How-It-Works React UI",
    description:
      "How-it-works React block with numbered step badges, a scroll-drawn connector line, and responsive timeline layout on mobile screens. Free MIT source.",
    related: ["block-timeline", "block-milestones", "block-scroll-story", "example-studio"],
  },
  "block-integrations": {
    title: "Block Integrations — React Ecosystem Grid UI",
    description:
      "React integrations showcase displaying concentric tool orbit rings around your brand plus a responsive accessible link grid below. Free MIT source code.",
    related: ["block-logos", "block-feature-grid", "example-launch", "block-cta"],
  },
  "block-comparison": {
    title: "Block Comparison — Before/After Slider React",
    description:
      "Accessible before-and-after comparison slider for React built on a real range input supporting mouse drag, touch, and arrow keys. Free MIT source code.",
    related: ["block-showcase", "block-gallery", "example-studio", "block-feature-tabs"],
  },
  "block-testimonials": {
    title: "Block Testimonials — React Social Proof Grid",
    description:
      "React testimonials section combining one featured customer quote with supporting cards, clear demo markers, and light/dark theming. Free MIT source.",
    related: ["block-quote-wall", "block-logos", "block-stats", "block-pricing"],
  },
  "block-pricing": {
    title: "Block Pricing — React Pricing Table & Toggle",
    description:
      "Data-driven React pricing table block with a working monthly/annual billing toggle, savings pill, featured tier styling, and MIT source code.",
    related: ["block-faq", "block-cta", "block-testimonials", "example-launch"],
  },
  "block-faq": {
    title: "Block FAQ — Accessible React Accordion Block",
    description:
      "Accessible React FAQ accordion with smooth CSS grid-row transitions, aria-expanded disclosures, and Up/Down/Home/End keyboard traversal. MIT source.",
    related: ["block-pricing", "block-contact", "block-cta", "example-launch"],
  },
  "block-cta": {
    title: "Block CTA — React Call-to-Action Section",
    description:
      "Conversion-ready React CTA block with primary and secondary actions, concentric line artwork, and a slot for WebGPU or media layers. Free MIT source.",
    related: ["block-newsletter", "block-pricing", "footer-vinyl", "hero-fluid-minimal"],
  },
  "block-logos": {
    title: "Block Logos — React Customer Logo Wall Grid",
    description:
      "Responsive customer logo wall for React featuring a hairline grid of desaturated brand tiles that reveal color on hover or link focus. Free MIT source.",
    related: ["block-integrations", "block-testimonials", "block-stats", "example-launch"],
  },
  "block-stats": {
    title: "Block Stats — Animated Metrics Counter React",
    description:
      "SSR-safe React metrics band that animates numbers up from zero on scroll-in while preserving final figures for screen readers. Editable MIT source.",
    related: ["block-milestones", "block-feature-grid", "block-logos", "block-testimonials"],
  },
  "block-team": {
    title: "Block Team — Responsive React Team Grid UI",
    description:
      "Clean React team directory grid displaying member roles, profile links, and either custom avatar images or auto-generated initials. Free MIT source.",
    related: ["block-gallery", "block-timeline", "block-contact", "example-studio"],
  },
  "block-gallery": {
    title: "Block Gallery — React Portfolio Lightbox Grid",
    description:
      "Responsive React work gallery with hover elevation and an accessible focus-trapped lightbox dialog supporting arrow keys and Escape. Free MIT source.",
    related: ["block-showcase", "block-comparison", "block-team", "example-studio"],
  },
  "block-timeline": {
    title: "Block Timeline — Alternating React Timeline",
    description:
      "Company and product history timeline for React featuring a scroll-drawn center rail, alternating desktop cards, and mobile stacking. Free MIT source.",
    related: ["block-process-steps", "block-milestones", "block-scroll-story", "block-team"],
  },
  "block-newsletter": {
    title: "Block Newsletter — React Email Signup Form",
    description:
      "Working React newsletter form block with client-side email validation, accessible role=alert errors, confirmation state, and demo mode. MIT source.",
    related: ["block-cta", "block-contact", "block-banner", "footer-tidal"],
  },
  "block-contact": {
    title: "Block Contact — React Contact Form & Channels",
    description:
      "Two-column React contact section pairing direct email, phone, and office links with a validated, customizable form layout. Free editable MIT source.",
    related: ["block-newsletter", "block-faq", "block-team", "example-studio"],
  },
  "block-banner": {
    title: "Block Banner — React Announcement Banner",
    description:
      "Slim React announcement bar supporting sticky or inline placement, accent theming, action link, and Escape-dismissible persistence. Free MIT source.",
    related: ["block-nav", "block-cta", "block-newsletter", "example-launch"],
  },
  "block-milestones": {
    title: "Block Milestones — React Roadmap Strip UI",
    description:
      "Data-driven React roadmap strip highlighting completed stages in sequence on scroll, breathing active milestone, and mobile layout. Free MIT source.",
    related: ["block-timeline", "block-process-steps", "block-stats", "example-launch"],
  },
  "block-quote-wall": {
    title: "Block Quote Wall — React Testimonial Wall",
    description:
      "Flexible React quote wall rendering either a masonry testimonial grid or a keyboard-accessible single-quote rotator with hover pause. Free MIT source.",
    related: ["block-testimonials", "block-logos", "block-stats", "example-launch"],
  },
  "example-launch": {
    title: "Example Launch — Full SaaS Landing Page React",
    description:
      "Complete React SaaS launch page example composing ten VFX UI blocks — nav, showcase, bento grid, tabs, pricing, FAQ, and CTA. Editable MIT source.",
    related: ["example-studio", "block-nav", "block-showcase", "block-pricing"],
  },
  "example-studio": {
    title: "Example Studio — React Agency Landing Page",
    description:
      "Complete daylight React agency portfolio example combining process steps, showcase, before/after slider, services grid, and FAQ. Editable MIT source.",
    related: ["example-launch", "hero-contour", "block-comparison", "footer-vinyl"],
  },
};

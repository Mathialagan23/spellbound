export type PortfolioCategory = "Compositing" | "Rotoscopy" | "Match Moving" | "Paint/Prep";

export type PortfolioProject = {
  slug: string;
  title: string;
  year: number;
  client: string;
  services: string[];
  shotCount: string;
  tools: string[];
  summary: string;
  category: PortfolioCategory;
  image: string;
  breakdownImages: string[];
};

export type BlogPost = {
  slug: string;
  category: "VFX Breakdown" | "Studio News" | "Tech";
  title: string;
  date: string;
  excerpt: string;
  author: string;
  content: string[];
  image: string;
};

export type CareerRole = {
  title: string;
  level: string;
  location: string;
  tools: string[];
  responsibilities: string[];
  requiredSkills: string[];
  niceToHave: string[];
};

export type ServiceItem = {
  title: string;
  description: string;
  tools: string[];
  image: string;
};

export type TeamMember = {
  name: string;
  role: string;
  linkedIn: string;
  image: string;
};

export const stats = [
  { label: "International Movies", value: 150, suffix: "+" },
  { label: "Television Series", value: 80, suffix: "+" },
  { label: "Commercials", value: 50, suffix: "+" },
  { label: "Employees Globally", value: 200, suffix: "+" },
];

export const services: ServiceItem[] = [
  {
    title: "Rotoscopy",
    description:
      "High-definition roto mapped onto live action frames for seamless compositing delivery.",
    tools: ["SilhouetteFX", "Mocha Pro"],
    image: "/assets/services/rotoscopy.jpg",
  },
  {
    title: "Paint/Prep",
    description:
      "Frame-level cleanup, marker removal, and prep work for premium post pipelines.",
    tools: ["Nuke", "SilhouetteFX"],
    image: "/assets/services/paint-prep.jpg",
  },
  {
    title: "Compositing",
    description:
      "Integrating digital elements into live-action plates for final-pixel photoreal results.",
    tools: ["Nuke", "After Effects"],
    image: "/assets/services/compositing.jpg",
  },
  {
    title: "Match Moving",
    description:
      "Camera and object tracking for complex solves across feature and episodic shots.",
    tools: ["3DEqualizer", "SynthEyes"],
    image: "/assets/services/matchmove.jpg",
  },
  {
    title: "Rotomation",
    description:
      "Animated roto support for character and in-scene motion driven VFX requirements.",
    tools: ["Maya", "SilhouetteFX"],
    image: "/assets/services/rotomation.jpg",
  },
];

export const featuredFilms = [
  { title: "Once Upon a Time in Hollywood", image: "/assets/films/once-upon-a-time-in-hollywood.jpg" },
  { title: "Spider-Man: Far From Home", image: "/assets/films/spider-man-far-from-home.jpg" },
  { title: "Ant-Man and the Wasp", image: "/assets/films/ant-man-and-the-wasp.jpg" },
  { title: "Spider-Man: No Way Home", image: "/assets/films/spider-man-nwh.jpg" },
  { title: "Eternals", image: "/assets/films/eternals.jpg" },
  { title: "Captain Marvel", image: "/assets/films/captain-marvel.jpg" },
  { title: "Stranger Things", image: "/assets/films/stranger-things.jpg" },
  { title: "Hawkeye", image: "/assets/films/hawkeye.jpg" },
  { title: "Birds of Prey", image: "/assets/films/birds-of-prey.jpg" },
  { title: "Equalizer 2", image: "/assets/films/equalizer-2.jpg" },
  { title: "Mary Poppins Returns", image: "/assets/films/mary-poppins-returns.jpg" },
  { title: "Shang-Chi", image: "/assets/films/shang-chi.jpg" },
];

export const testimonials = [
  {
    quote:
      "Spellbound delivered frame-accurate roto and prep support at a pace that kept our editorial schedule intact.",
    author: "A. Menon",
    role: "Senior Producer, Orion Pictures",
  },
  {
    quote:
      "Their compositing handoffs were clean, predictable, and easy for our finishing team to integrate.",
    author: "L. Carter",
    role: "VFX Supervisor, Northline Studios",
  },
  {
    quote:
      "From security posture to delivery quality, Spellbound operated like a long-term partner from day one.",
    author: "N. Iyer",
    role: "Post Producer, StreamArc Originals",
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "spider-man-nwh",
    title: "Spider-Man: No Way Home",
    year: 2021,
    client: "Marvel Studios",
    services: ["Rotoscopy", "Compositing", "Paint/Prep"],
    shotCount: "180+ shots",
    tools: ["Nuke", "SilhouetteFX", "Mocha Pro"],
    summary:
      "Spellbound supported major action sequences with high-density roto, cleanup prep, and compositing support to preserve detail and continuity across fast editorial cuts.",
    category: "Compositing",
    image: "/assets/films/spider-man-nwh.jpg",
    breakdownImages: [
      "/assets/films/spider-man-far-from-home.jpg",
      "/assets/services/compositing.jpg",
      "/assets/services/paint-prep.jpg",
    ],
  },
  {
    slug: "eternals",
    title: "Eternals",
    year: 2021,
    client: "Marvel Studios",
    services: ["Rotoscopy", "Match Moving"],
    shotCount: "120+ shots",
    tools: ["3DEqualizer", "SilhouetteFX"],
    summary:
      "We delivered precision matte and tracking workflows for effects-heavy celestial sequences and environment expansion shots.",
    category: "Match Moving",
    image: "/assets/films/eternals.jpg",
    breakdownImages: [
      "/assets/services/matchmove.jpg",
      "/assets/services/rotoscopy.jpg",
      "/assets/films/captain-marvel.jpg",
    ],
  },
  {
    slug: "stranger-things",
    title: "Stranger Things",
    year: 2022,
    client: "Netflix",
    services: ["Paint/Prep", "Compositing"],
    shotCount: "95+ shots",
    tools: ["Nuke", "SilhouetteFX"],
    summary:
      "For creature and environment-driven episodes, Spellbound handled extensive prep cleanup and compositing support under episodic deadlines.",
    category: "Paint/Prep",
    image: "/assets/films/stranger-things.jpg",
    breakdownImages: [
      "/assets/services/paint-prep.jpg",
      "/assets/services/compositing.jpg",
      "/assets/films/hawkeye.jpg",
    ],
  },
  {
    slug: "hawkeye",
    title: "Hawkeye",
    year: 2021,
    client: "Marvel Studios",
    services: ["Rotoscopy", "Paint/Prep"],
    shotCount: "75+ shots",
    tools: ["SilhouetteFX", "Mocha Pro"],
    summary:
      "We supplied high-accuracy roto and prep pipelines for urban action scenes requiring clean integration and rapid turnarounds.",
    category: "Rotoscopy",
    image: "/assets/films/hawkeye.jpg",
    breakdownImages: [
      "/assets/services/rotoscopy.jpg",
      "/assets/services/paint-prep.jpg",
      "/assets/films/equalizer-2.jpg",
    ],
  },
  {
    slug: "birds-of-prey",
    title: "Birds of Prey",
    year: 2020,
    client: "Warner Bros.",
    services: ["Compositing", "Paint/Prep"],
    shotCount: "68+ shots",
    tools: ["Nuke", "After Effects"],
    summary:
      "Spellbound delivered compositing and prep work tuned for the film's stylized lighting and saturated production look.",
    category: "Compositing",
    image: "/assets/films/birds-of-prey.jpg",
    breakdownImages: [
      "/assets/services/compositing.jpg",
      "/assets/films/birds-of-prey.jpg",
      "/assets/films/mary-poppins-returns.jpg",
    ],
  },
  {
    slug: "equalizer-2",
    title: "Equalizer 2",
    year: 2018,
    client: "Sony Pictures",
    services: ["Match Moving", "Rotoscopy"],
    shotCount: "52+ shots",
    tools: ["3DEqualizer", "SilhouetteFX"],
    summary:
      "Our team executed matchmove and roto support for practical action sequences where stable track quality was mission-critical.",
    category: "Match Moving",
    image: "/assets/films/equalizer-2.jpg",
    breakdownImages: [
      "/assets/services/matchmove.jpg",
      "/assets/services/rotoscopy.jpg",
      "/assets/films/once-upon-a-time-in-hollywood.jpg",
    ],
  },
];

export const careerRoles: CareerRole[] = [
  {
    title: "Roto Artist",
    level: "Mid-level",
    location: "Chennai",
    tools: ["SilhouetteFX", "Mocha"],
    responsibilities: [
      "Create accurate mattes for characters, props, and environment layers.",
      "Maintain edge quality consistency across shot sequences.",
      "Collaborate with compositors to optimize roto handoffs.",
    ],
    requiredSkills: ["SilhouetteFX", "Mocha", "Roto fundamentals", "Shot continuity"],
    niceToHave: ["Python basics", "Stereo roto experience"],
  },
  {
    title: "Senior Roto Artist",
    level: "Senior",
    location: "Chennai / Remote",
    tools: ["SilhouetteFX", "Mocha", "Nuke"],
    responsibilities: [
      "Lead complex sequence allocations and mentor junior artists.",
      "Enforce quality benchmarks and delivery consistency.",
      "Coordinate with production for estimates and milestone planning.",
    ],
    requiredSkills: ["Advanced roto", "Sequence management", "Team mentoring"],
    niceToHave: ["Pipeline scripting", "Native stereo experience"],
  },
  {
    title: "Compositing TD",
    level: "Mid-level",
    location: "Chennai",
    tools: ["Nuke", "After Effects"],
    responsibilities: [
      "Composite multi-pass renders and plate elements with realism.",
      "Perform keying, relighting, and color integration.",
      "Work with supervisors to achieve final-pixel quality.",
    ],
    requiredSkills: ["Nuke", "Color pipeline", "AOV integration"],
    niceToHave: ["Deep compositing", "Stereo compositing"],
  },
  {
    title: "Matchmove Artist",
    level: "Mid-level",
    location: "Chennai",
    tools: ["3DEqualizer", "SynthEyes"],
    responsibilities: [
      "Solve camera and object tracks for difficult handheld shots.",
      "Provide clean exports for downstream departments.",
      "Validate solve precision against plate distortion.",
    ],
    requiredSkills: ["3DEqualizer", "Lens workflows", "Track cleanup"],
    niceToHave: ["Maya scene prep", "On-set survey interpretation"],
  },
  {
    title: "Paint / Prep Artist",
    level: "Mid-level",
    location: "Chennai",
    tools: ["Nuke", "SilhouetteFX"],
    responsibilities: [
      "Remove rigs, markers, and unwanted artifacts frame by frame.",
      "Prepare clean plates for compositing and CG integration.",
      "Maintain temporal consistency in painted sequences.",
    ],
    requiredSkills: ["Paint fundamentals", "Patch creation", "Nuke"],
    niceToHave: ["Beauty retouching", "Stereo prep"],
  },
  {
    title: "VFX Supervisor",
    level: "Senior",
    location: "Chennai",
    tools: ["Nuke", "ShotGrid", "Review tools"],
    responsibilities: [
      "Own shot quality, technical direction, and client communication.",
      "Drive reviews, notes, and final approvals with delivery teams.",
      "Collaborate with producers on schedule and risk management.",
    ],
    requiredSkills: ["Show leadership", "Client reviews", "Cross-team planning"],
    niceToHave: ["On-set supervision", "Pipeline architecture"],
  },
  {
    title: "Pipeline TD",
    level: "Mid-level",
    location: "Chennai",
    tools: ["Python", "Nuke", "ShotGrid API"],
    responsibilities: [
      "Build and maintain workflow tools for production teams.",
      "Automate repetitive processes and quality checks.",
      "Support artist tools and troubleshoot pipeline bottlenecks.",
    ],
    requiredSkills: ["Python", "Version control", "DCC integrations"],
    niceToHave: ["Cloud rendering", "Security compliance workflows"],
  },
];

export const teamMembers: TeamMember[] = [
  {
    name: "Riya Krishnan",
    role: "VFX Supervisor",
    linkedIn: "https://www.linkedin.com/company/spellbound-vfx/",
    image: "/assets/team/riya-krishnan.jpg",
  },
  {
    name: "Arjun Menon",
    role: "Head of Compositing",
    linkedIn: "https://www.linkedin.com/company/spellbound-vfx/",
    image: "/assets/team/arjun-menon.jpg",
  },
  {
    name: "Sahana Iyer",
    role: "Roto Lead",
    linkedIn: "https://www.linkedin.com/company/spellbound-vfx/",
    image: "/assets/team/sahana-iyer.jpg",
  },
  {
    name: "Karthik Raman",
    role: "Matchmove Supervisor",
    linkedIn: "https://www.linkedin.com/company/spellbound-vfx/",
    image: "/assets/team/karthik-raman.jpg",
  },
  {
    name: "Divya Nair",
    role: "Paint/Prep Lead",
    linkedIn: "https://www.linkedin.com/company/spellbound-vfx/",
    image: "/assets/team/divya-nair.jpg",
  },
  {
    name: "Vikram Das",
    role: "Pipeline TD",
    linkedIn: "https://www.linkedin.com/company/spellbound-vfx/",
    image: "/assets/team/vikram-das.jpg",
  },
];

export const cultureGallery = [
  { label: "Studio Floor", image: "/assets/culture/studio-floor.jpg" },
  { label: "Team at Work", image: "/assets/culture/team-at-work.jpg" },
  { label: "Events & Culture", image: "/assets/culture/events-culture.jpg" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "roto-approach-spider-man-nwh",
    category: "VFX Breakdown",
    title: "How we approached the roto work on Spider-Man: No Way Home",
    date: "2026-03-04",
    excerpt:
      "A closer look at sequence planning, edge stability, and comp-ready handoffs delivered for Marvel-scale shot volume.",
    author: "Spellbound Editorial Team",
    image: "/assets/films/spider-man-nwh.jpg",
    content: [
      "On Spider-Man: No Way Home, roto had to be both technically robust and editorially dependable. The shot complexity and pace demanded stable mattes across difficult motion, atmospheric elements, and layered composites.",
      "Our pipeline began with sequence-first planning. We grouped shots by motion behavior, edge complexity, and comp sensitivity so artists could maintain consistency over entire cut blocks rather than isolated tasks.",
      "By combining SilhouetteFX workflows, disciplined QC passes, and close compositor communication, we reduced downstream revisions and kept turnarounds predictable for delivery teams.",
    ],
  },
  {
    slug: "what-tpn-certification-means",
    category: "Studio News",
    title: "What TPN Certification means for our clients",
    date: "2026-02-12",
    excerpt:
      "TPN compliance is more than a badge. It is a daily operating framework for secure, trusted post-production.",
    author: "Operations & Security",
    image: "/assets/home/security.jpg",
    content: [
      "TPN certification validates that a studio meets industry-recognized controls for handling pre-release film and series content.",
      "For clients, this means confidence in facility controls, endpoint policies, access governance, and monitoring practices throughout the production lifecycle.",
      "At Spellbound, we integrate these controls directly into operational design so security and creative throughput can scale together.",
    ],
  },
  {
    slug: "nuke-techniques-for-stereo-vfx",
    category: "Tech",
    title: "Nuke compositing techniques we use for stereo VFX",
    date: "2026-01-18",
    excerpt:
      "Stereo shot delivery requires depth-aware consistency, disciplined templates, and sequence-level review rigor.",
    author: "Compositing Team",
    image: "/assets/services/compositing.jpg",
    content: [
      "Stereo compositing quality depends on maintaining parity between left and right eye imagery without introducing visual discomfort.",
      "Our Nuke workflows rely on standardized shot templates, depth continuity checks, and targeted review checkpoints to preserve stereo intent under schedule pressure.",
      "The outcome is stable, cinematic stereo output that supports narrative immersion while meeting studio delivery standards.",
    ],
  },
];

export const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/spellbound-vfx/" },
  { label: "Vimeo", href: "https://vimeo.com/" },
  { label: "Instagram", href: "https://www.instagram.com/" },
];

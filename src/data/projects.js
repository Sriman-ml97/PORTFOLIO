/**
 * Portfolio Data for SRIMAN B.
 * Editorial Creative Studio & Developer Portfolio
 * Central source for the portfolio's personal identity and links.
 */

export const PERSONAL_INFO = {
  name: "SRIMAN B.",
  role: "AI/ML Engineer · Creative Technologist",
  tagline: "IDEAS INTO EXPERIENCES.",
  supportingText: "AI/ML × FULL STACK × ROS 2 ROBOTICS × VISUAL STORYTELLING",
  location: "Coimbatore, Tamil Nadu, India",
  status: "Available for Work",
  phone: "8220988138",
  email: "sman771960@gmail.com",
  education: "B.Tech in AI & ML · Sri Shakthi Institute of Engineering and Technology (2027)",
  socials: {
    github: "https://github.com/Sriman-ml97",
    linkedin: "https://www.linkedin.com/in/sriman-b-493409373",
    instagram: "https://www.instagram.com/sri.man_offl?bqrl=MXRmdDNzM3VhdTdlaw==",
  },
  portrait: "/images/sriman-portrait.jpg",
  cinematographerImage: "/images/sriman-cinematographer.png",
  editorialPortrait: "/images/sriman-editorial.jpg",
  heroVideo: "/videos/showreel.mp4",
  heroPoster: "/images/hero-poster.jpg",
  bioPhilosophy: {
    kicker: "01 // PHILOSOPHY",
    heading: "CURIOUS BY NATURE. CREATIVE BY DESIGN.",
    subheading: "Bridging AI/ML engineering rigor with visual storytelling.",
    paragraphs: [
      "Final-year B.Tech Artificial Intelligence and Machine Learning student at Sri Shakthi Institute of Engineering and Technology, Coimbatore (Expected 2027), with hands-on project experience across AI agent safety, computer vision, 3D orbital visualization, and ROS 2 robotics simulation.",
      "Alongside engineering, I lead creative production as Media Team Lead at AI Avalon and deliver freelance web design, photography, videography, and video editing through Lumar Labs — turning complex ideas into tangible digital and visual experiences."
    ],
    disciplines: [
      { id: "01", name: "AI/ML & Computer Vision", detail: "Python, TensorFlow, Keras, OpenCV, Generative AI, AI Agents" },
      { id: "02", name: "Full-Stack Web Engineering", detail: "React.js, Next.js, TypeScript, FastAPI, PostgreSQL, Docker" },
      { id: "03", name: "Robotics & 3D Simulation", detail: "ROS 2, MVSIM, OpenAI API, CesiumJS 3D Visualization" },
      { id: "04", name: "Creative & Media Production", detail: "Lumar Labs Freelance · AI Avalon Media Team Lead" }
    ]
  }
};

export const PROJECTS = [
  {
    id: "action-guardrail",
    number: "01",
    title: "Action Guardrail",
    category: "AI Agents / Full Stack",
    year: "2026",
    description: "Runtime policy enforcement system that evaluates AI agent tool calls against YAML rules, supporting allow, block, and human-in-the-loop approval workflows with full audit logging.",
    tags: ["Python", "FastAPI", "React.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "SQLAlchemy", "Docker", "YAML"],
    metrics: "Allow / Block / HITL Approval · Audit Logging",
    image: "/images/projects/fullstack/workstation-code.jpg",
    imageType: "illustrative_concept",
    github: "https://github.com/Sriman-ml97",
    liveDemo: null,
    featured: true
  },
  {
    id: "orbital-ai",
    number: "02",
    title: "OrbitalAI",
    category: "Space Tech / 3D Visualization",
    year: "2025",
    description: "Space Situational Awareness platform featuring responsive React and Next.js frontend interfaces paired with CesiumJS-based 3D satellite visualization and orbital conjunction analysis.",
    tags: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "CesiumJS"],
    metrics: "3D Satellite Visualization · Orbital Conjunction Analysis",
    image: "/images/projects/ai-ml/orbital-ai.jpg",
    imageType: "personal_actual",
    github: "https://github.com/Sriman-ml97",
    liveDemo: null,
    featured: true
  },
  {
    id: "expenser-app",
    number: "03",
    title: "Expenser App",
    category: "Application / Workflow Design",
    year: "2025",
    description: "Personal expense management application built for organizing, tracking, and managing day-to-day personal expenses with structured workflows for clearer financial visibility.",
    tags: ["Expense Tracking", "Financial Workflows", "Personal Finance"],
    metrics: "Structured Expense Visibility · Personal Tracking",
    image: "/images/projects/fullstack/expenser-app.jpg",
    imageType: "illustrative_concept",
    github: "https://github.com/Sriman-ml97",
    liveDemo: null,
    featured: false
  }
];

export const ROBOTICS_PROJECT = {
  kicker: "02 // INNOVATION & AUTONOMY",
  title: "Guide Bot Simulation",
  tagline: "AI-Powered Robotics Simulation with ROS 2, MVSIM & OpenAI API.",
  overview: "Developed a simulated college guide robot using ROS 2, MVSIM, and Python-based control logic, integrating the OpenAI API for intelligent instruction processing and natural human-robot interaction.",
  image: "/images/projects/robotics/guide-robot-concept.jpg",
  imageType: "illustrative_concept",
  techStack: [
    { name: "ROS 2", role: "Robot Middleware, Nodes & Topic Communication" },
    { name: "MVSIM", role: "Multi-Vehicle Robotics Physics & World Simulation" },
    { name: "Python", role: "Robot Control Logic & Sensor Integration" },
    { name: "OpenAI API", role: "Intelligent Instruction Processing & Interaction" },
    { name: "uv", role: "Fast Python Environment & Dependency Management" }
  ],
  objectives: [
    {
      step: "01",
      title: "ROS 2 Control Architecture",
      detail: "Built modular Python-based ROS 2 control nodes to coordinate movement commands and sensor feedback inside the virtual campus."
    },
    {
      step: "02",
      title: "MVSIM Environment Simulation",
      detail: "Configured and tested autonomous guide robot navigation behaviors inside MVSIM multi-vehicle robotics simulation scenes."
    },
    {
      step: "03",
      title: "AI-Powered Instruction Processing",
      detail: "Integrated the OpenAI API to parse natural-language visitor queries into structured guidance actions and conversational responses."
    },
    {
      step: "04",
      title: "Reproducible Python Tooling",
      detail: "Managed robotics packages and Python dependencies cleanly using uv for fast, deterministic simulation workflows."
    }
  ],
  specs: [
    { label: "Middleware", val: "ROS 2" },
    { label: "Simulator", val: "MVSIM" },
    { label: "AI Integration", val: "OpenAI API" },
    { label: "Core Stack", val: "Python · uv" }
  ]
};

export const VISUAL_STORIES = [
  {
    id: "cinema-01",
    index: "01",
    title: "Tokyo Monoliths",
    category: "Cinematography",
    role: "Director of Photography · Colorist",
    specs: "Anamorphic 35mm Emulation · DaVinci Resolve",
    description: "A contemplative architectural study of brutalist concrete silhouettes contrasted against neon rain reflections.",
    thumbnail: "/images/photography/tokyo-architecture.jpg",
    imageType: "illustrative_concept",
    videoSrc: "/videos/showreel.mp4",
    duration: "02:45"
  },
  {
    id: "cinema-02",
    index: "02",
    title: "Shadows & Silicon",
    category: "Documentary Film",
    role: "Director · Lead Editor",
    specs: "4K UHD · Premiere Pro · Original Score",
    description: "An intimate short documentary tracing the parallel hands of traditional craftsmen and robotic arm technicians.",
    thumbnail: "/images/cinematography/camera-rig.jpg",
    imageType: "illustrative_concept",
    videoSrc: "/videos/showreel.mp4",
    duration: "04:12"
  },
  {
    id: "cinema-03",
    index: "03",
    title: "Fragments of Motion",
    category: "Video Editing",
    role: "Editor · Sound Designer",
    specs: "Kinetic Cut · Dynamic Sound Design",
    description: "High-cadence editorial commercial reel built on micro-second match cuts and physical camera whip pans.",
    thumbnail: "/images/cinematography/editing-suite.jpg",
    imageType: "illustrative_concept",
    videoSrc: "/videos/showreel.mp4",
    duration: "01:30"
  },
  {
    id: "cinema-04",
    index: "04",
    title: "Raw Horizon & Street Stills",
    category: "Photography & Editorial",
    role: "Photographer · Director",
    specs: "35mm Medium Format · Kodak Gold Tone",
    description: "Personal portraiture and cinematic road series examining transient moments, human gestures, and vintage automotive reflections.",
    thumbnail: "/images/sriman-editorial.jpg",
    imageType: "personal_actual",
    videoSrc: "/videos/showreel.mp4",
    duration: "Photo Essay"
  }
];

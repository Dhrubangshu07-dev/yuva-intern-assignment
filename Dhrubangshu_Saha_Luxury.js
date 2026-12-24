/**
 * Dhrubangshu Saha — Luxury Portfolio with GSAP Motion + Three.js WebGL Background
 * Motion follows ui-ux-pro-max motion.csv + ux-guidelines.csv patterns
 */

let gsap = null;
let ScrollTrigger = null;
let THREE = null;

// ========================================
// DATA
// ========================================

const SKILLS_DATA = [
  {
    domain: "Frontend",
    primary: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3"],
    secondary: ["Responsive Design", "Component Architecture", "State Management", "CSS Grid/Flexbox", "Web Animations API"]
  },
  {
    domain: "Backend",
    primary: ["Node.js", "REST APIs", "Express.js"],
    secondary: ["API Design", "Authentication", "Database Integration", "Server-side Rendering"]
  },
  {
    domain: "Languages & Core CS",
    primary: ["C++", "C", "Python", "JavaScript", "SQL"],
    secondary: ["Data Structures", "Algorithms", "System Design", "Memory Management", "Concurrency", "OOP"]
  },
  {
    domain: "Cyber Security",
    primary: ["Network Security", "Web Application Security"],
    secondary: ["Vulnerability Assessment", "Secure Coding Practices", "Cryptography Basics", "Threat Modeling"]
  },
  {
    domain: "Tools & Workflow",
    primary: ["Git", "GitHub", "VS Code", "npm/yarn"],
    secondary: ["CI/CD Basics", "Debugging", "Code Review", "Agile/Scrum", "Technical Documentation"]
  },
  {
    domain: "Data & Visualization",
    primary: ["GeoJSON", "Geospatial Visualization", "Chart.js"],
    secondary: ["Data Processing", "Interactive Maps", "Real-time Data Display", "D3.js Basics"]
  }
];

const EXPERIENCE_DATA = [
  {
    date: "Jul 2026 — Present",
    role: "Web Development Intern",
    org: "InAmigos Foundation",
    type: "Internship · Remote",
    bullets: [
      "Developed and maintained responsive, mobile-first interfaces using HTML, CSS, JavaScript and React.js",
      "Collaborated with cross-functional teams to design, develop, test and deploy website features",
      "Worked on debugging, code reviews, UI enhancements and usability improvements",
      "Used Git and GitHub for collaborative version-control workflows"
    ]
  },
  {
    date: "2025 — 2026",
    role: "Technical Learning & Workshops",
    org: "Thetechunique Academy · be10x · ICDMAI · Forage",
    type: "Workshops & Simulations",
    bullets: [
      "Cyber Security Workshop — Thetechunique Academy (2025)",
      "AI Tools and ChatGPT Workshop — be10x (2026)",
      "ICDMAI 2025 Pre-conference Workshop — Data Management, Analytics and Innovation",
      "Forage Job Simulations — Practical industry project simulations"
    ]
  }
];

const PROJECTS_DATA = [
  {
    id: "nagrik-setu",
    number: "01",
    name: "Nagrik Setu",
    tagline: "Civic technology portal with interactive geospatial mapping",
    description: "A civic technology web portal featuring interactive mapping, request-tracking workflows, and responsive user interfaces. Built with GeoJSON-based geospatial visualization and designed for accessibility across devices.",
    tags: ["React.js", "JavaScript", "GeoJSON", "REST APIs", "Git"],
    links: [
      { label: "View Source", href: "https://github.com/Dhrubangshu07-dev", primary: false },
      { label: "Live Demo", href: "#", primary: true }
    ],
    visualType: "map",
    color: "#00f5d4"
  },
  {
    id: "inamigos",
    number: "02",
    name: "InAmigos Platform",
    tagline: "AI-enabled web platform with scalable component architecture",
    description: "An AI-enabled web platform focused on user engagement and scalable component-based architecture. Features responsive interface components, frontend performance optimizations, and an AI assistant panel.",
    tags: ["React.js", "JavaScript", "Component Architecture", "Responsive Design", "AI Integration"],
    links: [
      { label: "View Source", href: "https://github.com/Dhrubangshu07-dev", primary: false },
      { label: "Live Demo", href: "#", primary: true }
    ],
    visualType: "network",
    color: "#b69cff"
  },
  {
    id: "food-delivery",
    number: "03",
    name: "Food Delivery Application",
    tagline: "Full-stack food ordering platform with real-time cart management",
    description: "A web application supporting complete order workflows, dynamic cart management, and real-time user interactions. Integrated with REST APIs for backend communication.",
    tags: ["React.js", "JavaScript", "REST APIs", "State Management", "Real-time Updates"],
    links: [
      { label: "View Source", href: "https://github.com/Dhrubangshu07-dev", primary: false },
      { label: "Live Demo", href: "#", primary: true }
    ],
    visualType: "flow",
    color: "#ffa45b"
  },
  {
    id: "fretwork",
    number: "04",
    name: "Fretwork & Chintown",
    tagline: "Algorithmic problem-solving in C and C++",
    description: "Algorithm-focused programming solutions using reusable modules, debugging workflows, and performance optimizations in C and C++. Covers data structures, graph algorithms, dynamic programming.",
    tags: ["C", "C++", "Data Structures", "Algorithms", "Optimization"],
    links: [
      { label: "View Source", href: "https://github.com/Dhrubangshu07-dev", primary: false },
      { label: "Live Demo", href: "#", primary: true }
    ],
    visualType: "code",
    color: "#ff805f"
  },
  {
    id: "medipulse",
    number: "05",
    name: "MediPulse",
    tagline: "Healthcare technology platform (details forthcoming)",
    description: "A healthcare-focused project entry. Verified implementation details and public project links will be added when available.",
    tags: ["React.js", "Node.js", "Healthcare Tech", "Data Privacy", "Responsive Design"],
    links: [
      { label: "View Source", href: "https://github.com/Dhrubangshu07-dev", primary: false },
      { label: "Live Demo", href: "#", primary: true }
    ],
    visualType: "pulse",
    color: "#78dfc1"
  }
];

const EDUCATION_DATA = [
  {
    period: "2024 — 2028",
    institution: "Adamas University",
    degree: "B.Tech in Computer Science and Engineering (Cyber Security)",
    score: "8.7",
    scoreLabel: "SGPA · 3rd Semester"
  },
  {
    period: "CBSE",
    institution: "Birla High School",
    degree: "Class XII — 77.4%  |  Class X — 88.8%",
    score: "",
    scoreLabel: "",
    schoolScores: [
      { value: "77.4%", label: "Class XII" },
      { value: "88.8%", label: "Class X" }
    ]
  }
];

// ========================================
// UTILITIES
// ========================================

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const prefersDarkScheme = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

// ========================================
// THEME MANAGEMENT
// ========================================

function initTheme() {
  const toggle = $("#theme-toggle");
  const sunIcon = $(".icon-sun", toggle);
  const moonIcon = $(".icon-moon", toggle);
  const html = document.documentElement;

  const saved = localStorage.getItem("portfolio-theme");
  const systemDark = prefersDarkScheme();
  const isDark = saved ? saved === "dark" : systemDark;

  function applyTheme(dark) {
    html.dataset.theme = dark ? "dark" : "light";
    toggle.setAttribute("aria-pressed", dark);
    toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    sunIcon.style.display = dark ? "block" : "none";
    moonIcon.style.display = dark ? "none" : "block";
    localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  }

  applyTheme(isDark);

  toggle.addEventListener("click", () => applyTheme(html.dataset.theme !== "dark"));
}

// ========================================
// MOBILE NAVIGATION
// ========================================

function initMobileNav() {
  const toggle = $("#menu-toggle");
  const drawer = $("#mobile-drawer");
  const overlay = $("#drawer-overlay");
  const menuIcon = $(".icon-menu", toggle);
  const closeIcon = $(".icon-close", toggle);
  const links = $$(".nav-link[data-section]", drawer);

  function open() {
    drawer.classList.add("open");
    overlay.classList.add("visible");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    menuIcon.style.display = "none";
    closeIcon.style.display = "block";
    document.body.style.overflow = "hidden";
    links[0]?.focus();
  }

  function close() {
    drawer.classList.remove("open");
    overlay.classList.remove("visible");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    menuIcon.style.display = "block";
    closeIcon.style.display = "none";
    document.body.style.overflow = "";
  }

  toggle.addEventListener("click", () => (drawer.classList.contains("open") ? close() : open()));
  overlay.addEventListener("click", close);
  links.forEach(link => link.addEventListener("click", close));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) close();
  });
}

// ========================================
// HEADER SCROLL STATE
// ========================================

function initHeaderScroll() {
  const header = $(".site-header");
  let ticking = false;

  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 20);
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
}

// ========================================
// ACTIVE NAV HIGHLIGHT (IntersectionObserver)
// ========================================

function initActiveNav() {
  const navLinks = $$(".nav-link[data-section]");
  const sections = $$("main section[id]");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const active = link.dataset.section === id;
          link.classList.toggle("active", active);
          link.setAttribute("aria-current", active ? "location" : null);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55%", threshold: 0 });

  sections.forEach(section => observer.observe(section));
}

// ========================================
// SMOOTH SCROLL ANCHORS
// ========================================

function initSmoothScroll() {
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute("href");
    if (href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();
    const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 72;
    const targetPos = target.getBoundingClientRect().top + window.scrollY - headerH - 24;

    window.scrollTo({ top: targetPos, behavior: "smooth" });
    history.pushState(null, "", href);
  });
}

// ========================================
// GSAP REVEAL ANIMATIONS (motion.csv patterns)
// ========================================

function initGSAPReveals() {
  if (prefersReducedMotion()) {
    $$(".reveal, .reveal-item, .reveal-stagger > *, .reveal-section, .skill-domain, .timeline-entry, .project-card, .education-card")
      .forEach(el => {
        el.classList.add("is-visible");
        el.style.opacity = 1;
        el.style.visibility = "visible";
      });
    return;
  }
  if (!gsap || !ScrollTrigger) return;

  // 1. Section headers — stagger fade up (motion.csv #5, #6)
  gsap.from(".section-header .section-marker, .section-header .section-title", {
    scrollTrigger: { trigger: ".section-header", start: "top 85%", once: true },
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.15
  });

  // 2. About section — left column then right column stagger (motion.csv #8)
  gsap.from(".about-copy", {
    scrollTrigger: { trigger: "#about", start: "top 80%", once: true },
    x: -20,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
  });
  gsap.from(".about-meta > *", {
    scrollTrigger: { trigger: "#about", start: "top 80%", once: true },
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.12
  });

  // 3. Skills domains — stagger grid (motion.csv #9)
  gsap.from(".skill-domain", {
    scrollTrigger: { trigger: "#skills", start: "top 82%", once: true },
    immediateRender: false,
    y: 24,
    opacity: 0,
    duration: 0.6,
    ease: "back.out(1.4)",
    stagger: { each: 0.1, from: "start", grid: "auto" }
  });

  // 4. Skill pills — subtle hover scale + stagger entrance
  gsap.from(".skill-pill", {
    scrollTrigger: { trigger: ".skills-domains", start: "top 85%", once: true },
    immediateRender: false,
    scale: 0.92,
    opacity: 0,
    duration: 0.4,
    ease: "power2.out",
    stagger: 0.03
  });

  // 5. Timeline entries — slide left with dot (motion.csv #5)
  gsap.from(".timeline-entry", {
    scrollTrigger: { trigger: "#experience", start: "top 80%", once: true },
    x: -30,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    stagger: 0.15
  });

  // 6. Project cards — stagger reveal with tilt hint (motion.csv #3, #8)
  gsap.from(".project-card", {
    scrollTrigger: { trigger: "#projects", start: "top 82%", once: true },
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out",
    stagger: 0.12
  });

  // 7. Education cards — stagger (motion.csv #8)
  gsap.from(".education-card", {
    scrollTrigger: { trigger: "#education", start: "top 85%", once: true },
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.1
  });

  // 8. Contact section — details then form (motion.csv #5)
  gsap.from(".contact-details", {
    scrollTrigger: { trigger: "#contact", start: "top 80%", once: true },
    x: -20,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
  });
  gsap.from(".contact-form > *", {
    scrollTrigger: { trigger: "#contact", start: "top 80%", once: true },
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.1
  });

  // 9. Footer — fade up
  gsap.from("footer", {
    scrollTrigger: { trigger: "footer", start: "top 90%", once: true },
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out"
  });

  // 10. Hero entrance animation (motion.csv #6 style — page load, not scroll)
  gsap.from(".hero-badge", {
    y: 16,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    delay: 0.1
  });
  gsap.from(".hero-greeting", {
    y: 16,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    delay: 0.25
  });
  gsap.from(".hero-name", {
    y: 30,
    opacity: 0,
    duration: 0.9,
    ease: "expo.out",
    delay: 0.4
  });
  gsap.from(".hero-title", {
    y: 20,
    opacity: 0,
    duration: 0.7,
    ease: "power2.out",
    delay: 0.55
  });
  gsap.from(".hero-location", {
    y: 16,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    delay: 0.7
  });
  gsap.from(".hero-actions .btn", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    ease: "power2.out",
    stagger: 0.12,
    delay: 0.85
  });
  gsap.from(".profile-frame", {
    y: 20,
    opacity: 0,
    scale: 0.95,
    duration: 1,
    ease: "power2.out",
    delay: 1.0
  });
  gsap.to(".profile-frame", {
    y: -10,
    duration: 3.8,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    delay: 1.8
  });

  ScrollTrigger.refresh();
}

// ========================================
// MAGNETIC BUTTONS (motion.csv #3)
// ========================================

function initMagneticButtons() {
  if (!gsap || prefersReducedMotion()) return;

  const magnets = $$(".magnetic");

  magnets.forEach(magnet => {
    let xTo = gsap.quickTo(magnet, "x", { duration: 1, ease: "elastic.out(1, 0.3)" });
    let yTo = gsap.quickTo(magnet, "y", { duration: 1, ease: "elastic.out(1, 0.3)" });

    magnet.addEventListener("pointerenter", () => {
      magnet.style.willChange = "transform";
    });

    magnet.addEventListener("pointermove", (e) => {
      const rect = magnet.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
      xTo(x);
      yTo(y);
    });

    magnet.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
      magnet.style.willChange = "auto";
    });
  });
}

// ========================================
// PROJECT CARD TILT + SPOTLIGHT (motion.csv #3)
// ========================================

function initProjectTilt() {
  if (!gsap || prefersReducedMotion()) return;

  const cards = $$(".project-card");

  cards.forEach(card => {
    const visual = card.querySelector(".project-visual");
    if (!visual) return;

    let bounds;
    let latestX = 0;
    let latestY = 0;
    let frame = 0;

    const rotateX = gsap.quickTo(visual, "rotationX", { duration: 0.72, ease: "power3.out" });
    const rotateY = gsap.quickTo(visual, "rotationY", { duration: 0.72, ease: "power3.out" });

    function applyPointer() {
      frame = 0;
      if (!bounds) return;
      const x = clamp((latestX - bounds.left) / bounds.width - 0.5, -0.5, 0.5);
      const y = clamp((latestY - bounds.top) / bounds.height - 0.5, -0.5, 0.5);
      rotateX(-y * 4);
      rotateY(x * 4);
      visual.style.setProperty("--spot-x", `${Math.round((x + 0.5) * 100)}%`);
      visual.style.setProperty("--spot-y", `${Math.round((y + 0.5) * 100)}%`);
    }

    card.addEventListener("pointerenter", (e) => {
      bounds = visual.getBoundingClientRect();
      latestX = e.clientX;
      latestY = e.clientY;
      if (!frame) frame = requestAnimationFrame(applyPointer);
    });

    card.addEventListener("pointermove", (e) => {
      latestX = e.clientX;
      latestY = e.clientY;
      if (!frame) frame = requestAnimationFrame(applyPointer);
    });

    card.addEventListener("pointerleave", () => {
      bounds = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      rotateX(0);
      rotateY(0);
      visual.style.setProperty("--spot-x", "50%");
      visual.style.setProperty("--spot-y", "50%");
    });
  });
}

// ========================================
// WEBGL BACKGROUND — Three.js Network Topology
// ========================================

let webGLScene = null;

async function initWebGLBackground() {
  const fallback = $("#webgl-fallback");
  if (prefersReducedMotion()) {
    if (fallback) fallback.style.display = "block";
    return;
  }
  if (!THREE) {
    if (fallback) fallback.style.display = "block";
    return;
  }

  try {
    const canvas = $("#webgl-canvas");
    if (!canvas) return;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06090f, 0.0008);

    // Camera
    const canvasWidth = canvas.clientWidth || window.innerWidth;
    const canvasHeight = canvas.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(50, canvasWidth / canvasHeight, 0.1, 200);
    camera.position.set(0, 0, 70);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvasWidth, canvasHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // ========================================
    // NODES — Dhrubangshu's Skill Graph
    // ========================================
    const nodeData = [
      // Core
      { id: "core", type: "core", size: 2.6, color: 0x00f5d4, angle: 0, radius: 0 },

      // Ring 1 — Domains
      { id: "frontend", type: "domain", size: 1.4, color: 0x00f5d4, angle: 0, radius: 22 },
      { id: "backend", type: "domain", size: 1.4, color: 0xb69cff, angle: 60, radius: 22 },
      { id: "languages", type: "domain", size: 1.4, color: 0xffa45b, angle: 120, radius: 22 },
      { id: "security", type: "domain", size: 1.4, color: 0xff805f, angle: 180, radius: 22 },
      { id: "tools", type: "domain", size: 1.4, color: 0x78dfc1, angle: 240, radius: 22 },
      { id: "data", type: "domain", size: 1.4, color: 0xffb800, angle: 300, radius: 22 },

      // Ring 2 — Skills
      { id: "react", type: "skill", size: 0.8, color: 0x61dafb, parent: "frontend", angle: 10, radius: 38 },
      { id: "js", type: "skill", size: 0.8, color: 0xf7df1e, parent: "frontend", angle: 50, radius: 38 },
      { id: "html", type: "skill", size: 0.8, color: 0xe34f26, parent: "frontend", angle: 90, radius: 38 },
      { id: "css", type: "skill", size: 0.8, color: 0x1572b6, parent: "frontend", angle: 130, radius: 38 },
      { id: "resp", type: "skill", size: 0.8, color: 0x00f5d4, parent: "frontend", angle: 170, radius: 38 },
      { id: "anim", type: "skill", size: 0.8, color: 0x00b89c, parent: "frontend", angle: 210, radius: 38 },
      { id: "nodejs", type: "skill", size: 0.8, color: 0x339933, parent: "backend", angle: 70, radius: 38 },
      { id: "express", type: "skill", size: 0.8, color: 0x000000, parent: "backend", angle: 110, radius: 38 },
      { id: "api", type: "skill", size: 0.8, color: 0xb69cff, parent: "backend", angle: 150, radius: 38 },
      { id: "auth", type: "skill", size: 0.8, color: 0x9b59b6, parent: "backend", angle: 190, radius: 38 },
      { id: "cpp", type: "skill", size: 0.8, color: 0x00599c, parent: "languages", angle: 130, radius: 38 },
      { id: "c", type: "skill", size: 0.8, color: 0xa8b9cc, parent: "languages", angle: 170, radius: 38 },
      { id: "python", type: "skill", size: 0.8, color: 0x3776ab, parent: "languages", angle: 210, radius: 38 },
      { id: "sql", type: "skill", size: 0.8, color: 0x4479a1, parent: "languages", angle: 250, radius: 38 },
      { id: "algo", type: "skill", size: 0.8, color: 0xffa45b, parent: "languages", angle: 290, radius: 38 },
      { id: "ds", type: "skill", size: 0.8, color: 0xff805f, parent: "languages", angle: 330, radius: 38 },
      { id: "netsec", type: "skill", size: 0.8, color: 0xff3d4a, parent: "security", angle: 190, radius: 38 },
      { id: "websec", type: "skill", size: 0.8, color: 0xff6b6b, parent: "security", angle: 230, radius: 38 },
      { id: "vuln", type: "skill", size: 0.8, color: 0xff805f, parent: "security", angle: 270, radius: 38 },
      { id: "crypto", type: "skill", size: 0.8, color: 0xffb800, parent: "security", angle: 310, radius: 38 },
      { id: "git", type: "skill", size: 0.8, color: 0xf05032, parent: "tools", angle: 250, radius: 38 },
      { id: "vscode", type: "skill", size: 0.8, color: 0x007acc, parent: "tools", angle: 290, radius: 38 },
      { id: "ci", type: "skill", size: 0.8, color: 0x78dfc1, parent: "tools", angle: 330, radius: 38 },
      { id: "geojson", type: "skill", size: 0.8, color: 0xffb800, parent: "data", angle: 310, radius: 38 },
      { id: "maps", type: "skill", size: 0.8, color: 0xffcc00, parent: "data", angle: 350, radius: 38 },
      { id: "charts", type: "skill", size: 0.8, color: 0xff9900, parent: "data", angle: 30, radius: 38 },

      // Ring 3 — Projects
      { id: "nagrik", type: "project", size: 1.0, color: 0x00f5d4, parent: "frontend", angle: 20, radius: 54 },
      { id: "inamigos", type: "project", size: 1.0, color: 0xb69cff, parent: "backend", angle: 80, radius: 54 },
      { id: "food", type: "project", size: 1.0, color: 0xffa45b, parent: "languages", angle: 140, radius: 54 },
      { id: "fretwork", type: "project", size: 1.0, color: 0xff805f, parent: "languages", angle: 200, radius: 54 },
      { id: "medi", type: "project", size: 1.0, color: 0x78dfc1, parent: "data", angle: 260, radius: 54 },
    ];

    // Calculate positions
    nodeData.forEach(node => {
      if (node.angle !== undefined && node.radius !== undefined) {
        const rad = (node.angle - 90) * Math.PI / 180;
        node.x = Math.cos(rad) * node.radius;
        node.y = Math.sin(rad) * node.radius;
        node.z = (Math.random() - 0.5) * 10;
      }
      node.floatPhase = Math.random() * Math.PI * 2;
    });

    // Node meshes
    const nodeMeshes = new Map();
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);

    nodeData.forEach(node => {
      const geometry = new THREE.IcosahedronGeometry(node.size, node.type === "core" ? 2 : 1);
      const material = new THREE.MeshPhysicalMaterial({
        color: node.color,
        metalness: node.type === "core" ? 0.6 : 0.3,
        roughness: 0.2,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        emissive: node.color,
        emissiveIntensity: node.type === "core" ? 0.4 : 0.15,
        transparent: true,
        opacity: node.type === "core" ? 1 : 0.85
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(node.x, node.y, node.z);
      mesh.userData = { ...node, baseScale: 1 };
      nodeMeshes.set(node.id, mesh);
      nodeGroup.add(mesh);
    });
    const nodeMeshList = [...nodeMeshes.values()];

    // Edges — lines connecting parent to children
    const edgeGroup = new THREE.Group();
    scene.add(edgeGroup);

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x00f5d4,
      transparent: true,
      opacity: 0.12
    });

    nodeData.forEach(node => {
      if (node.parent && nodeMeshes.has(node.parent)) {
        const parentMesh = nodeMeshes.get(node.parent);
        const points = [
          new THREE.Vector3(parentMesh.position.x, parentMesh.position.y, parentMesh.position.z),
          new THREE.Vector3(node.x, node.y, node.z)
        ];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const line = new THREE.Line(geometry, edgeMaterial.clone());
        edgeGroup.add(line);
        node.edge = line;
      }
    });

    // Ambient particles
    const particleCount = 600;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 15 + Math.random() * 70;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      sizes[i] = 0.2 + Math.random() * 0.8;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00f5d4,
      size: 0.6,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x00f5d4, 0.7);
    keyLight.position.set(30, 40, 50);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb69cff, 0.4);
    rimLight.position.set(-40, -20, 30);
    scene.add(rimLight);

    // Interaction
    const state = {
      mouse: new THREE.Vector2(),
      scrollProgress: 0,
      time: 0
    };

    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = 0.1;

    let hoveredMesh = null;

    function onPointerMove(e) {
      const rect = canvas.getBoundingClientRect();
      state.mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      state.mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerLeave() {
      state.mouse.set(-100, -100);
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);

    // Scroll progress
    function onScroll() {
      state.scrollProgress = clamp(window.scrollY / (document.documentElement.scrollHeight - window.innerHeight), 0, 1);
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    // Resize
    function onResize() {
      const width = canvas.clientWidth || window.innerWidth;
      const height = canvas.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
    window.addEventListener("resize", onResize);

    // Animation loop
    let lastTime = 0;
    let animationFrame = 0;

    function animate(time) {
      time *= 0.001;
      const dt = time - lastTime;
      lastTime = time;
      state.time = time;

      // Auto rotate
      nodeGroup.rotation.y += 0.0002 * (1 - state.scrollProgress * 0.4);
      nodeGroup.rotation.x += 0.00008 * Math.sin(time * 0.4);
      nodeGroup.position.y = Math.sin(time * 0.28) * 1.2;
      edgeGroup.rotation.copy(nodeGroup.rotation);
      edgeGroup.position.copy(nodeGroup.position);
      particles.rotation.y = -nodeGroup.rotation.y * 0.2;
      particles.position.y = Math.sin(time * 0.2 + 1) * 1.8;

      // Animate nodes
      nodeData.forEach(node => {
        const mesh = nodeMeshes.get(node.id);
        if (!mesh) return;

        // Breathing
        const breath = 1 + Math.sin(time * 1.2 + node.id.length) * 0.04;
        mesh.scale.setScalar(breath * mesh.userData.baseScale);
        mesh.position.z = node.z + Math.sin(time * 0.45 + node.floatPhase) * 1.1;

        // Core rotation
        if (node.type === "core") {
          mesh.rotation.y += dt * 0.12;
          mesh.rotation.x += dt * 0.06;
        }

        // Domain orbit
        if (node.type === "domain" && node.angle !== undefined) {
          const orbitSpeed = 0.12;
          const rad = ((node.angle + time * orbitSpeed * 50) - 90) * Math.PI / 180;
          mesh.position.x = Math.cos(rad) * node.radius;
          mesh.position.y = Math.sin(rad) * node.radius;
          if (node.edge) {
            const p = node.edge.geometry.attributes.position.array;
            p[0] = 0; p[1] = 0; p[2] = 0;
            p[3] = mesh.position.x; p[4] = mesh.position.y; p[5] = mesh.position.z;
            node.edge.geometry.attributes.position.needsUpdate = true;
          }
        }

        // Skill orbit around domain
        if (node.type === "skill" && node.parent) {
          const pMesh = nodeMeshes.get(node.parent);
          if (pMesh) {
            const orbitSpeed = 0.35;
            const rad = ((node.angle + time * orbitSpeed * 50) - 90) * Math.PI / 180;
            const r = 5.5;
            mesh.position.x = pMesh.position.x + Math.cos(rad) * r;
            mesh.position.y = pMesh.position.y + Math.sin(rad) * r;
            if (node.edge) {
              const p = node.edge.geometry.attributes.position.array;
              p[0] = pMesh.position.x; p[1] = pMesh.position.y; p[2] = pMesh.position.z;
              p[3] = mesh.position.x; p[4] = mesh.position.y; p[5] = mesh.position.z;
              node.edge.geometry.attributes.position.needsUpdate = true;
            }
          }
        }

        // Project orbit
        if (node.type === "project" && node.parent) {
          const pMesh = nodeMeshes.get(node.parent);
          if (pMesh) {
            const orbitSpeed = 0.22;
            const rad = ((node.angle + time * orbitSpeed * 50) - 90) * Math.PI / 180;
            const r = 8;
            mesh.position.x = pMesh.position.x + Math.cos(rad) * r;
            mesh.position.y = pMesh.position.y + Math.sin(rad) * r;
            const pulse = 1 + Math.sin(time * 2.5 + node.angle) * 0.08;
            mesh.scale.setScalar(pulse * mesh.userData.baseScale);
            if (node.edge) {
              const p = node.edge.geometry.attributes.position.array;
              p[0] = pMesh.position.x; p[1] = pMesh.position.y; p[2] = pMesh.position.z;
              p[3] = mesh.position.x; p[4] = mesh.position.y; p[5] = mesh.position.z;
              node.edge.geometry.attributes.position.needsUpdate = true;
            }
          }
        }
      });

      // Particle drift
      particles.rotation.y += dt * 0.015;
      particles.rotation.x += dt * 0.004;

      // Raycast hover
      raycaster.setFromCamera(state.mouse, camera);
      const intersects = raycaster.intersectObjects(nodeMeshList, false);

      if (hoveredMesh && hoveredMesh !== intersects[0]?.object) {
        hoveredMesh.material.emissiveIntensity = hoveredMesh.userData.type === "core" ? 0.4 : 0.15;
        hoveredMesh.scale.setScalar(hoveredMesh.userData.baseScale);
        hoveredMesh = null;
      }

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit !== hoveredMesh) {
          hoveredMesh = hit;
          hit.material.emissiveIntensity = 0.9;
          hit.userData.baseScale = hit.scale.x;
          hit.scale.setScalar(hit.userData.baseScale * 1.5);
        }
      }

      // Camera subtle mouse follow
      camera.position.x += (state.mouse.x * 2 - camera.position.x) * 0.015;
      camera.position.y += (-state.mouse.y * 2 - camera.position.y) * 0.015;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animationFrame = requestAnimationFrame(animate);
    }

    // Cleanup on page hide
    const cleanup = () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      nodeMeshes.forEach(m => { m.geometry.dispose(); m.material.dispose(); });
      edgeGroup.children.forEach(l => { l.geometry.dispose(); l.material.dispose(); });
    };

    canvas._cleanup = cleanup;

    animationFrame = requestAnimationFrame(animate);

    webGLScene = { scene, camera, renderer, nodeGroup, particles, cleanup };

    // Hide fallback SVG
    fallback.style.display = "none";

  } catch (error) {
    console.warn("WebGL background failed to initialize:", error);
    // Fallback remains visible
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      script.remove();
      reject(new Error(`Loading ${src} timed out`));
    }, 5000);

    script.src = src;
    script.async = true;
    script.onload = () => {
      window.clearTimeout(timeout);
      resolve();
    };
    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error(`Unable to load ${src}`));
    };
    document.head.appendChild(script);
  });
}

async function loadAnimationLibraries() {
  const results = await Promise.allSettled([
    (async () => {
      await loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/gsap.min.js");
      gsap = window.gsap;
      await loadScript("https://cdn.jsdelivr.net/npm/gsap@3.12.7/dist/ScrollTrigger.min.js");
      ScrollTrigger = window.ScrollTrigger;
      if (!gsap || !ScrollTrigger) throw new Error("GSAP or ScrollTrigger did not initialize");
      gsap.registerPlugin(ScrollTrigger);
    })(),
    import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js")
      .then(module => { THREE = module; })
  ]);

  if (results[0].status === "rejected") {
    console.warn("GSAP animations are unavailable; the page will use its CSS motion fallback.", results[0].reason);
  }
  if (results[1].status === "rejected") {
    console.warn("Three.js background is unavailable; the animated CSS background will remain visible.", results[1].reason);
  }
}

// ========================================
// RENDERERS
// ========================================

function renderSkills() {
  const container = $("#skills-domains");
  if (!container) return;

  container.innerHTML = SKILLS_DATA.map((domain, i) => `
    <div class="skill-domain" style="transition-delay: ${i * 80}ms">
      <div class="domain-header">
        <h3 class="domain-name">${domain.domain}</h3>
        <span class="domain-count">${domain.primary.length + domain.secondary.length} skills</span>
      </div>
      <div class="skill-cloud">
        ${domain.primary.map(skill => `
          <span class="skill-pill primary">
            <span class="proficiency" aria-hidden="true"></span>
            ${skill}
          </span>
        `).join("")}
        ${domain.secondary.map(skill => `
          <span class="skill-pill">${skill}</span>
        `).join("")}
      </div>
    </div>
  `).join("");
}

function renderExperience() {
  const container = $("#timeline");
  if (!container) return;

  container.innerHTML = EXPERIENCE_DATA.map((exp, i) => `
    <article class="timeline-entry" role="listitem" style="transition-delay: ${i * 120}ms">
      <time class="timeline-date" datetime="${exp.date}">${exp.date}</time>
      <h3 class="timeline-role">${exp.role}</h3>
      <p class="timeline-org">${exp.type}<span class="divider" aria-hidden="true"> · </span>${exp.org}</p>
      <ul class="timeline-bullets" role="list">
        ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join("")}
      </ul>
    </article>
  `).join("");
}

function renderProjects() {
  const container = $("#projects-grid");
  if (!container) return;

  container.innerHTML = PROJECTS_DATA.map((project, i) => `
    <article class="project-card ${i % 2 === 1 ? "reverse" : ""}" role="listitem" data-project="${project.id}">
      <div class="project-visual" data-visual-type="${project.visualType}">
        <canvas class="project-canvas" aria-hidden="true"></canvas>
        <div class="project-overlay" aria-hidden="true"></div>
        <div class="project-visual-fallback" aria-hidden="true">
          <svg width="60" height="60" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.5">
            ${getProjectIcon(project.visualType)}
          </svg>
        </div>
        <div class="project-tags" aria-label="Technologies used">
          ${project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join("")}
        </div>
      </div>
      <div class="project-info">
        <span class="project-number">${project.number}</span>
        <h3 class="project-name">${project.name}</h3>
        <p class="project-desc">${project.description}</p>
        <div class="project-links">
          ${project.links.map(link => `
            <a href="${link.href}" class="project-link ${link.primary ? "primary" : ""}" ${link.href === "#" ? "aria-disabled='true'" : "target='_blank' rel='noopener noreferrer'"}>
              ${link.label}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          `).join("")}
        </div>
      </div>
    </article>
  `).join("");
}

function renderEducation() {
  const container = $("#education-grid");
  if (!container) return;

  container.innerHTML = EDUCATION_DATA.map((edu, i) => `
    <article class="education-card" style="transition-delay: ${i * 100}ms">
      ${edu.period ? `<span class="edu-period">${edu.period}</span>` : ""}
      <h3 class="edu-institution">${edu.institution}</h3>
      <p class="edu-degree">${edu.degree}</p>
      ${edu.score ? `
        <div class="edu-score">
          <span class="edu-score-value">${edu.score}</span>
          <span class="edu-score-label">${edu.scoreLabel}</span>
        </div>
      ` : ""}
      ${edu.schoolScores ? `
        <div class="edu-school-scores">
          ${edu.schoolScores.map(s => `
            <div class="edu-school-score">
              <span class="edu-school-value">${s.value}</span>
              <span class="edu-school-label">${s.label}</span>
            </div>
          `).join("")}
        </div>
      ` : ""}
    </article>
  `).join("");
}

function getProjectIcon(type) {
  const icons = {
    map: `<circle cx="30" cy="30" r="20" opacity="0.3"/><circle cx="30" cy="30" r="12" opacity="0.5"/><path d="M30 10v8M30 42v8M10 30h8M42 30h8M17 17l6 6M37 37l6 6M17 43l6-6M37 23l6-6"/>`,
    network: `<circle cx="30" cy="30" r="18" opacity="0.3"/><circle cx="30" cy="30" r="10" opacity="0.5"/><g stroke-width="1.5"><line x1="30" y1="12" x2="30" y2="18"/><line x1="30" y1="42" x2="30" y2="48"/><line x1="12" y1="30" x2="18" y2="30"/><line x1="42" y1="30" x2="48" y2="30"/><line x1="18" y1="18" x2="24" y2="24"/><line x1="36" y1="36" x2="42" y2="42"/><line x1="18" y1="42" x2="24" y2="36"/><line x1="36" y1="24" x2="42" y2="18"/></g>`,
    flow: `<path d="M12 30 Q20 15 30 30 T48 30" fill="none" stroke-width="2"/><circle cx="30" cy="30" r="6" opacity="0.5"/>`,
    code: `<text x="30" y="22" text-anchor="middle" font-family="monospace" font-size="10" font-weight="600">{}</text><text x="30" y="38" text-anchor="middle" font-family="monospace" font-size="8">function()</text>`,
    pulse: `<circle cx="30" cy="30" r="20" opacity="0.2"/><circle cx="30" cy="30" r="14" opacity="0.4"/><circle cx="30" cy="30" r="8" opacity="0.6"/><circle cx="30" cy="30" r="4"/>`
  };
  return icons[type] || icons.map;
}

// ========================================
// CONTACT FORM
// ========================================

function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  const fields = {
    name: { el: $("#name"), validate: v => v.trim().length >= 2, msg: "Name must be at least 2 characters" },
    email: { el: $("#email"), validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: "Please enter a valid email address" },
    message: { el: $("#message"), validate: v => v.trim().length >= 10, msg: "Message must be at least 10 characters" }
  };

  function showError(field, message) {
    const { el } = fields[field];
    const errorEl = document.getElementById(`${field}-error`);
    el.classList.add("error");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("visible");
    }
  }

  function clearError(field) {
    const { el } = fields[field];
    const errorEl = document.getElementById(`${field}-error`);
    el.classList.remove("error");
    if (errorEl) {
      errorEl.textContent = "";
      errorEl.classList.remove("visible");
    }
  }

  Object.keys(fields).forEach(field => {
    const { el, validate, msg } = fields[field];
    el.addEventListener("blur", () => {
      if (!validate(el.value)) showError(field, msg);
      else clearError(field);
    });
    el.addEventListener("input", () => {
      if (el.classList.contains("error") && validate(el.value)) clearError(field);
    });
  });

  form.addEventListener("submit", (e) => {
    let hasError = false;
    Object.keys(fields).forEach(field => {
      const { el, validate, msg } = fields[field];
      if (!validate(el.value)) {
        showError(field, msg);
        hasError = true;
      }
    });
    if (hasError) {
      e.preventDefault();
      const firstError = form.querySelector(".error");
      firstError?.focus();
    }
  });
}

// ========================================
// BACK TO TOP
// ========================================

function initBackToTop() {
  const btn = $("#back-to-top");
  const progressRing = $(".progress-ring-value", btn);
  const ringLength = 150.8;

  function onScroll() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = clamp(scrollY / docHeight, 0, 1);

    btn.hidden = scrollY < 300;
    if (scrollY > 300) btn.classList.add("visible");
    else btn.classList.remove("visible");

    progressRing.style.strokeDashoffset = ringLength * (1 - progress);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ========================================
// INIT
// ========================================

document.addEventListener("DOMContentLoaded", async () => {
  // Core UI
  initTheme();
  initMobileNav();
  initHeaderScroll();
  initActiveNav();
  initSmoothScroll();
  initBackToTop();
  initContactForm();

  // Render content
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducation();

  await loadAnimationLibraries();

  // GSAP reveals (motion.csv patterns)
  initGSAPReveals();

  // Magnetic buttons (motion.csv #3)
  initMagneticButtons();

  // Project card tilt + spotlight (motion.csv #3)
  initProjectTilt();

  // WebGL background network topology
  await initWebGLBackground();

  // Handle page lifecycle
  window.addEventListener("pagehide", (e) => {
    if (e.persisted && webGLScene) {
      webGLScene.cleanup?.();
    }
  });

  window.addEventListener("pageshow", (e) => {
    if (e.persisted && !webGLScene) {
      initWebGLBackground();
    }
  });
});

// Handle prefers-reduced-motion change
window.matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", (e) => {
  if (e.matches && webGLScene) {
    webGLScene.cleanup?.();
    webGLScene = null;
    const fallback = $("#webgl-fallback");
    if (fallback) fallback.style.display = "block";
  } else if (!e.matches && !webGLScene) {
    initWebGLBackground();
  }
});
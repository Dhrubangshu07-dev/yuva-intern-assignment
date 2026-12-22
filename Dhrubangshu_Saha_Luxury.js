/**
 * Dhrubangshu Saha — Luxury Portfolio
 * Main JavaScript: Data, WebGL Network Topology, Interactions, Animations
 */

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
    description: "A civic technology web portal featuring interactive mapping, request-tracking workflows, and responsive user interfaces. Built with GeoJSON-based geospatial visualization and designed for accessibility across devices. Citizens can report civic issues, track resolution status, and visualize data on an interactive map.",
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
    description: "An AI-enabled web platform focused on user engagement and scalable component-based architecture. Features responsive interface components, frontend performance optimizations, and an AI assistant panel for enhanced user interaction.",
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
    description: "A web application supporting complete order workflows, dynamic cart management, and real-time user interactions. Integrated with REST APIs for backend communication and features responsive interfaces optimized for mobile and desktop.",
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
    description: "Algorithm-focused programming solutions using reusable modules, debugging workflows, and performance optimizations in C and C++. Covers data structures, graph algorithms, dynamic programming, and competitive programming patterns.",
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
    description: "A healthcare-focused project entry. Verified implementation details and public project links will be added when available. Designed for patient management, appointment scheduling, and medical record visualization.",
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
const lerp = (a, b, t) => a + (b - a) * t;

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

  // Read saved preference or system preference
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

  toggle.addEventListener("click", () => applyTheme(!html.dataset.theme === "dark"));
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

  toggle.addEventListener("click", () => {
    drawer.classList.contains("open") ? close() : open();
  });

  overlay.addEventListener("click", close);

  links.forEach(link => {
    link.addEventListener("click", close);
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) close();
  });
}

// ========================================
// HEADER SCROLL STATE
// ========================================

function initHeaderScroll() {
  const header = $(".site-header");
  let lastScroll = 0;
  let ticking = false;

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 20);
    lastScroll = scrollY;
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
// REVEAL ANIMATIONS (IntersectionObserver)
// ========================================

function initRevealAnimations() {
  if (prefersReducedMotion()) {
    $$(".reveal, .reveal-stagger > *, .section-header, .skill-domain, .timeline-entry, .project-card, .education-card")
      .forEach(el => { el.classList.add("visible"); el.style.opacity = 1; el.style.transform = "none"; });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10%", threshold: 0.1 });

  $$(".reveal, .section-header, .skill-domain, .timeline-entry, .project-card, .education-card").forEach(el => observer.observe(el));

  // Stagger containers
  $$(".reveal-stagger").forEach(container => {
    const itemObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          container.classList.add("visible");
          itemObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10%", threshold: 0.1 });
    itemObserver.observe(container);
  });
}

// ========================================
// BACK TO TOP BUTTON
// ========================================

function initBackToTop() {
  const btn = $("#back-to-top");
  const progressRing = $(".progress-ring-value", btn);
  const ringLength = 150.8; // 2 * PI * 23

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
// SKILLS RENDERING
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

  // Trigger reveal
  requestAnimationFrame(() => {
    $$(".skill-domain").forEach(el => el.classList.add("visible"));
  });
}

// ========================================
// EXPERIENCE RENDERING
// ========================================

function renderExperience() {
  const container = $("#timeline");
  if (!container) return;

  container.innerHTML = EXPERIENCE_DATA.map((exp, i) => `
    <article class="timeline-entry" role="listitem" style="transition-delay: ${i * 120}ms">
      <time class="timeline-date" datetime="${exp.date}">${exp.date}</time>
      <h3 class="timeline-role">${exp.role}</h3>
      <p class="timeline-org">${exp.org}</p>
      <ul class="timeline-bullets" role="list">
        ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join("")}
      </ul>
    </article>
  `).join("");

  requestAnimationFrame(() => {
    $$(".timeline-entry").forEach(el => el.classList.add("visible"));
  });
}

// ========================================
// PROJECT CANVAS VISUALIZATIONS
// ========================================

class ProjectVisual {
  constructor(canvas, type, color) {
    this.canvas = canvas;
    this.type = type;
    this.color = color;
    this.ctx = canvas.getContext("2d");
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.time = 0;
    this.running = false;
    this.rafId = null;
    this.resize();
    this.init();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.canvas.style.width = this.width + "px";
    this.canvas.style.height = this.height + "px";
    this.ctx.scale(this.dpr, this.dpr);
  }

  init() {
    this.particles = [];
    this.nodes = [];
    this.edges = [];

    switch (this.type) {
      case "map": this.initMap(); break;
      case "network": this.initNetwork(); break;
      case "flow": this.initFlow(); break;
      case "code": this.initCode(); break;
      case "pulse": this.initPulse(); break;
    }
  }

  initMap() {
    // Generate map-like nodes (clusters)
    for (let i = 0; i < 12; i++) {
      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        r: 3 + Math.random() * 4,
        baseR: 3 + Math.random() * 4,
        connections: [],
        cluster: Math.floor(Math.random() * 3)
      });
    }
    // Connect nearby nodes
    this.nodes.forEach((a, i) => {
      this.nodes.forEach((b, j) => {
        if (i !== j && Math.hypot(a.x - b.x, a.y - b.y) < 120 && Math.random() < 0.4) {
          a.connections.push(j);
        }
      });
    });
  }

  initNetwork() {
    // Force-directed style network
    for (let i = 0; i < 18; i++) {
      this.nodes.push({
        x: this.width * 0.2 + Math.random() * this.width * 0.6,
        y: this.height * 0.2 + Math.random() * this.height * 0.6,
        vx: 0, vy: 0,
        r: 2.5 + Math.random() * 3,
        baseR: 2.5 + Math.random() * 3
      });
    }
    // Create edges
    for (let i = 0; i < 25; i++) {
      const a = Math.floor(Math.random() * this.nodes.length);
      const b = Math.floor(Math.random() * this.nodes.length);
      if (a !== b) this.edges.push({ a, b });
    }
  }

  initFlow() {
    // Flowing particles
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: 1 + Math.random() * 2,
        opacity: 0.3 + Math.random() * 0.5,
        hue: Math.random() * 60 - 30 // variation around cyan
      });
    }
  }

  initCode() {
    // Code-like scrolling characters
    this.columns = Math.floor(this.width / 18);
    this.drops = [];
    for (let i = 0; i < this.columns; i++) {
      this.drops.push({
        x: i * 18 + 9,
        y: Math.random() * -this.height,
        speed: 0.3 + Math.random() * 0.6,
        chars: "{}[]();<>=+-*/&|^%$#@!".split(""),
        charIndex: Math.floor(Math.random() * 18)
      });
    }
  }

  initPulse() {
    // Pulsing rings
    this.rings = [];
    for (let i = 0; i < 5; i++) {
      this.rings.push({
        r: (i / 5) * Math.min(this.width, this.height) * 0.4,
        maxR: Math.min(this.width, this.height) * 0.5,
        opacity: 0.4 - i * 0.06,
        speed: 0.008 + i * 0.002
      });
    }
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.animate();
  }

  stop() {
    this.running = false;
    if (this.rafId) cancelAnimationFrame(this.rafId);
  }

  animate() {
    if (!this.running) return;
    this.time += 16;
    this.draw();
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  draw() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.ctx.strokeStyle = this.color;
    this.ctx.fillStyle = this.color;
    this.ctx.lineWidth = 1;
    this.ctx.lineCap = "round";

    switch (this.type) {
      case "map": this.drawMap(); break;
      case "network": this.drawNetwork(); break;
      case "flow": this.drawFlow(); break;
      case "code": this.drawCode(); break;
      case "pulse": this.drawPulse(); break;
    }
  }

  drawMap() {
    // Draw connections
    this.nodes.forEach((node, i) => {
      node.connections.forEach(j => {
        const target = this.nodes[j];
        if (target) {
          const dist = Math.hypot(node.x - target.x, node.y - target.y);
          const opacity = clamp(1 - dist / 150, 0.1, 0.5);
          this.ctx.globalAlpha = opacity;
          this.ctx.beginPath();
          this.ctx.moveTo(node.x, node.y);
          this.ctx.lineTo(target.x, target.y);
          this.ctx.stroke();
        }
      });
    });

    // Draw nodes
    this.nodes.forEach(node => {
      const pulse = 1 + Math.sin(this.time * 0.003 + node.x * 0.01) * 0.15;
      this.ctx.globalAlpha = 0.8;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.baseR * pulse, 0, Math.PI * 2);
      this.ctx.fill();

      // Outer glow ring
      this.ctx.globalAlpha = 0.15;
      this.ctx.lineWidth = 2;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.baseR * 3, 0, Math.PI * 2);
      this.ctx.stroke();
      this.ctx.lineWidth = 1;
    });
    this.ctx.globalAlpha = 1;
  }

  drawNetwork() {
    // Force simulation step
    const k = 0.01; // spring constant
    const repulsion = 8000;

    this.nodes.forEach(node => {
      node.vx = 0;
      node.vy = 0;
    });

    // Repulsion
    for (let i = 0; i < this.nodes.length; i++) {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const a = this.nodes[i];
        const b = this.nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy) || 1;
        const force = repulsion / (dist * dist);
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        a.vx += fx; a.vy += fy;
        b.vx -= fx; b.vy -= fy;
      }
    }

    // Attraction (edges)
    this.edges.forEach(edge => {
      const a = this.nodes[edge.a];
      const b = this.nodes[edge.b];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const force = k * (dist - 100);
      const fx = (dx / dist) * force;
      const fy = (dy / dist) * force;
      a.vx += fx; a.vy += fy;
      b.vx -= fx; b.vy -= fy;
    });

    // Apply velocity with damping
    this.nodes.forEach(node => {
      node.x += node.vx * 0.1;
      node.y += node.vy * 0.1;
      node.vx *= 0.9;
      node.vy *= 0.9;

      // Boundaries
      const margin = 40;
      node.x = clamp(node.x, margin, this.width - margin);
      node.y = clamp(node.y, margin, this.height - margin);
    });

    // Draw edges
    this.ctx.globalAlpha = 0.25;
    this.edges.forEach(edge => {
      const a = this.nodes[edge.a];
      const b = this.nodes[edge.b];
      this.ctx.beginPath();
      this.ctx.moveTo(a.x, a.y);
      this.ctx.lineTo(b.x, b.y);
      this.ctx.stroke();
    });

    // Draw nodes
    this.nodes.forEach((node, i) => {
      this.ctx.globalAlpha = 0.9;
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      this.ctx.fill();

      // Highlight on hover (would need mouse tracking)
      if (i === 0) { // center node slightly larger
        this.ctx.globalAlpha = 0.2;
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(node.x, node.y, node.r * 2.5, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.lineWidth = 1;
      }
    });
    this.ctx.globalAlpha = 1;
  }

  drawFlow() {
    this.particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around
      if (p.x < -10) p.x = this.width + 10;
      if (p.x > this.width + 10) p.x = -10;
      if (p.y < -10) p.y = this.height + 10;
      if (p.y > this.height + 10) p.y = -10;

      // Subtle flow field
      const angle = Math.sin(p.x * 0.01 + this.time * 0.001) + Math.cos(p.y * 0.01 - this.time * 0.001);
      p.vx += Math.cos(angle) * 0.005;
      p.vy += Math.sin(angle) * 0.005;
      p.vx *= 0.99;
      p.vy *= 0.99;

      this.ctx.globalAlpha = p.opacity;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.globalAlpha = 1;
  }

  drawCode() {
    this.ctx.font = "12px 'JetBrains Mono', monospace";
    this.ctx.textAlign = "center";
    this.ctx.textBaseline = "middle";

    this.drops.forEach(drop => {
      drop.y += drop.speed;

      if (drop.y > this.height + 20) {
        drop.y = Math.random() * -this.height;
        drop.speed = 0.3 + Math.random() * 0.6;
      }

      const charsToShow = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < charsToShow; i++) {
        const char = drop.chars[(drop.charIndex + i) % drop.chars.length];
        const alpha = 1 - i * 0.25;
        this.ctx.globalAlpha = alpha * 0.6;
        this.ctx.fillText(char, drop.x, drop.y - i * 16);
      }
      drop.charIndex = (drop.charIndex + 1) % drop.chars.length;
    });
    this.ctx.globalAlpha = 1;
  }

  drawPulse() {
    const cx = this.width / 2;
    const cy = this.height / 2;

    this.rings.forEach((ring, i) => {
      ring.r += ring.speed;
      if (ring.r > ring.maxR) {
        ring.r = ring.maxR * 0.2;
        ring.opacity = 0.4 - i * 0.06;
      }
      ring.opacity *= 0.995;

      this.ctx.globalAlpha = clamp(ring.opacity, 0, 0.5);
      this.ctx.lineWidth = 1.5;
      this.ctx.beginPath();
      this.ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
      this.ctx.stroke();
    });

    // Center core
    this.ctx.globalAlpha = 0.6;
    this.ctx.beginPath();
    this.ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.globalAlpha = 1;
    this.ctx.lineWidth = 1;
  }
}

// ========================================
// PROJECTS RENDERING
// ========================================

const projectVisuals = new Map();

function renderProjects() {
  const container = $("#projects-grid");
  if (!container) return;

  container.innerHTML = PROJECTS_DATA.map((project, i) => `
    <article class="project-card ${i % 2 === 1 ? "reverse" : ""}" role="listitem" data-project="${project.id}" style="transition-delay: ${i * 100}ms">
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

  // Initialize project visuals
  requestAnimationFrame(() => {
    $$(".project-card").forEach((card, i) => {
      card.classList.add("visible");
      const canvas = $(".project-canvas", card);
      const type = card.querySelector(".project-visual").dataset.visualType;
      const project = PROJECTS_DATA[i];
      const visual = new ProjectVisual(canvas, type, project.color);
      projectVisuals.set(card, visual);

      // Start animation on hover
      card.addEventListener("mouseenter", () => visual.start());
      card.addEventListener("mouseleave", () => visual.stop());

      // Handle resize
      const ro = new ResizeObserver(() => visual.resize());
      ro.observe(card.querySelector(".project-visual"));
      card._resizeObserver = ro;
    });
  });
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
// EDUCATION RENDERING
// ========================================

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

  requestAnimationFrame(() => {
    $$(".education-card").forEach(el => el.classList.add("visible"));
  });
}

// ========================================
// HERO WEBGL NETWORK TOPOLOGY
// ========================================

let heroScene = null;

async function initHeroWebGL() {
  if (prefersReducedMotion()) return;

  try {
    const THREE = await import("three");
    const canvas = $("#hero-canvas");
    if (!canvas) return;

    const container = canvas.parentElement;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x06090f, 0.0015);

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 200);
    camera.position.set(0, 0, 60);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    // ========================================
    // NODES DATA — Dhrubangshu's Skill Graph
    // ========================================
    const nodeData = [
      // Core
      { id: "core", label: "DS", x: 0, y: 0, z: 0, type: "core", size: 2.2, color: 0x00f5d4 },

      // Domains (ring 1)
      { id: "frontend", label: "Frontend", x: 0, y: 0, z: 0, type: "domain", size: 1.3, color: 0x00f5d4, angle: 0, radius: 18 },
      { id: "backend", label: "Backend", x: 0, y: 0, z: 0, type: "domain", size: 1.3, color: 0xb69cff, angle: 60, radius: 18 },
      { id: "languages", label: "Languages", x: 0, y: 0, z: 0, type: "domain", size: 1.3, color: 0xffa45b, angle: 120, radius: 18 },
      { id: "security", label: "Cyber Sec", x: 0, y: 0, z: 0, type: "domain", size: 1.3, color: 0xff805f, angle: 180, radius: 18 },
      { id: "tools", label: "Tools", x: 0, y: 0, z: 0, type: "domain", size: 1.3, color: 0x78dfc1, angle: 240, radius: 18 },
      { id: "data", label: "Data & Viz", x: 0, y: 0, z: 0, type: "domain", size: 1.3, color: 0xffb800, angle: 300, radius: 18 },

      // Skills (ring 2) - Frontend
      { id: "react", label: "React.js", type: "skill", size: 0.7, color: 0x61dafb, parent: "frontend", angle: 10, radius: 32 },
      { id: "js", label: "JavaScript", type: "skill", size: 0.7, color: 0xf7df1e, parent: "frontend", angle: 50, radius: 32 },
      { id: "html", label: "HTML5", type: "skill", size: 0.7, color: 0xe34f26, parent: "frontend", angle: 90, radius: 32 },
      { id: "css", label: "CSS3", type: "skill", size: 0.7, color: 0x1572b6, parent: "frontend", angle: 130, radius: 32 },
      { id: "resp", label: "Responsive", type: "skill", size: 0.7, color: 0x00f5d4, parent: "frontend", angle: 170, radius: 32 },
      { id: "anim", label: "Animations", type: "skill", size: 0.7, color: 0x00b89c, parent: "frontend", angle: 210, radius: 32 },

      // Backend
      { id: "node", label: "Node.js", type: "skill", size: 0.7, color: 0x339933, parent: "backend", angle: 60, radius: 32 },
      { id: "express", label: "Express", type: "skill", size: 0.7, color: 0x000000, parent: "backend", angle: 100, radius: 32 },
      { id: "api", label: "REST APIs", type: "skill", size: 0.7, color: 0xb69cff, parent: "backend", angle: 140, radius: 32 },
      { id: "auth", label: "Auth", type: "skill", size: 0.7, color: 0x9b59b6, parent: "backend", angle: 180, radius: 32 },

      // Languages
      { id: "cpp", label: "C++", type: "skill", size: 0.7, color: 0x00599c, parent: "languages", angle: 120, radius: 32 },
      { id: "c", label: "C", type: "skill", size: 0.7, color: 0xa8b9cc, parent: "languages", angle: 160, radius: 32 },
      { id: "python", label: "Python", type: "skill", size: 0.7, color: 0x3776ab, parent: "languages", angle: 200, radius: 32 },
      { id: "sql", label: "SQL", type: "skill", size: 0.7, color: 0x4479a1, parent: "languages", angle: 240, radius: 32 },
      { id: "algo", label: "Algorithms", type: "skill", size: 0.7, color: 0xffa45b, parent: "languages", angle: 280, radius: 32 },
      { id: "ds", label: "Data Struct", type: "skill", size: 0.7, color: 0xff805f, parent: "languages", angle: 320, radius: 32 },

      // Security
      { id: "netsec", label: "Net Security", type: "skill", size: 0.7, color: 0xff3d4a, parent: "security", angle: 180, radius: 32 },
      { id: "websec", label: "Web App Sec", type: "skill", size: 0.7, color: 0xff6b6b, parent: "security", angle: 220, radius: 32 },
      { id: "vuln", label: "Vuln Assessment", type: "skill", size: 0.7, color: 0xff805f, parent: "security", angle: 260, radius: 32 },
      { id: "crypto", label: "Cryptography", type: "skill", size: 0.7, color: 0xffb800, parent: "security", angle: 300, radius: 32 },

      // Tools
      { id: "git", label: "Git/GitHub", type: "skill", size: 0.7, color: 0xf05032, parent: "tools", angle: 240, radius: 32 },
      { id: "vscode", label: "VS Code", type: "skill", size: 0.7, color: 0x007acc, parent: "tools", angle: 280, radius: 32 },
      { id: "ci", label: "CI/CD", type: "skill", size: 0.7, color: 0x78dfc1, parent: "tools", angle: 320, radius: 32 },

      // Data
      { id: "geojson", label: "GeoJSON", type: "skill", size: 0.7, color: 0xffb800, parent: "data", angle: 300, radius: 32 },
      { id: "maps", label: "Interactive Maps", type: "skill", size: 0.7, color: 0xffcc00, parent: "data", angle: 340, radius: 32 },
      { id: "charts", label: "Chart.js", type: "skill", size: 0.7, color: 0xff9900, parent: "data", angle: 20, radius: 32 },

      // Projects (ring 3)
      { id: "nagrik", label: "Nagrik Setu", type: "project", size: 0.9, color: 0x00f5d4, parent: "frontend", angle: 30, radius: 48 },
      { id: "inamigos", label: "InAmigos", type: "project", size: 0.9, color: 0xb69cff, parent: "backend", angle: 90, radius: 48 },
      { id: "food", label: "Food Delivery", type: "project", size: 0.9, color: 0xffa45b, parent: "languages", angle: 150, radius: 48 },
      { id: "fretwork", label: "Fretwork", type: "project", size: 0.9, color: 0xff805f, parent: "languages", angle: 210, radius: 48 },
      { id: "medi", label: "MediPulse", type: "project", size: 0.9, color: 0x78dfc1, parent: "data", angle: 270, radius: 48 },
    ];

    // Calculate positions
    nodeData.forEach(node => {
      if (node.angle !== undefined && node.radius !== undefined) {
        const rad = (node.angle - 90) * Math.PI / 180;
        node.x = Math.cos(rad) * node.radius;
        node.y = Math.sin(rad) * node.radius;
        node.z = (Math.random() - 0.5) * 8;
      }
    });

    // Create node meshes
    const nodeMeshes = new Map();
    const nodeGroup = new THREE.Group();
    scene.add(nodeGroup);

    nodeData.forEach(node => {
      const geometry = new THREE.IcosahedronGeometry(node.size, node.type === "core" ? 2 : 1);
      const material = new THREE.MeshPhysicalMaterial({
        color: node.color,
        metalness: node.type === "core" ? 0.6 : 0.3,
        roughness: node.type === "core" ? 0.15 : 0.25,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        emissive: node.color,
        emissiveIntensity: node.type === "core" ? 0.3 : 0.15,
        transparent: true,
        opacity: node.type === "core" ? 1 : 0.9
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(node.x, node.y, node.z);
      mesh.userData = { ...node, baseScale: 1 };
      nodeMeshes.set(node.id, mesh);
      nodeGroup.add(mesh);
    });

    // Create edges (lines connecting parent-child)
    const edgeGroup = new THREE.Group();
    scene.add(edgeGroup);

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x00f5d4,
      transparent: true,
      opacity: 0.15,
      linewidth: 1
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
    const particleCount = 800;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleSizes = new Float32Array(particleCount);
    const particleAlphas = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const radius = 20 + Math.random() * 60;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      particlePositions[i * 3 + 2] = radius * Math.cos(phi);
      particleSizes[i] = 0.3 + Math.random() * 0.7;
      particleAlphas[i] = 0.1 + Math.random() * 0.3;
    }

    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute("size", new THREE.BufferAttribute(particleSizes, 1));
    particleGeometry.setAttribute("alpha", new THREE.BufferAttribute(particleAlphas, 1));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x00f5d4,
      size: 1,
      transparent: true,
      opacity: 0.6,
      vertexColors: false,
      sizeAttenuation: true,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x00f5d4, 0.8);
    keyLight.position.set(30, 40, 50);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xb69cff, 0.5);
    rimLight.position.set(-40, -20, 30);
    scene.add(rimLight);

    // Interaction state
    const state = {
      mouse: new THREE.Vector2(),
      targetRotation: new THREE.Euler(0, 0, 0),
      currentRotation: new THREE.Euler(0, 0, 0),
      focusNode: null,
      hoverNode: null,
      time: 0,
      scrollProgress: 0,
      sectionFocus: "hero"
    };

    // Raycaster for hover
    const raycaster = new THREE.Raycaster();
    raycaster.params.Points.threshold = 0.1;

    function onPointerMove(event) {
      const rect = canvas.getBoundingClientRect();
      state.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      state.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    function onPointerLeave() {
      state.mouse.set(-100, -100);
      state.hoverNode = null;
    }

    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    // Section focus tracking
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          state.sectionFocus = entry.target.id;
        }
      });
    }, { rootMargin: "-40% 0px -50%", threshold: 0 });

    $$("main section[id]").forEach(s => sectionObserver.observe(s));

    // HUD elements
    const hudNodes = $("#hud-nodes");
    const hudEdges = $("#hud-edges");
    const hudFocus = $("#hud-focus");

    // Animation loop
    let lastTime = 0;

    function animate(time) {
      time *= 0.001; // seconds
      const dt = time - lastTime;
      lastTime = time;
      state.time = time;

      // Auto-rotate
      nodeGroup.rotation.y += 0.0003 * (1 - state.scrollProgress * 0.5);
      nodeGroup.rotation.x += 0.0001 * Math.sin(time * 0.5);
      edgeGroup.rotation.copy(nodeGroup.rotation);
      particles.rotation.y = -nodeGroup.rotation.y * 0.3;

      // Node animations
      nodeData.forEach(node => {
        const mesh = nodeMeshes.get(node.id);
        if (!mesh) return;

        // Breathing animation
        const breath = 1 + Math.sin(time * 1.5 + node.id.length) * 0.03;
        mesh.scale.setScalar(breath * mesh.userData.baseScale);

        // Core rotation
        if (node.type === "core") {
          mesh.rotation.y += dt * 0.15;
          mesh.rotation.x += dt * 0.08;
        }

        // Domain orbit
        if (node.type === "domain" && node.angle !== undefined) {
          const orbitSpeed = 0.15;
          const rad = ((node.angle + time * orbitSpeed * 50) - 90) * Math.PI / 180;
          mesh.position.x = Math.cos(rad) * node.radius;
          mesh.position.y = Math.sin(rad) * node.radius;
          // Update edge
          if (node.edge) {
            const positions = node.edge.geometry.attributes.position.array;
            positions[0] = 0; positions[1] = 0; positions[2] = 0;
            positions[3] = mesh.position.x; positions[4] = mesh.position.y; positions[5] = mesh.position.z;
            node.edge.geometry.attributes.position.needsUpdate = true;
          }
        }

        // Skill orbit around domain
        if (node.type === "skill" && node.parent) {
          const parentMesh = nodeMeshes.get(node.parent);
          if (parentMesh) {
            const orbitSpeed = 0.4;
            const rad = ((node.angle + time * orbitSpeed * 50) - 90) * Math.PI / 180;
            const skillRadius = 5.5;
            mesh.position.x = parentMesh.position.x + Math.cos(rad) * skillRadius;
            mesh.position.y = parentMesh.position.y + Math.sin(rad) * skillRadius;
            // Update edge
            if (node.edge) {
              const positions = node.edge.geometry.attributes.position.array;
              positions[0] = parentMesh.position.x; positions[1] = parentMesh.position.y; positions[2] = parentMesh.position.z;
              positions[3] = mesh.position.x; positions[4] = mesh.position.y; positions[5] = mesh.position.z;
              node.edge.geometry.attributes.position.needsUpdate = true;
            }
          }
        }

        // Project orbit
        if (node.type === "project" && node.parent) {
          const parentMesh = nodeMeshes.get(node.parent);
          if (parentMesh) {
            const orbitSpeed = 0.25;
            const rad = ((node.angle + time * orbitSpeed * 50) - 90) * Math.PI / 180;
            const projRadius = 7.5;
            mesh.position.x = parentMesh.position.x + Math.cos(rad) * projRadius;
            mesh.position.y = parentMesh.position.y + Math.sin(rad) * projRadius;
            // Pulse on scroll
            const pulse = 1 + Math.sin(time * 3 + node.angle) * 0.1;
            mesh.scale.setScalar(pulse);
            // Update edge
            if (node.edge) {
              const positions = node.edge.geometry.attributes.position.array;
              positions[0] = parentMesh.position.x; positions[1] = parentMesh.position.y; positions[2] = parentMesh.position.z;
              positions[3] = mesh.position.x; positions[4] = mesh.position.y; positions[5] = mesh.position.z;
              node.edge.geometry.attributes.position.needsUpdate = true;
            }
          }
        }
      });

      // Particle drift
      particles.rotation.y += dt * 0.02;
      particles.rotation.x += dt * 0.005;

      // Raycast for hover
      raycaster.setFromCamera(state.mouse, camera);
      const nodeObjects = [...nodeMeshes.values()];
      const intersects = raycaster.intersectObjects(nodeObjects, false);

      // Reset previous hover
      if (state.hoverNode && state.hoverNode !== intersects[0]?.object) {
        state.hoverNode.material.emissiveIntensity = state.hoverNode.userData.type === "core" ? 0.3 : 0.15;
        state.hoverNode.scale.setScalar(state.hoverNode.userData.baseScale);
        state.hoverNode = null;
      }

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit !== state.hoverNode) {
          state.hoverNode = hit;
          hit.material.emissiveIntensity = 0.8;
          hit.userData.baseScale = hit.scale.x;
          hit.scale.setScalar(hit.userData.baseScale * 1.4);
        }
      }

      // Camera subtle follow mouse
      camera.position.x += (state.mouse.x * 3 - camera.position.x) * 0.02;
      camera.position.y += (-state.mouse.y * 3 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      // Update HUD
      if (hudNodes) hudNodes.textContent = nodeMeshes.size;
      if (hudEdges) hudEdges.textContent = edgeGroup.children.length;

      if (hudFocus) {
        const focusLabels = {
          hero: "HERO",
          about: "ABOUT",
          skills: "SKILLS",
          experience: "EXPERIENCE",
          projects: "PROJECTS",
          education: "EDUCATION",
          contact: "CONTACT"
        };
        hudFocus.textContent = focusLabels[state.sectionFocus] || state.sectionFocus.toUpperCase();
      }

      // Scroll-linked dispersion
      const targetDispersion = state.scrollProgress * 0.8;
      nodeGroup.children.forEach((mesh, i) => {
        const node = nodeData[i];
        if (node && node.type !== "core") {
          const baseDist = Math.hypot(mesh.position.x, mesh.position.y);
          const dispersion = 1 + targetDispersion * (node.type === "project" ? 1.5 : 1);
          // Subtle effect - just scale positions slightly
        }
      });

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }

    // Scroll handler for scrollProgress
    function onScroll() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      state.scrollProgress = clamp(scrollY / docHeight, 0, 1);
    }

    window.addEventListener("scroll", onScroll, { passive: true });

    // Resize handler
    function onResize() {
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }

    window.addEventListener("resize", onResize);

    // Cleanup
    canvas._cleanup = () => {
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      nodeMeshes.forEach(m => { m.geometry.dispose(); m.material.dispose(); });
      edgeGroup.children.forEach(l => { l.geometry.dispose(); l.material.dispose(); });
    };

    // Start animation
    requestAnimationFrame(animate);

    heroScene = { scene, camera, renderer, nodeGroup, particles, nodeMeshes, cleanup: canvas._cleanup };

    // Hide fallback
    $(".hero-visual-fallback", container).style.display = "none";

  } catch (error) {
    console.warn("Hero WebGL failed to initialize:", error);
    // Fallback remains visible
  }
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

  // Blur validation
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

  // Submit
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
      // Focus first error
      const firstError = form.querySelector(".error");
      firstError?.focus();
    }
    // If valid, form submits naturally to mailto:
  });
}

// ========================================
// COPY EMAIL (if needed)
// ========================================

function initCopyEmail() {
  const copyBtn = $("#copy-email");
  const statusEl = $("#email-copy-status");
  const emailLink = $$('.contact-method-value a[href^="mailto:"]')[0];
  if (!copyBtn || !emailLink) return;

  const email = emailLink.textContent.trim();

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      statusEl.textContent = "Copied";
      setTimeout(() => statusEl.textContent = "", 2000);
    } catch (err) {
      statusEl.textContent = "Copy failed";
      console.warn("Clipboard copy failed:", err);
    }
  });
}

// ========================================
// INITIALIZATION
// ========================================

document.addEventListener("DOMContentLoaded", async () => {
  // Core UI
  initTheme();
  initMobileNav();
  initHeaderScroll();
  initActiveNav();
  initSmoothScroll();
  initRevealAnimations();
  initBackToTop();
  initContactForm();
  initCopyEmail();

  // Render content
  renderSkills();
  renderExperience();
  renderProjects();
  renderEducation();

  // Hero WebGL (async, non-blocking)
  await initHeroWebGL();

  // Handle pagehide/pageshow for WebGL cleanup
  window.addEventListener("pagehide", (e) => {
    if (e.persisted && heroScene) {
      heroScene.cleanup?.();
    }
  }, { once: false });

  window.addEventListener("pageshow", (e) => {
    if (e.persisted && !heroScene) {
      initHeroWebGL();
    }
  });
});

// Handle prefers-reduced-motion change
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
motionQuery.addEventListener?.("change", (e) => {
  if (e.matches && heroScene) {
    heroScene.cleanup?.();
    heroScene = null;
    const fallback = $(".hero-visual-fallback");
    if (fallback) fallback.style.display = "flex";
  } else if (!e.matches && !heroScene) {
    initHeroWebGL();
  }
});
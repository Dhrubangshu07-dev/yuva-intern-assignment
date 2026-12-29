document.addEventListener("DOMContentLoaded", async () => {
  const body = document.body;
  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointer = window.matchMedia("(pointer: fine)");
  const saveData = Boolean(navigator.connection?.saveData);
  const nav = document.querySelector(".site-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const navAnchors = [...document.querySelectorAll(".nav-links a")];
  const themeToggle = document.getElementById("theme-toggle");
  const atmosphereToggle = document.getElementById("atmosphere-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const backToTop = document.getElementById("back-to-top");
  const progressRing = document.querySelector(".progress-ring-value");
  const experienceLayout = document.querySelector(".experience-layout");
  const timelineProgress = document.querySelector(".timeline-line span");
  const heroVisual = document.querySelector(".hero-visual");
  const heroCanvas = document.getElementById("hero-canvas");
  const contactForm = document.getElementById("contact-form");
  const emailAddress = document.querySelector('.contact-email a[href^="mailto:"]')?.textContent.trim();
  const copyEmailButton = document.getElementById("copy-email");
  const copyEmailStatus = document.getElementById("email-copy-status");
  const sceneFocusLabel = document.getElementById("scene-focus-label");
  const sceneFlowLabel = document.getElementById("scene-flow-label");

  const state = {
    reducedMotion: reducedMotionQuery.matches,
    light: false,
    atmosphere: false,
    scrollVelocity: 0,
    currentSection: "top",
    focusedSection: "",
    project: "",
    formPulse: 0,
    sceneProgress: 1,
    sceneTime: 0
  };
  let gsap;
  let ScrollTrigger;
  let Lenis;
  let lenis;
  let lenisTicker;
  let gsapContext;
  let gsapTimelineDriven = false;
  let three;
  let threeLoadPromise;
  let sceneController;
  let sectionObserver;
  let revealObserver;
  let revealFallbackTimer;
  let scrollScheduled = false;
  let scrollUiTicker;
  let refreshFrame = 0;
  let deferredStarted = false;
  let deferredTimer = 0;
  let deferredIdleId = 0;
  const pointerMotionCleanups = [];
  let lastHudFocusKey = "";
  let lastHudFlowValue = -1;
  let lastScrollY = window.scrollY;
  let lastScrollTime = performance.now();

  function readPreference(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.warn(`Preference "${key}" could not be read from storage.`, error);
      return null;
    }
  }

  function writePreference(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.warn(`Preference "${key}" could not be saved to storage.`, error);
    }
  }

  function applyTheme(light, persist = false) {
    state.light = light;
    body.classList.toggle("light-mode", light);
    root.classList.toggle("light-mode", light);
    themeToggle?.setAttribute("aria-pressed", String(light));
    themeToggle?.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
    themeMeta?.setAttribute("content", light ? "#f4f7f9" : "#080d16");
    if (persist) writePreference("portfolio-theme", light ? "light" : "dark");
  }

  function applyAtmosphere(enabled, persist = false) {
    state.atmosphere = enabled;
    body.classList.toggle("atmosphere-on", enabled);
    atmosphereToggle?.setAttribute("aria-pressed", String(enabled));
    atmosphereToggle?.setAttribute("aria-label", enabled ? "Disable ambient lighting" : "Enable ambient lighting");
    if (persist) writePreference("portfolio-atmosphere", enabled ? "on" : "off");
  }

  applyTheme(readPreference("portfolio-theme") === "light" || root.classList.contains("light-mode"));
  applyAtmosphere(readPreference("portfolio-atmosphere") === "on");

  themeToggle?.addEventListener("click", () => {
    applyTheme(!state.light, true);
  });
  atmosphereToggle?.addEventListener("click", () => {
    applyAtmosphere(!state.atmosphere, true);
  });

  function closeMenu(restoreFocus = false) {
    if (!menuToggle || !navLinks) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
    body.classList.remove("menu-open");
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle?.addEventListener("click", () => {
    const opening = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(opening));
    menuToggle.setAttribute("aria-label", opening ? "Close navigation" : "Open navigation");
    navLinks?.classList.toggle("open", opening);
    body.classList.toggle("menu-open", opening);
    if (opening) navAnchors[0]?.focus();
  });

  navAnchors.forEach((anchor) => {
    anchor.addEventListener("click", () => closeMenu());
    const sectionId = anchor.hash.slice(1);
    anchor.addEventListener("pointerenter", () => { state.focusedSection = sectionId; });
    anchor.addEventListener("pointerleave", () => { state.focusedSection = ""; });
    anchor.addEventListener("focus", () => { state.focusedSection = sectionId; });
    anchor.addEventListener("blur", () => { state.focusedSection = ""; });
  });

  document.addEventListener("keydown", (event) => {
    const menuOpen = menuToggle?.getAttribute("aria-expanded") === "true";
    if (event.key === "Escape" && menuOpen) {
      closeMenu(true);
      return;
    }
    if (event.key !== "Tab" || !menuOpen) return;

    const focusable = [...navAnchors, atmosphereToggle, themeToggle].filter((element) =>
      element && !element.hasAttribute("disabled")
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) closeMenu();
  }, { passive: true });

  function updateScrollUI() {
    // Batch all layout reads before any DOM mutations to prevent forced reflows.
    const scrollY = window.scrollY;
    const viewportHeight = window.innerHeight;
    const maxScroll = Math.max(1, root.scrollHeight - viewportHeight);
    const shouldReadTimeline = Boolean(experienceLayout && timelineProgress && !gsapTimelineDriven);
    const timelineRect = shouldReadTimeline ? experienceLayout.getBoundingClientRect() : null;

    const now = performance.now();
    const elapsed = Math.max(1, now - lastScrollTime);
    state.scrollVelocity = Math.max(-2200, Math.min(2200, ((scrollY - lastScrollY) / elapsed) * 1000));
    lastScrollY = scrollY;
    lastScrollTime = now;

    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
    const timeline = timelineRect
      ? Math.min(1, Math.max(0, (viewportHeight * 0.72 - timelineRect.top) / Math.max(1, timelineRect.height)))
      : 0;

    // Apply all DOM writes together.
    nav?.classList.toggle("scrolled", scrollY > 24);
    backToTop?.classList.toggle("visible", scrollY > 600);
    if (progressRing) progressRing.style.strokeDashoffset = String(131.95 * (1 - progress));
    if (timelineRect && timelineProgress) {
      timelineProgress.style.setProperty("--timeline-progress", String(timeline));
    }
    scrollScheduled = false;
  }

  function onScroll() {
    if (scrollScheduled) return;
    scrollScheduled = true;
    if (gsap?.ticker) {
      scrollUiTicker = () => {
        gsap.ticker.remove(scrollUiTicker);
        scrollUiTicker = null;
        updateScrollUI();
      };
      gsap.ticker.add(scrollUiTicker);
    } else {
      requestAnimationFrame(updateScrollUI);
    }
  }

  requestAnimationFrame(updateScrollUI);
  window.addEventListener("scroll", onScroll, { passive: true });

  if ("IntersectionObserver" in window) {
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        state.currentSection = entry.target.id;
        navAnchors.forEach((anchor) => {
          const active = anchor.hash === `#${entry.target.id}`;
          anchor.classList.toggle("active", active);
          if (active) anchor.setAttribute("aria-current", "location");
          else anchor.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
  }

  function startRevealMotion() {
    const revealItems = [...document.querySelectorAll(".section .reveal-item, .section .skill-category")];
    const indices = revealItems.map((item) => {
      const siblings = item.parentElement ? [...item.parentElement.children] : [item];
      return String(Math.min(siblings.indexOf(item), 5));
    });
    revealItems.forEach((item, index) => {
      item.style.setProperty("--reveal-index", indices[index]);
    });

    if (state.reducedMotion || saveData || !("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    body.classList.add("motion-ready");
    revealObserver?.disconnect();
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -6%", threshold: 0.08 });
    revealItems.forEach((item) => revealObserver.observe(item));
    window.clearTimeout(revealFallbackTimer);
    revealFallbackTimer = window.setTimeout(() => {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      revealObserver?.disconnect();
    }, 3500);
  }

  startRevealMotion();

  const projectColors = {
    medipulse: 0x78dfc1,
    "nagrik-setu": 0x8db7ff,
    inamigos: 0xb69cff,
    "food-delivery": 0xffa45b,
    fretwork: 0xff805f
  };
  const projectLabels = {
    medipulse: "MEDIPULSE",
    "nagrik-setu": "NAGRIK SETU",
    inamigos: "INAMIGOS",
    "food-delivery": "FOOD DELIVERY",
    fretwork: "FRETWORK"
  };
  const projectCards = [...document.querySelectorAll(".project-card[data-project]")];
  projectCards.forEach((card) => {
    const activate = () => { state.project = card.dataset.project || ""; };
    const clear = () => { state.project = ""; };
    card.addEventListener("pointerenter", activate);
    card.addEventListener("pointerleave", clear);
    card.addEventListener("focusin", activate);
    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) clear();
    });
  });

  contactForm?.addEventListener("focusin", () => { state.formPulse = Math.max(state.formPulse, 0.45); });
  contactForm?.addEventListener("focusout", (event) => {
    if (!contactForm.contains(event.relatedTarget)) state.formPulse = 0;
  });

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  function setFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const error = document.getElementById(`${fieldId}-error`);
    if (!field || !error) return;
    field.classList.toggle("invalid", Boolean(message));
    field.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
  }

  function validateField(field) {
    const value = field.value.trim();
    if (field.id === "name") setFieldError("name", value ? "" : "Please enter your name.");
    if (field.id === "email") {
      if (!value) setFieldError("email", "Please enter your email address.");
      else if (!emailPattern.test(value)) setFieldError("email", "Please enter a valid email address.");
      else setFieldError("email", "");
    }
    if (field.id === "message") setFieldError("message", value ? "" : "Please enter a message.");
  }

  ["name", "email", "message"].forEach((id) => {
    const field = document.getElementById(id);
    if (!field) return;
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.classList.contains("invalid")) validateField(field);
    });
  });

  function pulseForm(invalid) {
    state.formPulse = invalid ? 1 : 0.8;
    if (state.reducedMotion || !contactForm?.animate) return;
    const frames = invalid
      ? [{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(4px)" }, { transform: "translateX(0)" }]
      : [{ transform: "scale(1)" }, { transform: "scale(1.006)" }, { transform: "scale(1)" }];
    contactForm.animate(frames, { duration: invalid ? 260 : 360, easing: "ease-out" });
  }

  contactForm?.addEventListener("submit", (event) => {
    ["name", "email", "message"].forEach((id) => {
      const field = document.getElementById(id);
      if (field) validateField(field);
    });
    const invalidFields = [...contactForm.querySelectorAll(".invalid")];
    const summary = document.getElementById("form-error-summary");
    const summaryList = document.getElementById("error-summary-list");
    if (!invalidFields.length) {
      if (summary) summary.hidden = true;
      summaryList?.replaceChildren();
      pulseForm(false);
      return;
    }

    event.preventDefault();
    pulseForm(true);
    summaryList?.replaceChildren();
    invalidFields.forEach((field) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = `#${field.id}`;
      link.textContent = document.getElementById(`${field.id}-error`)?.textContent || "Please check this field.";
      link.addEventListener("click", (clickEvent) => {
        clickEvent.preventDefault();
        field.focus();
      });
      item.appendChild(link);
      summaryList?.appendChild(item);
    });
    if (summary) {
      summary.hidden = false;
      summary.focus();
    }
  });

  copyEmailButton?.addEventListener("click", async () => {
    if (!emailAddress || !copyEmailStatus) return;
    try {
      await navigator.clipboard.writeText(emailAddress);
      copyEmailStatus.textContent = "Copied";
    } catch (error) {
      copyEmailStatus.textContent = "Copy unavailable; select the email address to copy.";
      console.warn("Clipboard access was unavailable.", error);
    }
  });

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (!target || !lenis) return;
    const id = target.hash.slice(1);
    const destination = document.getElementById(id);
    if (!destination) return;
    event.preventDefault();
    try {
      history.replaceState(null, "", target.hash);
    } catch (error) {
      console.warn("The anchor destination could not be added to browser history.", error);
    }
    lenis.scrollTo(destination, { offset: -24, duration: 1.05 });
  });

  function clearPointerMotion() {
    pointerMotionCleanups.splice(0).forEach((cleanup) => cleanup());
  }

  function setupProjectPointerMotion() {
    if (!finePointer.matches || state.reducedMotion) return;
    document.querySelectorAll(".project-visual").forEach((visual) => {
      let bounds;
      let latestX = 0;
      let latestY = 0;
      let hasLatestPoint = false;
      let frame = 0;
      gsap.set(visual, { transformPerspective: 1100, transformOrigin: "center center" });
      const rotateX = gsap.quickTo(visual, "rotationX", { duration: 0.72, ease: "power3.out" });
      const rotateY = gsap.quickTo(visual, "rotationY", { duration: 0.72, ease: "power3.out" });

      function applyPointer() {
        frame = 0;
        if (!bounds || !hasLatestPoint) return;
        const x = Math.max(-0.5, Math.min(0.5, (latestX - bounds.left) / bounds.width - 0.5));
        const y = Math.max(-0.5, Math.min(0.5, (latestY - bounds.top) / bounds.height - 0.5));
        rotateX(-y * 2.8);
        rotateY(x * 3.6);
        visual.style.setProperty("--spot-x", `${Math.round((x + 0.5) * 100)}%`);
        visual.style.setProperty("--spot-y", `${Math.round((y + 0.5) * 100)}%`);
      }

      function onPointerEnter(event) {
        bounds = visual.getBoundingClientRect();
        latestX = event.clientX;
        latestY = event.clientY;
        hasLatestPoint = true;
        if (!frame) frame = requestAnimationFrame(applyPointer);
      }

      function onPointerMove(event) {
        latestX = event.clientX;
        latestY = event.clientY;
        hasLatestPoint = true;
        if (!frame) frame = requestAnimationFrame(applyPointer);
      }

      function onPointerLeave() {
        bounds = null;
        hasLatestPoint = false;
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        rotateX(0);
        rotateY(0);
        visual.style.setProperty("--spot-x", "50%");
        visual.style.setProperty("--spot-y", "50%");
      }

      visual.addEventListener("pointerenter", onPointerEnter, { passive: true });
      visual.addEventListener("pointermove", onPointerMove, { passive: true });
      visual.addEventListener("pointerleave", onPointerLeave, { passive: true });
      pointerMotionCleanups.push(() => {
        onPointerLeave();
        visual.removeEventListener("pointerenter", onPointerEnter);
        visual.removeEventListener("pointermove", onPointerMove);
        visual.removeEventListener("pointerleave", onPointerLeave);
        rotateX.tween.kill();
        rotateY.tween.kill();
      });
    });

    const primaryButton = document.querySelector(".hero-actions .button-primary");
    if (!primaryButton) return;
    let bounds;
    let latestX = 0;
    let latestY = 0;
    let hasLatestPoint = false;
    let frame = 0;
    const moveX = gsap.quickTo(primaryButton, "x", { duration: 0.56, ease: "power3.out" });
    const moveY = gsap.quickTo(primaryButton, "y", { duration: 0.56, ease: "power3.out" });
    const onButtonEnter = () => { bounds = primaryButton.getBoundingClientRect(); };
    const onButtonMove = (event) => {
      latestX = event.clientX;
      latestY = event.clientY;
      hasLatestPoint = true;
      if (frame || !bounds) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!hasLatestPoint || !bounds) return;
        moveX(Math.max(-4, Math.min(4, (latestX - bounds.left - bounds.width / 2) * 0.08)));
        moveY(Math.max(-3, Math.min(3, (latestY - bounds.top - bounds.height / 2) * 0.08)));
      });
    };
    const onButtonLeave = () => {
      bounds = null;
      hasLatestPoint = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      moveX(0);
      moveY(0);
    };
    primaryButton.addEventListener("pointerenter", onButtonEnter, { passive: true });
    primaryButton.addEventListener("pointermove", onButtonMove, { passive: true });
    primaryButton.addEventListener("pointerleave", onButtonLeave, { passive: true });
    pointerMotionCleanups.push(() => {
      onButtonLeave();
      primaryButton.removeEventListener("pointerenter", onButtonEnter);
      primaryButton.removeEventListener("pointermove", onButtonMove);
      primaryButton.removeEventListener("pointerleave", onButtonLeave);
      moveX.tween.kill();
      moveY.tween.kill();
    });
  }

  function scheduleScrollTriggerRefresh() {
    if (!ScrollTrigger || refreshFrame) return;
    refreshFrame = requestAnimationFrame(() => {
      refreshFrame = 0;
      ScrollTrigger?.refresh();
    });
  }

  function setupGSAP(includeHero = true) {
    clearPointerMotion();
    gsapContext?.revert();
    gsapTimelineDriven = false;
    if (!gsap || !ScrollTrigger || state.reducedMotion) return;

    // Collect DOM targets up front so ScrollTrigger creation doesn't interleave queries and writes.
    const headings = gsap.utils.toArray(".section-heading");
    const hero = document.querySelector(".hero");
    const cards = gsap.utils.toArray(".project-card").map((card) => ({
      card,
      visual: card.querySelector(".project-visual")
    }));
    const entries = gsap.utils.toArray(".timeline-entry").map((entry) => ({
      entry,
      content: entry.querySelector("div")
    }));

    gsapContext = gsap.context(() => {
      if (includeHero) {
        gsap.set(state, { sceneProgress: 0 });
        const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        heroTimeline
          .from(".availability", { x: -16, opacity: 0, duration: 0.36 })
          .from(".hero-kicker", { x: -10, opacity: 0, duration: 0.34 }, "-=0.2")
          .from(".title-line", { yPercent: 122, rotationX: -10, opacity: 0, duration: 0.76, stagger: 0.1, ease: "expo.out" }, "-=0.12")
          .from(".hero-headline, .hero-location, .hero-intro", { x: 16, y: 10, opacity: 0, duration: 0.42, stagger: 0.06 }, "-=0.24")
          .from(".hero-actions .button-primary", { y: 16, scale: 0.96, opacity: 0, duration: 0.46, ease: "power3.out" }, "-=0.18")
          .from(".hero-actions .button-secondary, .hero-socials a", { y: 10, opacity: 0, duration: 0.36, stagger: 0.05 }, "-=0.32")
          .from(".hero-visual", { opacity: 0, scale: 0.9, rotationY: -12, duration: 1.02, ease: "expo.out" }, "-=0.75")
          .to(state, { sceneProgress: 1, duration: 1.16, ease: "expo.out" }, 0.06);
      } else {
        gsap.set(state, { sceneProgress: 1 });
      }

      headings.forEach((heading) => {
        gsap.fromTo(heading,
          { y: 18, opacity: 0, "--heading-line": 0 },
          {
            y: 0,
            opacity: 1,
            "--heading-line": 1,
            duration: 0.82,
            ease: "expo.out",
            scrollTrigger: { trigger: heading, start: "top 86%", once: true }
          }
        );
      });

      if (hero) {
        gsap.to(".hero-grid", {
          yPercent: 16,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.8 }
        });
      }

      cards.forEach(({ card, visual }) => {
        if (!visual) return;
        gsap.fromTo(visual,
          { yPercent: 3, scale: 0.92, clipPath: "inset(10% 3% 10% 3%)" },
          {
            yPercent: -2,
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: { trigger: card, start: "top 92%", end: "top 28%", scrub: 0.7 }
          }
        );
      });

      entries.forEach(({ entry, content }) => {
        if (!content) return;
        gsap.fromTo(content,
          { y: 18, clipPath: "inset(0 0 14% 0)" },
          {
            y: 0,
            clipPath: "inset(0 0 0% 0)",
            duration: 0.74,
            ease: "power3.out",
            scrollTrigger: { trigger: entry, start: "top 84%", once: true }
          }
        );
      });

      if (experienceLayout && timelineProgress) {
        gsap.fromTo(timelineProgress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: experienceLayout,
              start: "top 72%",
              end: "bottom 58%",
              scrub: true
            }
          }
        );
        gsapTimelineDriven = true;
      }
    }, body);
    setupProjectPointerMotion();
    scheduleScrollTriggerRefresh();
  }

  function startLenis() {
    if (!Lenis || !gsap || !ScrollTrigger || state.reducedMotion || lenis) return;
    lenis = new Lenis({ smoothWheel: true, syncTouch: false, autoRaf: false });
    lenis.on("scroll", (event) => {
      state.scrollVelocity = Math.max(-2200, Math.min(2200, (event.velocity || 0) * 1000));
      ScrollTrigger.update();
    });
    lenisTicker = (time) => lenis?.raf(time * 1000);
    gsap.ticker.add(lenisTicker);
    gsap.ticker.lagSmoothing(0);
  }

  async function loadLenis() {
    if (Lenis || state.reducedMotion || saveData) return;
    try {
      const lenisModule = await import("https://esm.sh/lenis@1.1.20");
      Lenis = lenisModule.default || lenisModule.Lenis;
      startLenis();
    } catch (error) {
      console.warn("Lenis could not be loaded; native browser scrolling remains enabled.", error);
    }
  }

  try {
    const { gsap: gsapModule, ScrollTrigger: scrollTriggerModule } = await import("./assets/vendor/gsap-bundle.min.js");
    gsap = gsapModule;
    ScrollTrigger = scrollTriggerModule;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    setupGSAP();
    if (document.readyState !== "complete") {
      window.addEventListener("load", scheduleScrollTriggerRefresh, { once: true });
    }
  } catch (error) {
    console.warn("GSAP enhancements could not be loaded; CSS and native-scroll fallbacks remain active.", error);
  }

  function initThreeScene() {
    if (!three || !heroVisual || state.reducedMotion || saveData || sceneController) return;
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;

    let renderer;
    let ribbonGeometry;
    let ribbonMaterial;
    let coreGeometry;
    let coreMaterial;
    let resizeObserver;
    let intersectionObserver;
    let active = false;
    let contextLost = false;
    let destroyed = false;
    let frameId = 0;
    let resizeTimer = 0;
    let previousFrameTime = 0;
    let tickerAttached = false;
    const fine = finePointer.matches;

    try {
      const initialBounds = heroVisual.getBoundingClientRect();
      const scene = new three.Scene();
      scene.fog = new three.FogExp2(state.light ? 0xf4f7f9 : 0x080d16, 0.055);
      const camera = new three.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(0, 0, 5.8);

      renderer = new three.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, fine ? 1.75 : 1.5));
      renderer.outputColorSpace = three.SRGBColorSpace;
      renderer.toneMapping = three.ACESFilmicToneMapping;
      renderer.toneMappingExposure = state.light ? 0.95 : 1.05;

      const sculpture = new three.Group();
      const pathPoints = [];
      for (let index = 0; index < 28; index += 1) {
        const angle = (index / 28) * Math.PI * 2;
        pathPoints.push(new three.Vector3(
          Math.sin(angle * 1.7) * 1.18,
          Math.sin(angle * 2.7 + 0.35) * 0.88,
          Math.cos(angle * 1.3) * 0.66
        ));
      }
      const curve = new three.CatmullRomCurve3(pathPoints, true, "centripetal");
      const ribbonSegments = 280;
      const ribbonPositions = new Float32Array((ribbonSegments + 1) * 2 * 3);
      const ribbonUvs = new Float32Array((ribbonSegments + 1) * 2 * 2);
      const ribbonIndices = [];
      const point = new three.Vector3();
      const tangent = new three.Vector3();
      const reference = new three.Vector3();
      const side = new three.Vector3();
      for (let index = 0; index <= ribbonSegments; index += 1) {
        const progress = index / ribbonSegments;
        curve.getPointAt(progress, point);
        curve.getTangentAt(progress, tangent).normalize();
        reference.set(0, Math.abs(tangent.z) > 0.88 ? 1 : 0, Math.abs(tangent.z) > 0.88 ? 0 : 1);
        side.crossVectors(tangent, reference).normalize();
        const halfWidth = 0.095 + Math.sin(progress * Math.PI * 6) * 0.018;
        const vertex = index * 2;
        const offset = vertex * 3;
        ribbonPositions[offset] = point.x + side.x * halfWidth;
        ribbonPositions[offset + 1] = point.y + side.y * halfWidth;
        ribbonPositions[offset + 2] = point.z + side.z * halfWidth;
        ribbonPositions[offset + 3] = point.x - side.x * halfWidth;
        ribbonPositions[offset + 4] = point.y - side.y * halfWidth;
        ribbonPositions[offset + 5] = point.z - side.z * halfWidth;
        ribbonUvs[vertex * 2] = progress;
        ribbonUvs[vertex * 2 + 1] = 0;
        ribbonUvs[vertex * 2 + 2] = progress;
        ribbonUvs[vertex * 2 + 3] = 1;
        if (index < ribbonSegments) {
          ribbonIndices.push(vertex, vertex + 1, vertex + 2, vertex + 1, vertex + 3, vertex + 2);
        }
      }
      ribbonGeometry = new three.BufferGeometry();
      ribbonGeometry.setAttribute("position", new three.BufferAttribute(ribbonPositions, 3));
      ribbonGeometry.setAttribute("uv", new three.BufferAttribute(ribbonUvs, 2));
      ribbonGeometry.setIndex(ribbonIndices);
      ribbonGeometry.computeVertexNormals();
      ribbonGeometry.computeBoundingSphere();
      ribbonMaterial = new three.MeshPhysicalMaterial({
        color: state.light ? 0x147d65 : 0x78dfc1,
        metalness: 0.42,
        roughness: 0.22,
        clearcoat: 0.9,
        clearcoatRoughness: 0.16,
        side: three.DoubleSide,
        iridescence: 0.78,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [120, 620],
        emissive: 0x102b26,
        emissiveIntensity: 0.16
      });
      const ribbonMotionUniforms = {
        time: { value: 0 },
        flow: { value: 0 },
        energy: { value: 0 }
      };
      ribbonMaterial.onBeforeCompile = (shader) => {
        shader.uniforms.uRibbonTime = ribbonMotionUniforms.time;
        shader.uniforms.uRibbonFlow = ribbonMotionUniforms.flow;
        shader.uniforms.uRibbonEnergy = ribbonMotionUniforms.energy;
        shader.vertexShader = shader.vertexShader.replace(
          "#include <common>",
          "#include <common>\nuniform float uRibbonTime;\nuniform float uRibbonFlow;\nuniform float uRibbonEnergy;"
        );
        shader.vertexShader = shader.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\nfloat ribbonPhase = position.x * 4.1 + position.y * 2.8 + uRibbonTime * (0.62 + abs(uRibbonFlow) * 1.4);\nfloat ribbonWave = sin(ribbonPhase) * (0.008 + abs(uRibbonFlow) * 0.018 + uRibbonEnergy * 0.018);\ntransformed += objectNormal * ribbonWave;"
        );
      };
      ribbonMaterial.customProgramCacheKey = () => "portfolio-ribbon-flow-v1";
      const ribbon = new three.Mesh(ribbonGeometry, ribbonMaterial);
      sculpture.add(ribbon);

      coreGeometry = new three.IcosahedronGeometry(0.58, 1);
      coreMaterial = new three.MeshPhysicalMaterial({
        color: state.light ? 0xe9f1ef : 0xdce9e8,
        metalness: 0.5,
        roughness: 0.24,
        clearcoat: 1,
        clearcoatRoughness: 0.18,
        iridescence: 0.3,
        flatShading: true
      });
      const core = new three.Mesh(coreGeometry, coreMaterial);
      sculpture.add(core);
      scene.add(sculpture);

      const fillLight = new three.AmbientLight(0xf1f5f8, 1.35);
      scene.add(fillLight);
      const keyLight = new three.DirectionalLight(0xf1f5f8, 2.8);
      keyLight.position.set(3.2, 4.2, 5);
      scene.add(keyLight);
      const rimLight = new three.DirectionalLight(0x9cb6ff, 1.8);
      rimLight.position.set(-4, -2, 3);
      scene.add(rimLight);

      const projectColor = new three.Color();
      const targetColor = new three.Color();
      const targetFog = new three.Color();
      const targetCoreColor = new three.Color();
      const neutralCoreColor = new three.Color(0xe4eeed);
      const lightCoreColor = new three.Color(0xffffff);
      const ambientFogColor = new three.Color(0x251d3c);
      const darkKeyColor = new three.Color(0xf1f5f8);
      const lightKeyColor = new three.Color(0xffffff);
      const pointer = new three.Vector2();
      const pointerTarget = new three.Vector2();
      const sectionTargets = {
        top: [0, 0],
        about: [-0.12, 0.06],
        skills: [0.12, 0.06],
        experience: [-0.18, -0.02],
        projects: [0.2, 0.02],
        education: [0.08, -0.1],
        certifications: [-0.1, -0.1],
        contact: [0, -0.16]
      };

      function applySize(bounds) {
        if (!bounds.width || !bounds.height) return;
        renderer.setSize(bounds.width, bounds.height, false);
        camera.aspect = bounds.width / bounds.height;
        camera.updateProjectionMatrix();
      }

      function resizeScene() {
        if (destroyed) return;
        applySize(heroVisual.getBoundingClientRect());
      }

      function scheduleResize() {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(resizeScene, 100);
      }

      function onPointerMove(event) {
        if (!fine || state.reducedMotion) return;
        pointerTarget.set(
          ((event.clientX / Math.max(1, window.innerWidth)) - 0.5) * 0.38,
          ((event.clientY / Math.max(1, window.innerHeight)) - 0.5) * 0.28
        );
      }

      function onPointerLeave() {
        pointerTarget.set(0, 0);
      }

      function updateFrame(deltaMs) {
        if (destroyed || contextLost || !active || document.hidden || state.reducedMotion) return;
        const delta = Math.min(0.05, Math.max(0, deltaMs / 1000));
        state.sceneTime += delta;
        const selectedColor = projectColors[state.project];
        if (selectedColor) targetColor.setHex(selectedColor);
        else if (state.atmosphere) targetColor.setHex(0xb69cff);
        else targetColor.setHex(state.light ? 0x147d65 : 0x78dfc1);

        const section = state.focusedSection || state.currentSection;
        const [targetX, targetY] = sectionTargets[section] || sectionTargets.top;
        const velocity = Math.max(-1, Math.min(1, state.scrollVelocity / 1800));
        const targetZoom = 5.8 - Math.min(0.3, Math.abs(velocity) * 0.28);
        const sceneEntrance = 0.78 + Math.max(0, Math.min(1, state.sceneProgress)) * 0.22;
        pointer.lerp(pointerTarget, 0.055);
        sculpture.rotation.x += ((pointer.y * 0.55 + targetY) - sculpture.rotation.x) * 0.055;
        sculpture.rotation.y += delta * 0.18 + ((pointer.x * 0.65 + targetX) - sculpture.rotation.y) * 0.055;
        sculpture.rotation.z += (velocity * 0.12 - (1 - sceneEntrance) * 0.08 - sculpture.rotation.z) * 0.045;
        sculpture.scale.x += ((1 + Math.abs(velocity) * 0.045) * sceneEntrance - sculpture.scale.x) * 0.08;
        sculpture.scale.y += ((1 - Math.abs(velocity) * 0.022) * sceneEntrance - sculpture.scale.y) * 0.08;
        sculpture.scale.z += (sceneEntrance - sculpture.scale.z) * 0.08;
        core.rotation.x += delta * 0.12;
        core.rotation.y += delta * 0.19;
        camera.position.x += (targetX * 0.35 - camera.position.x) * 0.045;
        camera.position.y += (targetY * 0.3 - camera.position.y) * 0.045;
        camera.position.z += (targetZoom - camera.position.z) * 0.06;
        camera.lookAt(targetX * 0.16, targetY * 0.16, 0);

        ribbonMaterial.color.lerp(targetColor, 0.06);
        ribbonMotionUniforms.time.value = state.sceneTime;
        ribbonMotionUniforms.flow.value = velocity;
        ribbonMotionUniforms.energy.value = state.formPulse;
        projectColor.copy(targetColor).multiplyScalar(0.17);
        ribbonMaterial.emissive.lerp(projectColor, 0.06);
        ribbonMaterial.roughness += ((state.project ? 0.16 : 0.23) - ribbonMaterial.roughness) * 0.055;
        const desiredIridescence = state.atmosphere ? 0.98 : (state.project ? 0.88 : 0.72);
        ribbonMaterial.iridescence += (desiredIridescence - ribbonMaterial.iridescence) * 0.05;
        targetCoreColor.copy(targetColor).lerp(state.light ? lightCoreColor : neutralCoreColor, state.light ? 0.64 : 0.58);
        coreMaterial.color.lerp(targetCoreColor, 0.04);
        rimLight.color.lerp(targetColor, 0.045);
        rimLight.intensity += ((state.atmosphere ? 2.1 : 1.65) - rimLight.intensity) * 0.04;
        keyLight.color.lerp(state.light ? lightKeyColor : darkKeyColor, 0.04);
        keyLight.intensity += ((state.light ? 2.55 : 2.8) - keyLight.intensity) * 0.04;
        fillLight.intensity += ((state.light ? 1.05 : 1.35) - fillLight.intensity) * 0.04;
        targetFog.setHex(state.light ? 0xf4f7f9 : 0x080d16);
        if (state.atmosphere) targetFog.lerp(ambientFogColor, 0.12);
        scene.fog.color.lerp(targetFog, 0.04);
        ribbonMaterial.emissiveIntensity += ((0.15 + state.formPulse * 0.34) - ribbonMaterial.emissiveIntensity) * 0.08;
        const focusKey = state.project || section;
        if (sceneFocusLabel && focusKey !== lastHudFocusKey) {
          lastHudFocusKey = focusKey;
          const focusLabel = state.project
            ? projectLabels[state.project]
            : (section === "top" ? "HERO" : section.toUpperCase());
          sceneFocusLabel.textContent = `[FOCUS / ${focusLabel}]`;
        }
        const flowValue = Math.round(Math.abs(velocity) * 100);
        if (sceneFlowLabel && flowValue !== lastHudFlowValue) {
          lastHudFlowValue = flowValue;
          sceneFlowLabel.textContent = `[FLOW / ${String(flowValue).padStart(2, "0")}%]`;
        }
        state.formPulse = Math.max(0, state.formPulse - delta * 1.4);
        renderer.render(scene, camera);
      }

      function onTicker(_time, deltaTime) {
        updateFrame(deltaTime || 16.67);
      }

      function fallbackFrame(time) {
        if (!active || destroyed) {
          frameId = 0;
          return;
        }
        const delta = previousFrameTime ? time - previousFrameTime : 16.67;
        previousFrameTime = time;
        updateFrame(delta);
        frameId = requestAnimationFrame(fallbackFrame);
      }

      function startDriver() {
        if (!active || destroyed || contextLost || document.hidden || state.reducedMotion) return;
        if (gsap?.ticker) {
          if (!tickerAttached) {
            gsap.ticker.add(onTicker);
            tickerAttached = true;
          }
        } else if (!frameId) {
          previousFrameTime = 0;
          frameId = requestAnimationFrame(fallbackFrame);
        }
      }

      function stopDriver() {
        if (tickerAttached && gsap?.ticker) {
          gsap.ticker.remove(onTicker);
          tickerAttached = false;
        }
        if (frameId) {
          cancelAnimationFrame(frameId);
          frameId = 0;
        }
        previousFrameTime = 0;
      }

      function setActive(visible) {
        active = visible;
        if (active) startDriver();
        else stopDriver();
      }

      function onVisibilityChange() {
        if (document.hidden) stopDriver();
        else if (active) startDriver();
      }

      function onContextLost(event) {
        event.preventDefault();
        contextLost = true;
        canvas.classList.remove("ready");
        stopDriver();
      }

      function onContextRestored() {
        contextLost = false;
        resizeScene();
        canvas.classList.add("ready");
        if (active) startDriver();
      }

      function destroy() {
        if (destroyed) return;
        destroyed = true;
        stopDriver();
        window.clearTimeout(resizeTimer);
        resizeObserver?.disconnect();
        intersectionObserver?.disconnect();
        window.removeEventListener("resize", scheduleResize);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        heroVisual.removeEventListener("pointermove", onPointerMove);
        heroVisual.removeEventListener("pointerleave", onPointerLeave);
        canvas.removeEventListener("webglcontextlost", onContextLost);
        canvas.removeEventListener("webglcontextrestored", onContextRestored);
        ribbonGeometry.dispose();
        ribbonMaterial.dispose();
        coreGeometry.dispose();
        coreMaterial.dispose();
        renderer.dispose();
        canvas.classList.remove("ready");
        if (sceneController?.destroy === destroy) sceneController = null;
      }

      applySize(initialBounds);
      if ("ResizeObserver" in window) {
        resizeObserver = new ResizeObserver(scheduleResize);
        resizeObserver.observe(heroVisual);
      } else {
        window.addEventListener("resize", scheduleResize, { passive: true });
      }
      if ("IntersectionObserver" in window) {
        intersectionObserver = new IntersectionObserver((entries) => {
          setActive(Boolean(entries[0]?.isIntersecting));
        }, { threshold: 0.01 });
        intersectionObserver.observe(heroVisual);
      } else {
        setActive(true);
      }
      heroVisual.addEventListener("pointermove", onPointerMove, { passive: true });
      heroVisual.addEventListener("pointerleave", onPointerLeave, { passive: true });
      document.addEventListener("visibilitychange", onVisibilityChange);
      canvas.addEventListener("webglcontextlost", onContextLost);
      canvas.addEventListener("webglcontextrestored", onContextRestored);
      canvas.classList.add("ready");

      sceneController = {
        destroy,
        pause: stopDriver,
        resume: () => {
          if (!contextLost) canvas.classList.add("ready");
          startDriver();
        }
      };
      if (document.hidden) stopDriver();
    } catch (error) {
      renderer?.dispose();
      ribbonGeometry?.dispose();
      ribbonMaterial?.dispose();
      coreGeometry?.dispose();
      coreMaterial?.dispose();
      canvas.classList.remove("ready");
      console.warn("The WebGL hero is unavailable; the static geometric fallback remains visible.", error);
    }
  }

  async function loadThreeScene() {
    if (state.reducedMotion || saveData) return;
    try {
      if (!three) {
        if (!threeLoadPromise) {
          threeLoadPromise = import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js");
        }
        three = await threeLoadPromise;
      }
      if (!state.reducedMotion) initThreeScene();
    } catch (error) {
      threeLoadPromise = null;
      console.warn("Three.js could not be loaded; the static geometric fallback remains visible.", error);
    }
  }

  function runDeferredEnhancements() {
    if (deferredStarted || state.reducedMotion || saveData) return;
    deferredStarted = true;
    window.clearTimeout(deferredTimer);
    if (deferredIdleId && "cancelIdleCallback" in window) {
      window.cancelIdleCallback(deferredIdleId);
      deferredIdleId = 0;
    }
    loadLenis();
    loadThreeScene();
  }

  function scheduleDeferredEnhancements() {
    if (state.reducedMotion || saveData) return;
    const interactionEvents = ["pointerdown", "scroll", "keydown", "touchstart"];
    const onInteract = () => {
      interactionEvents.forEach((evt) => window.removeEventListener(evt, onInteract));
      runDeferredEnhancements();
    };
    interactionEvents.forEach((evt) => window.addEventListener(evt, onInteract, { once: true, passive: true }));

    const queueIdle = () => {
      if ("requestIdleCallback" in window) {
        deferredIdleId = window.requestIdleCallback(runDeferredEnhancements, { timeout: 2500 });
      } else {
        deferredTimer = window.setTimeout(runDeferredEnhancements, 1500);
      }
    };
    if (document.readyState === "complete") queueIdle();
    else window.addEventListener("load", queueIdle, { once: true });
  }

  scheduleDeferredEnhancements();

  function onReducedMotionChange(event) {
    state.reducedMotion = event.matches;
    if (state.reducedMotion) {
      clearPointerMotion();
      sceneController?.pause();
      heroCanvas?.classList.remove("ready");
      revealObserver?.disconnect();
      body.classList.remove("motion-ready");
      document.querySelectorAll(".section .reveal-item, .section .skill-category").forEach((item) => {
        item.classList.add("is-visible");
      });
      gsapContext?.revert();
      gsapContext = null;
      gsapTimelineDriven = false;
      lenisTicker && gsap?.ticker.remove(lenisTicker);
      lenisTicker = null;
      lenis?.destroy();
      lenis = null;
      updateScrollUI();
      return;
    }

    startRevealMotion();
    setupGSAP(false);
    if (Lenis) startLenis();
    else loadLenis();
    if (sceneController) sceneController.resume();
    else loadThreeScene();
  }

  if (reducedMotionQuery.addEventListener) reducedMotionQuery.addEventListener("change", onReducedMotionChange);
  else reducedMotionQuery.addListener(onReducedMotionChange);

  window.addEventListener("pagehide", (event) => {
    if (event.persisted) {
      sceneController?.pause();
      return;
    }
    sceneController?.destroy();
    sectionObserver?.disconnect();
    revealObserver?.disconnect();
    window.clearTimeout(revealFallbackTimer);
    window.clearTimeout(deferredTimer);
    if (deferredIdleId && "cancelIdleCallback" in window) window.cancelIdleCallback(deferredIdleId);
    if (refreshFrame) cancelAnimationFrame(refreshFrame);
    clearPointerMotion();
    gsapContext?.revert();
    if (lenisTicker && gsap?.ticker) gsap.ticker.remove(lenisTicker);
    lenis?.destroy();
    if (reducedMotionQuery.removeEventListener) reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
    else reducedMotionQuery.removeListener(onReducedMotionChange);
  }, { once: true });

  window.addEventListener("pageshow", (event) => {
    if (event.persisted && !state.reducedMotion) sceneController?.resume();
  });
});

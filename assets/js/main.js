// Project Data
const projectsData = [
  {
    name: "Neural Network Digit Classifier",
    category: "ai",
    desc: "A custom feedforward neural network built from scratch in Python and PyTorch. Achieves 98%+ accuracy on the MNIST database with dynamic weight visualizations.",
    tech: ["Python", "PyTorch", "NumPy", "Matplotlib"],
    github: "https://github.com/nandinijha-placeholder/mnist-classifier",
    demo: "#",
    gradient: "from-indigo-600 to-violet-900",
    icon: `<svg class="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>`
  },
  {
    name: "Smart Tech Dashboard",
    category: "web",
    desc: "A premium glassmorphic administration panel featuring interactive charting, product analytics, and server status checks.",
    tech: ["HTML5", "CSS3", "Tailwind CSS", "Chart.js"],
    github: "https://github.com/nandinijha-placeholder/tech-dashboard",
    demo: "#",
    gradient: "from-cyan-600 to-indigo-900",
    icon: `<svg class="w-8 h-8 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>`
  },
  {
    name: "A* Pathfinding Visualizer",
    category: "programming",
    desc: "A graphical desktop tool demonstrating Dijkstra, A*, and BFS/DFS algorithms finding paths with custom walls, weights, and delays.",
    tech: ["C++", "SFML Library", "Data Structures"],
    github: "https://github.com/nandinijha-placeholder/pathfinder",
    demo: "#",
    gradient: "from-purple-600 to-blue-900",
    icon: `<svg class="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>`
  },
  {
    name: "AI-Powered Text Summarizer",
    category: "ai",
    desc: "A lightweight Chrome extension that parses current web content and feeds it into the OpenAI API to generate smart bulleted summaries.",
    tech: ["JavaScript", "OpenAI API", "WebExtensions", "CSS3"],
    github: "https://github.com/nandinijha-placeholder/ai-summarizer",
    demo: "#",
    gradient: "from-blue-600 to-cyan-900",
    icon: `<svg class="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1M19 20a2 2 0 002-2V8a2 2 0 00-2-2h-5a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h1m-1 4h2m-2 3h1"/></svg>`
  }
];

// Document Elements
document.addEventListener("DOMContentLoaded", () => {
  initCursorGlow();
  renderProjects("all");
  setupProjectFilters();
  setupNavbarScroll();
  setupMobileMenu();
  setupGSAPAnimations();
  setupContactForm();
  setupBackToTop();
  setupTimelineHighlights();
});

/* 1. Custom Cursor Glow */
function initCursorGlow() {
  const glow = document.querySelector(".cursor-glow");
  if (!glow) return;

  window.addEventListener("mousemove", (e) => {
    // Smooth follow using GSAP
    gsap.to(glow, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.15,
      ease: "power2.out"
    });
  });
}

/* 2. Project Card Rendering */
function renderProjects(filter) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const filtered = filter === "all" ? projectsData : projectsData.filter(p => p.category === filter);

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card glow-card glass-panel rounded-2xl flex flex-col overflow-hidden opacity-0 translate-y-4 transition-transform duration-300";
    
    // Tech tags HTML
    const tags = p.tech.map(t => `<span class="text-xs bg-slate-900/60 border border-slate-800 text-slate-300 px-3 py-1 rounded-full">${t}</span>`).join("");

    card.innerHTML = `
      <div class="relative w-full h-48 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden border-b border-white/5 group">
        <!-- Abstract Tech Grid Lines inside header -->
        <div class="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_24px]"></div>
        <!-- Floating Accent Blob -->
        <div class="absolute w-24 h-24 bg-white/5 rounded-full filter blur-xl group-hover:scale-150 transition-transform duration-700"></div>
        <div class="z-10 relative flex flex-col items-center gap-2">
          ${p.icon}
          <span class="text-xs uppercase tracking-widest text-slate-300/80 font-mono font-medium">${p.category.toUpperCase()}</span>
        </div>
      </div>
      <div class="p-6 flex flex-col flex-grow">
        <h3 class="text-xl font-bold text-white mb-2 font-heading">${p.name}</h3>
        <p class="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">${p.desc}</p>
        <div class="flex flex-wrap gap-2 mb-6">
          ${tags}
        </div>
        <div class="flex items-center gap-4 mt-auto border-t border-slate-800/50 pt-4">
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2 px-4 rounded-xl border border-slate-700 hover:border-slate-500 hover:text-white transition-colors duration-200">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>
            GitHub
          </a>
          <a href="${p.demo}" class="flex-1 flex items-center justify-center gap-2 text-xs font-semibold py-2 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-colors duration-200">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
            Live Demo
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Stagger reveal on render
  gsap.to(".project-card", {
    opacity: 1,
    y: 0,
    stagger: 0.1,
    duration: 0.5,
    ease: "power2.out",
    overwrite: "auto"
  });
}

/* 3. Project Filter Listeners */
function setupProjectFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      // Remove active from all
      buttons.forEach(b => b.classList.remove("bg-violet-600", "text-white"));
      buttons.forEach(b => b.classList.add("text-slate-400", "hover:text-white"));
      
      // Add active to current
      btn.classList.remove("text-slate-400", "hover:text-white");
      btn.classList.add("bg-violet-600", "text-white");

      const filter = btn.getAttribute("data-filter");
      renderProjects(filter);
    });
  });
}

/* 4. Active Navigation Indicator & Sticky Navbar Blur */
function setupNavbarScroll() {
  const navbar = document.querySelector("nav");
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    // Add backdrop-blur and border when scrolled
    if (window.scrollY > 20) {
      navbar.classList.add("glass-nav");
      navbar.classList.remove("border-transparent");
    } else {
      navbar.classList.remove("glass-nav");
      navbar.classList.add("border-transparent");
    }
  });

  // Highlight active menu links
  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px", // triggers when section is dominant in viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("text-violet-400", "font-medium");
            link.classList.remove("text-slate-400");
          } else {
            link.classList.remove("text-violet-400", "font-medium");
            link.classList.add("text-slate-400");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));
}

/* 5. Mobile Hamburger Slide Overlay */
function setupMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = menuBtn.querySelector(".menu-icon-path");
  let isOpen = false;

  menuBtn.addEventListener("click", () => {
    isOpen = !isOpen;
    if (isOpen) {
      // Open
      mobileMenu.classList.remove("hidden");
      gsap.fromTo(mobileMenu, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" });
      
      // Transform hamburger to X
      menuIcon.setAttribute("d", "M6 18L18 6M6 6l12 12");
    } else {
      // Close
      gsap.to(mobileMenu, {
        opacity: 0,
        y: -20,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => mobileMenu.classList.add("hidden")
      });
      // Transform X to hamburger
      menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
    }
  });

  // Close mobile menu on links click
  const mobileLinks = mobileMenu.querySelectorAll("a");
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      isOpen = false;
      gsap.to(mobileMenu, {
        opacity: 0,
        y: -20,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => mobileMenu.classList.add("hidden")
      });
      menuIcon.setAttribute("d", "M4 6h16M4 12h16M4 18h16");
    });
  });
}

/* 6. GSAP Entrance Scroll Animations */
function setupGSAPAnimations() {
  // Check user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  // Set up ScrollTrigger register
  gsap.registerPlugin(ScrollTrigger);

  // Hero Section load animations
  const heroTL = gsap.timeline();
  heroTL.from(".hero-element", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power3.out"
  });

  // Section Headers Reveal
  const headers = document.querySelectorAll(".section-header");
  headers.forEach(header => {
    gsap.from(header, {
      scrollTrigger: {
        trigger: header,
        start: "top 80%",
        toggleActions: "play none none none"
      },
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out"
    });
  });

  // About Cards Fade/Slide
  gsap.from(".about-card", {
    scrollTrigger: {
      trigger: "#about",
      start: "top 75%"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out",
    onComplete: startCounters // trigger statistic number counters when seen
  });

  // Skill groups reveal
  gsap.from(".skill-group", {
    scrollTrigger: {
      trigger: "#skills",
      start: "top 75%"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: "power2.out"
  });

  // Timeline node animations
  const timelineNodes = document.querySelectorAll(".timeline-node");
  timelineNodes.forEach(node => {
    gsap.from(node, {
      scrollTrigger: {
        trigger: node,
        start: "top 80%"
      },
      scale: 0.5,
      opacity: 0,
      duration: 0.5,
      ease: "back.out(1.7)"
    });
  });

  // Timeline cards slide-in
  const timelineCards = document.querySelectorAll(".timeline-card");
  timelineCards.forEach((card, index) => {
    const fromDirection = index % 2 === 0 ? -60 : 60;
    gsap.from(card, {
      scrollTrigger: {
        trigger: card,
        start: "top 85%"
      },
      x: fromDirection,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out"
    });
  });

  // Goals section items
  gsap.from(".goal-item", {
    scrollTrigger: {
      trigger: "#goals",
      start: "top 75%"
    },
    scale: 0.9,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "power2.out"
  });
}

/* 7. Counter Statistics Animation */
function startCounters() {
  const counters = document.querySelectorAll(".stat-num");
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    const suffix = counter.getAttribute("data-suffix") || "";
    let count = 0;
    
    // Smooth counting interval
    const duration = 1500; // 1.5s
    const frameRate = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameRate);
    const increment = target / totalFrames;
    let currentFrame = 0;

    const timer = setInterval(() => {
      currentFrame++;
      count += increment;
      if (currentFrame >= totalFrames) {
        counter.innerText = target + suffix;
        clearInterval(timer);
      } else {
        counter.innerText = Math.floor(count) + suffix;
      }
    }, frameRate);
  });
}

/* 8. Contact Form Visual Handler */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector("button[type='submit']");
    const originalText = submitBtn.innerHTML;
    
    // Show spinner/sending visual
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-4.5 w-4.5 text-white inline-block" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Sending...
    `;

    // Mock send delay
    setTimeout(() => {
      // Clear inputs
      form.reset();
      
      // Re-enable button
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      // Show toast/success modal feedback
      formFeedback.classList.remove("hidden", "opacity-0");
      formFeedback.classList.add("flex");
      
      // Auto-hide feedback after 5 seconds
      setTimeout(() => {
        gsap.to(formFeedback, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => {
            formFeedback.classList.add("hidden");
            formFeedback.classList.remove("flex");
          }
        });
      }, 5000);
    }, 1500);
  });
}

/* 9. Back to Top Smooth Scrolling */
function setupBackToTop() {
  const backToTop = document.getElementById("back-to-top");
  if (!backToTop) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.remove("hidden", "opacity-0", "translate-y-4");
      backToTop.classList.add("opacity-100");
    } else {
      backToTop.classList.add("opacity-0", "translate-y-4");
      setTimeout(() => {
        if (window.scrollY <= 500) backToTop.classList.add("hidden");
      }, 300);
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* 10. Timeline Node Highlight logic */
function setupTimelineHighlights() {
  const timelineCards = document.querySelectorAll(".timeline-card");
  const nodes = document.querySelectorAll(".timeline-node");

  window.addEventListener("scroll", () => {
    timelineCards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const node = nodes[idx];
      if (node && rect.top < window.innerHeight * 0.75 && rect.bottom > 100) {
        // Highlight active nodes on scroll
        node.classList.add("bg-cyan-400", "scale-125");
        node.classList.remove("bg-slate-800");
      } else if (node) {
        node.classList.remove("bg-cyan-400", "scale-125");
        node.classList.add("bg-slate-800");
      }
    });
  });
}

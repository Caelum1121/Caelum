/* =========================================================
   CAELUM CHANG — PEGBOARD & SCROLLABLE ARCHIVE INTERACTIONS
   ========================================================= */

const PROJECTS = [
  {
    id: "hearkind-ios",
    year: "2026",
    title: "HearKind – Family-Centered Hearing Wellness iOS App",
    domain: "iOS / Audio & Accessibility",
    primaryStack: "SwiftUI, AVFoundation, Swift Charts, Vision",
    role: "iOS & Accessibility Engineer",
    image: "./assets/project-hearkind.jpg",
    accentBg: "#7c9898",
    tags: [
      "Swift",
      "SwiftUI",
      "AVFoundation",
      "Swift Charts",
      "Vision OCR",
      "Swift Student Challenge"
    ],
    summary:
      "Offline-first iOS hearing wellness app empowering older adults to track 7-day hearing trends and share plain-language Care Summaries with family—prioritizing dignity over surveillance.",
    highlights: [
      "AVAudioEngine live ambient room-noise calibration and click-free pure-tone frequency synthesis (500 Hz–4 kHz) paired with AVSpeechSynthesizer speech-in-noise checks.",
      "Swift Charts 7-day Weekly Check-in Cycle correlating daily hearing checks with Listening Habits aligned to WHO/Apple 80 dB Safe Listening thresholds.",
      "Elder-first ergonomics (56pt+ targets, AX5 Dynamic Type, VoiceOver) with ImageRenderer clinic PDF export and offline Vision OCR medical document archiving."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Caelum1121/HeardKind" }
    ]
  },
  {
    id: "smartlight-ios",
    year: "2026",
    title: "SmartLight – Circadian Bedside Lamp & Sleep System",
    domain: "iOS / watchOS / BLE IoT",
    primaryStack: "SwiftUI, CoreBluetooth, HealthKit, watchOS",
    role: "Apple Platforms & BLE Systems Engineer",
    image: "./assets/project-smartlight.jpg",
    accentBg: "#b58b52",
    tags: [
      "SwiftUI",
      "watchOS",
      "CoreBluetooth",
      "HealthKit",
      "Swift Charts",
      "macOS Virtual ESP32"
    ],
    summary:
      "Cross-platform smart circadian bedside lighting ecosystem (iOS, watchOS, and macOS Virtual ESP32 simulator) pairing Apple Watch sleep detection with a custom BLE dual-CCT lamp protocol.",
    highlights: [
      "Custom 6–16 byte little-endian BLE GATT binary protocol (SmartLightKit) driving logarithmic human-eye dimming, dual-CCT color temperature, and local RTC schedules.",
      "Apple Watch sleep-onset detection (heart-rate drop + wrist stillness) with 45s fade-out undo, 2% amber nightlight on movement, and Digital Crown dimming.",
      "Built-in macOS CoreBluetooth Virtual ESP32 peripheral simulator and 35-second full-night sandbox for hardware-free end-to-end BLE testing."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Caelum1121/SmartLight" }
    ]
  },
  {
    id: "rentxe-platform",
    year: "2026",
    title: "RentXe – Motorbike & Car Rental Marketplace",
    domain: "Full-Stack / Process & Tools",
    primaryStack: "Java 21, Spring Boot, React 18, Docker",
    role: "Product Owner & Backend Engineer",
    image: "./assets/project-rentxe.png",
    accentBg: "#7d91a8",
    tags: [
      "Java 21",
      "Spring Boot",
      "React 18",
      "MySQL",
      "Docker Compose",
      "GitHub Actions CI/CD"
    ],
    summary:
      "Full-stack online motorbike and car rental marketplace engineered under Agile/Scrum practices for RMIT Software Engineering: Process & Tools, featuring a modular monolith backend and automated CI/CD.",
    highlights: [
      "Java 21 & Spring Boot Modular Monolith (identity, company, vehicle, search, booking, rental, review, admin, and AI Rental Assistant) backed by MySQL 8.",
      "React 18 SPA with Bootstrap 5 and 22-screen Figma design system, containerized with multi-service Docker Compose.",
      "Automated GitHub Actions CI/CD pipeline running JUnit 5 + Mockito + JaCoCo coverage gates, Vite builds, and GHCR container smoke tests."
    ],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/BuiPhuongDongQuan/sept-2026-team-project-group-15"
      }
    ]
  },
  {
    id: "digital-passport",
    year: "2025",
    title: "Digital Product Passport & IoT Traceability Platform",
    domain: "Cloud / AI / Blockchain",
    primaryStack: "AWS, Polygon, Isolation Forest",
    role: "Lead Cloud & Software Architect",
    image: "./assets/project-digital-passport.png",
    accentBg: "#9ca376",
    tags: [
      "AWS (EC2/Lambda)",
      "Polygon Blockchain",
      "Isolation Forest AI",
      "RDS PostgreSQL",
      "IoT & OCR",
      "UFLPA Compliance"
    ],
    summary:
      "Enterprise-grade AI and blockchain-powered supply chain traceability platform engineered to streamline compliance with the U.S. Uyghur Forced Labor Prevention Act (UFLPA) for garment manufacturing.",
    highlights: [
      "AWS EC2, Lambda, RDS PostgreSQL, and S3 pipeline converting factory IoT telemetry and OCR intake logs into standardized daily records.",
      "Tri-fold anomaly detection combining Rules, Z-Score/IQR statistics, and Isolation Forest consensus verdicts.",
      "SHA-256 hash chains compressed into daily Merkle roots and anchored on the Polygon blockchain for immutable audit proofs."
    ],
    links: [
      { label: "Showcase Website", url: "https://www.rmitvn-showcase.com/thetrailblazers" }
    ]
  },
  {
    id: "devops-k3s",
    year: "2025",
    title: "Automated Cloud-Native CI/CD & Kubernetes Infrastructure",
    domain: "DevOps / Infrastructure",
    primaryStack: "Jenkins, K3s, Docker, Ansible",
    role: "DevOps & Systems Infrastructure Engineer",
    image: "./assets/Project-3.png",
    accentBg: "#9b96a8",
    tags: [
      "Jenkins",
      "Kubernetes K3s",
      "Docker",
      "Ansible",
      "Prometheus",
      "Node Exporter"
    ],
    summary:
      "Multi-node production-ready CI/CD infrastructure automating build, test, provisioning, and zero-downtime microservices delivery.",
    highlights: [
      "Declarative Jenkins multi-branch pipelines integrated with Docker multi-stage builds.",
      "Ansible Playbooks for automated server provisioning and staging/production parity.",
      "Kubernetes (K3s) orchestration with Ingress routing, liveness probes, self-healing pod recovery, and Prometheus observability."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Caelum1121/cosc2767-devops-project" }
    ]
  },
  {
    id: "trash-ios",
    year: "2025",
    title: "TRASH! – Gamified Waste Sorting iOS App",
    domain: "iOS / On-Device ML",
    primaryStack: "Swift, SwiftUI, CoreML, Vision",
    role: "iOS & Machine Learning Engineer",
    image: "./assets/project-trash-ios.png",
    accentBg: "#8ba190",
    tags: [
      "Swift",
      "SwiftUI",
      "Apple CoreML",
      "CoreData",
      "Vision Framework"
    ],
    summary:
      "Offline-first iOS application educating users on waste classification through real-time on-device machine learning and physics-based gamification.",
    highlights: [
      "Apple CoreML + Vision Framework for real-time camera-based waste classification without network latency.",
      "Interactive drag-and-drop physics-based categorization game and timed quiz built in SwiftUI.",
      "Offline-first local persistence powered by Apple CoreData."
    ],
    links: [
      { label: "GitHub Repository", url: "https://github.com/Caelum1121/trash-ios-app" }
    ]
  },
  {
    id: "genius-ticket",
    year: "2024",
    title: "Commercial Full-Stack Event Ticketing System",
    domain: "Full-Stack Web",
    primaryStack: "React, Node.js, MySQL ACID",
    role: "Full Stack Developer",
    image: "./assets/project-1.png",
    accentBg: "#ba947f",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MySQL ACID",
      "JWT Auth",
      "REST APIs"
    ],
    summary:
      "Scalable commercial event ticketing platform featuring real-time seat reservation, shopping cart checkout, and community discussion forums.",
    highlights: [
      "Normalized MySQL schema with ACID transactions and pessimistic locking to eliminate race conditions during high-concurrency booking.",
      "Modular Node.js/Express RESTful APIs with JWT session authentication and role-based access control (RBAC).",
      "Dynamic interactive seat selection map and checkout flow built with React."
    ],
    links: [
      {
        label: "Live Demo",
        url: "https://cosc3060-2024-final-project-team-genius-r4xi.onrender.com/"
      }
    ]
  },
  {
    id: "etong-corporate",
    year: "2024",
    title: "Corporate Commercial Showcase for ETONG",
    domain: "Commercial Web",
    primaryStack: "Node.js, Express, SCSS / BEM",
    role: "Lead Web Developer",
    image: "./assets/project-2.png",
    accentBg: "#93a0ab",
    tags: [
      "Node.js",
      "Express",
      "SCSS / BEM",
      "MVC Pattern",
      "Production"
    ],
    summary:
      "Production corporate showcase website featuring a dynamic product catalog, multi-category routing, and responsive customer inquiry forms.",
    highlights: [
      "Clean Model-View-Controller (MVC) architecture in Node.js and Express.",
      "Modular responsive styling authored in SCSS following BEM conventions.",
      "Sub-second page loads achieving Lighthouse performance scores above 90."
    ],
    links: [
      { label: "Live Demo", url: "https://etong.onrender.com/" }
    ]
  }
];

let currentProjectIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  runLoader();
  renderWorksList();
  renderWorksStream();
  bindViewSwitching();
  bindModals();
  bindAccordionContact();
  bindProjectViewerControls();
});

function runLoader() {
  const loader = document.getElementById("loader");
  const percentEl = document.getElementById("loader-percent");
  if (!loader || !percentEl) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    percentEl.textContent = "100%";
    loader.classList.add("hidden");
    return;
  }

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress >= 100) {
      progress = 100;
      percentEl.textContent = "100%";
      clearInterval(interval);
      setTimeout(() => {
        loader.classList.add("hidden");
      }, 220);
    } else {
      percentEl.textContent = `${progress}%`;
    }
  }, 60);
}

function bindViewSwitching() {
  const boardView = document.getElementById("board-view");
  const worksView = document.getElementById("works-view");

  function showWorks() {
    closeAllModals();
    boardView.classList.remove("active-view");
    worksView.classList.add("active-view");
    worksView.setAttribute("aria-hidden", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function showBoard() {
    closeAllModals();
    worksView.classList.remove("active-view");
    boardView.classList.add("active-view");
    worksView.setAttribute("aria-hidden", "true");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.querySelectorAll('[data-action="open-works"]').forEach((btn) => {
    btn.addEventListener("click", showWorks);
  });

  document.querySelectorAll('[data-action="open-board"]').forEach((btn) => {
    btn.addEventListener("click", showBoard);
  });

  document.querySelectorAll("[data-scroll-top]").forEach((btn) => {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function bindModals() {
  document.querySelectorAll("[data-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const id = trigger.getAttribute("data-modal");
      openModalById(id);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((closer) => {
    closer.addEventListener("click", () => {
      const modal = closer.closest(".peg-modal");
      if (modal) closeModalElement(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      return;
    }

    const projectModal = document.getElementById("modal-project");
    if (projectModal && projectModal.classList.contains("open")) {
      if (e.key === "ArrowLeft") {
        openProjectByIndex((currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
      } else if (e.key === "ArrowRight") {
        openProjectByIndex((currentProjectIndex + 1) % PROJECTS.length);
      }
    }
  });
}

function bindAccordionContact() {
  const strips = document.querySelectorAll("#accordion-postage .postage-strip");
  strips.forEach((strip) => {
    const activate = () => {
      strips.forEach((s) => s.classList.remove("active"));
      strip.classList.add("active");
    };
    strip.addEventListener("mouseenter", activate);
    strip.addEventListener("click", activate);
    strip.addEventListener("focus", activate);
  });
}

function openModalById(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  closeAllModals();
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModalElement(modal) {
  modal.classList.remove("open");
  if (!document.querySelector(".peg-modal.open")) {
    document.body.style.overflow = "";
  }
}

function closeAllModals() {
  document.querySelectorAll(".peg-modal.open").forEach((m) => m.classList.remove("open"));
  document.body.style.overflow = "";
}

function renderWorksList() {
  const listEl = document.getElementById("works-list");
  const hoverPreview = document.getElementById("works-hover-preview");
  const hoverImg = document.getElementById("works-hover-img");
  if (!listEl) return;

  listEl.innerHTML = "";

  PROJECTS.forEach((proj, idx) => {
    const row = document.createElement("button");
    row.type = "button";
    row.className = "works-row";
    row.innerHTML = `
      <span class="works-row-year">${proj.year}</span>
      <span class="works-row-title">${proj.title}</span>
      <span class="works-row-domain">${proj.domain}</span>
      <span class="works-row-stack">${proj.primaryStack}</span>
    `;

    row.addEventListener("mouseenter", () => {
      if (hoverPreview && hoverImg) {
        hoverImg.src = proj.image;
        hoverImg.alt = proj.title;
        hoverPreview.classList.add("visible");
      }
    });

    row.addEventListener("mouseleave", () => {
      if (hoverPreview) {
        hoverPreview.classList.remove("visible");
      }
    });

    row.addEventListener("click", () => {
      const targetCard = document.getElementById(`project-card-${proj.id}`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    listEl.appendChild(row);
  });
}

function renderWorksStream() {
  const streamEl = document.getElementById("works-cards-stream");
  if (!streamEl) return;

  streamEl.innerHTML = "";

  PROJECTS.forEach((proj, idx) => {
    const card = document.createElement("article");
    card.id = `project-card-${proj.id}`;
    card.className = "stream-project-card";

    const linksHtml = proj.links
      .map(
        (l) =>
          `<a class="stream-btn" href="${l.url}" target="_blank" rel="noopener">${l.label} &nearr;</a>`
      )
      .join("");

    const tagsHtml = proj.tags
      .map((t) => `<span class="stream-tag">${t}</span>`)
      .join("");

    const highlightsHtml = proj.highlights
      .map((h) => `<li>${h}</li>`)
      .join("");

    card.innerHTML = `
      <div class="stream-visual">
        <img src="${proj.image}" alt="${proj.title}" data-open-case="${idx}" />
      </div>
      <div class="stream-body" style="background: ${proj.accentBg};">
        <div>
          <div class="stream-meta-top">
            <span>${String(idx + 1).padStart(2, "0")} / ${proj.domain.toUpperCase()}</span>
            <span>${proj.year}</span>
          </div>
          <h2 class="stream-title">${proj.title}</h2>
          <div class="stream-role">${proj.role}</div>
        </div>
        <p class="stream-desc">${proj.summary}</p>
        <ul class="stream-highlights">${highlightsHtml}</ul>
        <div class="stream-tags">${tagsHtml}</div>
        <div class="stream-actions">
          ${linksHtml}
          <button type="button" class="stream-btn outline" data-open-case="${idx}">Expand Viewer &nearr;</button>
        </div>
      </div>
    `;

    card.querySelectorAll("[data-open-case]").forEach((el) => {
      el.addEventListener("click", () => openProjectByIndex(idx));
    });

    streamEl.appendChild(card);
  });
}

function bindProjectViewerControls() {
  const prevBtn = document.getElementById("proj-prev-btn");
  const nextBtn = document.getElementById("proj-next-btn");

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      openProjectByIndex((currentProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      openProjectByIndex((currentProjectIndex + 1) % PROJECTS.length);
    });
  }
}

function openProjectByIndex(index) {
  currentProjectIndex = index;
  const proj = PROJECTS[index];

  document.getElementById("proj-bar-meta").textContent =
    `${String(index + 1).padStart(2, "0")} / ${String(PROJECTS.length).padStart(2, "0")} — ${proj.domain.toUpperCase()}`;

  const mainImg = document.getElementById("proj-modal-img");
  mainImg.src = proj.image;
  mainImg.alt = proj.title;

  document.getElementById("proj-modal-title").textContent = proj.title;
  document.getElementById("proj-modal-year").textContent = proj.year;
  document.getElementById("proj-modal-role").textContent = proj.role;
  document.getElementById("proj-modal-summary").textContent = proj.summary;

  const infoPanel = document.getElementById("proj-info-panel");
  infoPanel.style.background = proj.accentBg;

  const tagsEl = document.getElementById("proj-modal-tags");
  tagsEl.innerHTML = proj.tags
    .map((t) => `<span class="proj-tag-pill">${t}</span>`)
    .join("");

  const highlightsEl = document.getElementById("proj-modal-highlights");
  highlightsEl.innerHTML = proj.highlights
    .map((h) => `<li>${h}</li>`)
    .join("");

  const linksEl = document.getElementById("proj-modal-links");
  linksEl.innerHTML = proj.links
    .map(
      (l) =>
        `<a class="proj-ext-link" href="${l.url}" target="_blank" rel="noopener">${l.label} &nearr;</a>`
    )
    .join("");

  const stripEl = document.getElementById("proj-thumb-strip");
  stripEl.innerHTML = "";
  PROJECTS.forEach((p, idx) => {
    const thumb = document.createElement("button");
    thumb.type = "button";
    thumb.className = `proj-thumb-btn${idx === index ? " active" : ""}`;
    thumb.setAttribute("aria-label", `View ${p.title}`);
    thumb.innerHTML = `<img src="${p.image}" alt="${p.title}" />`;
    thumb.addEventListener("click", () => openProjectByIndex(idx));
    stripEl.appendChild(thumb);
  });

  openModalById("modal-project");
}

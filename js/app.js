(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const esc = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Focus Pillars & Stats
  const pillarsEl = document.getElementById("focus-pillars");
  if (pillarsEl) {
    pillarsEl.innerHTML = data.focusPillars
      .map((p) => `<div class="pillar-chip"><span>${esc(p.num)} //</span>${esc(p.label)}</div>`)
      .join("");
  }

  const statsEl = document.getElementById("stats-grid");
  if (statsEl) {
    statsEl.innerHTML = data.stats
      .map(
        (s) => `
      <div class="stat-card">
        <strong>${esc(s.value)}</strong>
        <span>${esc(s.label)}</span>
      </div>`
      )
      .join("");
  }

  const codingEl = document.getElementById("coding-stats");
  if (codingEl) {
    codingEl.innerHTML = data.codingStats
      .map(
        (c) => `
      <div class="coding-pill">
        <strong>${esc(c.solved)}</strong>
        <span class="plat-name">${esc(c.platform)}</span>
        <span class="plat-sub">${esc(c.metric)}</span>
      </div>`
      )
      .join("");
  }

  // ==========================================================================
  // 3D MOUSE-TILT + SPECULAR GLARE HELPER
  // ==========================================================================
  const bind3DTilt = (elements) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    elements.forEach((el) => {
      el.addEventListener("mousemove", (ev) => {
        const rect = el.getBoundingClientRect();
        const x = ev.clientX - rect.left;
        const y = ev.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -10;
        const ry = ((x / rect.width) - 0.5) * 12;
        el.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
        el.style.setProperty("--my", `${(y / rect.height) * 100}%`);
        el.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
      });
    });
  };

  // ==========================================================================
  // 3D INTERACTIVE PROJECT CAROUSEL + FLAT GRID TOGGLE
  // ==========================================================================
  const carouselStage = document.getElementById("carousel-stage");
  const stageDotsEl = document.getElementById("stage-dots");
  const activeNameEl = document.getElementById("active-exhibit-name");
  const carouselWrapper = document.getElementById("carousel-wrapper");
  const flatWrap = document.getElementById("flat-projects-wrap");
  const toggleViewBtn = document.getElementById("toggle-view-btn");
  const projectsGrid = document.getElementById("projects-grid");

  let activeIdx = 0;
  const total = data.projects.length;

  const positionCarousel = () => {
    if (!carouselStage) return;
    const cards = carouselStage.querySelectorAll(".exhibit-card");
    const dots = stageDotsEl?.querySelectorAll(".stage-dot") || [];
    const spread = window.innerWidth < 680 ? 230 : 340;

    cards.forEach((card, i) => {
      let offset = i - activeIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      const isCenter = offset === 0;
      const translateX = offset * spread;
      const translateZ = -abs * 150;
      const rotateY = offset * -20;
      const scale = isCenter ? 1 : Math.max(0.76, 1 - abs * 0.13);
      const opacity = abs > 2 ? 0 : isCenter ? 1 : Math.max(0.35, 0.85 - abs * 0.25);

      card.classList.toggle("is-active", isCenter);
      card.style.transform = `translateX(calc(-50% + ${translateX}px)) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(20 - abs);
      card.style.pointerEvents = abs > 2 ? "none" : "auto";
    });

    dots.forEach((d, i) => d.classList.toggle("active", i === activeIdx));
    if (activeNameEl && data.projects[activeIdx]) {
      activeNameEl.textContent = data.projects[activeIdx].title;
    }
  };

  const renderCarousel = () => {
    if (!carouselStage || !stageDotsEl) return;

    carouselStage.innerHTML = data.projects
      .map(
        (p, idx) => `
      <article class="exhibit-card ${idx === activeIdx ? "is-active" : ""}" data-idx="${idx}">
        <div>
          <div class="exhibit-header">
            <span class="exhibit-num">${esc(p.exhibit)}</span>
            <span class="project-badge">${esc(p.badge)}</span>
          </div>
          <div class="exhibit-invention">${esc(p.invention)}</div>
          <h3 class="exhibit-title">${esc(p.title)}</h3>
          <p class="exhibit-summary">${esc(p.summary)}</p>
          <div class="exhibit-metrics">
            ${p.metrics
            .map(
              (m) => `
              <div class="metric-box">
                <strong>${esc(m.val)}</strong>
                <span>${esc(m.lbl)}</span>
              </div>`
            )
            .join("")}
          </div>
        </div>
        <div>
          <div class="exhibit-hw">${esc(p.hardware)}</div>
          <div class="exhibit-footer">
            <span class="repo-slug">${esc(p.repoName)}</span>
            <a
              href="${esc(p.githubUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              Open on GitHub ↗
            </a>
          </div>
        </div>
      </article>`
      )
      .join("");

    stageDotsEl.innerHTML = data.projects
      .map(
        (_, i) =>
          `<button class="stage-dot ${i === activeIdx ? "active" : ""}" data-idx="${i}">0${i + 1}</button>`
      )
      .join("");

    positionCarousel();
  };

  const goToProject = (nextIdx) => {
    activeIdx = ((nextIdx % total) + total) % total;
    positionCarousel();
  };

  renderCarousel();

  document.getElementById("prev-project")?.addEventListener("click", () => goToProject(activeIdx - 1));
  document.getElementById("next-project")?.addEventListener("click", () => goToProject(activeIdx + 1));

  stageDotsEl?.addEventListener("click", (ev) => {
    const dot = ev.target.closest(".stage-dot");
    if (dot) goToProject(Number(dot.dataset.idx));
  });

  if (carouselStage) {
    let startX = 0;
    let dragging = false;

    carouselStage.addEventListener("pointerdown", (ev) => {
      if (ev.target.closest("a")) return;
      dragging = true;
      startX = ev.clientX;
    });

    window.addEventListener("pointerup", (ev) => {
      if (!dragging) return;
      dragging = false;
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 45) {
        goToProject(dx < 0 ? activeIdx + 1 : activeIdx - 1);
      } else {
        const card = ev.target.closest(".exhibit-card");
        if (card) {
          const idx = Number(card.dataset.idx);
          if (idx !== activeIdx) goToProject(idx);
        }
      }
    });

    carouselStage.addEventListener("keydown", (ev) => {
      if (ev.key === "ArrowRight") goToProject(activeIdx + 1);
      if (ev.key === "ArrowLeft") goToProject(activeIdx - 1);
    });
  }

  window.addEventListener("resize", positionCarousel);

  const renderProjects = (filter = "all") => {
    if (!projectsGrid) return;
    const list =
      filter === "all" ? data.projects : data.projects.filter((p) => p.category === filter);

    projectsGrid.innerHTML = list
      .map(
        (p) => `
      <a
        href="${esc(p.githubUrl)}"
        target="_blank"
        rel="noopener noreferrer"
        class="card-3d"
        aria-label="Open ${esc(p.title)} on GitHub"
      >
        <div>
          <div class="project-top depth-1">
            <span class="project-cat">${esc(p.categoryLabel)}</span>
            <span class="project-badge">${esc(p.badge)}</span>
          </div>
          <h3 class="project-title depth-2">${esc(p.title)}</h3>
          <p class="project-summary depth-1">${esc(p.summary)}</p>
          <div class="project-metrics-mini depth-1">
            ${p.metrics
            .map(
              (m) => `
              <div class="metric-chip">
                <strong>${esc(m.val)}</strong>
                <span>${esc(m.lbl)}</span>
              </div>`
            )
            .join("")}
          </div>
        </div>
        <div class="depth-1">
          <div class="tech-row">
            ${p.tech.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}
          </div>
          <div class="project-footer">
            <span class="repo-slug">${esc(p.repoName)}</span>
            <span class="github-cta">View on GitHub ↗</span>
          </div>
        </div>
      </a>`
      )
      .join("");

    bind3DTilt(projectsGrid.querySelectorAll(".card-3d"));
  };

  renderProjects("all");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  if (toggleViewBtn && carouselWrapper && flatWrap) {
    toggleViewBtn.addEventListener("click", () => {
      const isFlat = !flatWrap.classList.contains("hidden");
      flatWrap.classList.toggle("hidden", isFlat);
      carouselWrapper.classList.toggle("hidden", !isFlat);
      toggleViewBtn.textContent = isFlat ? "Switch to Flat Grid" : "Switch to 3D Stage";
    });
  }

  // ==========================================================================
  // 3D MICROCONTROLLER & SILICON DECK
  // ==========================================================================
  const mcuGrid = document.getElementById("mcu-grid");
  if (mcuGrid && data.microcontrollers) {
    mcuGrid.innerHTML = data.microcontrollers
      .map(
        (m) => `
      <article class="mcu-card accent-${esc(m.accent)} reveal">
        <div class="mcu-die-header">
          <span class="mcu-chip-code">${esc(m.chipCode)}</span>
          <span class="mcu-pin-dot" title="Active Silicon"></span>
        </div>
        <h3 class="mcu-name">${esc(m.name)}</h3>
        <div class="mcu-arch">${esc(m.arch)}</div>
        <p class="mcu-role">${esc(m.role)}</p>
        <div class="mcu-used">USED IN // ${esc(m.usedIn)}</div>
        <div class="tech-row" style="margin-bottom:0">
          ${m.interfaces.map((iface) => `<span class="tech-tag">${esc(iface)}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");

    bind3DTilt(mcuGrid.querySelectorAll(".mcu-card"));
  }

  // ==========================================================================
  // INTERACTIVE RF SPECTRUM & CAPABILITIES LAB
  // ==========================================================================
  const specTabsEl = document.getElementById("spectrum-tabs");
  const specBarsEl = document.getElementById("spectrum-bars");
  const specBandEl = document.getElementById("spec-band");
  const specTitleEl = document.getElementById("spec-title");
  const specSubEl = document.getElementById("spec-sub");
  const specDescEl = document.getElementById("spec-desc");
  const specToolsEl = document.getElementById("spec-tools");

  const barProfiles = [
    [45, 78, 92, 65, 88, 96, 72, 54, 84, 60, 48, 70],
    [70, 52, 68, 94, 85, 62, 76, 90, 58, 66, 80, 50],
    [38, 64, 82, 75, 95, 88, 60, 45, 72, 91, 68, 55],
    [60, 86, 72, 58, 78, 90, 96, 82, 64, 74, 88, 62]
  ];

  if (specBarsEl) {
    specBarsEl.innerHTML = Array.from({ length: 12 })
      .map(() => `<div class="spec-bar" style="height: 40%"></div>`)
      .join("");
  }

  const setActiveBand = (idx) => {
    const pole = data.signalPoles[idx];
    if (!pole) return;
    document.querySelectorAll(".spec-tab").forEach((t, i) => t.classList.toggle("active", i === idx));
    if (specBandEl) specBandEl.textContent = `BAND ${pole.id} // ${pole.short}`;
    if (specTitleEl) specTitleEl.textContent = pole.title;
    if (specSubEl) specSubEl.textContent = pole.subtitle;
    if (specDescEl) specDescEl.textContent = pole.desc;
    if (specToolsEl) {
      specToolsEl.innerHTML = pole.tools.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("");
    }
    const heights = barProfiles[idx] || barProfiles[0];
    specBarsEl?.querySelectorAll(".spec-bar").forEach((bar, i) => {
      bar.style.height = `${heights[i] || 50}%`;
    });
  };

  if (specTabsEl) {
    specTabsEl.innerHTML = data.signalPoles
      .map(
        (p, i) =>
          `<button class="spec-tab ${i === 0 ? "active" : ""}" data-band="${i}">${esc(p.id)} // ${esc(p.short)}</button>`
      )
      .join("");
    specTabsEl.addEventListener("click", (ev) => {
      const btn = ev.target.closest(".spec-tab");
      if (btn) setActiveBand(Number(btn.dataset.band || 0));
    });
    setActiveBand(0);
  }

  // ==========================================================================
  // EXPERIENCE
  // ==========================================================================
  const expEl = document.getElementById("experience-list");
  if (expEl) {
    expEl.innerHTML = data.experience
      .map((e) => {
        const telemetryHtml =
          e.telemetryType === "pwm"
            ? `<div class="pwm-list">
                ${e.pwmChannels
              .map(
                (ch) => `
                  <div>
                    <div class="pwm-row-top">
                      <span>${esc(ch.name)}</span>
                      <span style="color:${ch.status === "SAFE_LOCK" ? "var(--coral)" : "var(--mint)"}">${esc(ch.duty)} • ${esc(ch.status)}</span>
                    </div>
                    <div class="pwm-bar-track">
                      <div class="pwm-bar-fill ${ch.status === "SAFE_LOCK" ? "fault" : ""}" style="width:${ch.width}%"></div>
                    </div>
                  </div>`
              )
              .join("")}
              </div>`
            : `<div class="smt-flow">
                ${e.smtStages
              .map((st, idx) => `<div class="smt-node"><span>0${idx + 1}</span>${esc(st)}</div>`)
              .join("")}
              </div>`;

        return `
        <article class="glass-card substation-card reveal">
          <div>
            <span class="substation-tag">${esc(e.substation)}</span>
            <div class="exp-header">
              <div>
                <h3 class="exp-role">${esc(e.role)}</h3>
                <div class="exp-org">${esc(e.org)}</div>
              </div>
              <span class="exp-period">${esc(e.period)}</span>
            </div>
            <ul class="exp-bullets">
              ${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
            </ul>
            <div class="tech-row" style="margin-bottom:0">
              ${e.tags.map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}
            </div>
          </div>
          <div class="substation-telemetry">
            <div class="telemetry-box-title">${esc(e.telemetryTitle)}</div>
            ${telemetryHtml}
            <div class="telemetry-footer" style="margin-top:0.85rem">
              <span>STATUS: VERIFIED</span>
              <span style="color:var(--mint)">ACTIVE</span>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  // Skills, Achievements, Certifications, Gallery
  const skillsEl = document.getElementById("skills-grid");
  if (skillsEl) {
    skillsEl.innerHTML = data.skills
      .map(
        (s) => `
      <div class="glass-card skill-card reveal">
        <h3>${esc(s.title)}</h3>
        <div class="skill-tags">
          ${s.items.map((item) => `<span class="skill-tag">${esc(item)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  const achEl = document.getElementById("achievements-grid");
  if (achEl) {
    achEl.innerHTML = data.achievements
      .map(
        (a) => `
      <div class="glass-card ach-card ${a.highlight ? "highlight" : ""} reveal">
        <span class="ach-rank">${esc(a.rank)}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.detail)}</p>
      </div>`
      )
      .join("");
  }

  const certsEl = document.getElementById("certs-grid");
  if (certsEl) {
    certsEl.innerHTML = data.certifications
      .map(
        (c) => `
      <div class="glass-card cert-card reveal">
        <h4>${esc(c.issuer)}</h4>
        <ul>
          ${c.items.map((item) => `<li>${esc(item)}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");
  }

  // Gallery & Lightbox
  const galleryEl = document.getElementById("gallery-grid");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");

  if (galleryEl) {
    galleryEl.innerHTML = data.gallery
      .map(
        (g) => `
      <article class="gallery-card reveal">
        <div class="gallery-media">
          ${g.image
            ? `<img src="${esc(g.image)}" alt="${esc(g.title)}" data-title="${esc(g.title)}" data-desc="${esc(g.caption)}" class="gallery-img" loading="lazy" />`
            : `<div class="gallery-placeholder">
                  <span>${esc(g.placeholderTag)}</span>
                  <p>Drop photo in <code>assets/gallery/</code> &amp; link in <code>data/portfolio-data.js</code></p>
                </div>`
          }
        </div>
        <div class="gallery-body">
          <span class="gallery-event">${esc(g.event)}</span>
          <h3>${esc(g.title)}</h3>
          <p>${esc(g.caption)}</p>
        </div>
      </article>`
      )
      .join("");

    galleryEl.addEventListener("click", (ev) => {
      const img = ev.target.closest(".gallery-img");
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = img.dataset.title || "";
      lightboxDesc.textContent = img.dataset.desc || "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  }

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (ev) => {
    if (ev.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeLightbox();
  });

  // Mobile Menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal on Scroll
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // Scroll Spy
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener(
    "scroll",
    () => {
      let current = "home";
      const scrollY = window.scrollY + 120;
      sections.forEach((sec) => {
        if (scrollY >= sec.offsetTop) current = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
      });
    },
    { passive: true }
  );

  // Subtle Coral + Violet Particle Network Canvas
  const canvas = document.getElementById("signal-canvas");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canvas && !prefersReduced) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const nodes = Array.from({ length: 24 }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.32,
      vy: (Math.random() - 0.5) * 0.32,
      color: idx % 2 === 0 ? "rgba(255, 90, 54, 0.38)" : "rgba(139, 92, 246, 0.38)"
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((n, i) => {
        n.x = (n.x + n.vx + width) % width;
        n.y = (n.y + n.vy + height) % height;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dist = Math.hypot(n.x - m.x, n.y - m.y);
          if (dist < 135) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.12 * (1 - dist / 135)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      });
      requestAnimationFrame(draw);
    };
    draw();
  }
})();

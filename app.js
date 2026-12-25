/* ==========================================================================
   PARTH CREATES — Luxury Editorial Portfolio Script (v2)
   ========================================================================== */

(() => {
  const WHATSAPP_BASE = "https://wa.me/919879915200";
  const EMAIL = "vaidhparth2@gmail.com";

  // 0. Subtle desktop magnetic cursor
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  if (dot && ring && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = `${mx}px`;
      dot.style.top = `${my}px`;
    }, { passive: true });

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
      requestAnimationFrame(tick);
    };
    tick();

    document.querySelectorAll("a, button, summary, .reel-frame").forEach((el) => {
      el.addEventListener("mouseenter", () => ring.classList.add("is-hover"));
      el.addEventListener("mouseleave", () => ring.classList.remove("is-hover"));
    });
  }

  // 1. Scroll progress bar + Sticky Navbar + Active Link
  const progressBar = document.querySelector(".scroll-progress");
  const navbar = document.querySelector(".navbar");
  const navLinks = Array.from(document.querySelectorAll('.navbar__links a[href^="#"]'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, scrollTop / maxScroll))})`;
    }
    if (navbar) {
      navbar.classList.toggle("is-scrolled", scrollTop > 36);
    }

    let currentId = "home";
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.36) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${currentId}`);
    });
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // 2. Mobile menu drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
    menuToggle.innerHTML = open
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16"/><path d="M4 17h16"/></svg>';
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => setMobileMenu(!mobileMenu.classList.contains("is-open")));
    mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMobileMenu(false)));
  }

  // 3. Reveal on scroll
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Subtle parallax on hero portrait
  const heroPortrait = document.querySelector(".hero__portrait-layer");
  const heroWordmark = document.querySelector(".hero__wordmark-wrap");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > window.innerHeight * 1.2) return;
    if (heroPortrait) heroPortrait.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
    if (heroWordmark) heroWordmark.style.transform = `translate3d(0, ${(y * 0.24).toFixed(1)}px, 0)`;
  }, { passive: true });

  // 5. Marquee toggle
  const marquee = document.getElementById("tools-marquee");
  const marqueeBtn = document.getElementById("marquee-toggle");
  if (marquee && marqueeBtn) {
    marqueeBtn.addEventListener("click", () => {
      const paused = marquee.classList.toggle("is-paused");
      marqueeBtn.setAttribute("aria-label", paused ? "Play marquee" : "Pause marquee");
      marqueeBtn.innerHTML = paused
        ? '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>'
        : '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
    });
  }

  // 6. Reel Filters (compact 1-box showcase)
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn"));
  const workGrid = document.querySelector(".work-grid");
  const workCards = Array.from(document.querySelectorAll(".work-card"));
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      let visibleCount = 0;
      workCards.forEach((card) => {
        const show = f === "all" || card.dataset.format === f;
        card.classList.toggle("is-hidden", !show);
        if (show) visibleCount += 1;
      });
      if (workGrid) workGrid.dataset.count = String(visibleCount);
    });
  });

  // 8. Video Playback & Cinema Lightbox
  const reelFrames = Array.from(document.querySelectorAll(".reel-frame"));
  function pauseAll(except) {
    reelFrames.forEach((frame) => {
      const v = frame.querySelector("video");
      if (!v || v === except) return;
      v.pause();
      frame.classList.remove("is-playing");
      const pl = frame.querySelector(".play-label");
      if (pl) pl.textContent = "Play";
    });
  }

  reelFrames.forEach((frame) => {
    const video = frame.querySelector("video");
    const overlay = frame.querySelector(".reel-overlay");
    const playBtn = frame.querySelector(".btn-play");
    const muteBtn = frame.querySelector(".btn-mute");
    const expandBtn = frame.querySelector(".btn-expand");
    const playLabel = frame.querySelector(".play-label");
    const muteLabel = frame.querySelector(".mute-label");
    if (!video) return;

    function togglePlay() {
      if (video.paused) {
        pauseAll(video);
        video.play().catch(() => {});
        frame.classList.add("is-playing");
        if (playLabel) playLabel.textContent = "Pause";
      } else {
        video.pause();
        frame.classList.remove("is-playing");
        if (playLabel) playLabel.textContent = "Play";
      }
    }

    if (overlay) overlay.addEventListener("click", togglePlay);
    if (playBtn) playBtn.addEventListener("click", togglePlay);
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        muteBtn.setAttribute("aria-pressed", String(!video.muted));
        if (muteLabel) muteLabel.textContent = video.muted ? "Muted" : "Sound";
      });
    }
    video.addEventListener("ended", () => {
      frame.classList.remove("is-playing");
      if (playLabel) playLabel.textContent = "Play";
    });
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        pauseAll(null);
        openCinema(
          expandBtn.dataset.src || video.getAttribute("src"),
          expandBtn.dataset.title || "Reel Preview",
          video.getAttribute("poster") || ""
        );
      });
    }
  });

  const cinemaModal = document.getElementById("cinema-modal");
  const cinemaVideo = document.getElementById("cinema-video");
  const cinemaTitle = document.getElementById("cinema-title");
  const cinemaClose = document.getElementById("cinema-close");

  function openCinema(src, title, poster) {
    if (!cinemaModal || !cinemaVideo) return;
    cinemaTitle.textContent = title;
    cinemaVideo.poster = poster;
    cinemaVideo.src = src;
    cinemaVideo.muted = false;
    cinemaModal.classList.add("is-open");
    cinemaModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    cinemaVideo.play().catch(() => {});
  }

  function closeCinema() {
    if (!cinemaModal || !cinemaVideo) return;
    cinemaVideo.pause();
    cinemaVideo.removeAttribute("src");
    cinemaVideo.load();
    cinemaModal.classList.remove("is-open");
    cinemaModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (cinemaClose) cinemaClose.addEventListener("click", closeCinema);
  if (cinemaModal) {
    cinemaModal.addEventListener("click", (e) => {
      if (e.target === cinemaModal) closeCinema();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCinema();
      closeInviteModal();
      setDrawer(false);
      setMobileMenu(false);
    }
  });

  // 8b. Interactive Digital Invitation Preview Modal
  const inviteModal = document.getElementById("invite-modal");
  const inviteFrame = document.getElementById("invite-frame");
  const inviteTitle = document.getElementById("invite-title");
  const inviteNewTab = document.getElementById("invite-new-tab");
  const inviteClose = document.getElementById("invite-close");

  function openInviteModal(src, title) {
    if (!inviteModal || !inviteFrame) return;
    inviteTitle.textContent = title || "Digital Invitation Preview";
    inviteFrame.src = src;
    if (inviteNewTab) inviteNewTab.href = src;
    inviteModal.classList.add("is-open");
    inviteModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeInviteModal() {
    if (!inviteModal || !inviteFrame) return;
    inviteFrame.src = "about:blank";
    inviteModal.classList.remove("is-open");
    inviteModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".btn-invite-preview").forEach((btn) => {
    btn.addEventListener("click", () => {
      openInviteModal(btn.dataset.src, btn.dataset.title);
    });
  });

  if (inviteClose) inviteClose.addEventListener("click", closeInviteModal);
  if (inviteModal) {
    inviteModal.addEventListener("click", (e) => {
      if (e.target === inviteModal) closeInviteModal();
    });
  }

  // 9. Services Accordion
  const serviceItems = Array.from(document.querySelectorAll(".service-item"));
  serviceItems.forEach((item) => {
    const trigger = item.querySelector(".service-trigger");
    const panel = item.querySelector(".service-panel");
    if (!trigger || !panel) return;
    trigger.addEventListener("click", () => {
      const willOpen = item.getAttribute("data-open") !== "true";
      serviceItems.forEach((other) => {
        other.setAttribute("data-open", "false");
        other.querySelector(".service-trigger")?.setAttribute("aria-expanded", "false");
        other.querySelector(".service-panel")?.setAttribute("aria-hidden", "true");
      });
      item.setAttribute("data-open", String(willOpen));
      trigger.setAttribute("aria-expanded", String(willOpen));
      panel.setAttribute("aria-hidden", String(!willOpen));
    });
  });

  // 10. Edit Suite Pipeline Tabs
  const pipelineData = [
    {
      step: "01 / 04",
      phase: "01 / HOOK & STRUCTURE",
      title: "Scroll-Stopping First 3 Seconds",
      desc: "Every reel begins with sharp clip selection, an intentional opening hook, and a rhythmic beat map built to hold attention past the drop-off window.",
      features: [
        { name: "Hook Engineering", sub: "Pattern-interrupt opening cut", tag: "0–3 sec" },
        { name: "Beat-Sync Timeline", sub: "Frame-accurate music cuts", tag: "30 / 60 fps" },
        { name: "Retention Pacing", sub: "Zero dead air or filler", tag: "High AVD" },
        { name: "Story Arc", sub: "Setup, build, and clean payoff", tag: "15–60 sec" },
      ],
      monitorTitle: "TIMELINE / BEAT MAP",
      image: "assets/images/poster-kheralu-edited.jpg",
      status: "HOOK LOCKED",
      metric: "9:16 + 16:9",
      cmd: "cut --sync=beat --hook=00:00.8 --trim-dead-air",
      tags: ["PACING: TIGHT", "MARKERS: 24", "RETENTION: HIGH"],
    },
    {
      step: "02 / 04",
      phase: "02 / MOTION & TRANSITIONS",
      title: "Speed Ramps, Masks & Typography",
      desc: "Fluid velocity curves, seamless match cuts, subject cutouts, and crisp PixelLab titles elevate phone footage into polished visual storytelling.",
      features: [
        { name: "Velocity Curves", sub: "Smooth ramp-in, snap-out", tag: "CapCut" },
        { name: "Cutout & Masking", sub: "Layered editorial reveals", tag: "Clean Matte" },
        { name: "Kinetic Captions", sub: "Styled on-beat subtitles", tag: "PixelLab" },
        { name: "Seamless Transitions", sub: "Whip, flash & motion blends", tag: "Insta Edits" },
      ],
      monitorTitle: "FX / MOTION COMPOSITOR",
      image: "assets/images/poster-spiderman-suit.jpg",
      status: "KEYFRAMES ACTIVE",
      metric: "SMOOTH EASE",
      cmd: "fx --ramp=bezier --mask=subject --type=kinetic",
      tags: ["CAPCUT", "GOOGLE FLOW", "SEAMLESS FX"],
    },
    {
      step: "03 / 04",
      phase: "03 / COLOR & MOOD",
      title: "Cinematic Color & Texture",
      desc: "Balanced exposure, sculptural contrast, protected skin tones, and atmospheric film palettes give every reel and vlog a cohesive signature identity.",
      features: [
        { name: "Exposure & Balance", sub: "Clean base correction first", tag: "Matched" },
        { name: "Moody Looks", sub: "Warm tungsten & cool steel grades", tag: "Custom Look" },
        { name: "Halation & Glow", sub: "Gentle highlight roll-off", tag: "Cinema Tone" },
        { name: "Crisp Sharpness", sub: "Clarity on mobile displays", tag: "1080p HD" },
      ],
      monitorTitle: "COLOR / GRADE SCOPE",
      image: "assets/images/poster-gymlifestyle.jpg",
      status: "GRADE APPLIED",
      metric: "REC.709",
      cmd: "grade --contrast=+18 --shadows=cool --skin=safe",
      tags: ["CINEMA GRADE", "SUBTLE GRAIN", "SKIN SAFE"],
    },
    {
      step: "04 / 04",
      phase: "04 / AUDIO & DELIVERY",
      title: "Sound Design & Master Export",
      desc: "Layered whooshes, risers, bass impacts, and clean dialogue levels exported at platform-tuned bitrates so Instagram and YouTube stay razor sharp.",
      features: [
        { name: "SFX Layering", sub: "Whooshes, hits & risers", tag: "Punchy" },
        { name: "Voice Clarity", sub: "Noise cleanup & balanced EQ", tag: "-14 LUFS" },
        { name: "Sharp Export", sub: "Optimized bitrate presets", tag: "1080p / 4K" },
        { name: "Fast Delivery", sub: "Sent via Drive or WhatsApp", tag: "Ready to Post" },
      ],
      monitorTitle: "EXPORT / MASTER RENDER",
      image: "assets/images/poster-dboss-gymlife.jpg",
      status: "READY TO POST",
      metric: "MP4 H.264",
      cmd: "export --res=1080x1920 --fps=30 --audio=-14lufs",
      tags: ["IG REELS", "YT SHORTS", "YOUTUBE HD"],
    },
  ];

  const pipeTabs = Array.from(document.querySelectorAll(".pipeline-tab"));
  const pipePanel = document.getElementById("pipeline-panel");
  const cycleBtn = document.getElementById("cycle-btn");
  let pipeIdx = 0;
  let pipeAuto = true;
  let pipeTimer = null;

  function renderPipeline(idx) {
    if (!pipePanel) return;
    pipeIdx = idx;
    const d = pipelineData[idx];
    pipeTabs.forEach((t, i) => {
      t.classList.toggle("is-active", i === idx);
      t.setAttribute("aria-pressed", String(i === idx));
    });
    pipePanel.innerHTML = `
      <div>
        <p class="pipeline-phase">${d.phase}</p>
        <h3 class="pipeline-title">${d.title}</h3>
        <p class="pipeline-desc">${d.desc}</p>
        <ul class="pipeline-features">
          ${d.features.map((f) => `<li><div><h4>${f.name}</h4><p>${f.sub}</p></div><span>${f.tag}</span></li>`).join("")}
        </ul>
      </div>
      <div class="monitor">
        <div class="monitor__top">
          <span>${d.monitorTitle}</span>
          <div class="monitor__dots" aria-hidden="true"><i></i><i></i><i></i></div>
        </div>
        <div class="monitor__frame">
          <img src="${d.image}" alt="${d.title} frame" loading="lazy" />
          <span class="monitor__step">${d.step}</span>
        </div>
        <div class="monitor__body">
          <div class="monitor__status"><span>${d.status}</span><span>${d.metric}</span></div>
          <p class="monitor__cmd"><b>&gt;</b>${d.cmd}</p>
          <div class="monitor__tags">${d.tags.map((t) => `<span>${t}</span>`).join("")}</div>
        </div>
      </div>
    `;
  }

  function startCycle() {
    clearInterval(pipeTimer);
    pipeTimer = window.setInterval(() => {
      if (pipeAuto) renderPipeline((pipeIdx + 1) % pipelineData.length);
    }, 5200);
  }

  pipeTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => {
      renderPipeline(i);
      startCycle();
    });
  });

  if (cycleBtn) {
    cycleBtn.addEventListener("click", () => {
      pipeAuto = !pipeAuto;
      cycleBtn.setAttribute("aria-pressed", String(pipeAuto));
      cycleBtn.innerHTML = pipeAuto
        ? '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg> Pause'
        : '<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Play';
    });
  }

  renderPipeline(0);
  startCycle();

  // 11. Contact Form -> WhatsApp / Email
  const form = document.getElementById("inquiry-form");
  const feedback = document.getElementById("form-feedback");
  const emailSendBtn = document.getElementById("send-email-btn");

  function buildMessage() {
    const name = (document.getElementById("c-name")?.value || "").trim();
    const email = (document.getElementById("c-email")?.value || "").trim();
    const service = document.getElementById("c-service")?.value || "Video Editing";
    const msg = (document.getElementById("c-message")?.value || "").trim();
    return {
      service,
      text: `Hi Parth! I'm ${name || "interested in working with you"}.\nService: ${service}\nEmail: ${email || "Not provided"}\n\nProject details: ${msg || "Let's discuss pricing and timeline."}`,
    };
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { text, service } = buildMessage();
      if (feedback) feedback.textContent = `Opening WhatsApp for "${service}"...`;
      const a = document.createElement("a");
      a.href = `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  }

  if (emailSendBtn) {
    emailSendBtn.addEventListener("click", () => {
      const { text, service } = buildMessage();
      if (feedback) feedback.textContent = `Opening email draft to ${EMAIL}...`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Editing Inquiry — ${service}`)}&body=${encodeURIComponent(text)}`;
    });
  }

  // 12. Floating Concierge Drawer
  const fabBook = document.getElementById("fab-book");
  const drawer = document.getElementById("booking-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerMsg = document.getElementById("drawer-msg");
  const drawerWaBtn = document.getElementById("drawer-wa-btn");

  function setDrawer(open) {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.toggle("is-open", open);
    drawerBackdrop.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
  }

  if (fabBook) fabBook.addEventListener("click", () => setDrawer(!drawer.classList.contains("is-open")));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawer(false));

  const quickReplies = {
    pricing: {
      reply: "Every edit is quoted based on length, complexity, transitions, and deadline. Send a quick reference reel on WhatsApp for a custom quote.",
      wa: "Hi Parth! I'd like to ask about pricing for a video edit.",
    },
    services: {
      reply: "Instagram Reels, YouTube Shorts, YouTube Videos, Cinematic Edits, Trending Reels, Photo Editing, Color Grading, Social Media Content, and Digital Invitation Cards for Weddings & Events.",
      wa: "Hi Parth! I want to book an editing or digital invitation service.",
    },
    tools: {
      reply: "Crafted using CapCut, Google Flow, Insta Edits, PixelLab, and mobile-first editing tools built for fast client turnarounds.",
      wa: "Hi Parth! I have footage ready and want to start an edit.",
    },
    reviews: {
      reply: "Previous client work and verified client reviews are showcased inside the Instagram Highlights on @parth_creates5.",
      wa: "Hi Parth! I saw your portfolio and would love to collaborate.",
    },
  };

  document.querySelectorAll("[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const info = quickReplies[btn.dataset.quick];
      if (!info) return;
      if (drawerMsg) drawerMsg.textContent = info.reply;
      if (drawerWaBtn) drawerWaBtn.href = `${WHATSAPP_BASE}?text=${encodeURIComponent(info.wa)}`;
    });
  });
})();

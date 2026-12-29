(function () {
  const episodes = (window.TQFT_EPISODES || []).slice().sort((a, b) => a.day - b.day);
  const manifest = window.TQFT_MANIFEST || { roadmap: [] };
  let activeCleanups = [];
  let currentId = null;

  const epNav = document.getElementById("episodeNav");
  const upcomingNav = document.getElementById("upcomingNav");
  const articleRoot = document.getElementById("articleRoot");
  const progressBadge = document.getElementById("progressBadge");
  const progressFill = document.getElementById("progressFill");
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const themeToggle = document.getElementById("themeToggle");
  const themeToggleMobile = document.getElementById("themeToggleMobile");
  const lightbox = document.getElementById("lightbox");
  const lightboxBody = document.getElementById("lightboxBody");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const roadmapModal = document.getElementById("roadmapModal");
  const roadmapList = document.getElementById("roadmapList");
  const openRoadmapBtn = document.getElementById("openRoadmapBtn");
  const roadmapClose = document.getElementById("roadmapClose");

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tqft_theme", theme);
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "切换亮色纸张模式" : "切换深邃夜览模式";
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("tqft_theme") || "dark";
    setTheme(saved);
    const toggle = () => {
      const cur = document.documentElement.getAttribute("data-theme");
      setTheme(cur === "dark" ? "light" : "dark");
    };
    if (themeToggle) themeToggle.addEventListener("click", toggle);
    if (themeToggleMobile) themeToggleMobile.addEventListener("click", toggle);
  }

  function openLightbox(type, src, caption) {
    lightboxBody.innerHTML = "";
    if (type === "video") {
      const v = document.createElement("video");
      v.src = src;
      v.controls = true;
      v.autoplay = true;
      v.loop = true;
      lightboxBody.appendChild(v);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = caption || "";
      lightboxBody.appendChild(img);
    }
    lightboxCaption.textContent = caption || "";
    lightbox.classList.remove("hidden");
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxBody.innerHTML = "";
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("open"));
  }

  function renderMath(el) {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    } else {
      setTimeout(() => renderMath(el), 120);
    }
  }

  function renderSidebar() {
    epNav.innerHTML = "";
    episodes.forEach((ep) => {
      const btn = document.createElement("button");
      btn.className = "ep-btn" + (ep.id === currentId ? " active" : "");
      btn.innerHTML = `
        <div class="ep-btn-meta">
          <span>DAY ${String(ep.day).padStart(2, "0")} · ${ep.level}</span>
          <span class="ep-btn-date">${ep.date}</span>
        </div>
        <div class="ep-btn-title">${ep.shortTitle || ep.title}</div>
      `;
      btn.addEventListener("click", () => {
        selectEpisode(ep.id);
        sidebar.classList.remove("open");
      });
      epNav.appendChild(btn);
    });

    const publishedDays = new Set(episodes.map((e) => e.day));
    const total = Math.max(manifest.roadmap.length, episodes.length);
    progressBadge.textContent = `${episodes.length} / ${total}`;
    progressFill.style.width = `${Math.min(100, Math.round((episodes.length / total) * 100))}%`;

    upcomingNav.innerHTML = "";
    manifest.roadmap
      .filter((r) => !publishedDays.has(r.day))
      .slice(0, 4)
      .forEach((r) => {
        const div = document.createElement("div");
        div.className = "upcoming-item";
        div.innerHTML = `<span class="upcoming-day">DAY ${String(r.day).padStart(2, "0")}</span><span>${r.title}</span>`;
        upcomingNav.appendChild(div);
      });

    roadmapList.innerHTML = "";
    manifest.roadmap.forEach((r) => {
      const done = publishedDays.has(r.day);
      const row = document.createElement("div");
      row.className = "roadmap-row" + (done ? " done" : "");
      row.innerHTML = `
        <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:${done ? "var(--emerald)" : "var(--accent-2)"}">DAY ${String(r.day).padStart(2, "0")}</div>
        <div>
          <div style="font-weight:700;font-size:14px;">${r.title}</div>
          <div style="font-size:12.5px;color:var(--text-soft);margin-top:2px;">${r.application}</div>
        </div>
        <div style="font-family:var(--mono);font-size:11px;color:${done ? "var(--emerald)" : "var(--text-muted)"}">${done ? "已发布" : "待解锁"}</div>
      `;
      if (done) {
        row.style.cursor = "pointer";
        const targetEp = episodes.find((e) => e.day === r.day);
        if (targetEp) {
          row.addEventListener("click", () => {
            roadmapModal.classList.add("hidden");
            selectEpisode(targetEp.id);
          });
        }
      }
      roadmapList.appendChild(row);
    });
  }

  if (openRoadmapBtn) openRoadmapBtn.addEventListener("click", () => roadmapModal.classList.remove("hidden"));
  if (roadmapClose) roadmapClose.addEventListener("click", () => roadmapModal.classList.add("hidden"));
  if (roadmapModal) {
    roadmapModal.addEventListener("click", (e) => {
      if (e.target === roadmapModal) roadmapModal.classList.add("hidden");
    });
  }

  function cleanupLabs() {
    activeCleanups.forEach((fn) => {
      try { fn(); } catch (_) {}
    });
    activeCleanups = [];
  }

  function renderEpisode(ep) {
    cleanupLabs();
    articleRoot.innerHTML = "";

    // 1. Hero Card
    const hero = document.createElement("section");
    hero.className = "hero-card";
    hero.innerHTML = `
      <div class="hero-media" data-zoom-src="${ep.heroImage}" data-zoom-caption="${ep.heroCaption || ep.title}">
        <img src="${ep.heroImage}" alt="${ep.title}" />
        <div class="hero-overlay">
          <div class="hero-kicker">
            <span class="kicker-chip">DAY ${String(ep.day).padStart(2, "0")}</span>
            <span class="kicker-chip amber">${ep.level}</span>
            <span>${ep.date}</span>
            <span>·</span>
            <span>${ep.readingTime || "12 min 深度研读 + 交互实验"}</span>
          </div>
          <h1 class="hero-title">${ep.title}</h1>
        </div>
      </div>
      <div class="hero-body">
        <p class="hero-summary">${ep.summary}</p>
        <div class="bridge-strip">
          ${(ep.bridges || []).map((b) => `<span class="bridge-tag">${b}</span>`).join("")}
        </div>
      </div>
    `;
    const heroMedia = hero.querySelector(".hero-media");
    heroMedia.addEventListener("click", () => openLightbox("image", ep.heroImage, ep.heroCaption || ep.title));
    articleRoot.appendChild(hero);

    // 2. Content Blocks
    (ep.blocks || []).forEach((block) => {
      if (block.type === "section") {
        const sec = document.createElement("section");
        sec.className = "section-block prose";
        sec.innerHTML = `
          <h2 class="section-heading">
            ${block.num ? `<span class="section-num">${block.num}</span>` : ""}
            <span>${block.heading}</span>
          </h2>
          ${block.html}
        `;
        articleRoot.appendChild(sec);
      } else if (block.type === "callout") {
        const box = document.createElement("div");
        box.className = `callout ${block.variant || "insight"} prose`;
        box.innerHTML = `
          <div class="callout-title">${block.title}</div>
          <div>${block.html}</div>
        `;
        articleRoot.appendChild(box);
      } else if (block.type === "media") {
        const card = document.createElement("figure");
        card.className = "media-card";
        const isVideo = block.mediaType === "video";
        card.innerHTML = `
          <div class="media-header">
            <span><strong>${block.title}</strong></span>
            <span class="media-badge">${block.badge || (isVideo ? "VIDEO EXPLAINER" : "ANIMATED VISUAL")}</span>
          </div>
          <div class="media-frame">
            ${
              isVideo
                ? `<video src="${block.src}" controls autoplay loop muted playsinline></video>`
                : `<img src="${block.src}" alt="${block.title}" loading="lazy" />`
            }
          </div>
          <figcaption class="media-caption">${block.caption}</figcaption>
        `;
        card.querySelector(".media-frame").addEventListener("click", () => {
          openLightbox(isVideo ? "video" : "image", block.src, block.caption);
        });
        articleRoot.appendChild(card);
      } else if (block.type === "lab") {
        const card = document.createElement("section");
        card.className = "lab-card";
        card.innerHTML = `
          <div class="lab-header">
            <div class="lab-title"><span>${block.title}</span></div>
            <span class="lab-tag">${block.tag || "INTERACTIVE PHYSICS LAB"}</span>
          </div>
          <div class="lab-body">
            ${block.intro ? `<p style="margin:0 0 12px;font-size:13.8px;color:var(--text-soft);">${block.intro}</p>` : ""}
            <div class="lab-mount"></div>
          </div>
        `;
        articleRoot.appendChild(card);
        if (typeof block.mount === "function") {
          const cleanup = block.mount(card.querySelector(".lab-mount"));
          if (typeof cleanup === "function") activeCleanups.push(cleanup);
        }
      } else if (block.type === "cards") {
        const grid = document.createElement("div");
        grid.className = "cards-grid";
        (block.items || []).forEach((item) => {
          const c = document.createElement("div");
          c.className = "info-card prose";
          c.innerHTML = `
            <div class="info-card-kicker">${item.kicker}</div>
            <h4>${item.title}</h4>
            <div>${item.html}</div>
          `;
          grid.appendChild(c);
        });
        articleRoot.appendChild(grid);
      }
    });

    // 3. References
    if (ep.references && ep.references.length) {
      const refSec = document.createElement("section");
      refSec.className = "section-block";
      refSec.innerHTML = `
        <h2 class="section-heading"><span class="section-num">REFS</span><span>真实可核实的参考来源与原文链接</span></h2>
        <ul class="ref-list">
          ${ep.references
            .map(
              (r) => `
            <li class="ref-item">
              <div><strong>${r.authors} (${r.year})</strong>, <em>${r.title}</em>, ${r.venue}.</div>
              ${r.note ? `<div style="color:var(--text-soft);font-size:12.8px;margin-top:3px;">${r.note}</div>` : ""}
              <div class="ref-links">
                ${(r.links || []).map((l) => `<a class="ref-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} ↗</a>`).join("")}
              </div>
            </li>`
            )
            .join("")}
        </ul>
      `;
      articleRoot.appendChild(refSec);
    }

    // 4. Interactive 3-Question Diagnostic Quiz Panel
    if (ep.quiz && ep.quiz.length) {
      const quizSec = document.createElement("section");
      quizSec.className = "quiz-panel";
      quizSec.innerHTML = `
        <div class="quiz-header">
          <div>
            <div class="brand-badge">CONCEPT CHECK · NON-OPEN-ENDED</div>
            <h2 style="margin:0;font-family:var(--serif);font-size:21px;">核心原理检验：三道具体可算诊断题</h2>
          </div>
          <div style="display:flex;gap:10px;align-items:center;">
            <span id="copyStatus" class="copy-status"></span>
            <button id="copyAnswersBtn" class="lab-btn amber">一键复制答案发给 Antigravity 批改</button>
          </div>
        </div>
        <div id="quizCards"></div>
      `;
      const cardsWrap = quizSec.querySelector("#quizCards");

      ep.quiz.forEach((q, idx) => {
        const storageKey = `tqft_ans_${ep.id}_q${idx + 1}`;
        const savedVal = localStorage.getItem(storageKey) || "";
        const qCard = document.createElement("div");
        qCard.className = "quiz-card prose";
        qCard.innerHTML = `
          <div class="quiz-qtitle">问题 ${idx + 1} · ${q.title}</div>
          <div>${q.prompt}</div>
          <textarea class="quiz-textarea" placeholder="在此写下你的推导结论与精确数值（自动保存在本地浏览器）...">${savedVal}</textarea>
          <div class="quiz-tools">
            <button type="button" class="pill-btn ghost hint-toggle">查看推导提示</button>
          </div>
          <div class="hint-box hidden">${q.hint}</div>
        `;
        const ta = qCard.querySelector(".quiz-textarea");
        ta.addEventListener("input", () => localStorage.setItem(storageKey, ta.value));
        const hintBtn = qCard.querySelector(".hint-toggle");
        const hintBox = qCard.querySelector(".hint-box");
        hintBtn.addEventListener("click", () => {
          hintBox.classList.toggle("hidden");
          hintBtn.textContent = hintBox.classList.contains("hidden") ? "查看推导提示" : "收起提示";
        });
        cardsWrap.appendChild(qCard);
      });

      const copyBtn = quizSec.querySelector("#copyAnswersBtn");
      const copyStatus = quizSec.querySelector("#copyStatus");
      copyBtn.addEventListener("click", async () => {
        const lines = [`【TQFT Daily · Day ${String(ep.day).padStart(2, "0")} 诊断题作答】`];
        ep.quiz.forEach((q, idx) => {
          const val = (localStorage.getItem(`tqft_ans_${ep.id}_q${idx + 1}`) || "").trim() || "（暂未填写）";
          lines.push(`\n问题 ${idx + 1}（${q.title}）：\n${val}`);
        });
        const payload = lines.join("\n");
        try {
          await navigator.clipboard.writeText(payload);
          copyStatus.textContent = "已复制到剪贴板 ✓";
        } catch (_) {
          copyStatus.textContent = "已生成文本（请手动复制）";
          window.prompt("复制以下作答内容发送给 Antigravity：", payload);
        }
        setTimeout(() => { copyStatus.textContent = ""; }, 3500);
      });

      articleRoot.appendChild(quizSec);
    }

    renderMath(articleRoot);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function selectEpisode(id) {
    const ep = episodes.find((e) => e.id === id) || episodes[episodes.length - 1];
    if (!ep) return;
    currentId = ep.id;
    window.location.hash = ep.id;
    renderSidebar();
    renderEpisode(ep);
  }

  function boot() {
    initTheme();
    const hashId = (window.location.hash || "").replace(/^#/, "");
    const initial = episodes.find((e) => e.id === hashId) || episodes[episodes.length - 1];
    if (initial) {
      selectEpisode(initial.id);
    }
    window.addEventListener("hashchange", () => {
      const h = (window.location.hash || "").replace(/^#/, "");
      if (h && h !== currentId) selectEpisode(h);
    });
  }

  boot();
})();

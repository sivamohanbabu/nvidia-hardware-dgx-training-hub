import {
  CHIPS_CATALOG,
  DGX_SYSTEMS,
  FAQ_ITEMS,
  HERO_SLIDES,
  INDUSTRY_VERTICALS,
  INNOVATIONS,
  MARKET_PLATFORMS,
  MENTAL_MODELS,
  QUIZ_QUESTIONS
} from "./data.js";

const state = {
  slideIdx: 0,
  chipFilter: "all",
  chipSearch: "",
  dgxFilter: "all",
  dgxSearch: "",
  innFilter: "all",
  quizAnswered: {},
  quizCorrect: 0,
  speaking: false
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Mega-menu & Mobile Menu toggle
const megaBtn = document.getElementById("btn-mega");
const mobileMenuBtn = document.getElementById("btn-mobile-menu");
const megaPanel = document.getElementById("mega-panel");

function toggleMega(e) {
  e.stopPropagation();
  megaPanel.classList.toggle("hidden");
}

megaBtn.addEventListener("click", toggleMega);
if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", toggleMega);
document.addEventListener("click", () => megaPanel.classList.add("hidden"));
megaPanel.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => megaPanel.classList.add("hidden"))
);

// Lightbox Modal for inspecting official hardware images
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCaption = document.getElementById("lb-caption");
const lbSource = document.getElementById("lb-source");

function openLightbox(src, title, sourceUrl = "https://www.nvidia.com/en-us/data-center/") {
  lbImg.src = src;
  lbImg.alt = title;
  lbCaption.textContent = title;
  lbSource.href = sourceUrl;
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  lightbox.classList.add("hidden");
}

document.getElementById("lb-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

// Event delegation for any zoomable card image
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-zoom-src]");
  if (!trigger) return;
  openLightbox(
    trigger.getAttribute("data-zoom-src"),
    trigger.getAttribute("data-zoom-title") || "Official NVIDIA Hardware",
    trigger.getAttribute("data-zoom-url") || "https://www.nvidia.com/en-us/data-center/"
  );
});

// Hero Carousel
function renderHeroSlide(idx) {
  state.slideIdx = (idx + HERO_SLIDES.length) % HERO_SLIDES.length;
  const s = HERO_SLIDES[state.slideIdx];
  const img = document.getElementById("hero-slide-img");
  img.src = s.src;
  img.alt = s.title;
  document.getElementById("hero-slide-title").textContent = s.title;
  document.getElementById("hero-slide-desc").textContent = s.desc;

  document.getElementById("hero-thumbs").innerHTML = HERO_SLIDES.map((item, i) => {
    const label = item.title.split("—")[0].replace("NVIDIA ", "").trim();
    return `<button class="hero-thumb-pill ${i === state.slideIdx ? "active" : ""}" data-slide="${i}" type="button">${escapeHtml(label)}</button>`;
  }).join("");

  document.querySelectorAll(".hero-thumb-pill").forEach((b) =>
    b.addEventListener("click", () => renderHeroSlide(parseInt(b.dataset.slide, 10)))
  );
}

document.getElementById("hero-prev").addEventListener("click", () => renderHeroSlide(state.slideIdx - 1));
document.getElementById("hero-next").addEventListener("click", () => renderHeroSlide(state.slideIdx + 1));
document.getElementById("hero-zoom").addEventListener("click", () => {
  const s = HERO_SLIDES[state.slideIdx];
  openLightbox(s.src, s.title, "https://www.nvidia.com/en-us/data-center/dgx-platform/");
});

// Audio Executive Brief (Web Speech Synthesis)
const audioBtn = document.getElementById("audio-btn");
const audioStatus = document.getElementById("audio-status");
const BRIEF_TEXT =
  "Welcome to the Global Info Ventures NVIDIA Hardware and Innovations Training Hub. NVIDIA organizes its hardware into seven silicon families: Data Center GPUs like Hopper, Blackwell, and Rubin; custom Arm CPUs Grace and Vera; Superchips that fuse CPU and GPU via NVLink-C2C; BlueField Data Processing Units; high-speed networking switches and co-packaged photonics; Jetson and DRIVE edge platforms; and GeForce and RTX Pro workstation GPUs. On top of these chips sit turnkey DGX supercomputers, scaling from the deskside DGX Spark and DGX Station all the way up to 72-GPU liquid-cooled NVL72 racks and the 3.6 Exaflop Vera Rubin AI Factory.";

audioBtn.addEventListener("click", () => {
  if (!("speechSynthesis" in window)) {
    audioStatus.textContent = "Audio playback unsupported in this browser — read executive summary below.";
    return;
  }
  if (state.speaking) {
    window.speechSynthesis.cancel();
    state.speaking = false;
    audioBtn.innerHTML = "&#9654;";
    audioStatus.textContent = "Listen to L&D Executive Brief: NVIDIA Chips, DGX Machines & Vera Rubin Innovations";
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(BRIEF_TEXT);
  utter.rate = 1.02;
  utter.onend = () => {
    state.speaking = false;
    audioBtn.innerHTML = "&#9654;";
    audioStatus.textContent = "Listen to L&D Executive Brief: NVIDIA Chips, DGX Machines & Vera Rubin Innovations";
  };
  state.speaking = true;
  audioBtn.innerHTML = "&#10074;&#10074;";
  audioStatus.textContent = "Playing Global Info Ventures L&D Executive Brief...";
  window.speechSynthesis.speak(utter);
});

// Sticky TOC Scroll-Spy + Mobile Dropdown + Copy URL
const tocLinks = document.querySelectorAll(".cvx-toc__link");
const mobileToc = document.getElementById("mobile-toc");
mobileToc.addEventListener("change", () => {
  const target = document.querySelector(mobileToc.value);
  if (target) target.scrollIntoView({ behavior: "smooth" });
});

const sections = ["overview", "all-chips", "dgx-machines", "innovations", "verticals", "finder", "faq", "quiz"];
const mobileNavPills = document.querySelectorAll(".m-nav-pill");
window.addEventListener("scroll", () => {
  let active = sections[0];
  for (const id of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= 180) active = id;
  }
  tocLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${active}`));
  mobileNavPills.forEach((p) => p.classList.toggle("active", p.getAttribute("href") === `#${active}`));
});

const copyUrlBtn = document.getElementById("btn-copy-url");
copyUrlBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    copyUrlBtn.classList.add("is-copied");
    copyUrlBtn.innerHTML = "&#10003;";
    setTimeout(() => {
      copyUrlBtn.classList.remove("is-copied");
      copyUrlBtn.innerHTML = "&#128279;";
    }, 1800);
  } catch {
    // ignore clipboard errors
  }
});

// 1. Mental Models Grid
function renderMentalModels() {
  document.getElementById("mental-models-grid").innerHTML = MENTAL_MODELS.map(
    (m) => `
    <div class="cv-card">
      <span class="pill-mini green">${escapeHtml(m.badge)}</span>
      <h3 style="margin-top:10px;">${escapeHtml(m.title)}</h3>
      <p style="margin-bottom:8px;">${escapeHtml(m.summary)}</p>
      <ul>
        ${m.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
      </ul>
    </div>`
  ).join("");
}

// 2. All Chips Catalog
function renderChips() {
  const q = state.chipSearch.trim().toLowerCase();
  const filtered = CHIPS_CATALOG.filter((c) => {
    if (state.chipFilter !== "all" && c.category !== state.chipFilter) return false;
    if (q) {
      const hay = `${c.name} ${c.category} ${c.arch} ${c.plainEnglish} ${c.specs.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    document.getElementById("chips-grid").innerHTML =
      `<div class="cv-card" style="grid-column:1/-1;"><p>No matching NVIDIA chips found for "<strong>${escapeHtml(state.chipSearch)}</strong>". Try clearing the filter or searching e.g. Blackwell, Rubin, Grace, BlueField, or Jetson.</p></div>`;
    return;
  }

  document.getElementById("chips-grid").innerHTML = filtered
    .map(
      (c) => `
    <div class="cv-card">
      <div class="media-wrap" data-zoom-src="${escapeHtml(c.image)}" data-zoom-title="${escapeHtml(c.name)}" data-zoom-url="${escapeHtml(c.url)}">
        <img class="media-card-img" src="${escapeHtml(c.image)}" alt="${escapeHtml(c.name)}" loading="lazy" />
        <span class="media-zoom-chip">Click to Zoom</span>
      </div>
      <div class="card-meta-row">
        <span class="pill-mini green">${escapeHtml(c.category)}</span>
        <span class="pill-mini">${escapeHtml(c.arch)}</span>
      </div>
      <h3>${escapeHtml(c.name)}</h3>
      <p>${escapeHtml(c.plainEnglish)}</p>
      <ul>
        ${c.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
      </ul>
      <a class="card-footer-link" href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">Official NVIDIA Specs &rarr;</a>
    </div>`
    )
    .join("");
}

document.getElementById("chip-search").addEventListener("input", (e) => {
  state.chipSearch = e.target.value;
  renderChips();
});

document.querySelectorAll("#chip-filters .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#chip-filters .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.chipFilter = btn.dataset.cf;
    renderChips();
  });
});

// 3. DGX Machines Grid + Comparison Table
function renderDgxSystems() {
  const q = state.dgxSearch.trim().toLowerCase();
  const filtered = DGX_SYSTEMS.filter((d) => {
    if (state.dgxFilter !== "all" && d.tier !== state.dgxFilter) return false;
    if (q) {
      const hay = `${d.name} ${d.tier} ${d.era} ${d.summary} ${d.chips} ${d.memory} ${d.idealFor}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    document.getElementById("dgx-grid").innerHTML =
      `<div class="cv-card" style="grid-column:1/-1;"><p>No DGX machines match "<strong>${escapeHtml(state.dgxSearch)}</strong>". Try clearing filters.</p></div>`;
  } else {
    document.getElementById("dgx-grid").innerHTML = filtered
      .map(
        (d) => `
      <div class="cv-card">
        <div class="media-wrap" data-zoom-src="${escapeHtml(d.image)}" data-zoom-title="${escapeHtml(d.name)}" data-zoom-url="${escapeHtml(d.url)}">
          <img class="media-card-img" src="${escapeHtml(d.image)}" alt="${escapeHtml(d.name)}" loading="lazy" />
          <span class="media-zoom-chip">Inspect Machine</span>
        </div>
        <div class="card-meta-row">
          <span class="pill-mini ${d.tier === "NVL72 Rack-Scale" ? "coral" : "green"}">${escapeHtml(d.tier)}</span>
          <span class="pill-mini">${escapeHtml(d.era)}</span>
        </div>
        <h3>${escapeHtml(d.name)}</h3>
        <p>${escapeHtml(d.summary)}</p>
        <div class="spec-kv-grid">
          <div class="spec-kv-item"><strong>Silicon</strong><span>${escapeHtml(d.chips)}</span></div>
          <div class="spec-kv-item"><strong>Memory</strong><span>${escapeHtml(d.memory)}</span></div>
          <div class="spec-kv-item"><strong>AI Compute</strong><span>${escapeHtml(d.aiPerf)}</span></div>
          <div class="spec-kv-item"><strong>Power / Chassis</strong><span>${escapeHtml(d.power)}</span></div>
        </div>
        <p style="font-size:13px;color:var(--muted);"><strong>Best For:</strong> ${escapeHtml(d.idealFor)}</p>
        <a class="card-footer-link" href="${escapeHtml(d.url)}" target="_blank" rel="noopener noreferrer">Official DGX Product Page &rarr;</a>
      </div>`
      )
      .join("");
  }

  document.getElementById("dgx-table-body").innerHTML = DGX_SYSTEMS.map(
    (d) => `
    <tr>
      <td><strong>${escapeHtml(d.name)}</strong></td>
      <td><span class="pill-mini">${escapeHtml(d.tier)}</span></td>
      <td>${escapeHtml(d.chips)}</td>
      <td>${escapeHtml(d.memory)}</td>
      <td><span class="pill-mini green">${escapeHtml(d.aiPerf)}</span></td>
      <td>${escapeHtml(d.idealFor)}</td>
    </tr>`
  ).join("");
}

document.getElementById("dgx-search").addEventListener("input", (e) => {
  state.dgxSearch = e.target.value;
  renderDgxSystems();
});

document.querySelectorAll("#dgx-filters .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#dgx-filters .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.dgxFilter = btn.dataset.df;
    renderDgxSystems();
  });
});

// 4. Latest Innovations
function renderInnovations() {
  const filtered = INNOVATIONS.filter(
    (item) => state.innFilter === "all" || item.tag === state.innFilter
  );
  document.getElementById("innovations-grid").innerHTML = filtered
    .map(
      (item) => `
    <div class="cv-card">
      <div class="media-wrap" data-zoom-src="${escapeHtml(item.image)}" data-zoom-title="${escapeHtml(item.title)}">
        <img class="media-card-img" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        <span class="media-zoom-chip">Click to Zoom</span>
      </div>
      <div class="card-meta-row">
        <span class="pill-mini">${escapeHtml(item.tag)}</span>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p style="margin-bottom:8px;">${escapeHtml(item.summary)}</p>
      <p style="font-size:13.5px;color:var(--navy);font-weight:600;">Impact: ${escapeHtml(item.impact)}</p>
    </div>`
    )
    .join("");
}

document.querySelectorAll("#inn-filters .chip-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#inn-filters .chip-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.innFilter = btn.dataset.inf;
    renderInnovations();
  });
});

// 5. Market Platforms & Verticals
function renderVerticals() {
  document.getElementById("platforms-grid").innerHTML = MARKET_PLATFORMS.map(
    (p) => `
    <div class="cv-card">
      <span class="pill-mini green">${escapeHtml(p.share)}</span>
      <h3 style="margin-top:8px;">${escapeHtml(p.name)}</h3>
      <p style="margin-bottom:8px;">${escapeHtml(p.desc)}</p>
      <p style="font-size:12.5px;color:var(--muted);"><strong>Key Silicon:</strong> ${escapeHtml(p.chips)}</p>
    </div>`
  ).join("");

  document.getElementById("verticals-grid").innerHTML = INDUSTRY_VERTICALS.map(
    (v) => `
    <div class="cv-card" style="padding:16px 18px;">
      <h3 style="font-size:15.5px;margin-bottom:4px;">${escapeHtml(v.sector)}</h3>
      <p style="font-size:13.5px;color:var(--muted);">${escapeHtml(v.useCase)}</p>
    </div>`
  ).join("");
}

// 6. Interactive Machine & Chip Recommender
function recommendHardware() {
  const scale = document.getElementById("find-scale").value;
  const workload = document.getElementById("find-workload").value;
  const env = document.getElementById("find-env").value;

  let rec = {
    title: "NVIDIA DGX Spark (GB10 Superchip)",
    image: "assets/dgx_spark.jpg",
    url: "https://www.nvidia.com/en-us/products/workstations/dgx-spark/",
    chips: "GB10 Grace Blackwell Superchip (128 GB Unified Memory · 1 PFLOP FP4)",
    reason:
      "Ideal for individual developers, trainers, and students running or fine-tuning up to 200B-parameter models right off a standard 240W office outlet."
  };

  if (workload === "robotics" || env === "edge") {
    rec = {
      title: "NVIDIA Jetson AGX Thor & DRIVE Thor",
      image: "assets/jetson_thor.jpg",
      url: "https://www.nvidia.com/en-us/autonomous-machines/embedded-systems/jetson-thor/",
      chips: "Jetson AGX Thor (Blackwell Edge SoC) or DRIVE Thor (Automotive ASIL-D)",
      reason:
        "Purpose-built for real-time on-board sensor fusion, Vision-Language-Action (VLA) humanoid robotics, drones, and autonomous vehicles."
    };
  } else if (workload === "viz" && (env === "desk" || scale === "individual" || scale === "lab")) {
    rec = {
      title: "NVIDIA RTX PRO Workstations + Omniverse",
      image: "assets/rtx_workstations.jpg",
      url: "https://www.nvidia.com/en-us/products/workstations/",
      chips: "NVIDIA RTX PRO Blackwell Workstation GPUs (up to 96 GB ECC) or GeForce RTX 5090",
      reason:
        "Built for real-time 3D ray tracing, CAD engineering, VFX, and industrial OpenUSD digital twin authoring in NVIDIA Omniverse."
    };
  } else if (scale === "hyperscale" || env === "liquid-dc") {
    rec =
      workload === "frontier"
        ? {
            title: "NVIDIA DGX Vera Rubin NVL72 / GB300 NVL72",
            image: "assets/dgx_vera_rubin_nvl72.jpg",
            url: "https://www.nvidia.com/en-us/data-center/dgx-vera-rubin-nvl72/",
            chips: "72x Rubin (or B300) GPUs + 36x Vera (or Grace) CPUs + NVLink 6 + Spectrum-X Photonics",
            reason:
              "Delivers rack-scale Exaflop computing (3.6 EF NVFP4 on Vera Rubin NVL72) with warm-water liquid cooling for frontier MoE training and agentic inference."
          }
        : {
            title: "NVIDIA DGX GB200 / GB300 NVL72 SuperPOD",
            image: "assets/dgx_gb300.jpg",
            url: "https://www.nvidia.com/en-us/data-center/dgx-gb300/",
            chips: "Grace Blackwell Ultra Superchips + ConnectX-8 800G + BlueField-3/4 DPUs",
            reason:
              "Best fit for multi-rack liquid-cooled enterprise and sovereign AI factories serving thousands of concurrent inference and reasoning requests."
          };
  } else if (scale === "enterprise" || env === "air-rack") {
    rec = {
      title: "NVIDIA DGX B300 / DGX B200 (8-GPU Server)",
      image: "assets/dgx_b300.jpg",
      url: "https://www.nvidia.com/en-us/data-center/dgx-b300/",
      chips: "8x Blackwell Ultra B300 (or B200) GPUs + Dual Xeon CPUs + BlueField-3 + ConnectX-8",
      reason:
        "Fits standard enterprise air-cooled server racks while offering 1.4 TB to 2.3 TB HBM3e GPU memory for corporate RAG, fine-tuning, and production AI."
    };
  } else if (scale === "lab" || workload === "frontier") {
    rec = {
      title: "NVIDIA DGX Station (GB300)",
      image: "assets/dgx_station.jpg",
      url: "https://www.nvidia.com/en-us/products/workstations/dgx-station/",
      chips: "GB300 Grace Blackwell Ultra Desktop Superchip (748–784 GB Coherent Memory · 20 PFLOPS)",
      reason:
        "Gives R&D labs data-center-class 1T-parameter capacity and 20 PFLOPS FP4 compute in a quiet deskside tower without requiring a server room."
    };
  }

  document.getElementById("finder-result").innerHTML = `
    <img src="${escapeHtml(rec.image)}" alt="${escapeHtml(rec.title)}" data-zoom-src="${escapeHtml(rec.image)}" data-zoom-title="${escapeHtml(rec.title)}" data-zoom-url="${escapeHtml(rec.url)}" />
    <div>
      <span class="pill-mini green">Recommended Configuration</span>
      <h3 style="margin:8px 0 6px;color:var(--ink-strong);font-size:20px;">${escapeHtml(rec.title)}</h3>
      <p style="font-size:13.5px;font-weight:700;color:var(--navy);margin-bottom:6px;">${escapeHtml(rec.chips)}</p>
      <p style="font-size:14px;margin-bottom:10px;">${escapeHtml(rec.reason)}</p>
      <a class="card-footer-link" style="padding-top:0;" href="${escapeHtml(rec.url)}" target="_blank" rel="noopener noreferrer">View Official NVIDIA Architecture &rarr;</a>
    </div>
  `;
}

["find-scale", "find-workload", "find-env"].forEach((id) =>
  document.getElementById(id).addEventListener("change", recommendHardware)
);

// 7. FAQ Accordion
function renderFaq() {
  document.getElementById("faq-list").innerHTML = FAQ_ITEMS.map(
    (item, idx) => `
    <details class="faq-item" ${idx === 0 ? "open" : ""}>
      <summary>${escapeHtml(item.q)} <span class="faq-plus">+</span></summary>
      <p>${escapeHtml(item.a)}</p>
    </details>`
  ).join("");
}

// 8. Knowledge Check Quiz
function renderQuiz() {
  document.getElementById("quiz-container").innerHTML = QUIZ_QUESTIONS.map(
    (q, qi) => `
    <div class="quiz-box" data-qi="${qi}">
      <div style="font-weight:700;color:var(--ink-strong);">Q${qi + 1}. ${escapeHtml(q.q)}</div>
      <div class="quiz-opts">
        ${q.opts
          .map(
            (opt, oi) =>
              `<button class="quiz-opt" type="button" data-qi="${qi}" data-oi="${oi}">${escapeHtml(opt)}</button>`
          )
          .join("")}
      </div>
      <div class="quiz-explain" id="qexp-${qi}">${escapeHtml(q.explain)}</div>
    </div>`
  ).join("");

  document.querySelectorAll(".quiz-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qi = parseInt(btn.dataset.qi, 10);
      const oi = parseInt(btn.dataset.oi, 10);
      if (state.quizAnswered[qi] !== undefined) return;
      state.quizAnswered[qi] = oi;
      const correctIdx = QUIZ_QUESTIONS[qi].ans;
      const box = btn.closest(".quiz-box");
      box.querySelectorAll(".quiz-opt").forEach((optBtn, idx) => {
        if (idx === correctIdx) optBtn.classList.add("correct");
        else if (idx === oi) optBtn.classList.add("wrong");
      });
      if (oi === correctIdx) state.quizCorrect += 1;
      document.getElementById(`qexp-${qi}`).classList.add("show");
      document.getElementById("quiz-score").textContent = `Score: ${state.quizCorrect} / ${QUIZ_QUESTIONS.length}`;
    });
  });
}

// 9. Local Study Goal Note Saver
const digestForm = document.getElementById("digest-form");
const digestInput = document.getElementById("digest-input");
const digestMsg = document.getElementById("digest-msg");

const savedNote = localStorage.getItem("giv_nvidia_training_note");
if (savedNote) {
  digestMsg.textContent = `Saved workshop note: "${savedNote}"`;
}

digestForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = digestInput.value.trim();
  if (!val) return;
  localStorage.setItem("giv_nvidia_training_note", val);
  digestMsg.textContent = `Saved workshop note: "${val}"`;
  digestInput.value = "";
});

// Initialize all views
renderHeroSlide(0);
renderMentalModels();
renderChips();
renderDgxSystems();
renderInnovations();
renderVerticals();
recommendHardware();
renderFaq();
renderQuiz();

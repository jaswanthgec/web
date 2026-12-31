const STORAGE_KEY = "rwd_bootcamp_progress_v2";
const THEME_KEY = "rwd_bootcamp_theme_v1";

const homeView = document.getElementById("homeView");
const dayView = document.getElementById("dayView");
const daysGrid = document.getElementById("daysGrid");
const dayHeader = document.getElementById("dayHeader");
const dayPills = document.getElementById("dayPills");
const hoursList = document.getElementById("hoursList");
const resetProgressBtn = document.getElementById("resetProgressBtn");

const prevDayBtn = document.getElementById("prevDayBtn");
const nextDayBtn = document.getElementById("nextDayBtn");
const themeToggle = document.getElementById("themeToggle");

const workspaceLayout = document.getElementById("workspaceLayout");
const playgroundToggle = document.getElementById("playgroundToggle");
const playgroundPane = document.getElementById("playgroundPane");
const pgEditor = document.getElementById("pgEditor");
const pgPreview = document.getElementById("pgPreview");
const pgRunBtn = document.getElementById("pgRunBtn");
const pgResetBtn = document.getElementById("pgResetBtn");
const pgCloseBtn = document.getElementById("pgCloseBtn");

const DEFAULT_PLAYGROUND_CODE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: sans-serif; padding: 20px; }
    h1 { color: #2563eb; }
  </style>
</head>
<body>
  <h1>Hello Playground!</h1>
  <p>Edit this HTML/CSS/JS and click <strong>Run</strong>.</p>
  <button onclick="alert('It works!')">Click Me</button>
</body>
</html>`;

let progress = loadProgress();
let currentDayNum = null;

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

function hourKey(dayNum, hourNum) {
  return `d${dayNum}-h${hourNum}`;
}

function escapeHtml(str) {
  return str
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
  } finally {
    document.body.removeChild(ta);
  }
}

function copyText(text, btn, defaultLabel) {
  const done = () => {
    btn.textContent = "Copied!";
    setTimeout(() => {
      btn.textContent = defaultLabel;
    }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => {
      fallbackCopy(text);
      done();
    });
  } else {
    fallbackCopy(text);
    done();
  }
}

function getDayStats(dayObj) {
  const total = dayObj.hours.length;
  const done = dayObj.hours.filter((h) => progress[hourKey(dayObj.day, h.hour)]).length;
  return { total, done };
}

function renderHome() {
  currentDayNum = null;
  homeView.classList.remove("hidden");
  dayView.classList.add("hidden");

  daysGrid.innerHTML = BOOTCAMP_DAYS.map((dayObj) => {
    const { total, done } = getDayStats(dayObj);
    const isDone = done === total;
    return `
      <a href="#day-${dayObj.day}" class="day-card">
        <div class="day-card-top">
          <span class="day-badge ${isDone ? "done" : ""}">Day ${dayObj.day}</span>
          <span class="day-folder-tag">${dayObj.folder}</span>
        </div>
        <h3>${dayObj.title}</h3>
        <p>${dayObj.focus}</p>
        <div class="day-card-status">
          <span>${dayObj.repoNote}</span>
          <span>${done}/${total} done</span>
        </div>
      </a>
    `;
  }).join("");
}

function renderIdeasBlock() {
  return `
    <details class="ideas-box" open>
      <summary>30 Simple Project Design Ideas (Pick One)</summary>
      <div class="ideas-grid">
        ${CAPSTONE_IDEAS.map((idea) => `<div class="idea-chip">${idea}</div>`).join("")}
      </div>
    </details>
  `;
}

function renderBundleBlock() {
  return `
    <div class="bundle-card">
      <div>
        <strong>Complete Starter Codes Pack (Day 1 – Day 6)</strong>
        <p>All 30 HTML, CSS, JavaScript &amp; Bootstrap starter files in one reference pack.</p>
      </div>
      <div class="bundle-actions">
        <a href="reference/all-starter-codes.html" download="all-starter-codes.html" class="bundle-btn primary">⬇ Download All Codes</a>
        <a href="reference/all-starter-codes.html" target="_blank" class="bundle-btn">View Online ↗</a>
      </div>
    </div>
  `;
}

function renderDay(dayNum) {
  const dayObj = BOOTCAMP_DAYS.find((d) => d.day === dayNum);
  if (!dayObj) {
    renderHome();
    return;
  }

  currentDayNum = dayNum;
  homeView.classList.add("hidden");
  dayView.classList.remove("hidden");

  prevDayBtn.disabled = dayNum <= 1;
  nextDayBtn.disabled = dayNum >= BOOTCAMP_DAYS.length;

  dayPills.innerHTML = BOOTCAMP_DAYS.map(
    (d) =>
      `<a href="#day-${d.day}" class="day-pill-link ${d.day === dayNum ? "active" : ""}" title="Day ${d.day}">${d.day}</a>`
  ).join("");

  const { total, done } = getDayStats(dayObj);

  dayHeader.innerHTML = `
    <div class="day-header-meta">
      <span class="day-badge ${done === total ? "done" : ""}">Day ${dayObj.day}</span>
      <span class="day-folder-tag">Folder: <code>${escapeHtml(dayObj.folder)}</code> • ${escapeHtml(dayObj.repoNote)}</span>
    </div>
    <h1>${escapeHtml(dayObj.title)}</h1>
    <p>${escapeHtml(dayObj.focus)}</p>
  `;

  hoursList.innerHTML = dayObj.hours
    .map((hr) => {
      const key = hourKey(dayObj.day, hr.hour);
      const checked = Boolean(progress[key]);
      return `
        <article class="hour-card ${checked ? "completed" : ""}" data-key="${key}">
          <div class="hour-top">
            <div class="hour-title-wrap">
              <div class="hour-meta">
                <span class="hour-pill">Hour ${hr.hour}</span>
                <button class="file-badge" data-copy="${escapeHtml(hr.file)}" title="Copy file path">
                  📄 ${escapeHtml(hr.file)}
                </button>
              </div>
              <h2>${escapeHtml(hr.title)}</h2>
            </div>
            <label class="check-label">
              <input type="checkbox" class="hour-checkbox" data-key="${key}" ${checked ? "checked" : ""} />
              <span>${checked ? "Done" : "Mark Done"}</span>
            </label>
          </div>

          <div class="hour-grid">
            <div class="info-box">
              <h4>What You'll Learn</h4>
              <ul>
                ${hr.learn.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>
            <div class="info-box">
              <h4>Hands-On Task</h4>
              <p>${escapeHtml(hr.handsOn)}</p>
            </div>
          </div>

          <div class="activity-box">
            <strong>Interactive Activity</strong>
            ${escapeHtml(hr.activity)}
          </div>

          ${hr.showIdeas ? renderIdeasBlock() : ""}
          ${hr.showDownloadBundle ? renderBundleBlock() : ""}

          <details class="starter-code">
            <summary>
              <span>Starter Code (${escapeHtml(hr.file)})</span>
              <span>Click to expand</span>
            </summary>
            <div class="code-wrap">
              <div class="code-actions">
                <button class="try-btn" data-try-index="${hr.hour - 1}">Try in Playground</button>
                <button class="copy-code-btn" data-starter-index="${hr.hour - 1}">Copy</button>
              </div>
              <pre><code>${escapeHtml(hr.starter)}</code></pre>
            </div>
          </details>
        </article>
      `;
    })
    .join("");

  hoursList.querySelectorAll(".hour-checkbox").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const key = e.target.dataset.key;
      progress[key] = e.target.checked;
      saveProgress();
      renderDay(dayNum);
    });
  });

  hoursList.querySelectorAll(".file-badge").forEach((btn) => {
    btn.addEventListener("click", () => {
      const file = btn.dataset.copy;
      copyText(file, btn, `📄 ${file}`);
    });
  });

  hoursList.querySelectorAll(".copy-code-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.starterIndex);
      copyText(dayObj.hours[idx].starter, btn, "Copy");
    });
  });

  hoursList.querySelectorAll(".try-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.tryIndex);
      openPlayground(dayObj.hours[idx].starter);
    });
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleRoute() {
  const hash = window.location.hash || "#home";
  const match = hash.match(/^#day-(\d+)$/);
  if (match) {
    renderDay(Number(match[1]));
  } else {
    renderHome();
  }
}

prevDayBtn.addEventListener("click", () => {
  if (currentDayNum > 1) {
    window.location.hash = `#day-${currentDayNum - 1}`;
  }
});

nextDayBtn.addEventListener("click", () => {
  if (currentDayNum < BOOTCAMP_DAYS.length) {
    window.location.hash = `#day-${currentDayNum + 1}`;
  }
});

resetProgressBtn.addEventListener("click", () => {
  if (confirm("Reset all completed hours?")) {
    progress = {};
    saveProgress();
    handleRoute();
  }
});

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
}

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current === "dark" ? "light" : "dark");
});

applyTheme(localStorage.getItem(THEME_KEY) || "light");

// Interactive 50% Playground
let currentPreviewUrl = null;

function runPlayground() {
  const code = pgEditor.value;
  if (currentPreviewUrl) {
    URL.revokeObjectURL(currentPreviewUrl);
    currentPreviewUrl = null;
  }
  const blob = new Blob([code], { type: "text/html" });
  currentPreviewUrl = URL.createObjectURL(blob);
  pgPreview.src = currentPreviewUrl;
}

function openPlayground(code) {
  if (typeof code === "string") {
    pgEditor.value = code;
  } else if (!pgEditor.value.trim()) {
    pgEditor.value = DEFAULT_PLAYGROUND_CODE;
  }
  playgroundPane.classList.remove("hidden");
  workspaceLayout.classList.add("split-open");
  playgroundToggle.classList.add("active");
  runPlayground();
}

function closePlayground() {
  playgroundPane.classList.add("hidden");
  workspaceLayout.classList.remove("split-open");
  playgroundToggle.classList.remove("active");
}

playgroundToggle.addEventListener("click", () => {
  if (playgroundPane.classList.contains("hidden")) {
    openPlayground();
  } else {
    closePlayground();
  }
});

pgCloseBtn.addEventListener("click", closePlayground);
pgRunBtn.addEventListener("click", runPlayground);
pgResetBtn.addEventListener("click", () => {
  pgEditor.value = DEFAULT_PLAYGROUND_CODE;
  runPlayground();
});

pgEditor.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
    e.preventDefault();
    runPlayground();
  }
});

pgEditor.value = DEFAULT_PLAYGROUND_CODE;

window.addEventListener("hashchange", handleRoute);
handleRoute();

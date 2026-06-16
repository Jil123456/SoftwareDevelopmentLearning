// ============================================================
// SDE Learning Roadmap — Application Logic
// ============================================================
(() => {
  "use strict";

  // ── Constants ─────────────────────────────────────────────
  const STORAGE_KEY = "sde-roadmap-progress";
  const TODAY = new Date();
  const TODAY_STR = TODAY.toISOString().split('T')[0];

  // ── State ─────────────────────────────────────────────────
  let state = {
    progress: {},      // { "phaseId:topicIndex": true }
    notes: {},         // { "phaseId:topicIndex": "user notes..." }
    activity: {},      // { "YYYY-MM-DD": count }
    theme: "dark",     // "dark" | "light"
    currentView: "detailed",
    currentFilter: "all",
    activePhase: null,
  };

  // ── DOM References ────────────────────────────────────────
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  const contentArea    = $("#content-area");
  const timelineNav    = $("#timeline-nav");
  const toastContainer = $("#toast-container");
  const heatmapGrid    = $("#heatmap-grid");

  // ── Persistence ───────────────────────────────────────────
  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved) {
        state.progress = saved.progress || {};
        state.notes = saved.notes || {};
        state.activity = saved.activity || {};
        state.theme = saved.theme || "dark";
      }
    } catch {
      // Use defaults
    }
    applyTheme(state.theme);
  }

  function saveProgress() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      progress: state.progress,
      notes: state.notes,
      activity: state.activity,
      theme: state.theme
    }));
  }

  // ── Helpers ───────────────────────────────────────────────
  function topicKey(phaseId, index) { return `${phaseId}:${index}`; }

  function isTopicDone(phaseId, index) { return !!state.progress[topicKey(phaseId, index)]; }

  function toggleTopic(phaseId, index) {
    const key = topicKey(phaseId, index);
    if (state.progress[key]) {
      delete state.progress[key];
      // Decrement activity
      if (state.activity[TODAY_STR] > 0) state.activity[TODAY_STR]--;
    } else {
      state.progress[key] = true;
      // Increment activity
      state.activity[TODAY_STR] = (state.activity[TODAY_STR] || 0) + 1;
    }
    saveProgress();
    updateAll();
  }

  function getPhaseProgress(phase) {
    const total = phase.topics.length;
    let done = 0;
    phase.topics.forEach((_, i) => { if (isTopicDone(phase.id, i)) done++; });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getOverallProgress() {
    let total = 0, done = 0;
    ROADMAP_DATA.forEach((phase) => {
      const p = getPhaseProgress(phase);
      total += p.total; done += p.done;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function formatDateFull(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function getPhaseStatus(phase) {
    const start = new Date(phase.startDate);
    const end   = new Date(phase.endDate);
    const prog  = getPhaseProgress(phase);
    if (prog.pct === 100) return "completed";
    if (TODAY > end)      return "overdue";
    if (TODAY >= start && TODAY <= end) return "active";
    return "upcoming";
  }

  function getStatusLabel(status) {
    switch (status) {
      case "completed": return "✅ Completed";
      case "active":    return "🟢 In Progress";
      case "overdue":   return "⚠️ Overdue";
      case "upcoming":  return "🔵 Upcoming";
      default:          return "";
    }
  }

  function getCurrentPhase() {
    for (const phase of ROADMAP_DATA) {
      if (getPhaseStatus(phase) === "active") return phase;
    }
    for (const phase of ROADMAP_DATA) {
      if (getPhaseProgress(phase).pct < 100) return phase;
    }
    return ROADMAP_DATA[0];
  }

  function resourceIcon(type) {
    switch (type) {
      case "docs":        return "📄";
      case "course":      return "🎓";
      case "article":     return "📰";
      case "video":       return "🎬";
      case "book":        return "📖";
      case "interactive": return "🎮";
      default:            return "🔗";
    }
  }

  // ── Toast ─────────────────────────────────────────────────
  function showToast(message, icon = "✅") {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast__icon">${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("toast--leaving");
      setTimeout(() => toast.remove(), 300);
    }, 2500);
  }

  // ── Theme & Settings ──────────────────────────────────────
  function applyTheme(theme) {
    if (theme === "light") {
      document.body.classList.add("light-theme");
      $("#btn-theme-toggle").textContent = "🌙";
    } else {
      document.body.classList.remove("light-theme");
      $("#btn-theme-toggle").textContent = "☀️";
    }
  }

  $("#btn-theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    saveProgress();
    applyTheme(state.theme);
  });

  const btnSettings = $("#btn-settings");
  const settingsMenu = $("#settings-menu");
  btnSettings.addEventListener("click", (e) => {
    e.stopPropagation();
    settingsMenu.classList.toggle("active");
  });
  document.addEventListener("click", () => settingsMenu.classList.remove("active"));

  // ── Export / Import ───────────────────────────────────────
  $("#btn-export").addEventListener("click", () => {
    const dataStr = JSON.stringify({ progress: state.progress, notes: state.notes, activity: state.activity }, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sde-roadmap-backup-${TODAY_STR}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Progress exported!", "💾");
  });

  $("#btn-import").addEventListener("click", () => $("#file-import").click());

  $("#file-import").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data.progress) state.progress = data.progress;
        if (data.notes) state.notes = data.notes;
        if (data.activity) state.activity = data.activity;
        saveProgress();
        updateAll();
        renderTimelineNav();
        showToast("Progress imported successfully!", "📂");
      } catch (err) {
        alert("Invalid backup file.");
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // reset
  });

  // ── Heatmap Rendering ─────────────────────────────────────
  function renderHeatmap() {
    heatmapGrid.innerHTML = "";
    const totalDays = 7 * 20; // 20 weeks
    const dates = [];
    
    // Generate last 140 days
    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }

    let currentStreak = 0;
    let tempStreak = 0;

    dates.forEach((dateStr) => {
      const count = state.activity[dateStr] || 0;
      let level = 0;
      if (count === 1) level = 1;
      else if (count === 2) level = 2;
      else if (count >= 3) level = 3;
      else if (count >= 5) level = 4;

      // Calculate streak (consecutive days ending today)
      if (count > 0) tempStreak++;
      else tempStreak = 0;

      const cell = document.createElement("div");
      cell.className = "heatmap-cell";
      cell.dataset.level = level;
      cell.title = `${dateStr}: ${count} topics completed`;
      heatmapGrid.appendChild(cell);
    });

    currentStreak = tempStreak;
    if (currentStreak > 0) {
      $("#heatmap-streak").textContent = `${currentStreak} Day Streak 🔥`;
      $("#heatmap-streak").style.display = "block";
    } else {
      $("#heatmap-streak").style.display = "none";
    }
  }

  // ── Notes Modal ───────────────────────────────────────────
  let currentNoteKey = null;
  const notesModal = $("#notes-modal");
  const notesTextarea = $("#notes-textarea");
  
  function openNotes(phaseId, index, title) {
    currentNoteKey = topicKey(phaseId, index);
    $("#notes-topic-title").textContent = title;
    notesTextarea.value = state.notes[currentNoteKey] || "";
    $("#notes-status").textContent = "";
    notesModal.classList.add("modal-overlay--open");
  }

  function closeNotes() {
    notesModal.classList.remove("modal-overlay--open");
    currentNoteKey = null;
  }

  $("#notes-save").addEventListener("click", () => {
    if (!currentNoteKey) return;
    const val = notesTextarea.value.trim();
    if (val) {
      state.notes[currentNoteKey] = val;
    } else {
      delete state.notes[currentNoteKey];
    }
    saveProgress();
    $("#notes-status").textContent = "Saved ✓";
    setTimeout(closeNotes, 600);
    renderContent(); // re-render to show/hide note icon status
  });

  $("#notes-close").addEventListener("click", closeNotes);
  notesModal.addEventListener("click", (e) => { if (e.target === notesModal) closeNotes(); });

  // ── Stats Update ──────────────────────────────────────────
  function updateStats() {
    const overall = getOverallProgress();
    const current = getCurrentPhase();

    $("#stat-total").textContent = overall.total;
    $("#stat-done").textContent  = overall.done;
    $("#stat-current").textContent = `P${current.phase}`;

    let totalWeeks = 0;
    ROADMAP_DATA.forEach(p => totalWeeks += p.weeks);
    $("#stat-weeks").textContent = totalWeeks;

    $("#overall-pct").textContent = `${overall.pct}%`;
    $("#overall-fill").style.width = `${overall.pct}%`;
    $("#nav-pct").textContent = `${overall.pct}%`;
  }

  // ── Timeline Nav ──────────────────────────────────────────
  function renderTimelineNav() {
    let html = `
      <button class="timeline-nav__item ${!state.activePhase ? "timeline-nav__item--active" : ""}" data-phase="">
        <span class="timeline-nav__dot"></span> All Phases
      </button>
    `;
    ROADMAP_DATA.forEach((phase) => {
      const status = getPhaseStatus(phase);
      const isActive = state.activePhase === phase.id;
      const classes = ["timeline-nav__item", isActive ? "timeline-nav__item--active" : "", status === "completed" ? "timeline-nav__item--completed" : ""].filter(Boolean).join(" ");
      html += `<button class="${classes}" data-phase="${phase.id}"><span class="timeline-nav__dot"></span> P${phase.phase}: ${phase.title}</button>`;
    });
    timelineNav.innerHTML = html;
    timelineNav.querySelectorAll(".timeline-nav__item").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activePhase = btn.dataset.phase || null;
        renderTimelineNav();
        renderContent();
      });
    });
  }

  // ── Render: Detailed View ─────────────────────────────────
  function renderDetailedView() {
    const phases = state.activePhase ? ROADMAP_DATA.filter((p) => p.id === state.activePhase) : ROADMAP_DATA;
    let html = '<div class="all-phases">';

    phases.forEach((phase, pi) => {
      const prog = getPhaseProgress(phase);
      const status = getPhaseStatus(phase);

      if (state.currentFilter === "completed" && prog.pct < 100) return;
      if (state.currentFilter === "pending" && prog.pct === 100) return;

      html += `<section class="phase-section" style="animation-delay: ${pi * 0.05}s">
        <div class="section-header">
          <div class="section-header__left">
            <div class="section-header__icon">${phase.icon}</div>
            <div class="section-header__text">
              <h2>Phase ${phase.phase}: ${phase.title}</h2>
              <p>${phase.description}</p>
            </div>
          </div>
          <div class="section-header__meta">
            <div class="deadline-status deadline-status--${status}">${getStatusLabel(status)}</div>
            <div class="section-header__deadline" style="margin-top:8px">${formatDate(phase.startDate)} — <strong>${formatDate(phase.endDate)}</strong></div>
            <div class="section-header__weeks">⏱ ${phase.weeks} week${phase.weeks > 1 ? "s" : ""}</div>
          </div>
        </div>
        <div class="phase-progress">
          <div class="phase-progress__bar"><div class="phase-progress__fill" style="width: ${prog.pct}%; background: ${phase.color}"></div></div>
          <div class="phase-progress__label">${prog.done}/${prog.total}</div>
        </div>
        <div class="topics-grid">`;

      phase.topics.forEach((topic, ti) => {
        const done = isTopicDone(phase.id, ti);
        const hasNotes = !!state.notes[topicKey(phase.id, ti)];

        if (state.currentFilter === "completed" && !done) return;
        if (state.currentFilter === "pending" && done) return;

        html += `
          <div class="topic-card ${done ? "topic-card--done" : ""}">
            <div class="topic-card__checkbox">
              <input type="checkbox" ${done ? "checked" : ""} data-phase="${phase.id}" data-index="${ti}" />
              <div class="topic-card__checkmark"><svg viewBox="0 0 24 24"><polyline points="4 12 10 18 20 6"></polyline></svg></div>
            </div>
            <div class="topic-card__content">
              <div class="topic-card__header-row">
                <div class="topic-card__name">${topic.name}</div>
                <button class="topic-card__notes-btn ${hasNotes ? 'has-notes' : ''}" data-phase="${phase.id}" data-index="${ti}" data-title="${topic.name}" title="Notes">📝</button>
              </div>
              ${topic.resources.length ? `
                <div class="topic-card__resources">
                  ${topic.resources.map(r => `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-tag resource-tag--${r.type}" title="${r.title}"><span class="resource-tag__icon">${resourceIcon(r.type)}</span>${r.title.length > 25 ? r.title.slice(0, 25) + '…' : r.title}</a>`).join("")}
                </div>
              ` : ""}
            </div>
          </div>
        `;
      });
      html += '</div></section>';
    });

    contentArea.innerHTML = html + '</div>';

    // Event Listeners for checkboxes and notes
    contentArea.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", (e) => {
        e.stopPropagation();
        toggleTopic(cb.dataset.phase, parseInt(cb.dataset.index, 10));
      });
    });

    contentArea.querySelectorAll(".topic-card__notes-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openNotes(btn.dataset.phase, parseInt(btn.dataset.index, 10), btn.dataset.title);
      });
    });

    contentArea.querySelectorAll(".topic-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".resource-tag") || e.target.closest(".topic-card__checkbox") || e.target.closest(".topic-card__notes-btn")) return;
        const cb = card.querySelector('input[type="checkbox"]');
        cb.checked = !cb.checked;
        cb.dispatchEvent(new Event("change"));
      });
    });
  }

  // ── Render: Timeline View ─────────────────────────────────
  function renderTimelineView() {
    let html = '<div class="visual-timeline"><div class="visual-timeline__line"></div>';
    ROADMAP_DATA.forEach((phase) => {
      const prog = getPhaseProgress(phase);
      const status = getPhaseStatus(phase);
      if (state.currentFilter === "completed" && prog.pct < 100) return;
      if (state.currentFilter === "pending" && prog.pct === 100) return;

      const itemClass = ["visual-timeline__item", status === "active" ? "visual-timeline__item--active" : "", status === "completed" ? "visual-timeline__item--completed" : ""].filter(Boolean).join(" ");

      html += `
        <div class="${itemClass}" data-phase-link="${phase.id}">
          <div class="visual-timeline__dot"></div>
          <div class="visual-timeline__card">
            <div class="visual-timeline__card-header">
              <div class="visual-timeline__card-title"><span>${phase.icon}</span><span>${phase.title}</span><span class="phase-num">P${phase.phase}</span></div>
              <div class="deadline-status deadline-status--${status}" style="font-size:11px;padding:3px 10px">${getStatusLabel(status)}</div>
            </div>
            <div class="visual-timeline__card-dates">${formatDateFull(phase.startDate)} → ${formatDateFull(phase.endDate)} · ${phase.weeks}w</div>
            <div class="visual-timeline__card-desc">${phase.description}</div>
            <div class="visual-timeline__card-progress">
              <div class="visual-timeline__card-progress-bar"><div class="visual-timeline__card-progress-fill" style="width:${prog.pct}%; background:${phase.color}"></div></div>
              <div class="visual-timeline__card-progress-label">${prog.done}/${prog.total}</div>
            </div>
          </div>
        </div>
      `;
    });
    contentArea.innerHTML = html + '</div>';

    contentArea.querySelectorAll("[data-phase-link]").forEach((item) => {
      item.addEventListener("click", () => {
        state.activePhase = item.dataset.phaseLink;
        state.currentView = "detailed";
        updateViewToggle();
        renderTimelineNav();
        renderContent();
        contentArea.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderContent() {
    if (state.currentView === "timeline") renderTimelineView();
    else renderDetailedView();
  }

  function updateAll() {
    updateStats();
    renderHeatmap();
    renderContent();
  }

  // ── View & Filter Toggles ─────────────────────────────────
  function updateViewToggle() {
    $$("#view-toggle .view-toggle__btn").forEach((btn) => {
      btn.classList.toggle("view-toggle__btn--active", btn.dataset.view === state.currentView);
    });
  }

  $$("#view-toggle .view-toggle__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentView = btn.dataset.view;
      updateViewToggle();
      renderContent();
    });
  });

  $$("#filter-group .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.currentFilter = btn.dataset.filter;
      $$("#filter-group .filter-btn").forEach((b) => b.classList.toggle("filter-btn--active", b === btn));
      renderContent();
    });
  });

  // ── Pomodoro Timer ────────────────────────────────────────
  let pomodoroInterval;
  let pomodoroTime = 25 * 60;
  let pomodoroRunning = false;
  let pomodoroMode = "focus"; // "focus" | "break"

  const displayTime = $("#pomodoro-time");
  const btnPlay = $("#pomodoro-play");
  const btnReset = $("#pomodoro-reset");
  const btnFocus = $("#pomodoro-mode-focus");
  const btnBreak = $("#pomodoro-mode-break");
  const btnMin = $("#pomodoro-minimize");
  const widget = $("#pomodoro-widget");

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  function updatePomodoroDisplay() { displayTime.textContent = formatTime(pomodoroTime); }

  function switchPomodoroMode(mode) {
    pomodoroMode = mode;
    pomodoroTime = mode === "focus" ? 25 * 60 : 5 * 60;
    pomodoroRunning = false;
    clearInterval(pomodoroInterval);
    btnPlay.textContent = "▶ Play";
    btnFocus.style.opacity = mode === "focus" ? "1" : "0.5";
    btnBreak.style.opacity = mode === "break" ? "1" : "0.5";
    updatePomodoroDisplay();
  }

  btnPlay.addEventListener("click", () => {
    if (pomodoroRunning) {
      clearInterval(pomodoroInterval);
      btnPlay.textContent = "▶ Play";
    } else {
      btnPlay.textContent = "⏸ Pause";
      pomodoroInterval = setInterval(() => {
        pomodoroTime--;
        if (pomodoroTime <= 0) {
          clearInterval(pomodoroInterval);
          showToast(`${pomodoroMode === 'focus' ? 'Focus session' : 'Break'} complete!`, "🔔");
          switchPomodoroMode(pomodoroMode === "focus" ? "break" : "focus");
          return;
        }
        updatePomodoroDisplay();
      }, 1000);
    }
    pomodoroRunning = !pomodoroRunning;
  });

  btnReset.addEventListener("click", () => switchPomodoroMode(pomodoroMode));
  btnFocus.addEventListener("click", () => switchPomodoroMode("focus"));
  btnBreak.addEventListener("click", () => switchPomodoroMode("break"));
  btnMin.addEventListener("click", () => widget.classList.toggle("minimized"));

  // ── Reset Modal ───────────────────────────────────────────
  const resetModal = $("#reset-modal");
  function closeResetModal() { resetModal.classList.remove("modal-overlay--open"); }
  $("#btn-reset").addEventListener("click", () => resetModal.classList.add("modal-overlay--open"));
  $("#modal-close").addEventListener("click", closeResetModal);
  $("#modal-cancel").addEventListener("click", closeResetModal);
  $("#modal-confirm").addEventListener("click", () => {
    state.progress = {}; state.notes = {}; state.activity = {};
    saveProgress(); closeResetModal(); updateAll(); renderTimelineNav();
    showToast("All progress has been reset.", "🔄");
  });
  resetModal.addEventListener("click", (e) => { if (e.target === resetModal) closeResetModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeResetModal(); closeNotes(); }
  });

  // ── Boot ──────────────────────────────────────────────────
  function init() {
    loadProgress();
    switchPomodoroMode("focus");
    state.activePhase = null;
    renderTimelineNav();
    updateAll();

    // Animate stats
    const counters = [{ el: $("#stat-total"), target: getOverallProgress().total }, { el: $("#stat-done"),  target: getOverallProgress().done }];
    counters.forEach(({ el, target }) => {
      let current = 0; const step = Math.max(1, Math.ceil(target / 30));
      const interval = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(interval); }
        el.textContent = current;
      }, 30);
    });
  }

  init();
})();

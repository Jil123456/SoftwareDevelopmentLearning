// ============================================================
// SDE Learning Roadmap — Application Logic (Supabase + Vite)
// ============================================================
import { supabase, geminiModel } from './supabaseClient.js';
import { ROADMAP_DATA } from './data.js';

(() => {
  "use strict";

  // ── Constants ─────────────────────────────────────────────
  const TODAY = new Date();
  const TODAY_STR = TODAY.toISOString().split('T')[0];

  // ── State ─────────────────────────────────────────────────
  let state = {
    user: null,
    progress: {},      // { "phaseId:topicIndex": true }
    notes: {},         // { "phaseId:topicIndex": "user notes..." }
    activity: {},      // { "YYYY-MM-DD": count }
    theme: localStorage.getItem('sde-theme') || "dark",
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

  const authModal = $("#auth-modal");
  const mainActions = $("#main-actions");
  const authActions = $("#auth-actions");

  // ── Authentication ────────────────────────────────────────
  async function checkUser() {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      state.user = session.user;
      $("#user-email").textContent = state.user.email;
      authModal.classList.remove("modal-overlay--open");
      mainActions.style.display = "flex";
      authActions.style.display = "flex";
      await loadProgress();
    } else {
      state.user = null;
      authModal.classList.add("modal-overlay--open");
      mainActions.style.display = "none";
      authActions.style.display = "none";
      contentArea.innerHTML = "<p style='text-align:center; padding: 40px; color:var(--text-secondary);'>Please log in to view your roadmap.</p>";
    }
  }

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
      checkUser();
    }
  });

  let isSignUp = false;
  const authTitle = $("#auth-title");
  const authSubtitle = $("#auth-subtitle");
  const btnSubmit = $("#btn-submit");
  const authSwitchText = $("#auth-switch-text");
  const btnToggleAuth = $("#btn-toggle-auth");

  btnToggleAuth.addEventListener("click", () => {
    isSignUp = !isSignUp;
    if (isSignUp) {
      authTitle.textContent = "Create Account";
      authSubtitle.textContent = "Join the software engineering roadmap.";
      btnSubmit.textContent = "Sign Up";
      authSwitchText.textContent = "Already have an account?";
      btnToggleAuth.textContent = "Log In";
    } else {
      authTitle.textContent = "Welcome Back";
      authSubtitle.textContent = "Log in to continue your journey.";
      btnSubmit.textContent = "Log In";
      authSwitchText.textContent = "Don't have an account?";
      btnToggleAuth.textContent = "Sign Up";
    }
    $("#auth-error").textContent = "";
  });

  $("#auth-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = $("#auth-email").value;
    const password = $("#auth-password").value;
    const errorEl = $("#auth-error");
    
    errorEl.style.color = "var(--text-primary)";
    errorEl.textContent = isSignUp ? "Creating account..." : "Logging in...";

    if (isSignUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        errorEl.style.color = "var(--accent-rose)";
        errorEl.textContent = error.message;
      } else {
        errorEl.style.color = "var(--accent-emerald)";
        errorEl.textContent = "Success! Please check your email for a confirmation link.";
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        errorEl.style.color = "var(--accent-rose)";
        errorEl.textContent = "Invalid email or password.";
      }
    }
  });

  $("#btn-logout").addEventListener("click", async () => {
    await supabase.auth.signOut();
    state.progress = {};
    state.notes = {};
    state.activity = {};
  });

  // ── Database Queries ──────────────────────────────────────
  async function loadProgress() {
    if (!state.user) return;
    
    try {
      // Fetch progress
      const { data: progData } = await supabase.from('progress').select('topic_key');
      state.progress = {};
      if (progData) progData.forEach(p => state.progress[p.topic_key] = true);

      // Fetch notes
      const { data: notesData } = await supabase.from('notes').select('topic_key, content');
      state.notes = {};
      if (notesData) notesData.forEach(n => state.notes[n.topic_key] = n.content);

      // Fetch activity
      const { data: actData } = await supabase.from('activity').select('date, count');
      state.activity = {};
      if (actData) actData.forEach(a => state.activity[a.date] = a.count);

      updateAll();
      renderTimelineNav();
    } catch (err) {
      console.error("Error loading data", err);
      showToast("Error loading data", "❌");
    }
  }

  // ── Helpers ───────────────────────────────────────────────
  function topicKey(phaseId, index) { return `${phaseId}:${index}`; }
  function isTopicDone(phaseId, index) { return !!state.progress[topicKey(phaseId, index)]; }

  async function toggleTopic(phaseId, index) {
    if (!state.user) return;
    const key = topicKey(phaseId, index);
    const isDone = state.progress[key];

    try {
      if (isDone) {
        // Delete from DB
        await supabase.from('progress').delete().eq('user_id', state.user.id).eq('topic_key', key);
        delete state.progress[key];
        
        // Update activity
        if (state.activity[TODAY_STR] > 0) {
          const newCount = state.activity[TODAY_STR] - 1;
          state.activity[TODAY_STR] = newCount;
          await supabase.from('activity').update({ count: newCount }).eq('user_id', state.user.id).eq('date', TODAY_STR);
        }
      } else {
        // Insert to DB
        await supabase.from('progress').insert([{ user_id: state.user.id, topic_key: key }]);
        state.progress[key] = true;
        const topicName = ROADMAP_DATA.find(p => p.id === phaseId).topics[index].name;
        fetchSuggestions(topicName);
        
        // Update activity
        const newCount = (state.activity[TODAY_STR] || 0) + 1;
        state.activity[TODAY_STR] = newCount;
        
        const { data: actRecord } = await supabase.from('activity').select('id').eq('date', TODAY_STR).single();
        if (actRecord) {
          await supabase.from('activity').update({ count: newCount }).eq('id', actRecord.id);
        } else {
          await supabase.from('activity').insert([{ user_id: state.user.id, date: TODAY_STR, count: newCount }]);
        }
      }
      
      updateAll();
    } catch (err) {
      console.error(err);
      showToast("Error syncing progress", "❌");
    }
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

  function formatDate(dateStr) { return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" }); }
  function formatDateFull(dateStr) { return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }); }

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
    for (const phase of ROADMAP_DATA) { if (getPhaseStatus(phase) === "active") return phase; }
    for (const phase of ROADMAP_DATA) { if (getPhaseProgress(phase).pct < 100) return phase; }
    return ROADMAP_DATA[0];
  }

  function resourceIcon(type) {
    switch (type) {
      case "docs": return "📄"; case "course": return "🎓"; case "article": return "📰";
      case "video": return "🎬"; case "book": return "📖"; case "interactive": return "🎮";
      default: return "🔗";
    }
  }

  function showToast(message, icon = "✅") {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span class="toast__icon">${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => { toast.classList.add("toast--leaving"); setTimeout(() => toast.remove(), 300); }, 2500);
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
    localStorage.setItem("sde-theme", state.theme);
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
  $("#file-import").addEventListener("change", async (e) => {
    const file = e.target.files[0];
    if (!file || !state.user) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        showToast("Importing data to cloud...", "🚀");
        
        // Prepare bulk data
        const progressData = Object.keys(data.progress || {}).map(key => ({
          user_id: state.user.id,
          topic_key: key
        }));
        
        const notesData = Object.entries(data.notes || {}).map(([key, val]) => ({
          user_id: state.user.id,
          topic_key: key,
          content: val
        }));
        
        const activityData = Object.entries(data.activity || {}).map(([date, count]) => ({
          user_id: state.user.id,
          date: date,
          count: count
        }));

        // Delete existing data first for a clean import
        const { error: err1 } = await supabase.from('progress').delete().eq('user_id', state.user.id);
        const { error: err2 } = await supabase.from('notes').delete().eq('user_id', state.user.id);
        const { error: err3 } = await supabase.from('activity').delete().eq('user_id', state.user.id);
        if (err1 || err2 || err3) throw new Error("Delete failed");

        // Bulk insert
        if (progressData.length) {
          const { error } = await supabase.from('progress').insert(progressData);
          if (error) throw error;
        }
        if (notesData.length) {
          const { error } = await supabase.from('notes').insert(notesData);
          if (error) throw error;
        }
        if (activityData.length) {
          const { error } = await supabase.from('activity').insert(activityData);
          if (error) throw error;
        }

        // Reload the UI
        await loadProgress();
        showToast("Import complete! UI refreshed.", "✅");
      } catch (err) {
        console.error(err);
        showToast("Invalid backup file or network error.", "❌");
      }
    };
    reader.readAsText(file);
    e.target.value = ""; 
  });

  // ── Heatmap Rendering ─────────────────────────────────────
  function renderHeatmap() {
    heatmapGrid.innerHTML = "";
    const totalDays = 7 * 20; 
    const dates = [];
    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      dates.push(d.toISOString().split('T')[0]);
    }

    let currentStreak = 0; let tempStreak = 0;
    dates.forEach((dateStr) => {
      const count = state.activity[dateStr] || 0;
      let level = count >= 5 ? 4 : count >= 3 ? 3 : count === 2 ? 2 : count === 1 ? 1 : 0;
      if (count > 0) tempStreak++; else tempStreak = 0;

      const cell = document.createElement("div");
      cell.className = "heatmap-cell"; cell.dataset.level = level;
      cell.title = `${dateStr}: ${count} topics completed`;
      heatmapGrid.appendChild(cell);
    });
    currentStreak = tempStreak;
    if (currentStreak > 0) {
      $("#heatmap-streak").textContent = `${currentStreak} Day Streak 🔥`;
      $("#heatmap-streak").style.display = "block";
    } else $("#heatmap-streak").style.display = "none";
  }

  
  // ── AI Study Suggestions ──────────────────────────────────
  const aiModal = $("#ai-modal");
  const aiContent = $("#ai-content");
  const aiTopicTitle = $("#ai-topic-title");
  
  $("#ai-close").addEventListener("click", () => {
    aiModal.classList.remove("modal-overlay--open");
  });
  
  const aiPanel = $("#ai-suggestion-panel");
  const aiPanelBody = $("#ai-suggestion-body");
  
  $("#ai-suggestion-close").addEventListener("click", () => {
    aiPanel.classList.remove("ai-suggestion-panel--open");
  });

  
  // ── AI Resiliency & Streaming Wrapper ──────────────────────
  async function fetchExplanation(topicName) {
    aiTopicTitle.textContent = topicName;
    aiContent.innerHTML = '<div class="shimmer-text">Connecting to AI...</div>';
    aiModal.classList.add("modal-overlay--open");
    
    try {
      const prompt = `Explain the software engineering concept "${topicName}" in simple, beginner-friendly terms. Provide a brief 1-2 sentence overview, and if applicable, a very short code example or analogy. Format your response in simple HTML (use <p>, <strong>, <pre><code>).`;
      
      let result = null;
      for (let i = 0; i < 3; i++) {
        try {
          result = await geminiModel.generateContentStream(prompt);
          break;
        } catch (err) {
          console.warn(`Stream attempt ${i+1} failed:`, err.message);
          if (i === 2) throw err;
          await new Promise(resolve => setTimeout(resolve, 1500 * (i + 1)));
        }
      }

      aiContent.innerHTML = "";
      let fullHtml = "";
      for await (const chunk of result.stream) {
        fullHtml += chunk.text();
        aiContent.innerHTML = fullHtml.replace(/```html/g, "").replace(/```/g, "");
      }
    } catch (err) {
      console.error(err);
      let errMsg = "Failed to load explanation. Please try again.";
      if (err.message.includes("429")) errMsg = "API rate limit exceeded. Please wait a moment and try again.";
      if (err.message.includes("503")) errMsg = "Google AI is currently experiencing high demand. Please try again later.";
      aiContent.innerHTML = `<div style="color:var(--accent-rose);">${errMsg}</div>`;
    }
  }

  async function fetchSuggestions(topicName) {
    aiPanelBody.innerHTML = '<div class="shimmer-text">Analyzing your progress...</div>';
    aiPanel.classList.add("ai-suggestion-panel--open");
    
    setTimeout(() => { if (aiPanel.classList.contains("ai-suggestion-panel--open")) aiPanel.classList.remove("ai-suggestion-panel--open"); }, 15000);
    
    try {
      const prompt = `The user just finished studying "${topicName}". What are 3 brief, actionable bullet points they should focus on next to solidify this knowledge? Format the response as an HTML <ul> with <li> tags. Keep it very short.`;
      
      let result = null;
      for (let i = 0; i < 2; i++) {
        try {
          result = await geminiModel.generateContentStream(prompt);
          break;
        } catch (err) {
          if (i === 1) throw err;
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }

      aiPanelBody.innerHTML = "";
      let fullHtml = "";
      for await (const chunk of result.stream) {
        fullHtml += chunk.text();
        aiPanelBody.innerHTML = fullHtml.replace(/```html/g, "").replace(/```/g, "");
      }
    } catch (err) {
      console.error(err);
      aiPanelBody.innerHTML = 'Keep up the good work! Next: Build a small project using what you just learned.';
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
  function closeNotes() { notesModal.classList.remove("modal-overlay--open"); currentNoteKey = null; }

  $("#notes-save").addEventListener("click", async () => {
    if (!currentNoteKey || !state.user) return;
    const val = notesTextarea.value.trim();
    $("#notes-status").textContent = "Saving to cloud...";
    
    try {
      if (val) {
        // Upsert
        await supabase.from('notes').upsert([{ user_id: state.user.id, topic_key: currentNoteKey, content: val }], { onConflict: 'user_id,topic_key' });
        state.notes[currentNoteKey] = val;
      } else {
        await supabase.from('notes').delete().eq('user_id', state.user.id).eq('topic_key', currentNoteKey);
        delete state.notes[currentNoteKey];
      }
      $("#notes-status").textContent = "Saved ✓";
      setTimeout(closeNotes, 600);
      renderContent();
    } catch (err) {
      $("#notes-status").textContent = "Error saving";
    }
  });

  $("#notes-close").addEventListener("click", closeNotes);
  notesModal.addEventListener("click", (e) => { if (e.target === notesModal) closeNotes(); });

  
  function setText(id, text) {
    const el = document.getElementById(id) || document.querySelector(id);
    if (el) el.textContent = text;
  }
  function setWidth(id, width) {
    const el = document.getElementById(id) || document.querySelector(id);
    if (el) el.style.width = width;
  }

  // ── Stats Update ──────────────────────────────────────────
  function updateStats() {
    const overall = getOverallProgress();
    const current = getCurrentPhase();
    
    setText("#stat-total", overall.total);
    setText("#stat-done", overall.done);
    setText("#stat-current", `P${current.phase}`);
    
    let totalWeeks = 0; 
    ROADMAP_DATA.forEach(p => totalWeeks += p.weeks);
    setText("#stat-weeks", totalWeeks);
    
    setText("#overall-pct", `${overall.pct}%`);
    setWidth("#overall-fill", `${overall.pct}%`);
    
    setText("#nav-pct", `${overall.pct}%`);
    setWidth("#nav-fill", `${overall.pct}%`);
  }

  // ── Timeline Nav ──────────────────────────────────────────
  function renderTimelineNav() {
    let html = `<button class="timeline-nav__item ${!state.activePhase ? "timeline-nav__item--active" : ""}" data-phase=""><span class="timeline-nav__dot"></span> All Phases</button>`;
    ROADMAP_DATA.forEach((phase) => {
      const status = getPhaseStatus(phase);
      const isActive = state.activePhase === phase.id;
      const classes = ["timeline-nav__item", isActive ? "timeline-nav__item--active" : "", status === "completed" ? "timeline-nav__item--completed" : ""].filter(Boolean).join(" ");
      html += `<button class="${classes}" data-phase="${phase.id}"><span class="timeline-nav__dot"></span> P${phase.phase}: ${phase.title}</button>`;
    });
    timelineNav.innerHTML = html;
    timelineNav.querySelectorAll(".timeline-nav__item").forEach((btn) => {
      btn.addEventListener("click", () => { state.activePhase = btn.dataset.phase || null; renderTimelineNav(); renderContent(); });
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
          <div class="section-header__left"><div class="section-header__icon">${phase.icon}</div>
            <div class="section-header__text"><h2>Phase ${phase.phase}: ${phase.title}</h2><p>${phase.description}</p></div>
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
        </div><div class="topics-grid">`;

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
                <div class="topic-card__actions">
                  <button class="btn-ai-explain" data-topic="${topic.name.replace(/"/g, "'")}" title="Explain Simply">🧠</button>
                  <button class="topic-card__notes-btn ${hasNotes ? 'has-notes' : ''}" data-phase="${phase.id}" data-index="${ti}" data-title="${topic.name.replace(/"/g, "'")}" title="Notes">📝</button>
                </div>
              </div>
              ${topic.resources.length ? `<div class="topic-card__resources">${topic.resources.map(r => `<a href="${r.url}" target="_blank" rel="noopener noreferrer" class="resource-tag resource-tag--${r.type}" title="${r.title}"><span class="resource-tag__icon">${resourceIcon(r.type)}</span>${r.title.length > 20 ? r.title.slice(0, 20) + '…' : r.title}</a>`).join("")}</div>` : ""}
            </div>
          </div>
        `;
      });
      html += '</div></section>';
    });
    contentArea.innerHTML = html + '</div>';

    contentArea.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
      cb.addEventListener("change", (e) => { e.stopPropagation(); toggleTopic(cb.dataset.phase, parseInt(cb.dataset.index, 10)); });
    });
    contentArea.querySelectorAll(".topic-card__notes-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); openNotes(btn.dataset.phase, parseInt(btn.dataset.index, 10), btn.dataset.title); });
    });
    
    contentArea.querySelectorAll(".btn-ai-explain").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); fetchExplanation(btn.dataset.topic); });
    });

    contentArea.querySelectorAll(".topic-card").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest(".resource-tag") || e.target.closest(".topic-row__checkbox") || e.target.closest(".topic-card__notes-btn") || e.target.closest(".btn-ai-explain")) return;
        const cb = row.querySelector('input[type="checkbox"]');
        cb.checked = !cb.checked; cb.dispatchEvent(new Event("change"));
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

      html += `<div class="${itemClass}" data-phase-link="${phase.id}">
          <div class="visual-timeline__dot"></div><div class="visual-timeline__card"><div class="visual-timeline__card-header">
              <div class="visual-timeline__card-title"><span>${phase.icon}</span><span>${phase.title}</span><span class="phase-num">P${phase.phase}</span></div>
              <div class="deadline-status deadline-status--${status}" style="font-size:11px;padding:3px 10px">${getStatusLabel(status)}</div>
            </div><div class="visual-timeline__card-dates">${formatDateFull(phase.startDate)} → ${formatDateFull(phase.endDate)} · ${phase.weeks}w</div>
            <div class="visual-timeline__card-desc">${phase.description}</div><div class="visual-timeline__card-progress">
              <div class="visual-timeline__card-progress-bar"><div class="visual-timeline__card-progress-fill" style="width:${prog.pct}%; background:${phase.color}"></div></div>
              <div class="visual-timeline__card-progress-label">${prog.done}/${prog.total}</div>
            </div></div></div>`;
    });
    contentArea.innerHTML = html + '</div>';

    contentArea.querySelectorAll("[data-phase-link]").forEach((item) => {
      item.addEventListener("click", () => { state.activePhase = item.dataset.phaseLink; state.currentView = "detailed"; updateViewToggle(); renderTimelineNav(); renderContent(); contentArea.scrollIntoView({ behavior: "smooth", block: "start" }); });
    });
  }

  function renderContent() { if (state.currentView === "timeline") renderTimelineView(); else renderDetailedView(); }
  function updateAll() { updateStats(); renderHeatmap(); renderContent(); }

  // ── View & Filter Toggles ─────────────────────────────────
  function updateViewToggle() { $$("#view-toggle .view-toggle__btn").forEach((btn) => { btn.classList.toggle("view-toggle__btn--active", btn.dataset.view === state.currentView); }); }
  $$("#view-toggle .view-toggle__btn").forEach((btn) => { btn.addEventListener("click", () => { state.currentView = btn.dataset.view; updateViewToggle(); renderContent(); }); });
  $$("#filter-group .filter-btn").forEach((btn) => { btn.addEventListener("click", () => { state.currentFilter = btn.dataset.filter; $$("#filter-group .filter-btn").forEach((b) => b.classList.toggle("filter-btn--active", b === btn)); renderContent(); }); });

  // ── Pomodoro Timer ────────────────────────────────────────
  let pomodoroInterval; let pomodoroTime = 25 * 60; let pomodoroRunning = false; let pomodoroMode = "focus";
  const displayTime = $("#pomodoro-time"); const btnPlay = $("#pomodoro-play"); const btnReset = $("#pomodoro-reset"); const btnFocus = $("#pomodoro-mode-focus"); const btnBreak = $("#pomodoro-mode-break"); const btnMin = $("#pomodoro-minimize"); const widget = $("#pomodoro-widget");
  function formatTime(seconds) { const m = Math.floor(seconds / 60).toString().padStart(2, "0"); const s = (seconds % 60).toString().padStart(2, "0"); return `${m}:${s}`; }
  function updatePomodoroDisplay() { displayTime.textContent = formatTime(pomodoroTime); }
  function switchPomodoroMode(mode) { pomodoroMode = mode; pomodoroTime = mode === "focus" ? 25 * 60 : 5 * 60; pomodoroRunning = false; clearInterval(pomodoroInterval); btnPlay.textContent = "▶ Play"; btnFocus.style.opacity = mode === "focus" ? "1" : "0.5"; btnBreak.style.opacity = mode === "break" ? "1" : "0.5"; updatePomodoroDisplay(); }
  btnPlay.addEventListener("click", () => {
    if (pomodoroRunning) { clearInterval(pomodoroInterval); btnPlay.textContent = "▶ Play"; } 
    else { btnPlay.textContent = "⏸ Pause"; pomodoroInterval = setInterval(() => {
        pomodoroTime--; if (pomodoroTime <= 0) { clearInterval(pomodoroInterval); showToast(`${pomodoroMode === 'focus' ? 'Focus session' : 'Break'} complete!`, "🔔"); switchPomodoroMode(pomodoroMode === "focus" ? "break" : "focus"); return; } updatePomodoroDisplay();
      }, 1000); }
    pomodoroRunning = !pomodoroRunning;
  });
  btnReset.addEventListener("click", () => switchPomodoroMode(pomodoroMode)); btnFocus.addEventListener("click", () => switchPomodoroMode("focus")); btnBreak.addEventListener("click", () => switchPomodoroMode("break")); btnMin.addEventListener("click", () => widget.classList.toggle("minimized"));

  // ── Reset Modal (Danger Zone) ─────────────────────────────
  const resetModal = $("#reset-modal");
  function closeResetModal() { resetModal.classList.remove("modal-overlay--open"); }
  $("#btn-reset").addEventListener("click", () => resetModal.classList.add("modal-overlay--open"));
  $("#modal-close").addEventListener("click", closeResetModal);
  $("#modal-cancel").addEventListener("click", closeResetModal);
  $("#modal-confirm").addEventListener("click", async () => {
    if (!state.user) return;
    try {
      await supabase.from('progress').delete().eq('user_id', state.user.id);
      await supabase.from('notes').delete().eq('user_id', state.user.id);
      await supabase.from('activity').delete().eq('user_id', state.user.id);
      state.progress = {}; state.notes = {}; state.activity = {};
      closeResetModal(); updateAll(); renderTimelineNav();
      showToast("Cloud progress has been wiped.", "🔄");
    } catch(err) {
      showToast("Error wiping progress", "❌");
    }
  });

  // ── Boot ──────────────────────────────────────────────────
  function init() {
    applyTheme(state.theme);
    switchPomodoroMode("focus");
    checkUser(); // This triggers the auth flow and DB loading

    const counters = [{ el: $("#stat-total"), target: 92 /* rough total */ }, { el: $("#stat-weeks"),  target: 34 }];
    counters.forEach(({ el, target }) => {
      let current = 0; const step = Math.max(1, Math.ceil(target / 30));
      const interval = setInterval(() => { current += step; if (current >= target) { current = target; clearInterval(interval); } el.textContent = current; }, 30);
    });
  }

  init();
})();


  // ── Service Worker Registration (PWA) ─────────────────────
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/serviceWorker.js')
        .then(registration => {
          console.log('ServiceWorker registration successful with scope: ', registration.scope);
        })
        .catch(err => {
          console.log('ServiceWorker registration failed: ', err);
        });
    });
  }

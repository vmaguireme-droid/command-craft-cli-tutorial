(function () {
  "use strict";

  const THEME_KEY = "cli-tutorial-theme";
  const PROGRESS_KEY = "cli-tutorial-progress-v1";
  const TOTAL_CHAPTERS = 6;

  function announce(message) {
    const region = document.getElementById("sr-live");
    if (!region) return;
    if (region.textContent === message) {
      region.textContent = "";
      window.setTimeout(() => {
        region.textContent = message;
      }, 30);
    } else {
      region.textContent = message;
    }
  }

  function formatTime(totalSeconds) {
    const s = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const mm = String(mins).padStart(2, "0");
    const ss = String(secs).padStart(2, "0");
    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  /* ========================================================================
     Theme Toggle (Two-State Comfort Control, Cross-Tab Sync)
     ======================================================================== */
  function initThemeToggle() {
    const meta = document.querySelector('meta[name="color-scheme"]');
    const btn = document.getElementById("theme-toggle");
    if (!meta || !btn) return;

    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    function getSystemScheme() {
      return mq.matches ? "dark" : "light";
    }

    function getResolvedScheme() {
      if (meta.content === "dark" || meta.content === "light") {
        return meta.content;
      }
      return getSystemScheme();
    }

    function applyMetaContent(value) {
      meta.content = value === "light" || value === "dark" ? value : "light dark";
    }

    btn.addEventListener("click", () => {
      const current = getResolvedScheme();
      const target = current === "dark" ? "light" : "dark";
      const system = getSystemScheme();

      try {
        if (target === system) {
          localStorage.removeItem(THEME_KEY);
          applyMetaContent("light dark");
          announce(`Theme reset to system preference (${system}).`);
        } else {
          localStorage.setItem(THEME_KEY, target);
          applyMetaContent(target);
          announce(`Switched to ${target} theme.`);
        }
      } catch (_err) {
        applyMetaContent(target);
      }
    });

    window.addEventListener("storage", (event) => {
      if (event.key !== THEME_KEY) return;
      applyMetaContent(event.newValue || "light dark");
    });
  }

  /* ========================================================================
     Responsive Navbar (ResizeObserver + Popover + Submenu)
     ======================================================================== */
  function initNavbar() {
    const header = document.querySelector(".site-header");
    const inner = document.querySelector(".header-inner");
    const menuBtn = document.querySelector(".menu-button");
    const menu = document.getElementById("site-menu");
    const dropdownItem = document.querySelector(".nav-dropdown");
    const trigger = document.querySelector(".dropdown-trigger");
    const submenu = document.getElementById("chapters-menu");
    if (!header || !inner || !menuBtn || !menu) return;

    const nativePopover = Object.hasOwn(HTMLElement.prototype, "popover");
    let collapsedAtWidth = Infinity;
    let rafId = 0;
    let hoverPreviewing = false;

    function isPopoverOpen(el) {
      if (!el) return false;
      try {
        if (nativePopover && typeof el.matches === "function" && el.matches(":popover-open")) {
          return true;
        }
      } catch (_err) {}
      return el.classList.contains(":popover-open");
    }

    function openPopoverEl(el, sourceEl) {
      if (!el) return;
      if (nativePopover && typeof el.showPopover === "function") {
        try {
          el.showPopover(sourceEl ? { source: sourceEl } : undefined);
        } catch (_err) {
          try {
            el.showPopover();
          } catch (_err2) {}
        }
      } else {
        el.classList.add(":popover-open");
      }
    }

    function closePopoverEl(el) {
      if (!el) return;
      if (nativePopover && typeof el.hidePopover === "function") {
        try {
          el.hidePopover();
        } catch (_err) {}
      } else {
        el.classList.remove(":popover-open");
      }
    }

    function positionFallbackSubmenu() {
      if (!submenu || !trigger) return;
      if (window.CSS && CSS.supports && CSS.supports("position-area", "block-end")) return;
      const tRect = trigger.getBoundingClientRect();
      const sRect = submenu.getBoundingClientRect();
      let top = tRect.bottom + 8;
      if (top + sRect.height > window.innerHeight - 12) {
        top = Math.max(12, tRect.top - sRect.height - 8);
      }
      let left = tRect.left;
      left = Math.max(12, Math.min(left, window.innerWidth - sRect.width - 12));
      submenu.style.top = `${top}px`;
      submenu.style.left = `${left}px`;
    }

    function syncSubmenuMode(wide) {
      if (!trigger || !submenu) return;
      if (wide) {
        submenu.setAttribute("popover", "auto");
        submenu.hidden = false;
        trigger.setAttribute("aria-expanded", isPopoverOpen(submenu) ? "true" : "false");
      } else {
        closePopoverEl(submenu);
        submenu.removeAttribute("popover");
        submenu.hidden = true;
        submenu.style.top = "";
        submenu.style.left = "";
        trigger.setAttribute("aria-expanded", "false");
      }
    }

    function measure() {
      const currentWidth = header.getBoundingClientRect().width;
      const wasWide = header.classList.contains("is-wide");
      if (!wasWide && currentWidth <= collapsedAtWidth) {
        return;
      }

      const menuWasOpen = isPopoverOpen(menu);

      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
      if (submenu) {
        submenu.setAttribute("popover", "auto");
        submenu.hidden = false;
      }

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        collapsedAtWidth = Infinity;
        syncSubmenuMode(true);
      } else {
        collapsedAtWidth = currentWidth;
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        syncSubmenuMode(false);
        if (menuWasOpen) {
          openPopoverEl(menu, menuBtn);
        }
      }

      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    }

    // Initial measurement
    measure();

    if ("ResizeObserver" in window) {
      const ro = new ResizeObserver(() => {
        measure();
      });
      ro.observe(header);
      ro.observe(menu);
    } else {
      window.addEventListener("resize", measure);
    }

    // Popover fallback if native popover is missing
    if (!nativePopover) {
      menuBtn.addEventListener("click", () => {
        if (isPopoverOpen(menu)) closePopoverEl(menu);
        else openPopoverEl(menu, menuBtn);
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          closePopoverEl(menu);
          if (header.classList.contains("is-wide")) closePopoverEl(submenu);
        }
      });
    }

    if (trigger && submenu) {
      submenu.addEventListener("toggle", (event) => {
        if (!header.classList.contains("is-wide")) return;
        const isOpen = event.newState === "open";
        trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (isOpen) {
          positionFallbackSubmenu();
        }
      });

      trigger.addEventListener("click", (event) => {
        if (header.classList.contains("is-wide")) {
          if (hoverPreviewing) {
            hoverPreviewing = false;
            event.preventDefault();
            trigger.setAttribute("aria-expanded", "true");
            return;
          }
          if (!nativePopover) {
            if (isPopoverOpen(submenu)) {
              closePopoverEl(submenu);
              trigger.setAttribute("aria-expanded", "false");
            } else {
              openPopoverEl(submenu, trigger);
              trigger.setAttribute("aria-expanded", "true");
              positionFallbackSubmenu();
            }
          }
        } else {
          event.preventDefault();
          const willOpen = submenu.hidden;
          submenu.hidden = !willOpen;
          trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
        }
      });

      if (dropdownItem) {
        dropdownItem.addEventListener("pointerenter", (event) => {
          if (!header.classList.contains("is-wide")) return;
          if (!window.matchMedia("(hover: hover)").matches || event.pointerType === "touch") return;
          if (!isPopoverOpen(submenu)) {
            hoverPreviewing = true;
            openPopoverEl(submenu, trigger);
            positionFallbackSubmenu();
          }
        });

        dropdownItem.addEventListener("pointerleave", () => {
          if (!header.classList.contains("is-wide")) return;
          if (hoverPreviewing) {
            hoverPreviewing = false;
            closePopoverEl(submenu);
          }
        });

        dropdownItem.addEventListener("focusout", (event) => {
          if (!header.classList.contains("is-wide")) return;
          if (event.relatedTarget && !dropdownItem.contains(event.relatedTarget)) {
            hoverPreviewing = false;
            closePopoverEl(submenu);
          }
        });
      }
    }
  }

  /* ========================================================================
     Copy-to-Clipboard Buttons
     ======================================================================== */
  function fallbackCopy(text) {
    return new Promise((resolve, reject) => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        if (ok) resolve();
        else reject(new Error("execCommand copy failed"));
      } catch (err) {
        document.body.removeChild(ta);
        reject(err);
      }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    }
    return fallbackCopy(text);
  }

  function initCopyButtons() {
    document.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-copy-text]");
      if (!btn) return;
      const text = btn.getAttribute("data-copy-text") || "";
      const labelEl = btn.querySelector("[data-copy-label]");
      const originalText = labelEl ? labelEl.textContent : "Copy";

      copyText(text)
        .then(() => {
          btn.classList.add("is-copied");
          if (labelEl) labelEl.textContent = "Copied";
          announce(`Copied ${text} to clipboard.`);
          window.setTimeout(() => {
            btn.classList.remove("is-copied");
            if (labelEl) labelEl.textContent = originalText;
          }, 2000);
        })
        .catch(() => {
          announce("Could not copy command automatically. Please select and copy manually.");
        });
    });
  }

  /* ========================================================================
     Progress Store (localStorage)
     ======================================================================== */
  function readProgress() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return { chapters: {} };
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" && parsed.chapters ? parsed : { chapters: {} };
    } catch (_err) {
      return { chapters: {} };
    }
  }

  function writeProgress(data) {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
    } catch (_err) {}
  }

  function getChapterStatusText(chState) {
    if (!chState) return "Not started";
    if (chState.completed) return "Completed";
    if (chState.percent && chState.percent > 0) return `Watched ${Math.round(chState.percent)}%`;
    return "Not started";
  }

  /* ========================================================================
     Landing Page (index.html) Initialization
     ======================================================================== */
  function initLandingPage() {
    const progressEl = document.getElementById("series-progress-bar");
    const progressText = document.getElementById("series-progress-text");
    const resetBtn = document.getElementById("reset-progress-btn");
    const quickRefTable = document.getElementById("quickref-table");

    function refreshProgressUI() {
      const store = readProgress();
      let completedCount = 0;
      for (let i = 1; i <= TOTAL_CHAPTERS; i++) {
        const id = String(i).padStart(2, "0");
        const chState = store.chapters[id];
        if (chState && chState.completed) completedCount++;
        const cardBadge = document.querySelector(`[data-chapter-progress="${id}"]`);
        if (cardBadge) {
          cardBadge.textContent = getChapterStatusText(chState);
          cardBadge.classList.toggle("status-pill--live", Boolean(chState && chState.completed));
        }
      }
      if (progressEl) progressEl.value = completedCount;
      if (progressText) {
        progressText.textContent = `${completedCount} of ${TOTAL_CHAPTERS} chapters completed`;
      }
    }

    refreshProgressUI();

    // Hydrate Chapter 1 runtime pill from SERIES_DATA if updated
    if (window.SERIES_DATA && Array.isArray(window.SERIES_DATA.chapters)) {
      const ch01 = window.SERIES_DATA.chapters.find((c) => c.id === "01");
      const ch01Runtime = document.querySelector('[data-chapter-runtime="01"]');
      if (ch01 && ch01Runtime && ch01.durationLabel) {
        ch01Runtime.textContent = ch01.durationLabel;
      }
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem(PROGRESS_KEY);
        } catch (_err) {}
        refreshProgressUI();
        announce("Series progress reset to 0 of 6 chapters completed.");
      });
    }

    window.addEventListener("storage", (event) => {
      if (event.key === PROGRESS_KEY) refreshProgressUI();
    });

    if (quickRefTable) {
      initQuickRefFilter(quickRefTable);
    }
  }

  function initQuickRefFilter(table) {
    const searchInput = document.getElementById("cmd-search");
    const chapterSelect = document.getElementById("chapter-filter");
    const osButtons = Array.from(document.querySelectorAll("[data-os-filter]"));
    const rows = Array.from(table.querySelectorAll("tbody tr"));
    const countEl = document.getElementById("quickref-count");
    const emptyState = document.getElementById("quickref-empty");
    const clearBtns = Array.from(document.querySelectorAll("[data-clear-filters]"));

    let activeOs = "all";
    let debounceTimer = 0;

    function applyFilter(shouldAnnounce) {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const chVal = chapterSelect ? chapterSelect.value : "all";
      let visible = 0;

      for (const row of rows) {
        const rowOs = row.getAttribute("data-scope") || "shared";
        const rowCh = row.getAttribute("data-chapter") || "1";
        const haystack = (row.getAttribute("data-search") || row.textContent || "").toLowerCase();

        const matchesOs = activeOs === "all" || rowOs === activeOs;
        const matchesCh = chVal === "all" || rowCh === chVal;
        const matchesQuery = !query || haystack.includes(query);

        const show = matchesOs && matchesCh && matchesQuery;
        row.hidden = !show;
        if (show) visible++;
      }

      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${rows.length} commands`;
      }
      if (emptyState) {
        emptyState.hidden = visible > 0;
      }
      const wrapper = table.closest(".table-wrapper");
      if (wrapper) {
        wrapper.hidden = visible === 0;
      }

      if (shouldAnnounce) {
        window.clearTimeout(debounceTimer);
        debounceTimer = window.setTimeout(() => {
          announce(`Showing ${visible} of ${rows.length} commands.`);
        }, 250);
      }
    }

    for (const btn of osButtons) {
      btn.addEventListener("click", () => {
        activeOs = btn.getAttribute("data-os-filter") || "all";
        for (const other of osButtons) {
          other.setAttribute("aria-pressed", other === btn ? "true" : "false");
        }
        applyFilter(true);
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", () => applyFilter(true));
    }

    if (chapterSelect) {
      chapterSelect.addEventListener("change", () => applyFilter(true));
    }

    for (const btn of clearBtns) {
      btn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (chapterSelect) chapterSelect.value = "all";
        activeOs = "all";
        for (const osBtn of osButtons) {
          osBtn.setAttribute("aria-pressed", osBtn.getAttribute("data-os-filter") === "all" ? "true" : "false");
        }
        applyFilter(true);
        if (searchInput) searchInput.focus();
      });
    }

    applyFilter(false);
  }

  /* ========================================================================
     Chapter Studio Sub-Page Initialization
     ======================================================================== */
  function parseVttTimestamp(ts) {
    const parts = ts.trim().replace(",", ".").split(":");
    if (parts.length === 3) {
      return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + parseFloat(parts[2]);
    }
    if (parts.length === 2) {
      return Number(parts[0]) * 60 + parseFloat(parts[1]);
    }
    return parseFloat(parts[0]) || 0;
  }

  function parseVtt(vttText) {
    const blocks = vttText.replace(/\r\n/g, "\n").split(/\n{2,}/);
    const cues = [];
    for (const block of blocks) {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const arrowIdx = lines.findIndex((l) => l.includes("-->"));
      if (arrowIdx === -1) continue;
      const [startRaw, endRaw] = lines[arrowIdx].split("-->");
      const start = parseVttTimestamp(startRaw);
      const end = parseVttTimestamp(endRaw.split(/\s+/)[0]);
      const text = lines.slice(arrowIdx + 1).join(" ").replace(/<[^>]+>/g, "");
      if (text) cues.push({ start, end, text });
    }
    return cues;
  }

  function initChapterPage() {
    const video = document.getElementById("chapter-video");
    if (!video) return;

    const chapterId = video.getAttribute("data-chapter-id") || "01";
    const completionBtn = document.getElementById("completion-toggle");
    const resumeBtn = document.getElementById("resume-btn");
    const statusReadout = document.getElementById("player-status");
    const segmentItems = Array.from(document.querySelectorAll(".segment-item"));
    const jumpBtns = Array.from(document.querySelectorAll(".segment-jump"));
    const transcriptContainer = document.getElementById("transcript-cues");

    const store = readProgress();
    const chState = store.chapters[chapterId] || { completed: false, percent: 0, lastPosition: 0 };

    function updateCompletionBtn(completed) {
      if (!completionBtn) return;
      completionBtn.setAttribute("aria-pressed", completed ? "true" : "false");
      const label = completionBtn.querySelector("[data-completion-label]");
      if (label) {
        label.textContent = completed ? "Completed" : "Mark chapter complete";
      }
    }

    updateCompletionBtn(Boolean(chState.completed));

    if (completionBtn) {
      completionBtn.addEventListener("click", () => {
        const latest = readProgress();
        const cur = latest.chapters[chapterId] || { completed: false, percent: 0, lastPosition: 0 };
        cur.completed = !cur.completed;
        latest.chapters[chapterId] = cur;
        writeProgress(latest);
        updateCompletionBtn(cur.completed);
        announce(cur.completed ? `Chapter ${chapterId} marked as completed.` : `Chapter ${chapterId} marked as incomplete.`);
      });
    }

    // URL ?t= deep-link pre-seek (NO autoplay!)
    const params = new URLSearchParams(window.location.search);
    const requestedT = params.has("t") ? Number(params.get("t")) : NaN;

    if (!Number.isNaN(requestedT) && requestedT >= 0) {
      const seekInitial = () => {
        video.currentTime = requestedT;
        if (statusReadout) {
          statusReadout.textContent = `Ready at ${formatTime(requestedT)} — press Play to watch.`;
        }
        syncActiveSegment(requestedT);
      };
      if (video.readyState >= 1) seekInitial();
      else video.addEventListener("loadedmetadata", seekInitial, { once: true });
    } else if (chState.lastPosition && chState.lastPosition >= 5 && resumeBtn) {
      resumeBtn.hidden = false;
      resumeBtn.textContent = `Resume from ${formatTime(chState.lastPosition)}`;
      resumeBtn.addEventListener("click", () => {
        video.currentTime = chState.lastPosition;
        video.play().catch(() => {});
        resumeBtn.hidden = true;
      });
    }

    function syncActiveSegment(currentSec) {
      let activeItem = null;
      for (const item of segmentItems) {
        const start = Number(item.getAttribute("data-start") || 0);
        const end = Number(item.getAttribute("data-end") || Infinity);
        const isMatch = currentSec >= start && currentSec < end;
        item.classList.toggle("is-active", isMatch);
        const btn = item.querySelector(".segment-jump");
        if (btn) {
          if (isMatch) {
            btn.setAttribute("aria-current", "step");
            activeItem = item;
          } else {
            btn.removeAttribute("aria-current");
          }
        }
      }
      if (statusReadout && activeItem) {
        const title = activeItem.getAttribute("data-title") || "";
        statusReadout.textContent = `${formatTime(currentSec)} — ${title}`;
      }
    }

    for (const btn of jumpBtns) {
      btn.addEventListener("click", () => {
        const start = Number(btn.getAttribute("data-start") || 0);
        video.currentTime = start;
        video.play().catch(() => {});
        syncActiveSegment(start);
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const rect = video.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight) {
          video.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
        }
      });
    }

    // Load & sync WebVTT transcript dynamically if available
    let cueNodes = Array.from(document.querySelectorAll(".cue-row"));

    if (transcriptContainer && transcriptContainer.getAttribute("data-vtt-src")) {
      const vttUrl = transcriptContainer.getAttribute("data-vtt-src");
      fetch(vttUrl)
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error("VTT unavailable"))))
        .then((vttText) => {
          const cues = parseVtt(vttText);
          if (!cues.length) return;
          transcriptContainer.textContent = "";
          for (const cue of cues) {
            const row = document.createElement("div");
            row.className = "cue-row";
            row.setAttribute("data-cue-start", String(cue.start));
            row.setAttribute("data-cue-end", String(cue.end));

            const jump = document.createElement("button");
            jump.type = "button";
            jump.className = "cue-jump";
            jump.textContent = formatTime(cue.start);
            jump.setAttribute("aria-label", `Seek video to ${formatTime(cue.start)}`);

            const span = document.createElement("span");
            span.textContent = cue.text;

            row.appendChild(jump);
            row.appendChild(span);
            transcriptContainer.appendChild(row);
          }
          cueNodes = Array.from(transcriptContainer.querySelectorAll(".cue-row"));
        })
        .catch(() => {
          // Keep pre-rendered fallback transcript in place if VTT fetch fails (e.g. file://)
        });
    }

    if (transcriptContainer) {
      transcriptContainer.addEventListener("click", (event) => {
        const btn = event.target.closest(".cue-jump");
        if (!btn) return;
        const row = btn.closest(".cue-row");
        const start = Number(row ? row.getAttribute("data-cue-start") : 0);
        video.currentTime = start;
        video.play().catch(() => {});
      });
    }

    let lastSavedAt = 0;
    video.addEventListener("timeupdate", () => {
      const cur = video.currentTime || 0;
      const dur = video.duration || 0;
      syncActiveSegment(cur);

      for (const row of cueNodes) {
        const s = Number(row.getAttribute("data-cue-start") || 0);
        const e = Number(row.getAttribute("data-cue-end") || Infinity);
        row.classList.toggle("is-active", cur >= s && cur < e);
      }

      if (dur > 0 && Math.abs(cur - lastSavedAt) >= 2) {
        lastSavedAt = cur;
        const latest = readProgress();
        const entry = latest.chapters[chapterId] || { completed: false, percent: 0, lastPosition: 0 };
        const pct = Math.min(100, (cur / dur) * 100);
        entry.lastPosition = Math.floor(cur);
        entry.percent = Math.max(entry.percent || 0, pct);
        if (pct >= 90 && !entry.completed) {
          entry.completed = true;
          updateCompletionBtn(true);
        }
        latest.chapters[chapterId] = entry;
        writeProgress(latest);
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initNavbar();
    initCopyButtons();
    initLandingPage();
    initChapterPage();
  });
})();

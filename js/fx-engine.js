/* ============================================================================
   MNU || 2nd Wave 2023 || Native Interaction Physics, Optical Glass & ZIP Engine
   Zero external dependencies · Academic Calm (0 audio/confetti) · 0% Idle CPU
   ============================================================================ */
(() => {
  "use strict";

  const MANUAL_DONE_KEY = "mnu_manual_lec_done_v1";

  const isReducedMotion = () =>
    !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isPerfLite = () => document.documentElement.classList.contains("perf-lite");

  /* ==========================================================================
     1. Academic Calm No-Op Hooks (Preserves API cleanly with zero sounds/confetti)
     ========================================================================== */
  const playAnswerSound = () => {};
  const playFinishSound = () => {};
  const playTickSound = () => {};
  const isSoundEnabled = () => false;
  const toggleSound = () => false;
  const celebrate = () => {};

  /* ==========================================================================
     3. Optical Glass Lens Stub (Disabled SVG feDisplacementMap to keep locked 120fps)
     ========================================================================== */
  function attachOpticalGlassLens() {}

  /* ==========================================================================
     4. Press-and-Hold Manual Lecture Completion
     ========================================================================== */
  function loadManualDone() {
    try {
      const raw = localStorage.getItem(MANUAL_DONE_KEY);
      const obj = raw ? JSON.parse(raw) : {};
      return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function isLectureManuallyDone(lecId) {
    return !!loadManualDone()[lecId];
  }

  function toggleLectureManualDone(lecId) {
    const map = loadManualDone();
    const next = !map[lecId];
    if (next) map[lecId] = Date.now();
    else delete map[lecId];
    try { localStorage.setItem(MANUAL_DONE_KEY, JSON.stringify(map)); } catch (e) {}
    return next;
  }

  function attachLectureHoldHandlers(onToggled) {
    document.querySelectorAll(".exam-medallion[data-hold-lec]").forEach((el) => {
      if (el.dataset.holdBound) return;
      el.dataset.holdBound = "1";
      let timer = null;
      let started = false;
      let startedAt = 0;

      const completeHold = () => {
        timer = null;
        el.classList.remove("is-holding", "is-hold-cancel");
        started = false;
        const lecId = el.getAttribute("data-hold-lec");
        const isNowDone = toggleLectureManualDone(lecId);
        if (navigator.vibrate) try { navigator.vibrate(15); } catch (err) {}
        if (typeof onToggled === "function") onToggled(lecId, isNowDone);
      };

      const cancel = () => {
        if (timer) { clearTimeout(timer); timer = null; }
        if (started) {
          const elapsed = performance.now() - startedAt;
          el.classList.remove("is-holding");
          started = false;
          // Early release liquid recoil + subtle nudge (0% idle CPU, skipped in perf-lite / reduced-motion)
          if (elapsed > 70 && !isPerfLite() && !isReducedMotion()) {
            el.classList.remove("is-hold-cancel");
            requestAnimationFrame(() => {
              if (!el.isConnected) return;
              el.classList.add("is-hold-cancel");
              setTimeout(() => el.classList.remove("is-hold-cancel"), 420);
            });
          }
        }
      };

      el.addEventListener("pointerdown", (e) => {
        if (e.button && e.button !== 0) return;
        started = true;
        startedAt = performance.now();
        el.classList.remove("is-hold-cancel");
        el.classList.add("is-holding");
        timer = setTimeout(completeHold, 480);
      });

      ["pointerup", "pointercancel", "pointerleave"].forEach((evt) => {
        el.addEventListener(evt, cancel, { passive: true });
      });

      // Full Keyboard Accessibility: Enter or Space toggles lecture completion with smooth tactile feedback
      el.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        if (e.repeat || started) return;
        started = true;
        startedAt = performance.now();
        el.classList.remove("is-hold-cancel");
        el.classList.add("is-holding");
        timer = setTimeout(completeHold, isPerfLite() || isReducedMotion() ? 40 : 340);
      });
      el.addEventListener("keyup", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          if (started) {
            if (timer) { clearTimeout(timer); timer = null; }
            completeHold();
          }
        }
      });
    });
  }

  /* ==========================================================================
     7. Tinder-Style Swipe + Under-Card Peeking on Quiz Card (0% Idle CPU)
     ========================================================================== */
  function attachQuizSwipe(onNext, onPrev, peekMeta = null) {
    const card = document.querySelector(".quiz-prose .quiz-active-card");
    if (!card || card.dataset.swipeBound) return;
    card.dataset.swipeBound = "1";

    const peekCard = document.querySelector(".quiz-prose .quiz-peek-card");
    const peekBadge = peekCard && peekCard.querySelector("[data-peek-badge]");
    const peekTopic = peekCard && peekCard.querySelector("[data-peek-topic]");
    const peekStem = peekCard && peekCard.querySelector("[data-peek-stem]");

    let sx = 0, sy = 0, dx = 0, active = false, locked = null, lastPeekDir = "";

    const setPeekContent = (dir) => {
      if (!peekCard || !peekMeta || dir === lastPeekDir) return;
      lastPeekDir = dir;
      const info = dir === "next" ? peekMeta.next : peekMeta.prev;
      if (!info) {
        peekCard.style.opacity = "0";
        peekCard.style.visibility = "hidden";
        return;
      }
      peekCard.style.visibility = "visible";
      if (peekBadge) peekBadge.textContent = info.badge;
      if (peekTopic) peekTopic.textContent = info.topic;
      if (peekStem) peekStem.textContent = info.stem;
    };

    const resetPeek = (animate) => {
      if (!peekCard) return;
      peekCard.style.transition = animate ? "transform 260ms cubic-bezier(0.2, 1.24, 0.3, 1), opacity 220ms ease" : "none";
      peekCard.style.transform = "translate3d(0, 10px, 0) scale(0.94)";
      peekCard.style.opacity = "0";
      if (animate) {
        setTimeout(() => {
          if (!active && peekCard) peekCard.style.visibility = "hidden";
        }, 240);
      } else {
        peekCard.style.visibility = "hidden";
      }
      lastPeekDir = "";
    };

    card.addEventListener("touchstart", (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      if (document.querySelector("dialog[open]") || (window.__mnuIsPdfOpen && window.__mnuIsPdfOpen())) return;
      if (e.target.closest("button,a,input")) return;
      const x = e.touches[0].clientX;
      if (x <= 36 || x >= window.innerWidth - 36) return;
      sx = x;
      sy = e.touches[0].clientY;
      dx = 0;
      active = true;
      locked = null;
      lastPeekDir = "";
      card.style.transition = "none";
      if (peekCard) peekCard.style.transition = "none";
    }, { passive: true });

    card.addEventListener("touchmove", (e) => {
      if (!active || !e.touches || e.touches.length !== 1) return;
      const mx = e.touches[0].clientX - sx;
      const my = e.touches[0].clientY - sy;
      if (locked === null) {
        if (Math.abs(mx) > 12 || Math.abs(my) > 12) {
          locked = Math.abs(mx) > Math.abs(my) * 1.25 ? "x" : "y";
        }
      }
      if (locked !== "x") return;
      dx = mx;
      const calm = isPerfLite() || isReducedMotion();
      const tilt = Math.max(-4, Math.min(4, (dx / 300) * 4));
      card.style.transform = `translate3d(${Math.round(dx * 0.45)}px, 0, 0) rotate(${tilt.toFixed(2)}deg)`;

      // Live Under-Card Peeking linked millimeter-for-millimeter to drag distance
      if (!calm && peekCard && peekMeta) {
        const dir = dx < 0 ? "next" : "prev";
        setPeekContent(dir);
        const info = dir === "next" ? peekMeta.next : peekMeta.prev;
        if (info) {
          const p = Math.min(1, Math.abs(dx) / 140);
          const sc = 0.94 + 0.06 * p;
          const op = 0.4 + 0.6 * p;
          const ty = (1 - p) * 10;
          peekCard.style.transform = `translate3d(0, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
          peekCard.style.opacity = op.toFixed(3);
        }
      }
    }, { passive: true });

    const finish = () => {
      if (!active) return;
      active = false;
      const shouldCommit = locked === "x" && Math.abs(dx) > 72;
      const goNext = dx < 0;
      card.style.transition = "transform 260ms cubic-bezier(0.2, 1.24, 0.3, 1)";
      card.style.transform = "";
      if (shouldCommit) {
        if (goNext && typeof onNext === "function") { onNext(); dx = 0; locked = null; return; }
        if (!goNext && typeof onPrev === "function") { onPrev(); dx = 0; locked = null; return; }
      }
      resetPeek(true);
      dx = 0;
      locked = null;
    };

    card.addEventListener("touchend", finish, { passive: true });
    card.addEventListener("touchcancel", finish, { passive: true });
  }

  /* ==========================================================================
     8. Zero-Dependency Pure-JS ZIP Builder (CRC32 + STORE Mode for PDFs)
     ========================================================================== */
  const crcTable = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    crcTable[n] = c >>> 0;
  }

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = crcTable[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildStoreZip(files) {
    const enc = new TextEncoder();
    const parts = [];
    const central = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = enc.encode(file.name);
      const data = file.bytes;
      const crc = crc32(data);
      const size = data.length;

      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true);      // STORE
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);
      lv.setUint32(22, size, true);
      lv.setUint16(26, nameBytes.length, true);
      local.set(nameBytes, 30);

      parts.push(local, data);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      central.push(cd);

      offset += local.length + data.length;
    }

    const centralSize = central.reduce((a, b) => a + b.length, 0);
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);

    return new Blob([...parts, ...central, eocd], { type: "application/zip" });
  }

  let zipDownloading = false;
  async function downloadAllPdfsZip(subjectName, pdfItems, btnEl, showToast) {
    if (zipDownloading || !pdfItems || !pdfItems.length) return;
    zipDownloading = true;
    const origHtml = btnEl ? btnEl.innerHTML : "";
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.classList.add("is-zipping");
    }

    try {
      const files = [];
      let done = 0;
      const ringSvg = (pct) => {
        const dash = (56.55 * (1 - Math.max(0, Math.min(100, pct)) / 100)).toFixed(2);
        return `<svg class="mnu-dl-ring-svg h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.24" stroke-width="2.3"/><circle class="mnu-dl-ring-arc" cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-dasharray="56.55" stroke-dashoffset="${dash}" transform="rotate(-90 12 12)"/><path d="M12 8.2v5.4m0 0-2.1-2.1m2.1 2.1 2.1-2.1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      };
      if (btnEl) btnEl.classList.add("mnu-dl-filling");
      for (const item of pdfItems) {
        if (btnEl) {
          const pct = Math.max(6, Math.round((done / pdfItems.length) * 100));
          btnEl.style.setProperty("--zip-pct", `${pct}%`);
          btnEl.style.setProperty("--dl-pct", `${pct}%`);
          btnEl.innerHTML = `<span class="relative z-[2] inline-flex items-center gap-2">${ringSvg(pct)}<span class="tabular-nums font-bold">Downloading ${done + 1}/${pdfItems.length} (${pct}%)</span></span>`;
        }
        const res = await fetch(item.url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const buf = new Uint8Array(await res.arrayBuffer());
        files.push({ name: item.filename, bytes: buf });
        done += 1;
      }

      if (btnEl) {
        btnEl.style.setProperty("--zip-pct", "100%");
        btnEl.style.setProperty("--dl-pct", "100%");
        btnEl.innerHTML = `<span class="relative z-[2] inline-flex items-center gap-2">${ringSvg(100)}<span class="tabular-nums font-bold">Saving ZIP (100%)…</span></span>`;
      }

      const blob = buildStoreZip(files);
      const zipName = `${subjectName.replace(/[^a-z0-9]+/gi, "-")}-All-PDFs.zip`;
      const ua = navigator.userAgent || "";
      const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isInApp = /Telegram|FBAN|FBAV|Instagram|WhatsApp|Line|Snapchat|TikTok|wv\)/i.test(ua) || (isIOS && !/Safari/i.test(ua));

      let shared = false;
      if ((isIOS || isInApp) && navigator.share && navigator.canShare) {
        try {
          const zFile = new File([blob], zipName, { type: "application/zip" });
          if (navigator.canShare({ files: [zFile] })) {
            await navigator.share({ files: [zFile], title: zipName });
            shared = true;
          }
        } catch (shErr) {
          if (shErr && shErr.name === "AbortError") shared = true;
        }
      }
      if (!shared) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = zipName;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { a.remove(); URL.revokeObjectURL(url); }, 90000);
      }

      if (btnEl) {
        btnEl.classList.add("mnu-dl-done");
        btnEl.innerHTML = `<span class="relative z-[2] inline-flex items-center gap-1.5 font-extrabold"><svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>All ${files.length} PDFs Saved</span></span>`;
      }
      if (typeof showToast === "function") showToast(`Downloaded all ${files.length} PDFs (Lectures + Doctor Bank)!`);
      await new Promise((r) => setTimeout(r, 1200));
    } catch (err) {
      if (typeof showToast === "function") showToast("Could not bundle all PDFs. Check your connection and try again.");
    } finally {
      zipDownloading = false;
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.classList.remove("is-zipping", "mnu-dl-filling", "mnu-dl-done");
        btnEl.style.removeProperty("--zip-pct");
        btnEl.style.removeProperty("--dl-pct");
        btnEl.innerHTML = origHtml;
      }
    }
  }

  /* ==========================================================================
     9. Interactive Royal Crest & Magnetic M-N-U Logo (Spring Physics, 0% Idle CPU)
     ========================================================================== */
  function initInteractiveLogo() {
    const btn = document.getElementById("navLogoBtn");
    if (!btn || btn.dataset.logoPhysicsBound) return;
    btn.dataset.logoPhysicsBound = "1";

    const crest = btn.querySelector(".royal-crest-sm");
    const chars = Array.from(btn.querySelectorAll(".mnu-logo-ch")).map((el) => ({ el, k: 0, v: 0 }));
    if (!crest && !chars.length) return;

    const ease = (s, to, stiff, dt) => {
      s.v += (stiff * (to - s.x) - 2 * Math.sqrt(stiff) * s.v) * dt;
      s.x += s.v * dt;
    };
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

    const turn = { x: 0, v: 0 };
    const sx = { x: 0, v: 0 };
    const sy = { x: 0, v: 0 };
    const lit = { x: 0, v: 0 };
    let rest = 0;
    let spin = 0;
    let at = null;
    let wave = null;
    let drag = null;
    let last = 0;
    let running = false;

    let cachedBRect = null;
    let cachedCRect = null;
    let cachedCharCenters = null;
    const refreshLogoRects = () => {
      cachedBRect = btn.getBoundingClientRect();
      cachedCRect = crest ? crest.getBoundingClientRect() : cachedBRect;
      cachedCharCenters = chars.map((ch) => {
        const r = ch.el.getBoundingClientRect();
        return { x: r.left + r.width * 0.5, y: r.top + r.height * 0.5 };
      });
    };

    const frame = (now) => {
      const dt = Math.min(now - last, 32) / 1000;
      last = now;
      const calm = isReducedMotion() || isPerfLite();
      let moving = !!wave;

      if (!cachedBRect) refreshLogoRects();
      const bRect = cachedBRect;
      const cRect = cachedCRect || bRect;
      const cx = cRect.left + cRect.width * 0.5;
      const cy = cRect.top + cRect.height * 0.5;

      const lx = at ? clamp((at.x - cx) / Math.max(48, bRect.width * 0.55), -1, 1) : 0;
      const ly = at ? clamp((at.y - cy) / Math.max(28, bRect.height * 0.8), -1, 1) : 0;

      ease(turn, rest + spin + (drag ? 0 : lx * 16), drag ? 165 : 28, dt);
      ease(sx, lx * 4.5, 55, dt);
      ease(sy, ly * 3.2, 55, dt);
      ease(lit, at || wave ? 1 : 0, 50, dt);

      if (crest && !calm) {
        crest.style.transform = `translate3d(${sx.x.toFixed(2)}px, ${sy.x.toFixed(2)}px, 0) rotate(${turn.x.toFixed(2)}deg)`;
        const gx = at ? clamp(((at.x - cRect.left) / Math.max(1, cRect.width)) * 100, 0, 100) : 50;
        const gy = at ? clamp(((at.y - cRect.top) / Math.max(1, cRect.height)) * 100, 0, 100) : 50;
        btn.style.setProperty("--lx", `${gx.toFixed(1)}%`);
        btn.style.setProperty("--ly", `${gy.toFixed(1)}%`);
      }
      btn.style.setProperty("--logo-e", clamp(lit.x, 0, 1).toFixed(3));

      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        const center = cachedCharCenters && cachedCharCenters[i];
        const chx = center ? center.x : cx;
        const chy = center ? center.y : cy;
        let targetK = at ? Math.exp(-(((at.x - chx) / 36) ** 2) - ((at.y - chy) / 48) ** 2) : 0;
        if (wave) {
          const p = (now - wave.t) / 520 - i * 0.14;
          if (p > 0 && p < 1) targetK = Math.max(targetK, Math.sin(p * Math.PI) ** 2);
        }
        const st = { x: ch.k, v: ch.v };
        ease(st, targetK, 145, dt);
        ch.k = st.x;
        ch.v = st.v;
        if (Math.abs(targetK - ch.k) > 0.002 || Math.abs(ch.v) > 0.01) moving = true;
        ch.el.style.setProperty("--k", clamp(ch.k, 0, 1).toFixed(3));
      }

      if (wave && now - wave.t > 900) wave = null;
      if (
        Math.abs(turn.v) + Math.abs(sx.v) + Math.abs(sy.v) > 0.04 ||
        Math.abs((at || wave ? 1 : 0) - lit.x) > 0.004 ||
        drag
      ) {
        moving = true;
      }

      running = moving;
      if (moving) requestAnimationFrame(frame);
    };

    const wake = () => {
      if (!running) {
        running = true;
        last = performance.now();
        requestAnimationFrame(frame);
      }
    };

    btn.addEventListener("pointerenter", refreshLogoRects, { passive: true });
    btn.addEventListener("pointermove", (e) => {
      at = { x: e.clientX, y: e.clientY };
      if (drag) {
        const d = e.clientX - drag.from;
        if (Math.abs(d) > 8) drag.far = true;
        if (drag.far) spin = (d / Math.max(90, btn.clientWidth)) * 360;
      }
      wake();
    }, { passive: true });

    btn.addEventListener("pointerdown", (e) => {
      if (e.button) return;
      refreshLogoRects();
      at = { x: e.clientX, y: e.clientY };
      drag = { from: e.clientX, far: false };
      wake();
    }, { passive: true });

    let suppressNextClick = false;
    const endInteract = (e) => {
      if (!drag) return;
      if (drag.far) {
        rest = Math.round((rest + spin) / 360) * 360;
        suppressNextClick = true;
        setTimeout(() => { suppressNextClick = false; }, 120);
      } else {
        rest += 360;
        wave = { t: performance.now() };
      }
      spin = 0;
      drag = null;
      if (e && e.pointerType !== "mouse") at = null;
      wake();
    };

    btn.addEventListener("click", (e) => {
      if (suppressNextClick) {
        e.preventDefault();
        e.stopImmediatePropagation();
        suppressNextClick = false;
      }
    }, true);

    btn.addEventListener("pointerup", endInteract, { passive: true });
    btn.addEventListener("pointercancel", () => { spin = 0; drag = null; at = null; wake(); }, { passive: true });
    btn.addEventListener("pointerleave", () => { if (!drag) { at = null; wake(); } }, { passive: true });
  }

  function clearFxProgress() {
    try {
      localStorage.removeItem(MANUAL_DONE_KEY);
    } catch (e) {}
  }

  function exportFxProgress() {
    return {
      manualDone: loadManualDone()
    };
  }

  function importFxProgress(payload, merge = true) {
    if (!payload || typeof payload !== "object") return;
    if (payload.manualDone && typeof payload.manualDone === "object") {
      const next = merge ? { ...loadManualDone(), ...payload.manualDone } : payload.manualDone;
      try { localStorage.setItem(MANUAL_DONE_KEY, JSON.stringify(next)); } catch (e) {}
    }
  }

  /* ==========================================================================
     9B. Unified Kinetic Motion Layer (120fps Compositor-Only · 0% Layout Thrash)
         Zero giant DOM overlays · Zero height animations · perf-lite & RM safe
     ========================================================================== */
  const SILKY_EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
  const POP_EASE = "cubic-bezier(0.22, 1.28, 0.36, 1)";

  // Disabled full-screen 2500px radial wash DOM node to keep click-to-paint locked at 0–4ms (120fps)
  function mnuColorWash() {}

  function mnuArrive(containerEl, staggerMs = 32) {
    if (isPerfLite() || isReducedMotion() || !containerEl) return;
    try {
      const sel = [
        'nav[aria-label="Breadcrumb"]',
        "section",
        ".bento-featured",
        ".subject-card",
        ".lec-card-item:not(.hidden)",
        ".study-sec-card:not(.hidden)",
        ".gn-item-card:not(.hidden)",
        ".exam-setup-card"
      ].join(",");
      const raw = containerEl.querySelectorAll(sel);
      const seen = new Set();
      const targets = [];
      for (let i = 0; i < raw.length && targets.length < 5; i++) {
        const el = raw[i];
        if (seen.has(el) || el.closest("dialog") || el.classList.contains("sr-item")) continue;
        let p = el.parentElement;
        let nested = false;
        while (p && p !== containerEl) {
          if (seen.has(p)) { nested = true; break; }
          p = p.parentElement;
        }
        if (nested) continue;
        seen.add(el);
        targets.push(el);
      }
      for (let i = 0; i < targets.length; i++) {
        const el = targets[i];
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 10px, 0) scale(0.992)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 290, delay: Math.min(i * staggerMs, 140), easing: SILKY_EASE, fill: "backwards" }
        );
      }
    } catch (e) {}
  }

  // Compositor-only gentle reveal (zero height-reflow thrashing!)
  function glideHeight(el, mutateFn, duration = 240) {
    if (typeof mutateFn === "function") mutateFn();
    if (!el || isPerfLite() || isReducedMotion()) return;
    try {
      el.animate(
        [
          { opacity: 0.86, transform: "translate3d(0, 4px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" }
        ],
        { duration: Math.min(duration, 240), easing: SILKY_EASE }
      );
    } catch (e) {}
  }

  function glideElementFromHeight(el, _beforeH, duration = 240) {
    if (!el || isPerfLite() || isReducedMotion()) return;
    try {
      el.animate(
        [
          { opacity: 0.88, transform: "translate3d(0, 4px, 0)" },
          { opacity: 1, transform: "translate3d(0, 0, 0)" }
        ],
        { duration: Math.min(duration, 240), easing: SILKY_EASE }
      );
    } catch (e) {}
  }

  function mnuPlayArt(svgEl, kind = "auto") {
    if (!svgEl || isPerfLite() || isReducedMotion()) return;
    if (svgEl.dataset.artBusy === "1") return;
    svgEl.dataset.artBusy = "1";
    setTimeout(() => { if (svgEl) delete svgEl.dataset.artBusy; }, 320);

    try {
      if (kind === "nudge-right") {
        svgEl.animate(
          [
            { transform: "translate3d(0, 0, 0) scale(1)" },
            { transform: "translate3d(4px, 0, 0) scale(1.07)" },
            { transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 260, easing: POP_EASE }
        );
      } else if (kind === "nudge-left") {
        svgEl.animate(
          [
            { transform: "translate3d(0, 0, 0) scale(1)" },
            { transform: "translate3d(-4px, 0, 0) scale(1.07)" },
            { transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 250, easing: POP_EASE }
        );
      } else {
        svgEl.animate(
          [
            { transform: "translate3d(0, 0, 0) scale(1)" },
            { transform: "translate3d(0, -1.5px, 0) scale(1.08)" },
            { transform: "translate3d(0, 0, 0) scale(1)" }
          ],
          { duration: 270, easing: POP_EASE }
        );
      }
    } catch (e) {}
  }

  function initLivingIcons() {
    if (document.documentElement.dataset.livingIconsBound) return;
    document.documentElement.dataset.livingIconsBound = "1";
    const finePtr = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const INTERACTIVE_SEL = [
      ".lec-glass-btn",
      ".view-pdf-btn",
      ".download-pdf-btn",
      ".gold-btn",
      ".lec-cta-gold",
      ".lec-extra-btn",
      "#globalSearchBtn",
      "#themeToggleBtn",
      "#installAppBtn",
      "#toggleScheduleBtn",
      "#headerBackBtn",
      ".pdf-ctrl-btn",
      ".pdf-tool-btn",
      "#mobileBottomNav button",
      ".mnu-zip-btn"
    ].join(",");

    const trigger = (ev, isPress) => {
      if (isPerfLite() || isReducedMotion()) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest(INTERACTIVE_SEL) : null;
      if (!btn || btn.disabled) return;
      const svg = btn.querySelector("svg");
      if (!svg) return;
      if (btn.id === "headerBackBtn" || btn.id === "backToHomeBtn") {
        mnuPlayArt(svg, "nudge-left");
      } else if (btn.classList.contains("lec-cta-gold") || btn.classList.contains("gold-btn")) {
        mnuPlayArt(svg, isPress ? "nudge-right" : "auto");
      } else {
        mnuPlayArt(svg, "auto");
      }
    };

    if (finePtr) {
      document.addEventListener("pointerenter", (ev) => trigger(ev, false), true);
    }
    document.addEventListener("pointerdown", (ev) => trigger(ev, true), { passive: true, capture: true });
  }

  /* ==========================================================================
     10. Initialize Global Hooks
     ========================================================================== */

  /* ==========================================================================
     10b. MNU v20.2 Dreamy Slow-Silk 60fps Ambient 3D Wave & Bokeh Canvas
     ========================================================================== */
  let _ambientAccentHex = "#d4af37";
  let _ambientRunning = false;
  let _ambientRaf = 0;

  function hexToRgbTuple(hex) {
    const clean = (hex || "#d4af37").replace("#", "").trim();
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return [212, 175, 55];
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function syncAmbientAccent(hex) {
    const rootAcc = getComputedStyle(document.documentElement).getPropertyValue("--subject-accent").trim();
    _ambientAccentHex = hex || rootAcc || "#d4af37";
  }

  function initAmbientCanvas() {
    // v20.17: Pure 2-tone blended CSS backdrop (zero animated wave canvas)
    const c = document.getElementById("mnuAmbientCanvas");
    if (c) c.style.display = "none";
    return;
    const canvas = document.getElementById("mnuAmbientCanvas");
    if (!canvas || canvas.dataset.v20Bound) return;
    canvas.dataset.v20Bound = "1";

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let curRgb = hexToRgbTuple(_ambientAccentHex);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const orbs = Array.from({ length: 12 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 26 + Math.random() * 64,
      vx: (Math.random() - 0.5) * 0.00009,
      vy: (Math.random() - 0.5) * 0.00008,
      phase: i * 0.78,
      z: 0.45 + Math.random() * 0.75
    }));

    const draw = (t) => {
      if (!_ambientRunning) return;
      const targetRgb = hexToRgbTuple(_ambientAccentHex);
      curRgb[0] += (targetRgb[0] - curRgb[0]) * 0.025;
      curRgb[1] += (targetRgb[1] - curRgb[1]) * 0.025;
      curRgb[2] += (targetRgb[2] - curRgb[2]) * 0.025;

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      ctx.clearRect(0, 0, w, h);

      // Slow, peaceful silk breathing wave speed
      const time = t * 0.00022;
      const r0 = Math.round(curRgb[0]);
      const g0 = Math.round(curRgb[1]);
      const b0 = Math.round(curRgb[2]);

      for (let layer = 0; layer < 3; layer++) {
        ctx.beginPath();
        const baseY = h * (0.28 + layer * 0.24);
        const amp = (26 + layer * 16) * (w < 640 ? 0.65 : 1);
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += Math.max(24, Math.floor(w / 28))) {
          const nx = x / Math.max(1, w);
          const y =
            baseY +
            Math.sin(nx * 3.8 + time * (1 + layer * 0.3) + layer * 1.7) * amp +
            Math.cos(nx * 2.2 - time * 0.65 + layer) * (amp * 0.52);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - amp, 0, h);
        const alphaTop = isLight ? (0.05 - layer * 0.011) : (0.09 - layer * 0.019);
        grad.addColorStop(0, `rgba(${r0}, ${g0}, ${b0}, ${Math.max(0.014, alphaTop)})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fill();
      }

      for (let i = 0; i < orbs.length; i++) {
        const o = orbs[i];
        o.x = (o.x + o.vx + 1) % 1;
        o.y = (o.y + o.vy + 1) % 1;
        const px = o.x * w;
        const py = o.y * h + Math.sin(time * 1.8 + o.phase) * 12 * o.z;
        const rad = o.r * o.z;
        const grd = ctx.createRadialGradient(px, py, 0, px, py, rad);
        const a = (isLight ? 0.07 : 0.105) * o.z;
        grd.addColorStop(0, `rgba(${r0}, ${g0}, ${b0}, ${a})`);
        grd.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();
      }

      _ambientRaf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (_ambientRunning || document.hidden || isReducedMotion() || isPerfLite()) return;
      _ambientRunning = true;
      _ambientRaf = requestAnimationFrame(draw);
    };
    const stop = () => {
      _ambientRunning = false;
      if (_ambientRaf) cancelAnimationFrame(_ambientRaf);
    };

    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
    start();
  }

  /* ==========================================================================
     10c. MNU v20.2 Silky Damped 3D Perspective Tilt & Specular Spotlight
     ========================================================================== */
  function init3DTilt() {
    if (isReducedMotion() || isPerfLite()) return;
    if (window.matchMedia && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.querySelectorAll(".mnu-tilt-card").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";

      const onMove = (ev) => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = Math.max(0, Math.min(1, (ev.clientX - rect.left) / rect.width));
        const py = Math.max(0, Math.min(1, (ev.clientY - rect.top) / rect.height));
        const maxDeg = card.id === "homeHeroMasthead" ? 3.4 : 5.2;
        const ry = ((px - 0.5) * 2 * maxDeg).toFixed(2);
        const rx = ((0.5 - py) * 2 * maxDeg).toFixed(2);
        card.style.setProperty("--rx", rx + "deg");
        card.style.setProperty("--ry", ry + "deg");
        card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        card.style.setProperty("--glare", "1");
      };

      const onLeave = () => {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--glare", "0");
      };

      card.addEventListener("pointermove", onMove, { passive: true });
      card.addEventListener("pointerleave", onLeave, { passive: true });
    });
  }

  /* ==========================================================================
     10d. MNU v20.2 Tactile Hold-to-Submit Handler
     ========================================================================== */
  function attachHoldSubmit(btn, onConfirm) {
    if (!btn || btn.dataset.holdSubmitBound || typeof onConfirm !== "function") return;
    btn.dataset.holdSubmitBound = "1";
    let timer = null;
    let confirmedByHold = false;

    const clearHold = () => {
      if (timer) { clearTimeout(timer); timer = null; }
      btn.classList.remove("is-holding");
    };

    btn.addEventListener("pointerdown", (ev) => {
      if (ev.button && ev.button !== 0) return;
      confirmedByHold = false;
      btn.classList.add("is-holding");
      timer = setTimeout(() => {
        timer = null;
        confirmedByHold = true;
        btn.classList.remove("is-holding");
        if (navigator.vibrate) try { navigator.vibrate(18); } catch (e) {}
        onConfirm();
      }, 600);
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach((evt) =>
      btn.addEventListener(evt, clearHold, { passive: true })
    );

    btn.addEventListener("click", (ev) => {
      if (confirmedByHold) {
        ev.preventDefault();
        ev.stopImmediatePropagation();
        confirmedByHold = false;
        return;
      }
      onConfirm();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initInteractiveLogo();
    initLivingIcons();
    initAmbientCanvas();
    init3DTilt();
  });

  // Expose unified FX API
  window.MNU_FX = {
    playAnswerSound,
    playFinishSound,
    playTickSound,
    isSoundEnabled,
    toggleSound,
    celebrate,
    attachOpticalGlassLens,
    initInteractiveLogo,
    initLivingIcons,
    mnuColorWash,
    mnuArrive,
    glideHeight,
    glideElementFromHeight,
    mnuPlayArt,
    isLectureManuallyDone,
    toggleLectureManualDone,
    clearFxProgress,
    exportFxProgress,
    importFxProgress,
    attachLectureHoldHandlers,
    attachQuizSwipe,
    downloadAllPdfsZip,
    initAmbientCanvas,
    syncAmbientAccent,
    init3DTilt,
    attachHoldSubmit
  };
})();

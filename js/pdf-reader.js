/* ============================================================================
   MNU Pro PDF Studio v3.5 — Bulletproof Cross-Device Dual-Mode Study Engine
   PDF.js 6.5.438 · Adaptive Mobile/iOS OOM Guard · Zero Stuck Gestures
   Selectable Text Layer · Live In-Slide Search Highlights · 500% HiDPI Zoom
   3-Way Eye-Care Themes (Original/Dark/Sepia) · Star Bookmarks · Laser Pointer
   90° Rotate · Fullscreen · Annotated PNG Export · IndexedDB Ink · Safe Back
   ============================================================================ */
(() => {
  "use strict";

  const overlay = document.getElementById("pdfStudioOverlay");
  if (!overlay) return;

  const titleEl = document.getElementById("pdfViewerTitle");
  const titleDesktopEl = document.getElementById("pdfViewerTitleDesktop");
  const pageCounterBtn = document.getElementById("pdfPageCounter");
  const modeToggleBtn = document.getElementById("pdfModeToggleBtn");
  const modeToggleLabel = document.getElementById("pdfModeToggleLabel");
  const prevPageBtn = document.getElementById("pdfPrevPageBtn");
  const nextPageBtn = document.getElementById("pdfNextPageBtn");
  const zoomOutBtn = document.getElementById("pdfZoomOutBtn");
  const zoomResetBtn = document.getElementById("pdfZoomResetBtn");
  const zoomLabel = document.getElementById("pdfZoomLabel");
  const zoomInBtn = document.getElementById("pdfZoomInBtn");
  const slidesDrawerBtn = document.getElementById("pdfSlidesDrawerBtn");
  const slidesDrawer = document.getElementById("pdfSlidesDrawer");
  const closeDrawerBtn = document.getElementById("closePdfDrawerBtn");
  const slideSearchInput = document.getElementById("pdfSlideSearchInput");
  const searchMetaEl = document.getElementById("pdfSearchMeta");
  const searchNavWrap = document.getElementById("pdfSearchNavWrap");
  const searchPrevBtn = document.getElementById("pdfSearchPrevBtn");
  const searchNextBtn = document.getElementById("pdfSearchNextBtn");
  const slidesGridEl = document.getElementById("pdfSlidesGrid");
  const bookmarkBtn = document.getElementById("pdfBookmarkBtn");
  const invertBtn = document.getElementById("pdfInvertBtn");
  const rotateBtn = document.getElementById("pdfRotateBtn");
  const fullscreenBtn = document.getElementById("pdfFullscreenBtn");
  const printBtn = document.getElementById("pdfModalPrintBtn");
  const downloadBtn = document.getElementById("pdfModalDownloadBtn");
  const closeBtn = document.getElementById("closePdfViewerBtn");
  const loaderEl = document.getElementById("pdfViewerLoader");

  // Scroll mode elements
  const scrollClipEl = document.getElementById("pdfScrollClip");
  const scrollBodyEl = document.getElementById("pdfScrollBody");
  const scrollStackEl = document.getElementById("pdfScrollStack");

  // Slide (Deck) mode elements
  const slideStageEl = document.getElementById("pdfSlideStage");
  const slideCameraEl = document.getElementById("pdfSlideCamera");
  const slideCardEl = document.getElementById("pdfSlideCard");
  const slidePrevFloatBtn = document.getElementById("pdfSlidePrevFloat");
  const slideNextFloatBtn = document.getElementById("pdfSlideNextFloat");
  const scrubberWrapEl = document.getElementById("pdfScrubberWrap");
  const scrubberInput = document.getElementById("pdfSlideScrubber");
  const scrubberLabel = document.getElementById("pdfScrubberLabel");

  // Annotation dock elements
  const colorPopover = document.getElementById("pdfColorPopover");
  const penColorDot = document.getElementById("pdfPenColorDot");
  const hiColorDot = document.getElementById("pdfHiColorDot");
  const undoBtn = document.getElementById("pdfUndoBtn");
  const redoBtn = document.getElementById("pdfRedoBtn");
  const clearPageBtn = document.getElementById("pdfClearPageBtn");
  const snapBtn = document.getElementById("pdfSnapBtn");

  const bridge = () => window.__mnuPdfBridge || {};
  const toast = (msg) => { try { bridge().showToast?.(msg); } catch (e) {} };
  const getPrefs = () => (bridge().getPrefs ? bridge().getPrefs() : {});
  const savePrefs = () => { try { bridge().savePrefs?.(); } catch (e) {} };
  const normText = (s) => (bridge().normalizeSearchText ? bridge().normalizeSearchText(s) : String(s || "").toLowerCase().trim());
  const highlightInto = (el, text, q) => {
    if (bridge().appendHighlightedText) bridge().appendHighlightedText(el, text, q);
    else el.textContent = text;
  };
  const buildNormMap = (s) => (bridge().buildNormalizedMap ? bridge().buildNormalizedMap(s) : { norm: normText(s), map: [] });

  const PEN_COLORS = [
    { hex: "#111827", name: "Black" },
    { hex: "#ef4444", name: "Red" },
    { hex: "#2563eb", name: "Blue" },
    { hex: "#16a34a", name: "Green" }
  ];
  const HI_COLORS = [
    { hex: "#facc15", name: "Yellow" },
    { hex: "#4ade80", name: "Green" },
    { hex: "#f472b6", name: "Pink" },
    { hex: "#38bdf8", name: "Blue" }
  ];
  const PEN_WIDTHS = [
    { id: "sm", label: "S", ratio: 0.0024 },
    { id: "md", label: "M", ratio: 0.0036 },
    { id: "lg", label: "L", ratio: 0.0056 }
  ];

  /* --------------------------------------------------------------------------
     1. IndexedDB Annotation Store (Preserves existing mnu_pdf_annotations_v1!)
     -------------------------------------------------------------------------- */
  const memFallback = new Map();
  let idbPromise = null;
  function openAnnotDb() {
    if (idbPromise) return idbPromise;
    if (typeof indexedDB === "undefined") return Promise.resolve(null);
    idbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open("mnu_pdf_annotations_v1", 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("pages")) db.createObjectStore("pages");
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (e) { resolve(null); }
    });
    return idbPromise;
  }

  async function loadDocAnnotations(url) {
    const map = new Map();
    if (!url) return map;
    const prefix = `${url}::`;
    for (const [k, v] of memFallback.entries()) {
      if (k.startsWith(prefix)) {
        const p = Number(k.slice(prefix.length));
        if (p > 0 && Array.isArray(v) && v.length) map.set(p, v);
      }
    }
    const db = await openAnnotDb();
    if (!db) return map;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction("pages", "readonly");
        const store = tx.objectStore("pages");
        const range = IDBKeyRange.bound(prefix, prefix + "\uffff");
        const req = store.openCursor(range);
        req.onsuccess = (ev) => {
          const cursor = ev.target.result;
          if (cursor) {
            const p = Number(String(cursor.key).slice(prefix.length));
            const val = cursor.value;
            if (p > 0 && val && Array.isArray(val.strokes) && val.strokes.length) {
              map.set(p, val.strokes);
            }
            cursor.continue();
          } else resolve(map);
        };
        req.onerror = () => resolve(map);
      } catch (e) { resolve(map); }
    });
  }

  async function savePageAnnotations(url, pageNum, strokes) {
    if (!url || !pageNum) return;
    const key = `${url}::${pageNum}`;
    const clean = Array.isArray(strokes) ? strokes : [];
    if (clean.length) memFallback.set(key, clean);
    else memFallback.delete(key);
    const db = await openAnnotDb();
    if (!db) return;
    try {
      const tx = db.transaction("pages", "readwrite");
      const store = tx.objectStore("pages");
      if (clean.length) store.put({ strokes: clean, updatedAt: Date.now() }, key);
      else store.delete(key);
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     2. Runtime State & Caches
     -------------------------------------------------------------------------- */
  let pdfLibPromise = null;
  let isOpenFlag = false;
  let renderSession = 0;
  let curUrl = "";
  let curTitle = "";
  let curDoc = null;
  let totalPages = 0;
  let curPage = 1;
  let lastAnnotPage = 1;
  let viewMode = "scroll"; // "scroll" | "slide"
  let drawerOpen = false;
  let activeTool = "pan";
  let penColor = "#ef4444";
  let penWidthRatio = PEN_WIDTHS[1].ratio;
  let hiColor = "#facc15";
  let popoverFor = null;
  let pageRotation = 0; // 0 | 90 | 180 | 270
  let drawerFilter = "all"; // "all" | "starred" | "annotated"
  let activeSearchQuery = "";
  let searchMatchPages = [];
  let searchMatchIdx = 0;
  let pendingFlashPage = 0;

  // Persistent Bookmarks & Last-Page Resume in localStorage
  const BM_STORAGE_KEY = "mnu_pdf_bookmarks_v1";
  const LAST_PAGE_KEY = "mnu_pdf_last_page_v1";
  function readJsonMap(key) {
    try { const o = JSON.parse(localStorage.getItem(key) || "{}"); return o && typeof o === "object" ? o : {}; } catch (e) { return {}; }
  }
  function getBookmarksSet(url) {
    const all = readJsonMap(BM_STORAGE_KEY);
    return new Set(Array.isArray(all[url]) ? all[url].map(Number).filter((n) => n > 0) : []);
  }
  function saveBookmarksSet(url, set) {
    try {
      const all = readJsonMap(BM_STORAGE_KEY);
      const arr = Array.from(set).sort((a, b) => a - b);
      if (arr.length) all[url] = arr; else delete all[url];
      localStorage.setItem(BM_STORAGE_KEY, JSON.stringify(all));
    } catch (e) {}
  }
  function getSavedLastPage(url) {
    const all = readJsonMap(LAST_PAGE_KEY);
    const n = Number(all[url]);
    return Number.isFinite(n) && n >= 1 ? n : 0;
  }
  function saveLastPage(url, p) {
    if (!url || !p) return;
    try {
      const all = readJsonMap(LAST_PAGE_KEY);
      all[url] = p;
      localStorage.setItem(LAST_PAGE_KEY, JSON.stringify(all));
    } catch (e) {}
  }

  // Geometry & Scroll Mode state
  let basePageW = 800;
  let basePageH = 450;
  let scrollFitScale = 1;
  let scrollZoom = 1;
  let scrollCards = [];
  let scrollRenderedZoom = new Map();
  let scrollInFlight = new Set();
  const scrollInFlightTasks = new Map();
  let scrollPageIO = null;
  let scrollSharpenTimer = 0;
  let scrollSettleTimer = 0;
  let scrollPageRaf = 0;
  let suppressScrollSync = false;
  let lastScrollBodyW = 0;
  const scrollRenderQueue = new Map();
  let scrollActiveRenders = 0;

  // Slide (Deck) Mode 2D GPU Camera state
  let slideBaseW = 360;
  let slideBaseH = 202;
  let camScale = 1;
  let camPanX = 0;
  let camPanY = 0;
  let slideSharpenTimer = 0;
  let slideRenderedKey = "";
  let slidePreloadMap = new Map(); // pageNum -> ImageBitmap/HTMLCanvasElement (max 3)

  // Shared Gesture / Observer state
  let isPinching = false;
  let resizeTimer = 0;
  let thumbIO = null;
  let slidePanStop = () => {};
  const activeLaserRafs = new Set();
  const activeRenderTasks = new Set();
  const pdfDocCache = new Map();
  const pdfTextCache = new Map();
  const pdfTextPromises = new Map();
  const pdfThumbCache = new Map();
  const docAnnotCache = new Map();
  const docUndoCache = new Map();
  const docRedoCache = new Map();
  const docLastState = new Map(); // url -> { page, scrollZoom, scrollTop, scrollLeft }

  // Adaptive cross-device memory & GPU bitmap caps (prevents iOS Safari Jetsam & budget Android OOM exits!)
  function getMemProfile() {
    const vw = window.innerWidth || 800;
    const isMob = vw < 640 || /iPad|iPhone|iPod|Android/i.test(navigator.userAgent);
    const isTablet = !isMob && vw >= 640 && vw < 1024;
    const dm = navigator.deviceMemory || 0;
    const isLowMem = document.documentElement.classList.contains("perf-lite") || (dm > 0 && dm <= 4);
    return {
      isMob,
      isLowMem,
      maxDocs: (isMob || isLowMem) ? 1 : 3,
      maxThumbDocs: (isMob || isLowMem) ? 1 : 3,
      maxScrollBitmaps: isLowMem ? 6 : isMob ? 10 : isTablet ? 12 : 16,
      scrollEvictDist: isLowMem ? 3 : isMob ? 5 : 7,
      maxPx: isLowMem ? 1024 : isMob ? 1280 : 2400,
      maxDprBase: isLowMem ? 1.05 : isMob ? 1.2 : 1.75,
      maxDprZoom: isLowMem ? 1.35 : isMob ? 1.65 : 2.3,
      annotMaxW: (isMob || isLowMem) ? 1024 : 1800,
      maxSlidePreloads: isLowMem ? 3 : isMob ? 6 : 10
    };
  }

  function freeThumbMap(thumbMap) {
    if (!thumbMap) return;
    for (const c of thumbMap.values()) {
      if (c && typeof c.width === "number") {
        try { c.width = 0; c.height = 0; } catch (e) {}
      }
    }
    thumbMap.clear();
  }

  function evictThumbEntriesForUrl(docUrl) {
    const prefix = `${docUrl}::`;
    for (const key of Array.from(pdfThumbCache.keys())) {
      if (key.startsWith(prefix)) {
        freeThumbMap(pdfThumbCache.get(key));
        pdfThumbCache.delete(key);
      }
    }
  }

  let _posterThumbCanvas = null;
  function captureLowResPoster(srcCanvas) {
    try {
      if (!srcCanvas || !srcCanvas.width || !srcCanvas.height) return null;
      const targetW = Math.min(280, srcCanvas.width);
      const targetH = Math.max(1, Math.round(srcCanvas.height * (targetW / srcCanvas.width)));
      if (!_posterThumbCanvas) _posterThumbCanvas = document.createElement("canvas");
      _posterThumbCanvas.width = targetW;
      _posterThumbCanvas.height = targetH;
      const pctx = _posterThumbCanvas.getContext("2d", { alpha: false });
      if (!pctx) return null;
      pctx.drawImage(srcCanvas, 0, 0, targetW, targetH);
      return _posterThumbCanvas.toDataURL("image/jpeg", 0.62);
    } catch (e) {
      return null;
    }
  }

  function evictFarScrollPages(keepPage, customDist = null) {
    const mp = getMemProfile();
    const dist = customDist !== null ? customDist : mp.scrollEvictDist;
    for (const p of Array.from(scrollRenderedZoom.keys())) {
      if (Math.abs(p - curPage) > dist && Math.abs(p - keepPage) > dist) {
        const far = scrollCards[p - 1];
        if (far) {
          const fc = far.querySelector(".pdf-render-canvas");
          if (fc) {
            // Notability Zero-Flash: keep a tiny ~10KB JPEG poster so the slide NEVER disappears/flashes white when scrolling back!
            if (!far.querySelector(".pdf-lq-poster")) {
              const posterUrl = captureLowResPoster(fc);
              if (posterUrl) {
                const img = document.createElement("img");
                img.className = "pdf-lq-poster";
                img.src = posterUrl;
                img.alt = "";
                img.decoding = "async";
                far.prepend(img);
              }
            }
            try { fc.width = 0; fc.height = 0; } catch (e) {}
            fc.remove();
          }
          const ac = far.querySelector(".pdf-annot-canvas");
          if (ac && (ac.width || ac.height)) { try { ac.width = 0; ac.height = 0; } catch (e) {} }
          const tl = far.querySelector(".pdf-text-layer");
          if (tl) tl.remove();
        }
        scrollRenderedZoom.delete(p);
      }
    }
  }

  function getAnnotMap(u) { if (!docAnnotCache.has(u)) docAnnotCache.set(u, new Map()); return docAnnotCache.get(u); }
  function getUndoMap(u) { if (!docUndoCache.has(u)) docUndoCache.set(u, new Map()); return docUndoCache.get(u); }
  function getRedoMap(u) { if (!docRedoCache.has(u)) docRedoCache.set(u, new Map()); return docRedoCache.get(u); }
  function cloneStrokes(arr) {
    return (arr || []).map((s) => ({
      tool: s.tool,
      color: s.color,
      widthRatio: s.widthRatio,
      pts: s.pts.map((p) => [p[0], p[1]])
    }));
  }

  function releaseCanvasesIn(el) {
    if (!el) return;
    el.querySelectorAll("canvas").forEach((c) => {
      try { c.width = 0; c.height = 0; } catch (e) {}
    });
  }

  function cancelActiveRenderTasks() {
    for (const task of activeRenderTasks) {
      try { task.cancel(); } catch (e) {}
    }
    activeRenderTasks.clear();
  }

  function cancelAllLaserRafs() {
    for (const id of activeLaserRafs) {
      try { cancelAnimationFrame(id); } catch (e) {}
    }
    activeLaserRafs.clear();
  }

  // Background-tab RAM guard: free offscreen bitmaps & heal stuck touch state on iOS/Android
  document.addEventListener("visibilitychange", () => {
    if (!isOpenFlag) return;
    if (document.hidden) {
      isPinching = false;
      if (scrollStackEl) { scrollStackEl.style.transform = ""; scrollStackEl.style.willChange = ""; }
      scrollRenderQueue.clear();
      clearSlidePreloads();
      if (viewMode === "scroll" && scrollCards.length) {
        evictFarScrollPages(curPage, 1);
      }
    } else if (viewMode === "scroll" && scrollCards.length) {
      ensureVisibleScrollPagesRendered();
    }
  });

  /* --------------------------------------------------------------------------
     3. PDF.js 6.5.438 Lazy Loader & On-Demand Warmup (Zero Home-Screen Overhead)
     -------------------------------------------------------------------------- */
  const PDF_ASSET_VER = "127";
  let pdfWarmStarted = false;
  let pdfLibRef = null;
  let activeFetchCtrl = null;
  function loadPdfJs() {
    if (!pdfLibPromise) {
      pdfLibPromise = import(new URL(`./js/pdfjs/pdf.min.mjs?v=${PDF_ASSET_VER}`, document.baseURI).href)
        .then((lib) => {
          lib.GlobalWorkerOptions.workerSrc = new URL(`./js/pdfjs/pdf.worker.min.mjs?v=${PDF_ASSET_VER}`, document.baseURI).href;
          pdfLibRef = lib;
          return lib;
        })
        .catch((err) => {
          pdfLibPromise = null;
          throw err;
        });
    }
    return pdfLibPromise;
  }

  const warmPdfEngine = () => {
    if (pdfWarmStarted || !location.protocol.startsWith("http")) return;
    if (navigator.connection && (navigator.connection.saveData || navigator.connection.effectiveType === "slow-2g" || navigator.connection.effectiveType === "2g")) return;
    pdfWarmStarted = true;
    loadPdfJs().catch(() => {});
    fetch(`./js/pdfjs/pdf.worker.min.mjs?v=${PDF_ASSET_VER}`, { priority: "low" }).catch(() => {});
  };

  async function downloadPdf(url, filename) {
    if (!url) return;
    if (typeof window.__mnuUniversalPdfDownload === "function") {
      return window.__mnuUniversalPdfDownload(url, filename);
    }
    const safeName = (filename || url.split("/").pop().split("?")[0] || "document.pdf").replace(/[^a-zA-Z0-9._-]+/g, "-");
    const absUrl = new URL(url, window.location.href).href;
    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isInApp = /Telegram|FBAN|FBAV|Instagram|WhatsApp|Line|Snapchat|TikTok|wv\)/i.test(ua) || (isIOS && !/Safari/i.test(ua));
    toast("Preparing PDF download…");
    try {
      const res = await fetch(absUrl, { cache: "no-cache" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const pdfBlob = new Blob([await res.blob()], { type: "application/pdf" });
      if ((isIOS || isInApp) && navigator.share && navigator.canShare) {
        try {
          const file = new File([pdfBlob], safeName, { type: "application/pdf" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: safeName });
            toast("PDF ready: " + safeName);
            return;
          }
        } catch (shErr) {
          if (shErr && shErr.name === "AbortError") return;
        }
      }
      if (isIOS || isInApp) {
        const w = window.open(absUrl, "_blank", "noopener,noreferrer");
        if (!w) window.location.href = absUrl;
        return;
      }
      const objUrl = URL.createObjectURL(pdfBlob);
      const a = document.createElement("a");
      a.href = objUrl;
      a.download = safeName;
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { a.remove(); URL.revokeObjectURL(objUrl); }, 60000);
      toast("Downloaded: " + safeName);
    } catch (e) {
      const a = document.createElement("a");
      a.href = absUrl;
      a.download = safeName;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  /* --------------------------------------------------------------------------
     4. Annotations Engine (Shared across Scroll Mode & Slide Mode!)
     -------------------------------------------------------------------------- */
  function getTargetAnnotPage() {
    if (viewMode === "slide") return curPage;
    const uMap = curUrl ? getUndoMap(curUrl) : null;
    const rMap = curUrl ? getRedoMap(curUrl) : null;
    const aMap = curUrl ? getAnnotMap(curUrl) : null;
    if (uMap && ((uMap.get(curPage) || []).length || (rMap && (rMap.get(curPage) || []).length) || (aMap && (aMap.get(curPage) || []).length))) {
      return curPage;
    }
    if (lastAnnotPage && Math.abs(lastAnnotPage - curPage) <= 1) return lastAnnotPage;
    return curPage;
  }

  function updateAnnotButtons() {
    const p = getTargetAnnotPage();
    const strokes = curUrl ? (getAnnotMap(curUrl).get(p) || []) : [];
    const uStack = curUrl ? (getUndoMap(curUrl).get(p) || []) : [];
    const rStack = curUrl ? (getRedoMap(curUrl).get(p) || []) : [];
    if (undoBtn) undoBtn.disabled = uStack.length === 0;
    if (redoBtn) redoBtn.disabled = rStack.length === 0;
    if (clearPageBtn) clearPageBtn.disabled = strokes.length === 0;
  }

  function syncAnnotModeUI() {
    const annotating = activeTool !== "pan";
    overlay.classList.toggle("is-annotating", annotating);
    overlay.setAttribute("data-annot-tool", activeTool);
    document.querySelectorAll("#pdfAnnotDock [data-annot-tool]").forEach((btn) => {
      const me = btn.getAttribute("data-annot-tool") === activeTool;
      btn.setAttribute("aria-pressed", me ? "true" : "false");
      btn.classList.toggle("is-active", me);
    });
    if (penColorDot) penColorDot.style.background = penColor;
    if (hiColorDot) hiColorDot.style.background = hiColor;
    updateAnnotButtons();
  }

  function renderColorPopover(tool) {
    if (!colorPopover) return;
    if (!tool || (tool !== "pen" && tool !== "highlighter")) {
      popoverFor = null;
      colorPopover.classList.add("hidden");
      return;
    }
    popoverFor = tool;
    const palette = tool === "pen" ? PEN_COLORS : HI_COLORS;
    const current = tool === "pen" ? penColor : hiColor;
    colorPopover.replaceChildren();

    palette.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pdf-swatch-btn" + (c.hex === current ? " is-selected" : "");
      b.title = c.name;
      b.setAttribute("aria-label", `${tool} ${c.name}`);
      b.style.background = c.hex;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        if (tool === "pen") penColor = c.hex;
        else hiColor = c.hex;
        syncAnnotModeUI();
        renderColorPopover(null);
      });
      colorPopover.appendChild(b);
    });

    if (tool === "pen") {
      const sep = document.createElement("span");
      sep.className = "pdf-tool-sep";
      colorPopover.appendChild(sep);
      PEN_WIDTHS.forEach((w) => {
        const wb = document.createElement("button");
        wb.type = "button";
        wb.className = "pdf-size-btn" + (Math.abs(penWidthRatio - w.ratio) < 0.0002 ? " is-selected" : "");
        wb.textContent = w.label;
        wb.title = `Pen size ${w.label}`;
        wb.addEventListener("click", (e) => {
          e.stopPropagation();
          penWidthRatio = w.ratio;
          renderColorPopover("pen");
        });
        colorPopover.appendChild(wb);
      });
    }

    colorPopover.classList.remove("hidden");
  }

  // Canonical unrotated (0°) <-> rotated screen normalized coordinate mapping
  function pageToScreenNorm(px, py, rot) {
    const r = ((rot || 0) % 360 + 360) % 360;
    if (r === 90) return [1 - py, px];
    if (r === 180) return [1 - px, 1 - py];
    if (r === 270) return [py, 1 - px];
    return [px, py];
  }

  function screenToPageNorm(sx, sy, rot) {
    const r = ((rot || 0) % 360 + 360) % 360;
    if (r === 90) return [sy, 1 - sx];
    if (r === 180) return [1 - sx, 1 - sy];
    if (r === 270) return [1 - sy, sx];
    return [sx, sy];
  }

  function drawSingleStroke(ctx, stroke, cssW, cssH, rot = pageRotation) {
    const pts = stroke && stroke.pts;
    if (!pts || !pts.length) return;
    const r = ((rot || 0) % 360 + 360) % 360;
    const mapped = pts.map((pt) => pageToScreenNorm(pt[0], pt[1], r));
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.globalAlpha = stroke.tool === "highlighter" ? 0.36 : 0.96;
    const refSpan = (r === 90 || r === 270) ? cssH : cssW;
    const lw = Math.max(stroke.tool === "highlighter" ? 10 : 1.8, (stroke.widthRatio || 0.0036) * refSpan);
    ctx.lineWidth = lw;

    if (mapped.length === 1) {
      ctx.beginPath();
      ctx.arc(mapped[0][0] * cssW, mapped[0][1] * cssH, lw / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    ctx.beginPath();
    ctx.moveTo(mapped[0][0] * cssW, mapped[0][1] * cssH);
    for (let i = 1; i < mapped.length - 1; i++) {
      const xc = ((mapped[i][0] + mapped[i + 1][0]) * 0.5) * cssW;
      const yc = ((mapped[i][1] + mapped[i + 1][1]) * 0.5) * cssH;
      ctx.quadraticCurveTo(mapped[i][0] * cssW, mapped[i][1] * cssH, xc, yc);
    }
    const last = mapped[mapped.length - 1];
    ctx.lineTo(last[0] * cssW, last[1] * cssH);
    ctx.stroke();
    ctx.restore();
  }

  function redrawCardAnnot(cardEl, pageNum, liveStroke = null) {
    if (!cardEl || !curUrl) return;
    const annotCanvas = cardEl.querySelector(".pdf-annot-canvas");
    if (!annotCanvas) return;
    const strokes = getAnnotMap(curUrl).get(pageNum) || [];
    if (!strokes.length && !liveStroke) {
      if (annotCanvas.width !== 0 || annotCanvas.height !== 0) {
        annotCanvas.width = 0;
        annotCanvas.height = 0;
      }
      return;
    }
    const cssW = parseFloat(cardEl.style.width) || cardEl.clientWidth;
    const cssH = parseFloat(cardEl.style.height) || cardEl.clientHeight;
    if (cssW < 10 || cssH < 10) return;

    const mp = getMemProfile();
    const scaleMult = viewMode === "slide" ? Math.max(1, camScale) : 1;
    const dpr = Math.min((window.devicePixelRatio || 1) * scaleMult, mp.isMob ? 1.8 : 2.2, mp.annotMaxW / Math.max(1, cssW));
    const targetW = Math.max(1, Math.floor(cssW * dpr));
    const targetH = Math.max(1, Math.floor(cssH * dpr));
    if (annotCanvas.width !== targetW || annotCanvas.height !== targetH) {
      annotCanvas.width = targetW;
      annotCanvas.height = targetH;
    }
    const ctx = annotCanvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    for (const s of strokes) drawSingleStroke(ctx, s, cssW, cssH);
    if (liveStroke) drawSingleStroke(ctx, liveStroke, cssW, cssH);
  }

  function redrawActivePageAnnot(pageNum) {
    if (viewMode === "slide") {
      if (pageNum === curPage && slideCardEl) redrawCardAnnot(slideCardEl, curPage, null);
    } else {
      const card = scrollCards[pageNum - 1];
      if (card) redrawCardAnnot(card, pageNum, null);
    }
  }

  function distToSegSq(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return (px - ax) * (px - ax) + (py - ay) * (py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    const cx = ax + t * dx, cy = ay + t * dy;
    return (px - cx) * (px - cx) + (py - cy) * (py - cy);
  }

  function strokeHitTest(stroke, nx, ny, aspectRatio, radius, rot = pageRotation) {
    const pts = stroke.pts || [];
    if (!pts.length) return false;
    const mapped = pts.map((pt) => pageToScreenNorm(pt[0], pt[1], rot));
    const rSq = radius * radius;
    const py = ny * aspectRatio;
    if (mapped.length === 1) {
      const dx = nx - mapped[0][0], dy = py - mapped[0][1] * aspectRatio;
      return dx * dx + dy * dy <= rSq;
    }
    for (let i = 0; i < mapped.length - 1; i++) {
      if (distToSegSq(nx, py, mapped[i][0], mapped[i][1] * aspectRatio, mapped[i + 1][0], mapped[i + 1][1] * aspectRatio) <= rSq) {
        return true;
      }
    }
    return false;
  }

  function pushUndoSnapshot(url, pageNum, snapshot) {
    const uMap = getUndoMap(url);
    const rMap = getRedoMap(url);
    const stack = uMap.get(pageNum) || [];
    stack.push(cloneStrokes(snapshot));
    if (stack.length > 35) stack.shift();
    uMap.set(pageNum, stack);
    rMap.set(pageNum, []);
  }

  function bindAnnotCanvas(cardEl, getPageNum) {
    let annotCanvas = cardEl.querySelector(".pdf-annot-canvas");
    if (!annotCanvas) {
      annotCanvas = document.createElement("canvas");
      annotCanvas.className = "pdf-annot-canvas";
      annotCanvas.width = 0;
      annotCanvas.height = 0;
      cardEl.appendChild(annotCanvas);
    }
    if (annotCanvas.dataset.bound === "1") return;
    annotCanvas.dataset.bound = "1";

    let drawing = false;
    let activePtrId = null;
    let liveStroke = null;
    let erasedThisGesture = false;
    let rafDraw = 0;
    let drawPage = 1;
    const activeAnnotPointers = new Set();

    const getNormPt = (ev) => {
      const rect = annotCanvas.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width)));
      const ny = Math.max(0, Math.min(1, (ev.clientY - rect.top) / Math.max(1, rect.height)));
      return { nx, ny, aspect: rect.height / Math.max(1, rect.width) };
    };

    const scheduleRedraw = () => {
      if (rafDraw) return;
      rafDraw = requestAnimationFrame(() => {
        rafDraw = 0;
        redrawCardAnnot(cardEl, drawPage, liveStroke);
      });
    };

    const cancelActiveStroke = (ev) => {
      if (ev && ev.pointerId !== undefined) {
        activeAnnotPointers.delete(ev.pointerId);
        try { annotCanvas.releasePointerCapture(ev.pointerId); } catch (e) {}
      }
      if (!drawing) return;
      drawing = false;
      activePtrId = null;
      liveStroke = null;
      erasedThisGesture = false;
      redrawCardAnnot(cardEl, drawPage, null);
    };

    // Glowing Laser Pointer trail state (fades smoothly, zero Ink pollution, tracked for clean teardown)
    let laserPts = [];
    let laserRaf = 0;
    const queueLaserFrame = () => {
      const id = requestAnimationFrame(() => {
        activeLaserRafs.delete(id);
        laserRaf = 0;
        pumpLaser();
      });
      laserRaf = id;
      activeLaserRafs.add(id);
    };
    const ensureLaserCanvas = () => {
      let lc = cardEl.querySelector(".pdf-laser-canvas");
      if (!lc) {
        lc = document.createElement("canvas");
        lc.className = "pdf-laser-canvas";
        lc.width = 0;
        lc.height = 0;
        cardEl.appendChild(lc);
      }
      return lc;
    };
    const pumpLaser = () => {
      if (!isOpenFlag) { laserPts = []; return; }
      const lc = cardEl.querySelector(".pdf-laser-canvas");
      if (!lc) return;
      const now = performance.now();
      laserPts = laserPts.filter((p) => now - p.t < 750);
      const cssW = parseFloat(cardEl.style.width) || cardEl.clientWidth;
      const cssH = parseFloat(cardEl.style.height) || cardEl.clientHeight;
      if (!laserPts.length || cssW < 10 || cssH < 10) {
        if (lc.width !== 0) { lc.width = 0; lc.height = 0; }
        return;
      }
      const mp = getMemProfile();
      const dpr = Math.min(window.devicePixelRatio || 1, mp.isMob ? 1.5 : 2, mp.annotMaxW / Math.max(1, cssW));
      const tw = Math.floor(cssW * dpr), th = Math.floor(cssH * dpr);
      if (lc.width !== tw || lc.height !== th) { lc.width = tw; lc.height = th; }
      const ctx = lc.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      for (let i = 1; i < laserPts.length; i++) {
        const p0 = laserPts[i - 1], p1 = laserPts[i];
        const age = Math.max(0, 1 - (now - p1.t) / 750);
        ctx.strokeStyle = `rgba(239, 68, 68, ${(age * 0.85).toFixed(3)})`;
        ctx.lineWidth = Math.max(2, 6.5 * age);
        ctx.beginPath();
        ctx.moveTo(p0.x * cssW, p0.y * cssH);
        ctx.lineTo(p1.x * cssW, p1.y * cssH);
        ctx.stroke();
      }
      const tip = laserPts[laserPts.length - 1];
      const tipAge = Math.max(0, 1 - (now - tip.t) / 750);
      ctx.fillStyle = `rgba(254, 202, 202, ${tipAge.toFixed(3)})`;
      ctx.shadowColor = "rgba(239, 68, 68, 0.95)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(tip.x * cssW, tip.y * cssH, 4.5 * tipAge + 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      queueLaserFrame();
    };

    annotCanvas.addEventListener("pointerdown", (ev) => {
      if (activeTool === "pan" || !curUrl) return;
      activeAnnotPointers.add(ev.pointerId);
      // Seamless Two-Finger Pan & Zoom while drawing: immediately discard momentary ink dot & hand off to Pinch+Pan!
      if (activeAnnotPointers.size >= 2 || !ev.isPrimary || isPinching) {
        cancelActiveStroke(ev);
        overlay.classList.add("is-pinching");
        return;
      }
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      ev.preventDefault();
      renderColorPopover(null);
      drawPage = getPageNum();
      lastAnnotPage = drawPage;
      updatePageUI(drawPage);
      drawing = true;
      activePtrId = ev.pointerId;
      try { annotCanvas.setPointerCapture(ev.pointerId); } catch (e) {}

      const { nx, ny, aspect } = getNormPt(ev);
      if (activeTool === "laser") {
        ensureLaserCanvas();
        laserPts = [{ x: nx, y: ny, t: performance.now() }];
        if (!laserRaf) queueLaserFrame();
        return;
      }
      if (activeTool === "eraser") {
        erasedThisGesture = false;
        const aMap = getAnnotMap(curUrl);
        const list = aMap.get(drawPage) || [];
        const kept = list.filter((s) => !strokeHitTest(s, nx, ny, aspect, 0.025));
        if (kept.length !== list.length) {
          pushUndoSnapshot(curUrl, drawPage, list);
          aMap.set(drawPage, kept);
          erasedThisGesture = true;
          scheduleRedraw();
          updateAnnotButtons();
        }
      } else {
        const [px, py] = screenToPageNorm(nx, ny, pageRotation);
        liveStroke = {
          tool: activeTool,
          color: activeTool === "pen" ? penColor : hiColor,
          widthRatio: activeTool === "highlighter" ? 0.024 : penWidthRatio,
          pts: [[+px.toFixed(4), +py.toFixed(4)]]
        };
        scheduleRedraw();
      }
    });

    annotCanvas.addEventListener("pointermove", (ev) => {
      if (isPinching) { cancelActiveStroke(ev); return; }
      if (!drawing || ev.pointerId !== activePtrId || !curUrl) return;
      ev.preventDefault();
      const { nx, ny, aspect } = getNormPt(ev);
      if (activeTool === "laser") {
        laserPts.push({ x: nx, y: ny, t: performance.now() });
        if (laserPts.length > 48) laserPts.shift();
        if (!laserRaf) queueLaserFrame();
        return;
      }
      if (activeTool === "eraser") {
        const aMap = getAnnotMap(curUrl);
        const list = aMap.get(drawPage) || [];
        const kept = list.filter((s) => !strokeHitTest(s, nx, ny, aspect, 0.025));
        if (kept.length !== list.length) {
          if (!erasedThisGesture) {
            pushUndoSnapshot(curUrl, drawPage, list);
            erasedThisGesture = true;
          }
          aMap.set(drawPage, kept);
          scheduleRedraw();
          updateAnnotButtons();
        }
      } else if (liveStroke) {
        const [px, py] = screenToPageNorm(nx, ny, pageRotation);
        const prev = liveStroke.pts[liveStroke.pts.length - 1];
        const dx = px - prev[0], dy = py - prev[1];
        if (dx * dx + dy * dy >= 0.000004) {
          liveStroke.pts.push([+px.toFixed(4), +py.toFixed(4)]);
          scheduleRedraw();
        }
      }
    });

    const finishGesture = (ev) => {
      if (ev && ev.pointerId !== undefined) {
        activeAnnotPointers.delete(ev.pointerId);
        try { annotCanvas.releasePointerCapture(ev.pointerId); } catch (e) {}
      }
      if (!drawing || (ev && ev.pointerId !== activePtrId)) return;
      drawing = false;
      activePtrId = null;
      if (activeTool === "laser") return;
      if (activeTool === "eraser") {
        if (erasedThisGesture && curUrl) {
          savePageAnnotations(curUrl, drawPage, getAnnotMap(curUrl).get(drawPage) || []);
        }
        erasedThisGesture = false;
      } else if (liveStroke && curUrl) {
        const aMap = getAnnotMap(curUrl);
        const prevList = aMap.get(drawPage) || [];
        pushUndoSnapshot(curUrl, drawPage, prevList);
        const nextList = [...prevList, liveStroke];
        aMap.set(drawPage, nextList);
        liveStroke = null;
        redrawCardAnnot(cardEl, drawPage, null);
        savePageAnnotations(curUrl, drawPage, nextList);
        updateAnnotButtons();
      }
    };
    annotCanvas.addEventListener("pointerup", finishGesture);
    annotCanvas.addEventListener("pointercancel", cancelActiveStroke);
  }

  function performUndo() {
    if (!curUrl) return;
    const p = getTargetAnnotPage();
    const uStack = getUndoMap(curUrl).get(p);
    if (!uStack || !uStack.length) return;
    const aMap = getAnnotMap(curUrl);
    const rMap = getRedoMap(curUrl);
    const rStack = rMap.get(p) || [];
    rStack.push(cloneStrokes(aMap.get(p) || []));
    rMap.set(p, rStack);
    const restored = uStack.pop();
    aMap.set(p, restored);
    redrawActivePageAnnot(p);
    savePageAnnotations(curUrl, p, restored);
    updateAnnotButtons();
  }

  function performRedo() {
    if (!curUrl) return;
    const p = getTargetAnnotPage();
    const rStack = getRedoMap(curUrl).get(p);
    if (!rStack || !rStack.length) return;
    const aMap = getAnnotMap(curUrl);
    const uMap = getUndoMap(curUrl);
    const uStack = uMap.get(p) || [];
    uStack.push(cloneStrokes(aMap.get(p) || []));
    uMap.set(p, uStack);
    const restored = rStack.pop();
    aMap.set(p, restored);
    redrawActivePageAnnot(p);
    savePageAnnotations(curUrl, p, restored);
    updateAnnotButtons();
  }

  function performClearCurrentPage() {
    if (!curUrl) return;
    const p = getTargetAnnotPage();
    const aMap = getAnnotMap(curUrl);
    const existing = aMap.get(p) || [];
    if (!existing.length) return;
    pushUndoSnapshot(curUrl, p, existing);
    aMap.set(p, []);
    redrawActivePageAnnot(p);
    savePageAnnotations(curUrl, p, []);
    updateAnnotButtons();
    toast(`Cleared slide ${p} drawings (Undo available)`);
  }

  /* --------------------------------------------------------------------------
     5. Header, 3-Way Reading Theme, Bookmarks, Text Layer & Navigation UI
     -------------------------------------------------------------------------- */
  function getPdfTheme() {
    const p = getPrefs();
    if (p.pdfTheme === "dark" || p.pdfTheme === "sepia" || p.pdfTheme === "normal") return p.pdfTheme;
    return p.pdfDarkMode ? "dark" : "normal";
  }

  function syncDarkModeUI() {
    const theme = getPdfTheme();
    overlay.classList.toggle("pdf-dark-invert", theme === "dark");
    overlay.classList.toggle("pdf-sepia-mode", theme === "sepia");
    if (invertBtn) {
      invertBtn.setAttribute("aria-pressed", theme !== "normal" ? "true" : "false");
      invertBtn.classList.toggle("pdf-ctrl-active", theme !== "normal");
      invertBtn.title = theme === "dark"
        ? "Reading Theme: Eye-Care Dark (click for Warm Sepia)"
        : theme === "sepia"
          ? "Reading Theme: Warm Sepia (click for Original)"
          : "Reading Theme: Original (click for Eye-Care Dark)";
    }
  }

  function syncBookmarkUI() {
    if (!bookmarkBtn || !curUrl) return;
    const starred = getBookmarksSet(curUrl).has(curPage);
    bookmarkBtn.setAttribute("aria-pressed", starred ? "true" : "false");
    bookmarkBtn.classList.toggle("is-starred", starred);
    bookmarkBtn.classList.toggle("pdf-ctrl-active", starred);
  }

  // Real Selectable & Copyable Text Layer + Live In-Slide Search Highlights (PDF.js 6.5.438!)
  async function renderTextLayerOnCard(page, cssViewport, cardEl, pageNum, session) {
    if (!cardEl || !page || !isOpenFlag || session !== renderSession) return;
    try {
      const tc = await page.getTextContent();
      if (!isOpenFlag || session !== renderSession || !cardEl.isConnected) return;
      if (viewMode === "scroll" && !scrollRenderedZoom.has(pageNum)) return;
      let layer = cardEl.querySelector(".pdf-text-layer");
      if (!layer) {
        layer = document.createElement("div");
        layer.className = "pdf-text-layer";
        const rc = cardEl.querySelector(".pdf-render-canvas");
        if (rc) rc.after(layer); else cardEl.prepend(layer);
      }
      const frag = document.createDocumentFragment();
      const qTerms = activeSearchQuery ? normText(activeSearchQuery).split(" ").filter(Boolean) : [];
      const Util = pdfLibRef && pdfLibRef.Util;
      const items = tc.items || [];
      const MAX_TEXT_SPANS = 600;
      let added = 0;
      for (let i = 0; i < items.length && added < MAX_TEXT_SPANS; i++) {
        const it = items[i];
        if (!it || !it.str || !it.str.trim()) continue;
        const tx = Util ? Util.transform(cssViewport.transform, it.transform) : null;
        if (!tx) continue;
        const fontH = Math.hypot(tx[2], tx[3]);
        if (!Number.isFinite(fontH) || fontH < 2) continue;
        const angle = Math.atan2(tx[1], tx[0]);
        const span = document.createElement("span");
        span.textContent = it.str;
        span.style.left = `${tx[4].toFixed(1)}px`;
        span.style.top = `${(tx[5] - fontH * 0.85).toFixed(1)}px`;
        span.style.fontSize = `${fontH.toFixed(1)}px`;
        if (it.width > 0) {
          const scaledW = it.width * cssViewport.scale;
          span.style.width = `${scaledW.toFixed(1)}px`;
        }
        if (Math.abs(angle) > 0.01) {
          span.style.transform = `rotate(${angle.toFixed(4)}rad)`;
        }
        if (qTerms.length && qTerms.some((t) => normText(it.str).includes(t))) {
          span.classList.add("pdf-search-hit");
        }
        frag.appendChild(span);
        added += 1;
      }
      layer.replaceChildren(frag);
      if (pendingFlashPage === pageNum) {
        pendingFlashPage = 0;
        flashSearchHitsOnPage(pageNum);
      }
    } catch (e) {}
  }

  function refreshInSlideSearchHighlights() {
    const qTerms = activeSearchQuery ? normText(activeSearchQuery).split(" ").filter(Boolean) : [];
    overlay.querySelectorAll(".pdf-text-layer span").forEach((sp) => {
      const hit = qTerms.length > 0 && qTerms.some((t) => normText(sp.textContent).includes(t));
      sp.classList.toggle("pdf-search-hit", hit);
    });
  }

  function flashSearchHitsOnPage(pageNum) {
    if (!activeSearchQuery || !pageNum) return;
    const calm = document.documentElement.classList.contains("perf-lite") ||
      !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const card = viewMode === "slide" ? slideCardEl : scrollCards[pageNum - 1];
    if (!card) { pendingFlashPage = pageNum; return; }
    const layer = card.querySelector(".pdf-text-layer");
    if (!layer || !layer.childElementCount) {
      pendingFlashPage = pageNum;
      return;
    }
    refreshInSlideSearchHighlights();
    if (calm) return;
    const hits = layer.querySelectorAll(".pdf-search-hit");
    if (!hits.length) return;
    hits.forEach((sp) => {
      const had = sp.classList.contains("pdf-search-flash");
      if (had) {
        sp.classList.remove("pdf-search-flash");
        setTimeout(() => {
          if (!sp.isConnected) return;
          sp.classList.add("pdf-search-flash");
          setTimeout(() => sp.classList.remove("pdf-search-flash"), 1270);
        }, 20);
      } else {
        sp.classList.add("pdf-search-flash");
        setTimeout(() => sp.classList.remove("pdf-search-flash"), 1270);
      }
    });
  }

  function exportAnnotatedSlidePng() {
    const card = viewMode === "slide" ? slideCardEl : scrollCards[curPage - 1];
    const renderCanvas = card && card.querySelector(".pdf-render-canvas");
    if (!renderCanvas || !renderCanvas.width || !renderCanvas.height) {
      toast("Wait for slide to finish rendering first");
      return;
    }
    try {
      const out = document.createElement("canvas");
      out.width = renderCanvas.width;
      out.height = renderCanvas.height;
      const ctx = out.getContext("2d");
      const theme = getPdfTheme();
      if (theme === "dark") ctx.filter = "invert(0.91) hue-rotate(180deg) contrast(0.94) brightness(0.96)";
      else if (theme === "sepia") ctx.filter = "sepia(0.32) contrast(0.96) brightness(0.96) saturate(0.92)";
      ctx.drawImage(renderCanvas, 0, 0);
      ctx.filter = "none";

      const strokes = getAnnotMap(curUrl).get(curPage) || [];
      if (strokes.length) {
        ctx.save();
        ctx.globalCompositeOperation = theme === "dark" ? "screen" : "multiply";
        for (const s of strokes) drawSingleStroke(ctx, s, out.width, out.height, pageRotation);
        ctx.restore();
      }
      const link = document.createElement("a");
      const cleanName = (curTitle || "MNU-Slide").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
      link.download = `${cleanName}-Slide-${curPage}.png`;
      link.href = out.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast(`Saved Slide ${curPage} snapshot (PNG)`);
    } catch (e) {
      toast("Could not save slide image on this browser.");
    }
  }

  function getActiveZoom() {
    return viewMode === "slide" ? camScale : scrollZoom;
  }

  function syncZoomUI() {
    const z = getActiveZoom();
    if (zoomLabel) zoomLabel.textContent = Math.abs(z - 1) < 0.02 ? "Fit" : Math.round(z * 100) + "%";
    if (zoomResetBtn) zoomResetBtn.classList.toggle("is-zoomed", Math.abs(z - 1) >= 0.02);
  }

  function updatePageUI(p) {
    curPage = Math.max(1, Math.min(totalPages || 1, p || 1));
    if (curUrl && totalPages) saveLastPage(curUrl, curPage);
    if (pageCounterBtn) pageCounterBtn.textContent = totalPages ? `${curPage} / ${totalPages}` : "—";
    if (prevPageBtn) prevPageBtn.disabled = curPage <= 1;
    if (nextPageBtn) nextPageBtn.disabled = !totalPages || curPage >= totalPages;
    if (slidePrevFloatBtn) slidePrevFloatBtn.disabled = curPage <= 1;
    if (slideNextFloatBtn) slideNextFloatBtn.disabled = !totalPages || curPage >= totalPages;
    if (scrubberInput && totalPages) {
      scrubberInput.max = String(totalPages);
      scrubberInput.value = String(curPage);
    }
    if (scrubberLabel) scrubberLabel.textContent = totalPages ? `${curPage} / ${totalPages}` : "";
    syncBookmarkUI();
    updateAnnotButtons();
  }

  function syncModeUI() {
    const isSlide = viewMode === "slide";
    if (scrollClipEl) scrollClipEl.classList.toggle("hidden", isSlide);
    if (slideStageEl) slideStageEl.classList.toggle("hidden", !isSlide);
    if (scrubberWrapEl) scrubberWrapEl.classList.toggle("hidden", !isSlide || totalPages <= 1);
    if (modeToggleBtn) {
      modeToggleBtn.setAttribute("aria-pressed", isSlide ? "true" : "false");
      modeToggleBtn.classList.toggle("pdf-ctrl-active", isSlide);
      modeToggleBtn.title = isSlide ? "Switch to Continuous Scroll Mode" : "Switch to Single-Slide Focus Mode";
    }
    if (modeToggleLabel) modeToggleLabel.textContent = isSlide ? "Slide" : "Scroll";
    syncZoomUI();
  }

  /* --------------------------------------------------------------------------
     6. MODE A — Continuous Scroll Mode (Zero-Reflow Viewport-Clipped Pinch!)
     -------------------------------------------------------------------------- */
  function getSafeScrollWidth() {
    const cw = scrollBodyEl ? scrollBodyEl.clientWidth : 0;
    const vw = document.documentElement.clientWidth || window.innerWidth || 390;
    const measured = cw > 120 ? Math.min(cw, vw) : vw;
    return Math.max(260, measured);
  }

  function syncScrollZoomLock() {
    if (!scrollBodyEl) return;
    const zoomed = scrollZoom > 1.01;
    scrollBodyEl.classList.toggle("is-zoomed", zoomed);
    if (!zoomed && scrollBodyEl.scrollLeft !== 0) {
      scrollBodyEl.scrollLeft = 0;
    }
  }

  function computeScrollFitScale(w) {
    const vw = document.documentElement.clientWidth || window.innerWidth || 1080;
    const safeW = Math.min(w > 120 ? w : getSafeScrollWidth(), vw);
    const isMob = safeW < 640;
    const availW = Math.max(240, Math.min(safeW - (isMob ? 20 : 36), 960));
    return availW / Math.max(1, basePageW);
  }

  function pumpScrollRenderQueue() {
    if (!isOpenFlag || !curDoc || viewMode !== "scroll" || isPinching) return;
    const mp = getMemProfile();
    const maxConc = mp.isMob ? 1 : 2;
    while (scrollActiveRenders < maxConc && scrollRenderQueue.size > 0) {
      // Always pick the queued page closest to curPage; drop stale far-offscreen pages
      let bestPage = -1;
      let bestDist = Infinity;
      let bestJob = null;
      for (const [p, job] of Array.from(scrollRenderQueue.entries())) {
        if (job.session !== renderSession) {
          scrollRenderQueue.delete(p);
          continue;
        }
        const d = Math.abs(p - curPage);
        if (d > mp.scrollEvictDist + 2) {
          scrollRenderQueue.delete(p);
          continue;
        }
        if (d < bestDist) {
          bestDist = d;
          bestPage = p;
          bestJob = job;
        }
      }
      if (!bestJob) break;
      scrollRenderQueue.delete(bestPage);
      execScrollPageRender(bestJob.pageNum, bestJob.cardEl, bestJob.session, bestJob.targetZoom);
    }
  }

  function execScrollPageRender(pageNum, cardEl, session, targetZoom) {
    if (!cardEl || !curDoc || !isOpenFlag || viewMode !== "scroll" || session !== renderSession) return Promise.resolve();
    const prevZ = scrollRenderedZoom.get(pageNum);
    const hasCanvas = !!cardEl.querySelector(".pdf-render-canvas");
    if (hasCanvas && prevZ !== undefined && Math.abs(prevZ - targetZoom) < 0.025) return Promise.resolve();
    if (scrollInFlight.has(pageNum)) return Promise.resolve();
    scrollInFlight.add(pageNum);
    scrollActiveRenders += 1;

    return (async () => {
      let page = null;
      try {
        page = await curDoc.getPage(pageNum);
        if (!isOpenFlag || viewMode !== "scroll" || session !== renderSession) return;
        const scale = scrollFitScale * targetZoom;
        const vp = page.getViewport({ scale, rotation: pageRotation });
        const mp = getMemProfile();
        const maxDpr = targetZoom > 1.3 ? mp.maxDprZoom : mp.maxDprBase;
        const dpr = Math.min(window.devicePixelRatio || 1, maxDpr, mp.maxPx / Math.max(1, vp.width));

        const canvas = document.createElement("canvas");
        canvas.className = "pdf-render-canvas";
        canvas.width = Math.max(1, Math.floor(vp.width * dpr));
        canvas.height = Math.max(1, Math.floor(vp.height * dpr));
        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;
        ctx.scale(dpr, dpr);
        const task = page.render({ canvasContext: ctx, viewport: vp });
        activeRenderTasks.add(task);
        scrollInFlightTasks.set(pageNum, task);
        try { await task.promise; } finally { activeRenderTasks.delete(task); scrollInFlightTasks.delete(pageNum); }

        if (!isOpenFlag || viewMode !== "scroll" || session !== renderSession) {
          canvas.width = 0; canvas.height = 0;
          return;
        }
        if (vp.width > 0 && vp.height > 0) {
          const asp = vp.height / vp.width;
          cardEl.dataset.aspect = asp.toFixed(5);
          const curW = Math.round(basePageW * scrollFitScale * scrollZoom);
          cardEl.style.width = curW + "px";
          cardEl.style.height = Math.round(curW * asp) + "px";
        }
        const old = cardEl.querySelector(".pdf-render-canvas");
        if (old) {
          old.replaceWith(canvas);
          old.width = 0; old.height = 0;
        } else {
          cardEl.prepend(canvas);
        }
        scrollRenderedZoom.set(pageNum, targetZoom);
        if (!mp.isMob || (drawerOpen && !!activeSearchQuery)) renderTextLayerOnCard(page, vp, cardEl, pageNum, session);
        redrawCardAnnot(cardEl, pageNum, null);
        if (loaderEl) loaderEl.classList.add("is-hidden");

        // Adaptive virtualized GPU canvas cap (prevents mobile Safari Jetsam / Android OOM exits)
        if (scrollRenderedZoom.size > mp.maxScrollBitmaps) {
          evictFarScrollPages(pageNum);
        }
      } catch (e) {
        // Ignore expected render cancellation
      } finally {
        if (page && getMemProfile().isMob) { try { page.cleanup?.(); } catch (e) {} }
        scrollInFlight.delete(pageNum);
        scrollActiveRenders = Math.max(0, scrollActiveRenders - 1);
        if (isOpenFlag && viewMode === "scroll" && scrollRenderQueue.size > 0) {
          requestAnimationFrame(pumpScrollRenderQueue);
        }
      }
    })();
  }

  function renderScrollPage(pageNum, cardEl, session, targetZoom = scrollZoom) {
    if (!cardEl || !curDoc || !isOpenFlag || viewMode !== "scroll" || session !== renderSession) return Promise.resolve();
    bindAnnotCanvas(cardEl, () => pageNum);
    redrawCardAnnot(cardEl, pageNum, null);
    const prevZ = scrollRenderedZoom.get(pageNum);
    const hasCanvas = !!cardEl.querySelector(".pdf-render-canvas");
    if (hasCanvas && prevZ !== undefined && Math.abs(prevZ - targetZoom) < 0.025) return Promise.resolve();
    if (scrollInFlight.has(pageNum)) return Promise.resolve();
    const mp = getMemProfile();
    const maxConc = mp.isMob ? 1 : 2;
    if (scrollActiveRenders < maxConc && scrollRenderQueue.size === 0) {
      return execScrollPageRender(pageNum, cardEl, session, targetZoom);
    }
    scrollRenderQueue.set(pageNum, { pageNum, cardEl, session, targetZoom });
    pumpScrollRenderQueue();
    return Promise.resolve();
  }

  function ensureVisibleScrollPagesRendered() {
    if (!isOpenFlag || !curDoc || viewMode !== "scroll" || isPinching || !scrollCards.length) return;
    // Cancel any far off-screen in-flight scroll renders immediately so visible page gets 0ms priority
    for (const [inP, task] of Array.from(scrollInFlightTasks.entries())) {
      if (Math.abs(inP - curPage) > 2) {
        try { task.cancel?.(); } catch (e) {}
        scrollInFlightTasks.delete(inP);
      }
    }
    const session = renderSession;
    const candidates = [curPage, curPage + 1, curPage - 1, curPage + 2, curPage - 2].filter((p) => p >= 1 && p <= scrollCards.length);
    for (const p of candidates) {
      const card = scrollCards[p - 1];
      if (!card) continue;
      const prevZ = scrollRenderedZoom.get(p);
      const hasCanvas = !!card.querySelector(".pdf-render-canvas");
      if (!hasCanvas || prevZ === undefined || Math.abs(prevZ - scrollZoom) >= 0.025) {
        renderScrollPage(p, card, session, scrollZoom);
      }
    }
  }

  function attachScrollObserver(session) {
    if (scrollPageIO) { scrollPageIO.disconnect(); scrollPageIO = null; }
    if (!scrollBodyEl || !scrollCards.length) return;
    scrollPageIO = new IntersectionObserver((entries) => {
      if (isPinching || viewMode !== "scroll") return;
      for (const en of entries) {
        if (en.isIntersecting) {
          renderScrollPage(Number(en.target.dataset.page), en.target, session, scrollZoom);
        }
      }
    }, { root: scrollBodyEl, rootMargin: (getMemProfile().isMob ? "180px 0px 240px 0px" : "320px 0px 420px 0px"), threshold: 0.01 });
    scrollCards.forEach((c) => scrollPageIO.observe(c));
  }

  function scheduleScrollSharpen(delayMs = 80) {
    clearTimeout(scrollSharpenTimer);
    scrollSharpenTimer = setTimeout(() => {
      if (!isOpenFlag || !curDoc || viewMode !== "scroll" || isPinching || !scrollCards.length) return;
      const session = ++renderSession;
      cancelActiveRenderTasks();
      scrollRenderQueue.clear();
      scrollInFlight.clear();
      scrollActiveRenders = 0;
      attachScrollObserver(session);

      const bRect = scrollBodyEl.getBoundingClientRect();
      const vis = [];
      for (let i = 0; i < scrollCards.length; i++) {
        const r = scrollCards[i].getBoundingClientRect();
        if (r.bottom >= bRect.top - 200 && r.top <= bRect.bottom + 240) vis.push(i + 1);
      }
      if (!vis.length) vis.push(curPage);
      vis.sort((a, b) => Math.abs(a - curPage) - Math.abs(b - curPage));
      vis.forEach((p) => renderScrollPage(p, scrollCards[p - 1], session, scrollZoom));
    }, delayMs);
  }

  let scrollGlideRaf = 0;
  function applyScrollZoom(nextZoom, anchorObj = null, sharpenDelay = 140) {
    if (!curDoc || !scrollBodyEl || !scrollCards.length) return;
    const clamped = Math.max(1.0, Math.min(4.0, +nextZoom.toFixed(3)));
    const bRect = scrollBodyEl.getBoundingClientRect();
    if (bRect.width < 20 || bRect.height < 20) return;

    let anc = anchorObj;
    if (!anc) {
      const card = scrollCards[Math.max(0, Math.min(scrollCards.length - 1, curPage - 1))];
      if (card) {
        const cRect = card.getBoundingClientRect();
        if (cRect.width > 10 && cRect.height > 10) {
          const focusY = Math.max(cRect.top, Math.min(cRect.bottom, bRect.top + bRect.height * 0.35));
          const focusX = Math.max(cRect.left, Math.min(cRect.right, bRect.left + bRect.width * 0.5));
          anc = {
            page: curPage,
            relY: Math.max(0, Math.min(1, (focusY - cRect.top) / cRect.height)),
            viewY: focusY - bRect.top,
            relX: Math.max(0, Math.min(1, (focusX - cRect.left) / cRect.width)),
            viewX: focusX - bRect.left
          };
        }
      }
    }

    scrollZoom = clamped <= 1.02 ? 1 : clamped;
    syncScrollZoomLock();
    syncZoomUI();
    suppressScrollSync = true;

    const baseAspect = basePageH / Math.max(1, basePageW);
    const cssW = Math.round(basePageW * scrollFitScale * scrollZoom);
    const wPx = cssW + "px";
    const defHPx = Math.round(cssW * baseAspect) + "px";
    for (let i = 0; i < scrollCards.length; i++) {
      const card = scrollCards[i];
      card.style.width = wPx;
      const asp = card.dataset.aspect ? parseFloat(card.dataset.aspect) : 0;
      card.style.height = asp > 0 ? Math.round(cssW * asp) + "px" : defHPx;
    }

    if (anc && scrollCards[anc.page - 1]) {
      const targetCard = scrollCards[anc.page - 1];
      const newCRect = targetCard.getBoundingClientRect();
      const nextTop = scrollBodyEl.scrollTop + (newCRect.top - bRect.top) + anc.relY * newCRect.height - anc.viewY;
      const nextLeft = scrollZoom <= 1.01 ? 0 : scrollBodyEl.scrollLeft + (newCRect.left - bRect.left) + anc.relX * newCRect.width - anc.viewX;
      scrollBodyEl.scrollTop = Math.max(0, Math.round(nextTop));
      scrollBodyEl.scrollLeft = Math.max(0, Math.round(nextLeft));
    } else if (scrollZoom <= 1.01) {
      scrollBodyEl.scrollLeft = 0;
    }

    requestAnimationFrame(() => { suppressScrollSync = false; });
    if (sharpenDelay >= 0) scheduleScrollSharpen(sharpenDelay);
  }

  function glideScrollZoom(targetZoom, anchorObj = null) {
    if (!curDoc || !scrollBodyEl || !scrollCards.length) return;
    cancelAnimationFrame(scrollGlideRaf);
    const to = Math.max(1.0, Math.min(4.0, +targetZoom.toFixed(3)));
    applyScrollZoom(to, anchorObj, 90);
  }

  function syncVisibleScrollPage() {
    if (suppressScrollSync || isPinching || viewMode !== "scroll" || !scrollBodyEl || !scrollCards.length) return;
    const bRect = scrollBodyEl.getBoundingClientRect();
    if (bRect.height < 20) return;
    const probeY = bRect.top + Math.min(180, bRect.height * 0.25);

    // Fast O(1) local-window probe around curPage first (avoids 50+ getBoundingClientRect calls per scroll frame!)
    const lo = Math.max(0, curPage - 4);
    const hi = Math.min(scrollCards.length - 1, curPage + 2);
    let best = curPage;
    let bestDist = Infinity;
    let hit = false;
    for (let i = lo; i <= hi; i++) {
      const r = scrollCards[i].getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) { best = i + 1; hit = true; break; }
      const d = Math.abs((r.top + r.bottom) * 0.5 - probeY);
      if (d < bestDist) { bestDist = d; best = i + 1; }
    }
    // Binary search fallback if user jumped far via scrollbar
    if (!hit && bestDist > bRect.height * 0.8) {
      let l = 0, h = scrollCards.length - 1;
      while (l <= h) {
        const mid = (l + h) >> 1;
        const r = scrollCards[mid].getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) { best = mid + 1; break; }
        const d = Math.abs((r.top + r.bottom) * 0.5 - probeY);
        if (d < bestDist) { bestDist = d; best = mid + 1; }
        if (r.bottom < probeY) l = mid + 1;
        else h = mid - 1;
      }
    }
    if (best !== curPage) updatePageUI(best);
  }

  if (scrollBodyEl) scrollBodyEl.style.overscrollBehavior = "contain";
  if (slideStageEl) slideStageEl.style.overscrollBehavior = "contain";

  scrollBodyEl?.addEventListener("scroll", () => {
    if (scrollZoom <= 1.01 && scrollBodyEl.scrollLeft !== 0) {
      scrollBodyEl.scrollLeft = 0;
    }
    if (suppressScrollSync || isPinching || viewMode !== "scroll") return;
    if (!scrollPageRaf) {
      scrollPageRaf = requestAnimationFrame(() => {
        scrollPageRaf = 0;
        syncVisibleScrollPage();
      });
    }
    // Scroll-settle watchdog: guarantees visible pages NEVER stay blank after fast flings or eviction
    clearTimeout(scrollSettleTimer);
    scrollSettleTimer = setTimeout(() => { ensureVisibleScrollPagesRendered(); }, 90);
  }, { passive: true });

  async function mountScrollMode(targetPage, restoreScrollPos = null) {
    if (!curDoc || !scrollStackEl || !scrollBodyEl) return;
    const session = ++renderSession;
    cancelActiveRenderTasks();
    clearTimeout(scrollSharpenTimer);
    clearTimeout(scrollSettleTimer);
    scrollRenderQueue.clear();
    scrollInFlight.clear();
    scrollActiveRenders = 0;
    scrollRenderedZoom.clear();

    const w = getSafeScrollWidth();
    lastScrollBodyW = w;
    scrollFitScale = computeScrollFitScale(w);
    const scale = scrollFitScale * scrollZoom;
    const cssW = Math.round(basePageW * scale);
    const cssH = Math.round(basePageH * scale);

    const frag = document.createDocumentFragment();
    scrollCards = [];
    for (let p = 1; p <= totalPages; p++) {
      const card = document.createElement("div");
      card.className = "pdf-page-card";
      card.dataset.page = String(p);
      card.style.width = cssW + "px";
      card.style.height = cssH + "px";
      const badge = document.createElement("span");
      badge.className = "pdf-page-badge tabular-nums";
      badge.textContent = `${p} / ${totalPages}`;
      card.appendChild(badge);
      frag.appendChild(card);
      scrollCards.push(card);
    }

    suppressScrollSync = true;
    releaseCanvasesIn(scrollStackEl);
    scrollStackEl.replaceChildren(frag);
    syncScrollZoomLock();
    syncZoomUI();

    const pIdx = Math.max(0, Math.min(scrollCards.length - 1, targetPage - 1));
    if (restoreScrollPos) {
      scrollBodyEl.scrollTop = restoreScrollPos.top || 0;
      scrollBodyEl.scrollLeft = scrollZoom <= 1.01 ? 0 : (restoreScrollPos.left || 0);
    } else if (pIdx > 0 && scrollCards[pIdx]) {
      const bRect = scrollBodyEl.getBoundingClientRect();
      const cRect = scrollCards[pIdx].getBoundingClientRect();
      scrollBodyEl.scrollTop = Math.max(0, Math.round(scrollBodyEl.scrollTop + (cRect.top - bRect.top) - 10));
      scrollBodyEl.scrollLeft = scrollZoom <= 1.01 ? 0 : Math.max(0, Math.round((scrollBodyEl.scrollWidth - scrollBodyEl.clientWidth) * 0.5));
    } else {
      scrollBodyEl.scrollTop = 0;
      scrollBodyEl.scrollLeft = scrollZoom <= 1.01 ? 0 : Math.max(0, Math.round((scrollBodyEl.scrollWidth - scrollBodyEl.clientWidth) * 0.5));
    }
    updatePageUI(targetPage);
    attachScrollObserver(session);

    requestAnimationFrame(() => { if (session === renderSession) suppressScrollSync = false; });

    await renderScrollPage(targetPage, scrollCards[pIdx], session, scrollZoom);
    if (!isOpenFlag || viewMode !== "scroll" || session !== renderSession) return;
    if (loaderEl) loaderEl.classList.add("is-hidden");
    if (scrollCards[pIdx + 1]) renderScrollPage(targetPage + 1, scrollCards[pIdx + 1], session, scrollZoom);
    if (scrollCards[pIdx - 1]) renderScrollPage(targetPage - 1, scrollCards[pIdx - 1], session, scrollZoom);
  }

  /* --------------------------------------------------------------------------
     7. MODE B — Slide (Deck) Mode (Pure 120fps 2D GPU Camera + Scrubber!)
     -------------------------------------------------------------------------- */
  function computeSlideBaseSize() {
    if (!slideStageEl) return;
    const vw = document.documentElement.clientWidth || window.innerWidth || 390;
    const rect = slideStageEl.getBoundingClientRect();
    const availW = Math.max(240, Math.min(rect.width > 100 ? rect.width : vw, vw) - (vw < 640 ? 16 : 96));
    const availH = Math.max(180, (rect.height > 100 ? rect.height : (window.innerHeight - 170)) - (vw < 640 ? 128 : 112));
    const fit = Math.min(availW / Math.max(1, basePageW), availH / Math.max(1, basePageH));
    slideBaseW = Math.round(basePageW * fit);
    slideBaseH = Math.round(basePageH * fit);
    if (slideCardEl) {
      slideCardEl.style.width = slideBaseW + "px";
      slideCardEl.style.height = slideBaseH + "px";
    }
  }

  function clampSlideCamera() {
    if (!slideStageEl) return;
    const rect = slideStageEl.getBoundingClientRect();
    const scaledW = slideBaseW * camScale;
    const scaledH = slideBaseH * camScale;
    const maxPanX = Math.max(0, (scaledW - rect.width) * 0.5 + 24);
    const maxPanY = Math.max(0, (scaledH - rect.height) * 0.5 + 48);
    if (camScale <= 1.01) {
      camPanX = 0;
      camPanY = 0;
    } else {
      camPanX = Math.max(-maxPanX, Math.min(maxPanX, camPanX));
      camPanY = Math.max(-maxPanY, Math.min(maxPanY, camPanY));
    }
  }

  function applySlideCameraTransform(animate = false) {
    if (!slideCameraEl) return;
    clampSlideCamera();
    slideCameraEl.style.transition = animate ? "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
    slideCameraEl.style.transform = `translate3d(${camPanX.toFixed(1)}px, ${camPanY.toFixed(1)}px, 0) scale(${camScale.toFixed(4)})`;
    syncZoomUI();
  }

  function setSlideCameraZoom(nextScale, focalClientX = null, focalClientY = null, animate = false) {
    const target = Math.max(0.75, Math.min(5.0, +nextScale.toFixed(3)));
    if (slideStageEl && typeof focalClientX === "number" && typeof focalClientY === "number") {
      const rect = slideStageEl.getBoundingClientRect();
      const cx = focalClientX - (rect.left + rect.width * 0.5);
      const cy = focalClientY - (rect.top + rect.height * 0.5);
      const ratio = target / Math.max(0.01, camScale);
      camPanX = cx - (cx - camPanX) * ratio;
      camPanY = cy - (cy - camPanY) * ratio;
    }
    camScale = target;
    if (Math.abs(camScale - 1) < 0.03 && !isPinching) { camScale = 1; camPanX = 0; camPanY = 0; }
    applySlideCameraTransform(animate);
    scheduleSlideSharpen(100);
  }

  async function renderSlideBitmap(pageNum, scaleMul, session) {
    if (!curDoc || !isOpenFlag || session !== renderSession) return null;
    let page = null;
    try {
      page = await curDoc.getPage(pageNum);
      if (!isOpenFlag || session !== renderSession) return null;
      const vp1 = page.getViewport({ scale: 1, rotation: pageRotation });
      const baseFit = Math.min(slideBaseW / vp1.width, slideBaseH / vp1.height);
      const mp = getMemProfile();
      const dprCap = scaleMul > 1.05 ? mp.maxDprZoom : mp.maxDprBase;
      const dpr = Math.min((window.devicePixelRatio || 1) * Math.max(1, scaleMul), dprCap, mp.maxPx / Math.max(1, slideBaseW));
      const vp = page.getViewport({ scale: baseFit * dpr, rotation: pageRotation });
      const cssVp = page.getViewport({ scale: baseFit, rotation: pageRotation });
      const canvas = document.createElement("canvas");
      canvas.className = "pdf-render-canvas";
      canvas.width = Math.max(1, Math.floor(vp.width));
      canvas.height = Math.max(1, Math.floor(vp.height));
      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return null;
      const task = page.render({ canvasContext: ctx, viewport: vp });
      activeRenderTasks.add(task);
      try { await task.promise; } finally { activeRenderTasks.delete(task); }
      if (!isOpenFlag || session !== renderSession) { canvas.width = 0; canvas.height = 0; return null; }
      return { canvas, page, cssVp, aspect: vp1.height / vp1.width };
    } catch (e) {
      // Ignore expected render cancellation during rapid slide flipping
      return null;
    }
  }

  function scheduleSlideSharpen(delayMs = 100) {
    clearTimeout(slideSharpenTimer);
    slideSharpenTimer = setTimeout(() => {
      if (!isOpenFlag || !curDoc || viewMode !== "slide" || isPinching) return;
      const key = `${curPage}@${Math.round(Math.max(1, camScale) * 2) / 2}`;
      if (key === slideRenderedKey) return;
      showSlidePage(curPage, { preserveCamera: true });
    }, delayMs);
  }

  async function showSlidePage(pageNum, opts = {}) {
    if (!curDoc || !slideCardEl) return;
    const prevPage = curPage;
    const target = Math.max(1, Math.min(totalPages || 1, pageNum));
    const session = ++renderSession;
    cancelActiveRenderTasks();
    clearTimeout(slideSharpenTimer);
    updatePageUI(target);

    if (!opts.preserveCamera) {
      camScale = 1;
      camPanX = 0;
      camPanY = 0;
      if (target !== prevPage) {
        const cls = target > prevPage ? "slide-enter-next" : "slide-enter-prev";
        slideCardEl.classList.remove("slide-enter-next", "slide-enter-prev");
        requestAnimationFrame(() => {
          if (isOpenFlag && viewMode === "slide" && slideCardEl) slideCardEl.classList.add(cls);
        });
      }
    }
    computeSlideBaseSize();
    applySlideCameraTransform(false);
    bindAnnotCanvas(slideCardEl, () => curPage);

    const stashOutgoingSlide = (oldCanvas) => {
      if (!oldCanvas || !oldCanvas.width || !oldCanvas.height) return;
      if (!opts.preserveCamera && prevPage >= 1 && prevPage !== target && !slidePreloadMap.has(prevPage)) {
        const maxPreCap = getMemProfile().maxSlidePreloads;
        while (slidePreloadMap.size >= maxPreCap) {
          const firstK = slidePreloadMap.keys().next().value;
          const evicted = slidePreloadMap.get(firstK);
          if (evicted && evicted.canvas) { evicted.canvas.width = 0; evicted.canvas.height = 0; }
          slidePreloadMap.delete(firstK);
        }
        slidePreloadMap.set(prevPage, { canvas: oldCanvas, page: null, cssVp: null });
      } else {
        try { oldCanvas.width = 0; oldCanvas.height = 0; } catch (e) {}
      }
    };

    // Instant 0ms paint from preload cache if available!
    const pre = !opts.preserveCamera && slidePreloadMap.get(target);
    if (pre && pre.canvas) {
      const old = slideCardEl.querySelector(".pdf-render-canvas");
      if (old && old !== pre.canvas) { old.replaceWith(pre.canvas); stashOutgoingSlide(old); }
      else if (!old) slideCardEl.prepend(pre.canvas);
      slidePreloadMap.delete(target);
      slideRenderedKey = `${target}@1`;
      if (pre.page && pre.cssVp && (!getMemProfile().isMob || (drawerOpen && !!activeSearchQuery))) renderTextLayerOnCard(pre.page, pre.cssVp, slideCardEl, target, session);
      redrawCardAnnot(slideCardEl, target, null);
      if (loaderEl) loaderEl.classList.add("is-hidden");
    } else {
      const res = await renderSlideBitmap(target, Math.max(1, camScale), session);
      if (!res || !isOpenFlag || viewMode !== "slide" || session !== renderSession) return;
      const old = slideCardEl.querySelector(".pdf-render-canvas");
      if (old) { old.replaceWith(res.canvas); stashOutgoingSlide(old); }
      else slideCardEl.prepend(res.canvas);
      slideRenderedKey = `${target}@${Math.round(Math.max(1, camScale) * 2) / 2}`;
      if (res.page && res.cssVp && (!getMemProfile().isMob || (drawerOpen && !!activeSearchQuery))) renderTextLayerOnCard(res.page, res.cssVp, slideCardEl, target, session);
      redrawCardAnnot(slideCardEl, target, null);
      if (loaderEl) loaderEl.classList.add("is-hidden");
    }

    // Background preload next & prev slide for 0ms flipping (adaptive mobile RAM cap)
    const maxPre = getMemProfile().maxSlidePreloads;
    const neighbors = [target + 1, target - 1, target + 2, target - 2].filter((n) => n >= 1 && n <= totalPages && !slidePreloadMap.has(n));
    for (const n of neighbors) {
      if (session !== renderSession || !isOpenFlag || viewMode !== "slide") break;
      try {
        const preRes = await renderSlideBitmap(n, 1, session);
        if (preRes && session === renderSession && isOpenFlag && viewMode === "slide") {
          while (slidePreloadMap.size >= maxPre) {
            const firstK = slidePreloadMap.keys().next().value;
            const evicted = slidePreloadMap.get(firstK);
            if (evicted && evicted.canvas) { evicted.canvas.width = 0; evicted.canvas.height = 0; }
            slidePreloadMap.delete(firstK);
          }
          slidePreloadMap.set(n, preRes);
        }
      } catch (e) {}
    }
  }

  function clearSlidePreloads() {
    for (const v of slidePreloadMap.values()) {
      if (v && v.canvas) { v.canvas.width = 0; v.canvas.height = 0; }
    }
    slidePreloadMap.clear();
  }

  /* --------------------------------------------------------------------------
     8. Unified Jump & Mode Switching
     -------------------------------------------------------------------------- */
  function jumpToPage(pageNum, opts = {}) {
    if (!totalPages) return;
    const target = Math.max(1, Math.min(totalPages, pageNum));
    if (opts && opts.flashSearch) pendingFlashPage = target;
    if (viewMode === "slide") {
      showSlidePage(target).then(() => {
        if (opts && opts.flashSearch) flashSearchHitsOnPage(target);
      });
      return;
    }
    const card = scrollCards[target - 1];
    if (card && scrollBodyEl) {
      const bRect = scrollBodyEl.getBoundingClientRect();
      const cRect = card.getBoundingClientRect();
      const nextTop = Math.max(0, scrollBodyEl.scrollTop + (cRect.top - bRect.top) - 10);
      try {
        scrollBodyEl.scrollTo({ top: nextTop, behavior: "smooth" });
      } catch (e) {
        scrollBodyEl.scrollTop = nextTop;
      }
      updatePageUI(target);
      if (opts && opts.flashSearch) {
        if (!scrollRenderedZoom.has(target)) {
          renderScrollPage(target, card, renderSession, scrollZoom);
        }
        setTimeout(() => flashSearchHitsOnPage(target), 120);
      }
    }
  }

  function switchViewMode(nextMode) {
    if (nextMode === viewMode || !curDoc) return;
    // Free GPU canvases from outgoing mode cleanly
    if (viewMode === "scroll") {
      if (scrollPageIO) { scrollPageIO.disconnect(); scrollPageIO = null; }
      releaseCanvasesIn(scrollStackEl);
      scrollStackEl.innerHTML = "";
      scrollCards = [];
      scrollRenderedZoom.clear();
    } else {
      clearSlidePreloads();
      releaseCanvasesIn(slideCardEl);
      const rc = slideCardEl?.querySelector(".pdf-render-canvas");
      if (rc) rc.remove();
    }

    viewMode = nextMode;
    getPrefs().pdfViewMode = viewMode;
    savePrefs();
    syncModeUI();

    if (viewMode === "slide") {
      showSlidePage(curPage);
    } else {
      mountScrollMode(curPage);
    }
    toast(viewMode === "slide" ? "Slide Focus Mode (Swipe & Pinch)" : "Continuous Scroll Mode");
  }

  /* --------------------------------------------------------------------------
     9. All Slides Thumbnail Grid & Non-Blocking Full-Text PDF Search Drawer
     -------------------------------------------------------------------------- */
  function setDrawerOpen(open) {
    drawerOpen = !!open;
    const stageEl = overlay.querySelector(".pdf-viewer-stage");
    if (stageEl) stageEl.classList.toggle("is-drawer-open", drawerOpen);
    if (slidesDrawer) {
      slidesDrawer.classList.toggle("is-open", drawerOpen);
      slidesDrawer.setAttribute("aria-hidden", drawerOpen ? "false" : "true");
    }
    if (slidesDrawerBtn) {
      slidesDrawerBtn.setAttribute("aria-pressed", drawerOpen ? "true" : "false");
      slidesDrawerBtn.classList.toggle("pdf-ctrl-active", drawerOpen);
    }
    if (drawerOpen && curDoc) {
      renderColorPopover(null);
      renderSlidesDrawer();
      ensurePdfTextIndex(curUrl, curDoc);
      setTimeout(() => slideSearchInput?.focus(), 60);
    }
  }

  function ensurePdfTextIndex(url, doc) {
    if (!url || !doc) return Promise.resolve([]);
    if (pdfTextCache.has(url)) return Promise.resolve(pdfTextCache.get(url));
    if (pdfTextPromises.has(url)) return pdfTextPromises.get(url);

    const p = (async () => {
      const entries = [];
      const total = doc.numPages;
      for (let i = 1; i <= total; i++) {
        if (!isOpenFlag || curUrl !== url) break;
        try {
          const page = await doc.getPage(i);
          const tc = await page.getTextContent();
          const raw = (tc.items || []).map((it) => it.str || "").join(" ").replace(/\s+/g, " ").trim();
          entries.push({ page: i, raw, norm: normText(raw) });
        } catch (e) {
          entries.push({ page: i, raw: "", norm: "" });
        }
        if (i % 3 === 0) {
          if (drawerOpen && slideSearchInput && slideSearchInput.value.trim() && searchMetaEl && curUrl === url) {
            searchMetaEl.textContent = `Indexing slides ${i} / ${total}…`;
          }
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      if (entries.length === total) {
        if (pdfTextCache.size >= 4) pdfTextCache.delete(pdfTextCache.keys().next().value);
        pdfTextCache.set(url, entries);
      }
      pdfTextPromises.delete(url);
      if (drawerOpen && isOpenFlag && curUrl === url && slideSearchInput && slideSearchInput.value.trim()) {
        renderSlidesDrawer();
      }
      return entries;
    })();
    pdfTextPromises.set(url, p);
    return p;
  }

  function getSnippet(rawText, query) {
    const q = normText(query).split(" ").filter(Boolean)[0] || "";
    if (!rawText || !q) return rawText.slice(0, 96);
    const { norm, map } = buildNormMap(rawText);
    const idx = norm.indexOf(q);
    if (idx === -1) return rawText.slice(0, 96);
    const origStart = map[idx] || 0;
    const start = Math.max(0, origStart - 34);
    const end = Math.min(rawText.length, origStart + q.length + 56);
    return (start > 0 ? "…" : "") + rawText.slice(start, end).trim() + (end < rawText.length ? "…" : "");
  }

  function renderSlidesDrawer() {
    if (!slidesGridEl || !curDoc || !curUrl) return;
    if (thumbIO) { thumbIO.disconnect(); thumbIO = null; }
    const rawQuery = (slideSearchInput ? slideSearchInput.value : "").trim();
    activeSearchQuery = rawQuery;
    refreshInSlideSearchHighlights();
    const normQuery = normText(rawQuery);
    const terms = normQuery ? normQuery.split(" ").filter(Boolean) : [];
    const docUrl = curUrl;
    const docRef = curDoc;
    const aMap = getAnnotMap(docUrl);
    const bmSet = getBookmarksSet(docUrl);

    let list = [];
    if (terms.length > 0) {
      const textArr = pdfTextCache.get(docUrl);
      if (!textArr) {
        if (searchMetaEl) searchMetaEl.textContent = "Indexing slide text…";
        if (searchNavWrap) searchNavWrap.classList.add("hidden");
        ensurePdfTextIndex(docUrl, docRef).then(() => {
          if (drawerOpen && isOpenFlag && curUrl === docUrl) renderSlidesDrawer();
        });
        slidesGridEl.replaceChildren();
        return;
      }
      list = textArr
        .filter((en) => terms.every((t) => en.norm.includes(t)))
        .map((en) => ({ page: en.page, snippet: getSnippet(en.raw, rawQuery) }));
    } else {
      for (let p = 1; p <= totalPages; p++) list.push({ page: p, snippet: "" });
    }

    if (drawerFilter === "starred") list = list.filter((it) => bmSet.has(it.page));
    else if (drawerFilter === "annotated") list = list.filter((it) => (aMap.get(it.page) || []).length > 0);

    searchMatchPages = terms.length > 0 ? list.map((x) => x.page) : [];
    if (searchMatchIdx >= searchMatchPages.length) searchMatchIdx = 0;
    if (searchNavWrap) {
      searchNavWrap.classList.toggle("hidden", searchMatchPages.length < 2);
      searchNavWrap.classList.toggle("inline-flex", searchMatchPages.length >= 2);
    }

    if (searchMetaEl) {
      if (terms.length > 0) {
        searchMetaEl.textContent = list.length
          ? `${list.length} ${list.length === 1 ? "slide matches" : "slides match"}`
          : "No matching text in slides";
      } else if (drawerFilter === "starred") {
        searchMetaEl.textContent = `Starred slides (${list.length})`;
      } else if (drawerFilter === "annotated") {
        searchMetaEl.textContent = `Annotated slides (${list.length})`;
      } else {
        searchMetaEl.textContent = `All slides (${totalPages})`;
      }
    }

    slidesGridEl.replaceChildren();
    if (!list.length) {
      const empty = document.createElement("div");
      empty.className = "col-span-full py-10 text-center text-xs text-slate-400";
      empty.textContent = terms.length
        ? `No slides contain “${rawQuery}”.`
        : drawerFilter === "starred"
          ? "No starred slides yet. Tap ★ to bookmark key slides."
          : "No drawings on slides yet.";
      slidesGridEl.appendChild(empty);
      return;
    }

    const thumbCacheKey = `${docUrl}::rot${pageRotation}`;
    if (!pdfThumbCache.has(thumbCacheKey)) {
      const maxThumbs = getMemProfile().maxThumbDocs;
      while (pdfThumbCache.size >= maxThumbs) {
        const oldKey = pdfThumbCache.keys().next().value;
        freeThumbMap(pdfThumbCache.get(oldKey));
        pdfThumbCache.delete(oldKey);
      }
      pdfThumbCache.set(thumbCacheKey, new Map());
    }
    const thumbMap = pdfThumbCache.get(thumbCacheKey);
    const frag = document.createDocumentFragment();

    list.forEach(({ page, snippet }) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pdf-thumb-card" + (page === curPage ? " is-current" : "") + (snippet ? " has-snippet" : "");
      btn.dataset.thumbPage = String(page);

      const box = document.createElement("div");
      box.className = "pdf-thumb-canvas-wrap";
      const cachedCanvas = thumbMap.get(page);
      if (cachedCanvas) box.appendChild(cachedCanvas);
      else {
        const ph = document.createElement("span");
        ph.className = "text-[11px] font-bold text-slate-500 tabular-nums";
        ph.textContent = String(page);
        box.appendChild(ph);
      }

      const label = document.createElement("div");
      label.className = "pdf-thumb-meta";
      const row = document.createElement("div");
      row.className = "flex items-center justify-between gap-1";
      const numSpan = document.createElement("span");
      numSpan.className = "tabular-nums text-[11px] font-bold text-amber-300";
      numSpan.textContent = `Slide ${page}`;
      row.appendChild(numSpan);
      const icons = document.createElement("span");
      icons.className = "inline-flex items-center gap-1";
      if (bmSet.has(page)) {
        const st = document.createElement("span");
        st.className = "text-[11px] leading-none text-amber-400";
        st.textContent = "★";
        st.title = "Bookmarked slide";
        icons.appendChild(st);
      }
      if ((aMap.get(page) || []).length > 0) {
        const dot = document.createElement("span");
        dot.className = "h-2 w-2 rounded-full bg-emerald-400";
        dot.title = "Annotated slide";
        icons.appendChild(dot);
      }
      if (icons.childNodes.length) row.appendChild(icons);
      label.appendChild(row);

      if (snippet) {
        const snipEl = document.createElement("p");
        snipEl.className = "mt-1 line-clamp-2 text-[11px] leading-snug text-slate-300";
        highlightInto(snipEl, snippet, rawQuery);
        label.appendChild(snipEl);
      }

      btn.appendChild(box);
      btn.appendChild(label);
      btn.addEventListener("click", () => {
        setDrawerOpen(false);
        jumpToPage(page, { flashSearch: !!rawQuery });
      });
      frag.appendChild(btn);
    });
    slidesGridEl.appendChild(frag);

    thumbIO = new IntersectionObserver((entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const card = en.target;
        const pNum = Number(card.dataset.thumbPage);
        thumbIO.unobserve(card);
        if (thumbMap.has(pNum) || !isOpenFlag || curUrl !== docUrl) continue;
        (async () => {
          try {
            const pg = await docRef.getPage(pNum);
            if (!isOpenFlag || curUrl !== docUrl) return;
            const rotAtRender = pageRotation;
            const base = pg.getViewport({ scale: 1, rotation: rotAtRender });
            const sc = Math.min(180 / Math.max(1, base.width), 180 / Math.max(1, base.height), 0.34);
            const vp = pg.getViewport({ scale: sc, rotation: rotAtRender });
            const c = document.createElement("canvas");
            c.width = Math.max(1, Math.floor(vp.width));
            c.height = Math.max(1, Math.floor(vp.height));
            const ctx = c.getContext("2d", { alpha: false });
            await pg.render({ canvasContext: ctx, viewport: vp }).promise;
            if (!isOpenFlag || curUrl !== docUrl || rotAtRender !== pageRotation) return;
            thumbMap.set(pNum, c);
            const wrap = card.querySelector(".pdf-thumb-canvas-wrap");
            if (wrap) wrap.replaceChildren(c);
          } catch (e) {}
        })();
      }
    }, { root: slidesGridEl, rootMargin: "140px 0px", threshold: 0.01 });

    slidesGridEl.querySelectorAll(".pdf-thumb-card").forEach((card) => {
      if (!thumbMap.has(Number(card.dataset.thumbPage))) thumbIO.observe(card);
    });
  }

  /* --------------------------------------------------------------------------
     10. Gestures: 120fps Viewport-Clipped Pinch (Scroll) + GPU Camera (Slide)
     -------------------------------------------------------------------------- */
  // Block Safari native gesture zoom inside studio
  ["gesturestart", "gesturechange", "gestureend"].forEach((evName) => {
    overlay.addEventListener(evName, (e) => { e.preventDefault(); }, { passive: false });
  });

  // Global 2-finger guard during annotation: instantly yields canvas to stage Pinch + Pan and restores on lift
  overlay.addEventListener("touchstart", (e) => {
    if (isOpenFlag && activeTool !== "pan" && e.touches && e.touches.length >= 2) {
      overlay.classList.add("is-pinching");
    }
  }, { capture: true, passive: true });
  overlay.addEventListener("touchend", (e) => {
    if (isOpenFlag && !isPinching && (!e.touches || e.touches.length === 0)) {
      overlay.classList.remove("is-pinching");
    }
  }, { capture: true, passive: true });
  overlay.addEventListener("touchcancel", () => {
    if (isOpenFlag && !isPinching) overlay.classList.remove("is-pinching");
  }, { capture: true, passive: true });

  // SCROLL MODE (v19.36): Zero-Jitter 120fps GPU Pinch-to-Zoom (pure transform during gesture, single commit on release).
  // Zero layout reflow while pinching -> completely eliminates zoom shiver/shaking on iOS & Android.
  if (scrollBodyEl && scrollStackEl) {
    let pStartDist = 0;
    let pStartZoom = 1;
    let pTargetZoom = 1;
    let pStartMidX = 0;
    let pStartMidY = 0;
    let pLastMidX = 0;
    let pLastMidY = 0;
    let pOriginX = 0;
    let pOriginY = 0;
    let pEngaged = false;
    let pAnchor = null;
    let pRaf = 0;
    const getTouchDist = (a, b) => Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    const captureScrollAnchor = (clientX, clientY) => {
      const bRect = scrollBodyEl.getBoundingClientRect();
      let targetPage = curPage;
      for (let i = 0; i < scrollCards.length; i++) {
        const r = scrollCards[i].getBoundingClientRect();
        if (clientY >= r.top - 12 && clientY <= r.bottom + 12) { targetPage = i + 1; break; }
      }
      const card = scrollCards[Math.max(0, Math.min(scrollCards.length - 1, targetPage - 1))];
      if (!card) return null;
      const cRect = card.getBoundingClientRect();
      if (cRect.width < 10 || cRect.height < 10) return null;
      return {
        page: targetPage,
        relX: Math.max(0, Math.min(1, (clientX - cRect.left) / cRect.width)),
        relY: Math.max(0, Math.min(1, (clientY - cRect.top) / cRect.height)),
        viewX: clientX - bRect.left,
        viewY: clientY - bRect.top
      };
    };

    scrollBodyEl.addEventListener("touchstart", (e) => {
      if (!isOpenFlag || viewMode !== "scroll") return;
      // Self-heal stuck pinch state if OS/WebView interrupted a prior 2-finger gesture
      if (isPinching && (!e.touches || e.touches.length < 2)) finishScrollPinch();
      if (e.touches && e.touches.length === 2) {
        e.preventDefault();
        cancelAnimationFrame(scrollGlideRaf);
        cancelAnimationFrame(pRaf);
        clearTimeout(scrollSharpenTimer);
        pStartDist = Math.max(12, getTouchDist(e.touches[0], e.touches[1]));
        pStartZoom = scrollZoom;
        pTargetZoom = scrollZoom;
        pStartMidX = pLastMidX = (e.touches[0].clientX + e.touches[1].clientX) * 0.5;
        pStartMidY = pLastMidY = (e.touches[0].clientY + e.touches[1].clientY) * 0.5;
        const sRect = scrollStackEl.getBoundingClientRect();
        pOriginX = pStartMidX - sRect.left;
        pOriginY = pStartMidY - sRect.top;
        pEngaged = false;
        isPinching = true;
        pAnchor = captureScrollAnchor(pStartMidX, pStartMidY);
      }
    }, { passive: false });

    scrollBodyEl.addEventListener("touchmove", (e) => {
      if (!isOpenFlag || viewMode !== "scroll") return;
      if (e.touches && e.touches.length === 2 && isPinching && pStartDist > 0) {
        e.preventDefault();
        const dist = getTouchDist(e.touches[0], e.touches[1]);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) * 0.5;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) * 0.5;
        if (!pEngaged) {
          if (Math.abs(dist - pStartDist) < 10) return; // Deadzone prevents accidental micro-zoom
          pEngaged = true;
          pStartDist = dist;
          pStartMidX = midX;
          pStartMidY = midY;
          const sRect = scrollStackEl.getBoundingClientRect();
          pOriginX = midX - sRect.left;
          pOriginY = midY - sRect.top;
          scrollStackEl.style.willChange = "transform";
          scrollStackEl.style.transformOrigin = `${pOriginX.toFixed(1)}px ${pOriginY.toFixed(1)}px`;
        }
        pLastMidX = midX;
        pLastMidY = midY;
        pTargetZoom = Math.max(1.0, Math.min(4.0, pStartZoom * (dist / pStartDist)));
        if (!pRaf) {
          pRaf = requestAnimationFrame(() => {
            pRaf = 0;
            if (!isPinching || !pEngaged) return;
            const ratio = pTargetZoom / Math.max(0.01, pStartZoom);
            const dx = pLastMidX - pStartMidX;
            const dy = pLastMidY - pStartMidY;
            scrollStackEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${ratio.toFixed(4)})`;
            if (zoomPctEl) zoomPctEl.textContent = Math.round(pTargetZoom * 100) + "%";
          });
        }
      }
    }, { passive: false });

    const finishScrollPinch = () => {
      if (!isPinching) return;
      isPinching = false;
      cancelAnimationFrame(pRaf);
      pRaf = 0;
      const wasEngaged = pEngaged;
      pEngaged = false;
      pStartDist = 0;
      scrollStackEl.style.transform = "";
      scrollStackEl.style.transformOrigin = "";
      scrollStackEl.style.willChange = "";
      if (wasEngaged) {
        const bRect = scrollBodyEl.getBoundingClientRect();
        if (pAnchor) {
          pAnchor.viewX = pLastMidX - bRect.left;
          pAnchor.viewY = pLastMidY - bRect.top;
        }
        const finalZ = pTargetZoom <= 1.05 ? 1 : pTargetZoom;
        applyScrollZoom(finalZ, pAnchor, 90);
      }
      pAnchor = null;
    };
    scrollBodyEl.addEventListener("touchend", (e) => {
      if (!e.touches || e.touches.length < 2) finishScrollPinch();
    }, { passive: true });
    scrollBodyEl.addEventListener("touchcancel", finishScrollPinch, { passive: true });

    scrollBodyEl.addEventListener("wheel", (e) => {
      if (!isOpenFlag || viewMode !== "scroll" || (!e.ctrlKey && !e.metaKey)) return;
      e.preventDefault();
      const factor = Math.exp(-Math.max(-80, Math.min(80, e.deltaY)) * 0.006);
      const anc = captureScrollAnchor(e.clientX, e.clientY);
      applyScrollZoom(Math.max(1.0, Math.min(4.0, scrollZoom * factor)), anc, 140);
    }, { passive: false });
  }

  // SLIDE (DECK) MODE: 120fps GPU Camera Simultaneous Pinch + Two-Finger Pan + Swipe Flip + Double-Tap + Wheel
  if (slideStageEl) {
    let sPinchDist = 0;
    let sPinchScale = 1;
    let sLastMidX = 0;
    let sLastMidY = 0;
    let panActive = false;
    let panStartX = 0, panStartY = 0, panOrigX = 0, panOrigY = 0;
    let panVelX = 0, panVelY = 0, panLastX = 0, panLastY = 0, panLastT = 0, panInertiaRaf = 0;
    let swipeStartX = 0, swipeStartY = 0, swipeTime = 0;
    let sLastTap = 0, sLastX = 0, sLastY = 0;

    const tDist = (a, b) => Math.hypot(b.clientX - a.clientX, b.clientY - a.clientY);
    const stopPanInertia = () => { if (panInertiaRaf) { cancelAnimationFrame(panInertiaRaf); panInertiaRaf = 0; } };
    slidePanStop = () => { stopPanInertia(); isPinching = false; panActive = false; };
    const launchPanInertia = () => {
      stopPanInertia();
      if (Math.hypot(panVelX, panVelY) < 0.08 || camScale <= 1.02) return;
      let lastT = performance.now();
      const step = (now) => {
        if (!isOpenFlag || viewMode !== "slide" || panActive || isPinching) { panInertiaRaf = 0; return; }
        const dt = Math.min(32, now - lastT);
        lastT = now;
        camPanX += panVelX * dt;
        camPanY += panVelY * dt;
        const decay = Math.pow(0.92, dt / 16.67);
        panVelX *= decay;
        panVelY *= decay;
        applySlideCameraTransform(false);
        if (Math.hypot(panVelX, panVelY) > 0.03) panInertiaRaf = requestAnimationFrame(step);
        else panInertiaRaf = 0;
      };
      panInertiaRaf = requestAnimationFrame(step);
    };

    slideStageEl.addEventListener("touchstart", (e) => {
      if (!isOpenFlag || viewMode !== "slide" || !curDoc) return;
      stopPanInertia();
      if (e.touches.length >= 2) {
        e.preventDefault();
        panActive = false;
      } else if (e.touches.length === 1 && activeTool === "pan") {
        const t = e.touches[0];
        // Prevent iOS Safari / Telegram edge-swipe back from kicking the user out while flipping slides
        if (t.clientX < 28 || t.clientX > (window.innerWidth || 390) - 28) e.preventDefault();
        if (camScale > 1.02) {
          panActive = true;
          panStartX = panLastX = t.clientX; panStartY = panLastY = t.clientY;
          panOrigX = camPanX; panOrigY = camPanY;
          panVelX = panVelY = 0; panLastT = performance.now();
        } else {
          swipeStartX = t.clientX; swipeStartY = t.clientY; swipeTime = Date.now();
        }
      }
    }, { passive: false });

    slideStageEl.addEventListener("touchmove", (e) => {
      if (!isOpenFlag || viewMode !== "slide") return;
      if (e.touches.length >= 2) {
        e.preventDefault();
      } else if (panActive && e.touches.length === 1) {
        e.preventDefault();
        const now = performance.now();
        const dt = Math.max(4, now - panLastT);
        const tx = e.touches[0].clientX, ty = e.touches[0].clientY;
        panVelX = panVelX * 0.4 + ((tx - panLastX) / dt) * 0.6;
        panVelY = panVelY * 0.4 + ((ty - panLastY) / dt) * 0.6;
        panLastX = tx; panLastY = ty; panLastT = now;
        camPanX = panOrigX + (tx - panStartX);
        camPanY = panOrigY + (ty - panStartY);
        applySlideCameraTransform(false);
      }
    }, { passive: false });

    slideStageEl.addEventListener("touchend", (e) => {
      if (panActive && e.touches.length === 0) { panActive = false; launchPanInertia(); return; }
      if (activeTool === "pan" && camScale <= 1.02 && e.changedTouches && e.changedTouches.length === 1) {
        const t = e.changedTouches[0];
        const dx = t.clientX - swipeStartX;
        const dy = t.clientY - swipeStartY;
        if (swipeTime && Date.now() - swipeTime < 450 && Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          swipeTime = 0;
          if (dx < 0 && curPage < totalPages) showSlidePage(curPage + 1);
          else if (dx > 0 && curPage > 1) showSlidePage(curPage - 1);
          return;
        }
      }
    }, { passive: true });
    slideStageEl.addEventListener("touchcancel", () => {
      stopPanInertia();
      isPinching = false;
      panActive = false;
      swipeTime = 0;
    }, { passive: true });

    // Desktop drag-pan with momentum + double-click zoom + exponential wheel zoom in Slide Mode
    let mousePanning = false;
    slideStageEl.addEventListener("pointerdown", (e) => {
      if (viewMode !== "slide" || activeTool !== "pan" || e.pointerType !== "mouse" || e.button !== 0 || camScale <= 1.02) return;
      stopPanInertia();
      mousePanning = true;
      panStartX = panLastX = e.clientX; panStartY = panLastY = e.clientY;
      panOrigX = camPanX; panOrigY = camPanY;
      panVelX = panVelY = 0; panLastT = performance.now();
      try { slideStageEl.setPointerCapture?.(e.pointerId); } catch (err) {}
    });
    slideStageEl.addEventListener("pointermove", (e) => {
      if (!mousePanning) return;
      const now = performance.now();
      const dt = Math.max(4, now - panLastT);
      panVelX = panVelX * 0.4 + ((e.clientX - panLastX) / dt) * 0.6;
      panVelY = panVelY * 0.4 + ((e.clientY - panLastY) / dt) * 0.6;
      panLastX = e.clientX; panLastY = e.clientY; panLastT = now;
      camPanX = panOrigX + (e.clientX - panStartX);
      camPanY = panOrigY + (e.clientY - panStartY);
      applySlideCameraTransform(false);
    });
    slideStageEl.addEventListener("pointerup", (e) => {
      if (mousePanning) {
        mousePanning = false;
        try { slideStageEl.releasePointerCapture?.(e.pointerId); } catch (err) {}
        launchPanInertia();
      }
    });
    slideStageEl.addEventListener("pointercancel", () => { mousePanning = false; stopPanInertia(); });
    slideStageEl.addEventListener("dblclick", (e) => {
      if (viewMode !== "slide" || activeTool !== "pan") return;
      setSlideCameraZoom(camScale > 1.2 ? 1 : 2.2, e.clientX, e.clientY, true);
    });
    slideStageEl.addEventListener("wheel", (e) => {
      if (!isOpenFlag || viewMode !== "slide" || !curDoc) return;
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        const factor = Math.exp(-Math.max(-80, Math.min(80, e.deltaY)) * 0.008);
        setSlideCameraZoom(camScale * factor, e.clientX, e.clientY, false);
      }
    }, { passive: false });
  }

  /* --------------------------------------------------------------------------
     11. Responsive ResizeObserver (Auto-fits BOTH Scroll & Slide cleanly!)
     -------------------------------------------------------------------------- */
  const handleResize = () => {
    if (!isOpenFlag || !curDoc || isPinching) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!isOpenFlag || !curDoc || isPinching) return;
      if (viewMode === "slide") {
        computeSlideBaseSize();
        applySlideCameraTransform(false);
        slideRenderedKey = "";
        scheduleSlideSharpen(60);
      } else if (scrollCards.length) {
        // Only refit if container WIDTH actually changed (ignores mobile browser address-bar height jitters!)
        const w = getSafeScrollWidth();
        if (Math.abs(w - lastScrollBodyW) > 24) {
          const nextFit = computeScrollFitScale(w);
          lastScrollBodyW = w;
          scrollFitScale = nextFit;
          scrollRenderedZoom.clear();
          applyScrollZoom(scrollZoom);
        }
      }
    }, 120);
  };
  window.addEventListener("resize", handleResize, { passive: true });
  if ("ResizeObserver" in window) {
    new ResizeObserver(handleResize).observe(overlay);
  }

  /* --------------------------------------------------------------------------
     12. Open / Instant Close (<5ms) Lifecycle
     -------------------------------------------------------------------------- */
  async function open(url, title, initialPage = null) {
    if (!url) return;
    const session = ++renderSession;
    curUrl = url;
    const safeName = url.split("/").pop().split("?")[0] || "lecture.pdf";
    curTitle = title || safeName;
    activeTool = "pan";
    lastAnnotPage = 1;
    viewMode = getPrefs().pdfViewMode === "slide" ? "slide" : "scroll";

    renderColorPopover(null);
    setDrawerOpen(false);
    if (slideSearchInput) slideSearchInput.value = "";
    if (titleEl) titleEl.textContent = curTitle;
    if (titleDesktopEl) titleDesktopEl.textContent = curTitle;

    // Instant 0ms Full-Screen Overlay Open (ZERO <dialog> glitches!)
    const wasOpen = isOpenFlag;
    isOpenFlag = true;
    overlay.hidden = false;
    overlay.classList.add("is-open");
    document.documentElement.classList.add("pdf-studio-open");
    syncDarkModeUI();
    syncAnnotModeUI();
    syncModeUI();
    if (!wasOpen) bridge().onToggle?.(true);

    if (loaderEl) loaderEl.classList.remove("is-hidden");
    if (pageCounterBtn) pageCounterBtn.textContent = "…";

    const annotReady = docAnnotCache.has(url)
      ? Promise.resolve(docAnnotCache.get(url))
      : loadDocAnnotations(url).then((m) => { docAnnotCache.set(url, m); return m; });

    try {
      if (activeFetchCtrl) { try { activeFetchCtrl.abort(); } catch (e) {} activeFetchCtrl = null; }
      let doc = pdfDocCache.get(url);
      if (!doc) {
        const [pdfjs] = await Promise.all([loadPdfJs(), annotReady]);
        if (!isOpenFlag || session !== renderSession) return;
        const absPdfUrl = new URL(url, document.baseURI).href;
        let cachedBuf = null;
        if (typeof caches !== "undefined" && location.protocol.startsWith("http")) {
          try {
            const pdfCache = await caches.open("mnu-pdfs-v7");
            const hit = await pdfCache.match(absPdfUrl);
            if (hit && hit.ok) cachedBuf = await hit.arrayBuffer();
          } catch (e) {}
        }
        if (!isOpenFlag || session !== renderSession) return;
        if (cachedBuf && cachedBuf.byteLength > 100) {
          // Instant <15ms local open from silent pre-cache (ZERO network latency!)
          doc = await pdfjs.getDocument({ data: new Uint8Array(cachedBuf), isEvalSupported: false, useWasm: true }).promise;
        } else if (location.protocol.startsWith("http")) {
          const loadingTask = pdfjs.getDocument({
            url: absPdfUrl,
            rangeChunkSize: 65536,
            disableRange: false,
            disableStream: false,
            disableAutoFetch: false,
            isEvalSupported: false,
            useWasm: true
          });
          doc = await loadingTask.promise;
          // Quietly store full PDF into mnu-pdfs-v7 for 0ms repeat & offline opens
          setTimeout(() => {
            if (typeof caches === "undefined") return;
            fetch(absPdfUrl, { priority: "low" }).then((r) => {
              if (r && r.status === 200) caches.open("mnu-pdfs-v7").then((c) => c.put(absPdfUrl, r)).catch(() => {});
            }).catch(() => {});
          }, 1200);
        } else {
          activeFetchCtrl = typeof AbortController !== "undefined" ? new AbortController() : null;
          const fetchOpts = activeFetchCtrl ? { signal: activeFetchCtrl.signal } : undefined;
          const res = await fetch(url, fetchOpts);
          if (!isOpenFlag || session !== renderSession) return;
          if (!res.ok) throw new Error("HTTP " + res.status);
          const buf = await res.arrayBuffer();
          activeFetchCtrl = null;
          if (!isOpenFlag || session !== renderSession) return;
          doc = await pdfjs.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, useWasm: true }).promise;
        }
        if (!isOpenFlag || session !== renderSession) { try { doc.destroy(); } catch (e) {} return; }
        const maxDocs = getMemProfile().maxDocs;
        while (pdfDocCache.size >= maxDocs) {
          const fk = pdfDocCache.keys().next().value;
          const old = pdfDocCache.get(fk);
          pdfDocCache.delete(fk);
          evictThumbEntriesForUrl(fk);
          if (old && old !== doc) try { old.destroy(); } catch (e) {}
        }
        pdfDocCache.set(url, doc);
      } else {
        await annotReady;
      }
      if (!isOpenFlag || session !== renderSession) return;

      curDoc = doc;
      totalPages = doc.numPages;
      pageRotation = 0;
      drawerFilter = "all";
      activeSearchQuery = "";
      searchMatchPages = [];
      overlay.querySelectorAll(".pdf-filter-pill").forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-drawer-filter") === "all"));
      const firstPage = await doc.getPage(1);
      if (!isOpenFlag || session !== renderSession) return;
      const vp1 = firstPage.getViewport({ scale: 1, rotation: pageRotation });
      basePageW = vp1.width;
      basePageH = vp1.height;

      const saved = docLastState.get(url);
      const persistedPage = getSavedLastPage(url);
      const explicitPage = typeof initialPage === "number" && initialPage >= 1 ? Math.min(totalPages, Math.floor(initialPage)) : null;
      const startPage = explicitPage || (saved ? Math.max(1, Math.min(totalPages, saved.page || 1)) : (persistedPage ? Math.min(totalPages, persistedPage) : 1));
      scrollZoom = saved && saved.scrollZoom && Math.abs(saved.scrollZoom - 1) >= 0.02 ? saved.scrollZoom : 1;
      syncModeUI();

      if (viewMode === "slide") {
        await showSlidePage(startPage);
      } else {
        await mountScrollMode(startPage, !explicitPage && saved && saved.scrollTop > 0 ? { top: saved.scrollTop, left: saved.scrollLeft } : null);
      }
    } catch (err) {
      if (!isOpenFlag || session !== renderSession) return;
      if (loaderEl) loaderEl.classList.add("is-hidden");
      if (scrollClipEl) scrollClipEl.classList.remove("hidden");
      if (slideStageEl) slideStageEl.classList.add("hidden");
      scrollStackEl.innerHTML = `
        <div class="surface-obsidian my-8 max-w-md rounded-2xl p-6 text-center">
          <p class="text-sm font-bold text-white">Unable to preview PDF inline</p>
          <p class="mt-1.5 text-xs text-slate-400">You may be offline before this lecture PDF was cached, or your browser restricted canvas rendering.</p>
          <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
            <button id="pdfRetryBtn" type="button" class="gold-btn rounded-xl px-4 py-2 text-xs font-bold">Retry</button>
            <button id="pdfOpenNativeBtn" type="button" class="rounded-xl border border-amber-400/35 bg-amber-400/12 px-4 py-2 text-xs font-bold text-amber-200 hover:bg-amber-400/20">Open Native PDF</button>
            <button id="pdfFallbackDlBtn" type="button" class="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10">Download PDF</button>
          </div>
        </div>
      `;
      document.getElementById("pdfRetryBtn")?.addEventListener("click", () => open(curUrl, curTitle));
      document.getElementById("pdfOpenNativeBtn")?.addEventListener("click", () => {
        try { window.open(curUrl, "_blank", "noopener,noreferrer"); } catch (e) { window.location.href = curUrl; }
      });
      document.getElementById("pdfFallbackDlBtn")?.addEventListener("click", () => downloadPdf(curUrl, safeName));
    }
  }

  // 3-Stage Layered Back / Escape: (1) Popover/Drawer -> (2) Active Drawing Tool -> Read/Pan -> (3) Exit PDF Studio
  function handleBack() {
    if (!isOpenFlag) return false;
    if (popoverFor) {
      renderColorPopover(null);
      return true;
    }
    if (drawerOpen) {
      setDrawerOpen(false);
      return true;
    }
    if (activeTool !== "pan") {
      activeTool = "pan";
      syncAnnotModeUI();
      toast("Read & Pan mode");
      return true;
    }
    return false;
  }

  function close(fromPopstate = false) {
    if (!isOpenFlag) return;
    // 1) Microsecond-0 abort & instant visual hide (< 3ms!)
    isOpenFlag = false;
    renderSession += 1;
    if (activeFetchCtrl) { try { activeFetchCtrl.abort(); } catch (e) {} activeFetchCtrl = null; }
    clearTimeout(scrollSharpenTimer);
    clearTimeout(scrollSettleTimer);
    clearTimeout(slideSharpenTimer);
    clearTimeout(resizeTimer);
    scrollRenderQueue.clear();
    scrollActiveRenders = 0;
    cancelAnimationFrame(scrollGlideRaf);
    cancelAnimationFrame(scrollPageRaf);
    scrollPageRaf = 0;
    slidePanStop();
    cancelAllLaserRafs();
    cancelActiveRenderTasks();

    if (curUrl) {
      docLastState.set(curUrl, {
        page: curPage,
        scrollZoom,
        scrollTop: viewMode === "scroll" && scrollBodyEl ? scrollBodyEl.scrollTop : 0,
        scrollLeft: viewMode === "scroll" && scrollBodyEl ? scrollBodyEl.scrollLeft : 0
      });
    }

    if (document.fullscreenElement === overlay && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
    overlay.classList.remove("is-open", "is-pinching");
    overlay.hidden = true;
    document.documentElement.classList.remove("pdf-studio-open");
    renderColorPopover(null);
    setDrawerOpen(false);
    isPinching = false;
    suppressScrollSync = false;

    if (scrollPageIO) { scrollPageIO.disconnect(); scrollPageIO = null; }
    if (thumbIO) { thumbIO.disconnect(); thumbIO = null; }
    scrollInFlight.clear();
    scrollRenderedZoom.clear();
    curDoc = null;

    if (!fromPopstate) bridge().onToggle?.(false);

    // 2) Defer heavy canvas & DOM memory teardown until AFTER the browser paints the closed state (< 4ms back!)
    const closedSession = renderSession;
    requestAnimationFrame(() => {
      setTimeout(() => {
        if (isOpenFlag || renderSession !== closedSession) return;
        clearSlidePreloads();
        releaseCanvasesIn(scrollStackEl);
        if (scrollStackEl) scrollStackEl.innerHTML = "";
        scrollCards = [];
        releaseCanvasesIn(slideCardEl);
        const rc = slideCardEl?.querySelector(".pdf-render-canvas");
        if (rc) rc.remove();
        slideRenderedKey = "";
      }, 0);
    });
  }

  /* --------------------------------------------------------------------------
     13. UI Controls & Keyboard Shortcuts
     -------------------------------------------------------------------------- */
  document.querySelectorAll("#pdfAnnotDock [data-annot-tool]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const chosen = btn.getAttribute("data-annot-tool");
      if (chosen === "pen" || chosen === "highlighter") {
        const same = activeTool === chosen;
        activeTool = chosen;
        syncAnnotModeUI();
        if (same && popoverFor === chosen) renderColorPopover(null);
        else renderColorPopover(chosen);
      } else {
        activeTool = chosen;
        renderColorPopover(null);
        syncAnnotModeUI();
      }
    });
  });

  undoBtn?.addEventListener("click", performUndo);
  redoBtn?.addEventListener("click", performRedo);
  clearPageBtn?.addEventListener("click", performClearCurrentPage);
  slidesDrawerBtn?.addEventListener("click", () => setDrawerOpen(!drawerOpen));
  closeDrawerBtn?.addEventListener("click", () => setDrawerOpen(false));
  if (slideSearchInput) {
    let st = 0;
    slideSearchInput.addEventListener("input", () => {
      clearTimeout(st);
      st = setTimeout(renderSlidesDrawer, 75);
    });
  }

  modeToggleBtn?.addEventListener("click", () => switchViewMode(viewMode === "scroll" ? "slide" : "scroll"));
  prevPageBtn?.addEventListener("click", () => jumpToPage(curPage - 1));
  nextPageBtn?.addEventListener("click", () => jumpToPage(curPage + 1));
  slidePrevFloatBtn?.addEventListener("click", () => jumpToPage(curPage - 1));
  slideNextFloatBtn?.addEventListener("click", () => jumpToPage(curPage + 1));

  // Tap Page Counter to jump directly to a slide number!
  pageCounterBtn?.addEventListener("click", () => {
    if (!totalPages) return;
    setDrawerOpen(true);
  });

  if (scrubberInput) {
    scrubberInput.addEventListener("input", () => {
      const n = Number(scrubberInput.value);
      if (scrubberLabel && totalPages) scrubberLabel.textContent = `${n} / ${totalPages}`;
    });
    scrubberInput.addEventListener("change", () => {
      const n = Number(scrubberInput.value);
      if (n >= 1 && n <= totalPages) showSlidePage(n);
    });
  }

  zoomInBtn?.addEventListener("click", () => {
    if (!curDoc) return;
    if (viewMode === "slide") {
      const next = Math.min(5.0, +(Math.round((camScale + 0.25) * 4) / 4).toFixed(2));
      if (Math.abs(next - camScale) >= 0.01) setSlideCameraZoom(next, null, null, true);
    } else {
      const next = Math.min(5.0, +(Math.round((scrollZoom + 0.25) * 4) / 4).toFixed(2));
      if (Math.abs(next - scrollZoom) >= 0.01) glideScrollZoom(next);
    }
  });
  zoomOutBtn?.addEventListener("click", () => {
    if (!curDoc) return;
    if (viewMode === "slide") {
      const next = Math.max(0.75, +(Math.round((camScale - 0.25) * 4) / 4).toFixed(2));
      if (Math.abs(next - camScale) >= 0.01) setSlideCameraZoom(next, null, null, true);
    } else {
      const next = Math.max(0.5, +(Math.round((scrollZoom - 0.25) * 4) / 4).toFixed(2));
      if (Math.abs(next - scrollZoom) >= 0.01) glideScrollZoom(next);
    }
  });
  zoomResetBtn?.addEventListener("click", () => {
    if (!curDoc) return;
    if (viewMode === "slide") {
      if (Math.abs(camScale - 1) >= 0.01 || camPanX !== 0 || camPanY !== 0) {
        camScale = 1; camPanX = 0; camPanY = 0;
        applySlideCameraTransform(true);
        scheduleSlideSharpen(60);
      }
    } else {
      if (Math.abs(scrollZoom - 1) >= 0.01) glideScrollZoom(1);
    }
  });

  // 3-Way Reading Theme Cycle: Original → Eye-Care Dark → Warm Sepia
  invertBtn?.addEventListener("click", () => {
    const p = getPrefs();
    const cur = getPdfTheme();
    const next = cur === "normal" ? "dark" : cur === "dark" ? "sepia" : "normal";
    p.pdfTheme = next;
    p.pdfDarkMode = next === "dark";
    savePrefs();
    syncDarkModeUI();
    toast(next === "dark" ? "PDF Eye-Care Dark Mode" : next === "sepia" ? "PDF Warm Sepia Paper" : "PDF Original Colors");
  });

  // Star / Bookmark Current Slide
  bookmarkBtn?.addEventListener("click", () => {
    if (!curUrl || !totalPages) return;
    const set = getBookmarksSet(curUrl);
    if (set.has(curPage)) {
      set.delete(curPage);
      saveBookmarksSet(curUrl, set);
      syncBookmarkUI();
      toast(`Removed bookmark on Slide ${curPage}`);
    } else {
      set.add(curPage);
      saveBookmarksSet(curUrl, set);
      syncBookmarkUI();
      toast(`Bookmarked Slide ${curPage} ★`);
    }
    if (drawerOpen) renderSlidesDrawer();
  });

  // 90° Rotate Slides (Scroll & Slide Mode + Thumbnails + Canonical Annotations)
  rotateBtn?.addEventListener("click", async () => {
    if (!curDoc) return;
    pageRotation = (pageRotation + 90) % 360;
    try {
      const pg = await curDoc.getPage(curPage);
      const vp = pg.getViewport({ scale: 1, rotation: pageRotation });
      basePageW = vp.width;
      basePageH = vp.height;
    } catch (e) {}
    clearSlidePreloads();
    if (viewMode === "slide") {
      slideRenderedKey = "";
      showSlidePage(curPage, { preserveCamera: false });
    } else {
      mountScrollMode(curPage);
    }
    if (drawerOpen) renderSlidesDrawer();
    toast(`Rotated ${pageRotation}°`);
  });

  // True Fullscreen Focus Mode
  const toggleFullscreen = () => {
    try {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else if (overlay.requestFullscreen) overlay.requestFullscreen().catch(() => toast("Fullscreen not supported on this device"));
      else toast("Fullscreen not supported on this browser");
    } catch (e) {}
  };
  fullscreenBtn?.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", () => {
    const fs = document.fullscreenElement === overlay;
    if (fullscreenBtn) {
      fullscreenBtn.setAttribute("aria-pressed", fs ? "true" : "false");
      fullscreenBtn.classList.toggle("pdf-ctrl-active", fs);
    }
  });

  // Export Annotated Slide PNG
  snapBtn?.addEventListener("click", exportAnnotatedSlidePng);

  // Drawer Filter Pills (All / ★ Starred / ✎ Notes)
  overlay.querySelectorAll(".pdf-filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      drawerFilter = btn.getAttribute("data-drawer-filter") || "all";
      overlay.querySelectorAll(".pdf-filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderSlidesDrawer();
    });
  });

  // In-Slide Search Match Next / Prev Jumper (with Golden Light-Up Flash)
  const jumpSearchMatch = (delta) => {
    if (!searchMatchPages.length) return;
    searchMatchIdx = (searchMatchIdx + delta + searchMatchPages.length) % searchMatchPages.length;
    jumpToPage(searchMatchPages[searchMatchIdx], { flashSearch: true });
    toast(`Match ${searchMatchIdx + 1}/${searchMatchPages.length} — Slide ${searchMatchPages[searchMatchIdx]}`);
  };
  searchPrevBtn?.addEventListener("click", () => jumpSearchMatch(-1));
  searchNextBtn?.addEventListener("click", () => jumpSearchMatch(1));
  slideSearchInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && searchMatchPages.length) {
      e.preventDefault();
      jumpSearchMatch(e.shiftKey ? -1 : 1);
    }
  });
  downloadBtn?.addEventListener("click", () => {
    if (curUrl) downloadPdf(curUrl, curUrl.split("/").pop().split("?")[0]);
  });
  printBtn?.addEventListener("click", () => {
    if (curUrl) bridge().printPdfFile?.(curUrl, curTitle);
  });
  closeBtn?.addEventListener("click", () => close(false));
  // Click backdrop scrim outside shell on desktop to close cleanly
  overlay.addEventListener("click", (e) => {
    /* Prevent accidental exit on margin tap/pinch/scroll; close only via explicit Close button or Escape */
  });

  // Close color popover when touching stage
  scrollBodyEl?.addEventListener("pointerdown", () => renderColorPopover(null), { passive: true });
  slideStageEl?.addEventListener("pointerdown", () => renderColorPopover(null), { passive: true });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (!isOpenFlag) return;
    const inInput = e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "f") {
      e.preventDefault();
      setDrawerOpen(true);
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      if (!handleBack()) close(false);
      return;
    }
    if (inInput) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) performRedo();
      else performUndo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      performRedo();
      return;
    }
    const k = e.key.toLowerCase();
    if (k === "v") { activeTool = "pan"; renderColorPopover(null); syncAnnotModeUI(); }
    else if (k === "p") { activeTool = "pen"; syncAnnotModeUI(); }
    else if (k === "h") { activeTool = "highlighter"; syncAnnotModeUI(); }
    else if (k === "e") { activeTool = "eraser"; renderColorPopover(null); syncAnnotModeUI(); }
    else if (k === "l") { activeTool = "laser"; renderColorPopover(null); syncAnnotModeUI(); }
    else if (k === "b") { bookmarkBtn?.click(); }
    else if (k === "r") { rotateBtn?.click(); }
    else if (k === "f") { toggleFullscreen(); }
    else if (k === "m") { switchViewMode(viewMode === "scroll" ? "slide" : "scroll"); }
    else if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomInBtn?.click(); }
    else if (e.key === "-") { e.preventDefault(); zoomOutBtn?.click(); }
    else if (e.key === "0") { e.preventDefault(); zoomResetBtn?.click(); }
    else if (e.key === "PageDown" || (viewMode === "slide" && e.key === "ArrowRight")) { e.preventDefault(); jumpToPage(curPage + 1); }
    else if (e.key === "PageUp" || (viewMode === "slide" && e.key === "ArrowLeft")) { e.preventDefault(); jumpToPage(curPage - 1); }
  });

  // Public Studio API
  window.MNUPdfStudio = {
    open,
    close,
    handleBack,
    warm: warmPdfEngine,
    download: downloadPdf,
    isOpen: () => isOpenFlag,
    setMode: switchViewMode
  };
  window.__mnuOpenPdfViewer = open;
  window.__mnuDownloadPdf = downloadPdf;
  window.__mnuIsPdfOpen = () => isOpenFlag;
  window.__mnuClosePdf = close;
  window.__mnuPdfHandleBack = handleBack;
})();

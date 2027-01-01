/* ============================================================================
   MNU || 2nd Wave 2023 || Pharmacy Exam Platform — Core Engine (v19.6)
   Mansoura National University • Faculty of Pharmacy (Level 4)
   ============================================================================ */
(() => {
  "use strict";

  const APP_RELEASE = null;
  const APP_BUILD_ID = "2027-01-01-v20.36";
  const ASSET_VER = "192";
  const SUBJECT_ACCENTS = {
    "clinical-pharmacy-practice": "#f43f5e",
    "medical-microbiology": "#06b6d4",
    "pharmacology-3": "#8b5cf6",
    "medicinal-chemistry-1": "#6366f1",
    "phytotherapy": "#6366f1",
    "food-analysis": "#f59e0b",
    "advanced-drug-delivery": "#d946ef"
  };
  const getSubjectAccent = (subId) => SUBJECT_ACCENTS[subId] || "#d4af37";
  const syncSubjectAccent = () => {
    const rootEl = document.documentElement;
    const inSubjectScope = state && state.selectedSubjectId && (
      state.view === "subject" || state.view === "study" || state.view === "exam-setup" ||
      state.view === "quiz" || state.view === "results" || state.view === "givename"
    );
    const acc = inSubjectScope ? SUBJECT_ACCENTS[state.selectedSubjectId] : null;
    if (acc && acc !== "#d4af37") {
      rootEl.style.setProperty("--subject-accent", acc);
      rootEl.setAttribute("data-subject-accent", state.selectedSubjectId);
    } else {
      rootEl.style.removeProperty("--subject-accent");
      rootEl.removeAttribute("data-subject-accent");
    }
  };
  const STORAGE_KEY = "mnu_2nd_wave_exam_progress_v2";
  const PREFS_KEY = "mnu_study_prefs_v1";
  const THEME_KEY = "mnu_theme_pref_v4";
  const NOTIF_SEEN_KEY = "mnu_seen_release_v1";
  const SITE_URL = "https://mnu-exam-platform-2nd-wave-2023.pages.dev/";
  const OPTION_LETTERS = ["A", "B", "C", "D", "E", "F"];

  const vUrl = (path) => `${path}?v=${ASSET_VER}`;

  const MNU_LOGO_URI = vUrl("./assets/mnu-logo.webp");
  const headerLogoImg = document.getElementById("headerLogoImg");
  if (headerLogoImg) headerLogoImg.src = MNU_LOGO_URI;

  /* Forge UI × Uiverse Bespoke Multi-Tone Vector Icon System (Subject-Specific, Crisp 24x24, Zero Raster Bloat) */
  const UI_ICONS = {
    "clinical-pharmacy-practice": "<g fill=\"currentColor\"><path d=\"M240 160a32 32 0 1 1-32-32a32 32 0 0 1 32 32\" opacity=\".2\"/><path d=\"M220 160a12 12 0 1 1-12-12a12 12 0 0 1 12 12m-4.55 39.29A48.08 48.08 0 0 1 168 240h-24a48.05 48.05 0 0 1-48-48v-40.51A64 64 0 0 1 40 88V40a8 8 0 0 1 8-8h24a8 8 0 0 1 0 16H56v40a48 48 0 0 0 48.64 48c26.11-.34 47.36-22.25 47.36-48.83V48h-16a8 8 0 0 1 0-16h24a8 8 0 0 1 8 8v47.17c0 32.84-24.53 60.29-56 64.31V192a32 32 0 0 0 32 32h24a32.06 32.06 0 0 0 31.22-25a40 40 0 1 1 16.23.27ZM232 160a24 24 0 1 0-24 24a24 24 0 0 0 24-24\"/></g>",
    "medical-microbiology": "<g fill=\"currentColor\"><path d=\"M128 40a88 88 0 1 0 88 88a88 88 0 0 0-88-88m-20 88a20 20 0 1 1 20-20a20 20 0 0 1-20 20\" opacity=\".2\"/><path d=\"M136 108a28 28 0 1 0-28 28a28 28 0 0 0 28-28m-28 12a12 12 0 1 1 12-12a12 12 0 0 1-12 12m68-8a16 16 0 1 1-16 16a16 16 0 0 1 16-16m-32 64a16 16 0 1 1-16-16a16 16 0 0 1 16 16m96-56h-16.34a95.52 95.52 0 0 0-22.39-53.95l12.39-12.39a8 8 0 0 0-11.32-11.32L190 54.73a95.52 95.52 0 0 0-54-22.39V16a8 8 0 0 0-16 0v16.34a95.52 95.52 0 0 0-53.95 22.39L53.66 42.34a8 8 0 0 0-11.32 11.32l12.39 12.39a95.52 95.52 0 0 0-22.39 54H16a8 8 0 0 0 0 16h16.34A95.52 95.52 0 0 0 54.73 190l-12.39 12.34a8 8 0 0 0 11.32 11.32l12.39-12.39a95.52 95.52 0 0 0 54 22.39V240a8 8 0 0 0 16 0v-16.34A95.52 95.52 0 0 0 190 201.27l12.39 12.39a8 8 0 0 0 11.32-11.32L201.27 190a95.52 95.52 0 0 0 22.39-54H240a8 8 0 0 0 0-16m-112 88a80 80 0 1 1 80-80a80.09 80.09 0 0 1-80 80\"/></g>",
    "pharmacology-3": "<g fill=\"currentColor\"><path d=\"m160 160l-50.75 50.75a45.26 45.26 0 0 1-64 0a45.26 45.26 0 0 1 0-64L96 96Z\" opacity=\".2\"/><path d=\"M216.43 39.6a53.27 53.27 0 0 0-75.33 0L39.6 141.09a53.26 53.26 0 0 0 75.32 75.31l101.51-101.49a53.32 53.32 0 0 0 0-75.31M103.61 205.09a37.26 37.26 0 0 1-52.7-52.69L96 107.31L148.7 160Zm101.5-101.49L160 148.69L107.32 96l45.1-45.09a37.26 37.26 0 0 1 52.69 52.69m-15.43-21.26a8 8 0 0 1 0 11.32l-24 24a8 8 0 1 1-11.31-11.32l24-24a8 8 0 0 1 11.31 0\"/></g>",
    "medicinal-chemistry-1": "<g fill=\"currentColor\"><path d=\"M208 216H48a8 8 0 0 1-6.86-12.12l30.48-50.8c13.23-2.48 32-1.41 56.37 10.92c32.25 16.33 54.75 12.91 67.5 7.65l19.34 32.23A8 8 0 0 1 208 216\" opacity=\".2\"/><path d=\"M221.69 199.77L160 96.92V40h8a8 8 0 0 0 0-16H88a8 8 0 0 0 0 16h8v56.92L34.31 199.77A16 16 0 0 0 48 224h160a16 16 0 0 0 13.72-24.23Zm-110.83-96.52a7.93 7.93 0 0 0 1.14-4.11V40h32v59.14a7.93 7.93 0 0 0 1.14 4.11L183.36 167c-12 2.37-29.07 1.37-51.75-10.11c-15.91-8.05-31.05-12.32-45.22-12.81ZM48 208l28.54-47.58c14.25-1.73 30.31 1.85 47.82 10.72c19 9.61 35 12.88 48 12.88a69.9 69.9 0 0 0 19.55-2.7L208 208Z\"/></g>",
    "phytotherapy": "<g fill=\"currentColor\"><path d=\"M63.81 192.19c-47.89-79.81 16-159.62 151.64-151.64c7.98 135.68-71.83 199.53-151.64 151.64\" opacity=\".2\"/><path d=\"M223.45 40.07a8 8 0 0 0-7.52-7.52C139.8 28.08 78.82 51 52.82 94a87.1 87.1 0 0 0-12.76 49c.57 15.92 5.21 32 13.79 47.85l-19.51 19.5a8 8 0 0 0 11.32 11.32l19.5-19.51C81 210.73 97.09 215.37 113 215.94q1.67.06 3.33.06A86.93 86.93 0 0 0 162 203.18c43-26 65.93-86.97 61.45-163.11m-69.7 149.43c-22.75 13.78-49.68 14-76.71.77l88.63-88.62a8 8 0 0 0-11.32-11.32L65.73 179c-13.19-27-13-54 .77-76.71c22.09-36.47 74.6-56.44 141.31-54.06c2.39 66.66-17.59 119.18-54.06 141.27\"/></g>",
    "food-analysis": "<g fill=\"currentColor\"><path d=\"M136 32v104a8 8 0 0 1-8 8H80a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8\" opacity=\".2\"/><path d=\"M224 208h-20.06A88.05 88.05 0 0 0 144 64.37V32a16 16 0 0 0-16-16H80a16 16 0 0 0-16 16v104a16 16 0 0 0 16 16h48a16 16 0 0 0 16-16V80.46A72 72 0 0 1 181.25 208H32a8 8 0 0 0 0 16h192a8 8 0 0 0 0-16m-96-72H80V32h48zm-56 48a8 8 0 0 1 0-16h64a8 8 0 0 1 0 16Z\"/></g>",
    "advanced-drug-delivery": "<g fill=\"currentColor\"><path d=\"M210.26 210.26c-17.23 17.23-68-5.63-113.46-51.06S28.51 63 45.74 45.74s68 5.63 113.46 51.06s68.29 96.2 51.06 113.46\" opacity=\".2\"/><path d=\"M196.12 128c24.65-34.61 37.22-70.38 19.74-87.86S162.61 35.23 128 59.88C93.39 35.23 57.62 22.66 40.14 40.14S35.23 93.39 59.88 128c-24.65 34.61-37.22 70.38-19.74 87.86c5.63 5.63 13.15 8.14 21.91 8.14c18.48 0 42.48-11.17 66-27.88C151.47 212.83 175.47 224 194 224c8.76 0 16.29-2.52 21.91-8.14c17.43-17.48 4.86-53.25-19.79-87.86m8.43-76.55c7.64 7.64 2.48 32.4-18.52 63.28a300 300 0 0 0-21.19-23.57A300 300 0 0 0 141.27 70c30.88-21 55.64-26.2 63.28-18.55M176.29 128a289 289 0 0 1-22.76 25.53A289 289 0 0 1 128 176.29a289 289 0 0 1-25.53-22.76A289 289 0 0 1 79.71 128A298.6 298.6 0 0 1 128 79.71a289 289 0 0 1 25.53 22.76A289 289 0 0 1 176.29 128M51.45 51.45c2.2-2.21 5.83-3.35 10.62-3.35c11.82 0 30.69 6.9 52.65 21.9a304 304 0 0 0-23.56 21.16A300 300 0 0 0 70 114.73C49 83.85 43.81 59.09 51.45 51.45m0 153.1c-7.64-7.64-2.45-32.4 18.55-63.28a300 300 0 0 0 21.19 23.57A304 304 0 0 0 114.73 186c-30.88 21-55.64 26.2-63.28 18.55m153.1 0c-7.64 7.65-32.4 2.48-63.28-18.52a304 304 0 0 0 23.57-21.19A300 300 0 0 0 186 141.27c21 30.88 26.19 55.64 18.55 63.28M140 128a12 12 0 1 1-12-12a12 12 0 0 1 12 12\"/></g>",
    "schedule": "<g fill=\"currentColor\"><path d=\"M216 48v40H40V48a8 8 0 0 1 8-8h160a8 8 0 0 1 8 8\" opacity=\".2\"/><path d=\"M208 32h-24v-8a8 8 0 0 0-16 0v8H88v-8a8 8 0 0 0-16 0v8H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16M72 48v8a8 8 0 0 0 16 0v-8h80v8a8 8 0 0 0 16 0v-8h24v32H48V48Zm136 160H48V96h160z\"/></g>",
    "finalExam": "<g fill=\"currentColor\"><path d=\"M216 113.07v53.22a8 8 0 0 1-2 5.31c-11.3 12.59-38.9 36.4-86 36.4s-74.68-23.81-86-36.4a8 8 0 0 1-2-5.31v-53.22L128 160Z\" opacity=\".2\"/><path d=\"m251.76 88.94l-120-64a8 8 0 0 0-7.52 0l-120 64a8 8 0 0 0 0 14.12L32 117.87v48.42a15.9 15.9 0 0 0 4.06 10.65C49.16 191.53 78.51 216 128 216a130 130 0 0 0 48-8.76V240a8 8 0 0 0 16 0v-40.49a115.6 115.6 0 0 0 27.94-22.57a15.9 15.9 0 0 0 4.06-10.65v-48.42l27.76-14.81a8 8 0 0 0 0-14.12M128 200c-43.27 0-68.72-21.14-80-33.71V126.4l76.24 40.66a8 8 0 0 0 7.52 0L176 143.47v46.34c-12.6 5.88-28.48 10.19-48 10.19m80-33.75a97.8 97.8 0 0 1-16 14.25v-45.57l16-8.53Zm-20-47.31l-.22-.13l-56-29.87a8 8 0 0 0-7.52 14.12L171 128l-43 22.93L25 96l103-54.93L231 96Z\"/></g>",
    "doctorBank": "<g fill=\"currentColor\"><path d=\"M48 72h64v112H48Zm142.64-33.61a8 8 0 0 0-9.5-6.21l-46.81 10a8.07 8.07 0 0 0-6.15 9.57L139.79 107l62.46-13.42Z\" opacity=\".2\"/><path d=\"m231.65 194.55l-33.19-157.8a16 16 0 0 0-19-12.39l-46.81 10.06a16.08 16.08 0 0 0-12.3 19l33.19 157.8A16 16 0 0 0 169.16 224a16.3 16.3 0 0 0 3.38-.36l46.81-10.06a16.09 16.09 0 0 0 12.3-19.03M136 50.15v-.09l46.8-10l3.33 15.87L139.33 66Zm6.62 31.47l46.82-10.05l3.34 15.9L146 97.53Zm6.64 31.57l46.82-10.06l13.3 63.24l-46.82 10.06ZM216 197.94l-46.8 10l-3.33-15.87l46.8-10.07l3.33 15.85zM104 32H56a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h48a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16M56 48h48v16H56Zm0 32h48v96H56Zm48 128H56v-16h48z\"/></g>",
    "notes": "<g fill=\"currentColor\"><path d=\"M80 40v176H48a8 8 0 0 1-8-8V48a8 8 0 0 1 8-8Z\" opacity=\".2\"/><path d=\"M184 112a8 8 0 0 1-8 8h-64a8 8 0 0 1 0-16h64a8 8 0 0 1 8 8m-8 24h-64a8 8 0 0 0 0 16h64a8 8 0 0 0 0-16m48-88v160a16 16 0 0 1-16 16H48a16 16 0 0 1-16-16V48a16 16 0 0 1 16-16h160a16 16 0 0 1 16 16M48 208h24V48H48Zm160 0V48H88v160z\"/></g>",
    "mistakes": "<g fill=\"currentColor\"><path d=\"M176 128a48 48 0 1 1-48-48a48 48 0 0 1 48 48\" opacity=\".2\"/><path d=\"M221.87 83.16A104.1 104.1 0 1 1 195.67 49l22.67-22.68a8 8 0 0 1 11.32 11.32l-96 96a8 8 0 0 1-11.32-11.32l27.72-27.72a40 40 0 1 0 17.87 31.09a8 8 0 1 1 16-.9a56 56 0 1 1-22.38-41.65l22.75-22.75a87.88 87.88 0 1 0 23.13 29.67a8 8 0 0 1 14.44-6.9\"/></g>"
  };

  const UI_ICON_ACCENTS = {
    ...SUBJECT_ACCENTS,
    schedule: "#d4af37",
    finalExam: "#d4af37",
    doctorBank: "#3b82f6",
    mistakes: "#f43f5e"
  };

  function renderUiIconBadge(iconKey, size = "lg", accentOverride = null, extraCls = "") {
    const accent = accentOverride || UI_ICON_ACCENTS[iconKey] || "#d4af37";
    const paths = UI_ICONS[iconKey] || UI_ICONS["clinical-pharmacy-practice"];
    return `<div class="ui-icon-badge forge-icon-squircle ui-icon-${size}${extraCls ? ` ${extraCls}` : ""}" style="--icon-accent:${accent}" aria-hidden="true"><svg class="ui-icon-svg" viewBox="0 0 256 256" fill="none">${paths}</svg></div>`;
  }

  /* Crisp 14x14 Micro-UI Vector Icons (Replaces primitive Unicode arrows/checks/stars) */
  const IC = {
      "left": "<svg class=\"ui-micro-ic ui-ic-left\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M160 48v160l-80-80Z\" opacity=\".2\"/><path d=\"M163.06 40.61a8 8 0 0 0-8.72 1.73l-80 80a8 8 0 0 0 0 11.32l80 80A8 8 0 0 0 168 208V48a8 8 0 0 0-4.94-7.39M152 188.69L91.31 128L152 67.31Z\"/></g></svg>",
      "right": "<svg class=\"ui-micro-ic ui-ic-right\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"m176 128l-80 80V48Z\" opacity=\".2\"/><path d=\"m181.66 122.34l-80-80A8 8 0 0 0 88 48v160a8 8 0 0 0 13.66 5.66l80-80a8 8 0 0 0 0-11.32M104 188.69V67.31L164.69 128Z\"/></g></svg>",
      "check": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96\" opacity=\".2\"/><path d=\"M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88\"/></g></svg>",
      "x": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96\" opacity=\".2\"/><path d=\"M165.66 101.66L139.31 128l26.35 26.34a8 8 0 0 1-11.32 11.32L128 139.31l-26.34 26.35a8 8 0 0 1-11.32-11.32L116.69 128l-26.35-26.34a8 8 0 0 1 11.32-11.32L128 116.69l26.34-26.35a8 8 0 0 1 11.32 11.32M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88\"/></g></svg>",
      "starOn": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"m229.06 108.79l-48.7 42l14.88 62.79a8.4 8.4 0 0 1-12.52 9.17L128 189.09l-54.72 33.65a8.4 8.4 0 0 1-12.52-9.17l14.88-62.79l-48.7-42A8.46 8.46 0 0 1 31.73 94l63.91-5.2l24.62-59.6a8.36 8.36 0 0 1 15.48 0l24.62 59.6l63.91 5.2a8.46 8.46 0 0 1 4.79 14.79\" opacity=\".2\"/><path d=\"M239.18 97.26A16.38 16.38 0 0 0 224.92 86l-59-4.76l-22.78-55.09a16.36 16.36 0 0 0-30.27 0L90.11 81.23L31.08 86a16.46 16.46 0 0 0-9.37 28.86l45 38.83L53 211.75a16.38 16.38 0 0 0 24.5 17.82l50.5-31.08l50.53 31.08A16.4 16.4 0 0 0 203 211.75l-13.76-58.07l45-38.83a16.43 16.43 0 0 0 4.94-17.59m-15.34 5.47l-48.7 42a8 8 0 0 0-2.56 7.91l14.88 62.8a.37.37 0 0 1-.17.48c-.18.14-.23.11-.38 0l-54.72-33.65a8 8 0 0 0-8.38 0l-54.72 33.67c-.15.09-.19.12-.38 0a.37.37 0 0 1-.17-.48l14.88-62.8a8 8 0 0 0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16a8 8 0 0 0 6.72-4.94l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153 91.86a8 8 0 0 0 6.75 4.92l63.92 5.16c.15 0 .24 0 .33.29s0 .4-.16.5\"/></g></svg>",
      "starOff": "<svg class=\"ui-micro-ic opacity-45\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"m229.06 108.79l-48.7 42l14.88 62.79a8.4 8.4 0 0 1-12.52 9.17L128 189.09l-54.72 33.65a8.4 8.4 0 0 1-12.52-9.17l14.88-62.79l-48.7-42A8.46 8.46 0 0 1 31.73 94l63.91-5.2l24.62-59.6a8.36 8.36 0 0 1 15.48 0l24.62 59.6l63.91 5.2a8.46 8.46 0 0 1 4.79 14.79\" opacity=\".2\"/><path d=\"M239.18 97.26A16.38 16.38 0 0 0 224.92 86l-59-4.76l-22.78-55.09a16.36 16.36 0 0 0-30.27 0L90.11 81.23L31.08 86a16.46 16.46 0 0 0-9.37 28.86l45 38.83L53 211.75a16.38 16.38 0 0 0 24.5 17.82l50.5-31.08l50.53 31.08A16.4 16.4 0 0 0 203 211.75l-13.76-58.07l45-38.83a16.43 16.43 0 0 0 4.94-17.59m-15.34 5.47l-48.7 42a8 8 0 0 0-2.56 7.91l14.88 62.8a.37.37 0 0 1-.17.48c-.18.14-.23.11-.38 0l-54.72-33.65a8 8 0 0 0-8.38 0l-54.72 33.67c-.15.09-.19.12-.38 0a.37.37 0 0 1-.17-.48l14.88-62.8a8 8 0 0 0-2.56-7.91l-48.7-42c-.12-.1-.23-.19-.13-.5s.18-.27.33-.29l63.92-5.16a8 8 0 0 0 6.72-4.94l24.62-59.61c.08-.17.11-.25.35-.25s.27.08.35.25L153 91.86a8 8 0 0 0 6.75 4.92l63.92 5.16c.15 0 .24 0 .33.29s0 .4-.16.5\"/></g></svg>",
      "skip": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 256 256\" fill=\"none\" aria-hidden=\"true\"><g fill=\"currentColor\"><path d=\"M128 32a96 96 0 1 0 96 96a96 96 0 0 0-96-96M80 164V92l48 36Zm64 0V92l48 36Z\" opacity=\".2\"/><path d=\"M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m68.8-94.4l-48-36A8 8 0 0 0 136 92v72a8 8 0 0 0 12.8 6.4l48-36a8 8 0 0 0 0-12.8M152 148v-40l26.67 20Zm-19.2-26.4l-48-36A8 8 0 0 0 72 92v72a8 8 0 0 0 12.8 6.4l48-36a8 8 0 0 0 0-12.8M88 148v-40l26.67 20Z\"/></g></svg>"
  };

  const STUDIO_ASSETS = {
    schedule: "schedule",
    finalExam: "finalExam",
    doctorBank: "doctorBank",
    mistakes: "mistakes"
  };

  const SUBJECTS = [
    {
      id: "advanced-drug-delivery",
      name: "Advanced Drug Delivery System",
      description: "Controlled release, targeted nanocarriers, liposomes, transdermal systems, and novel pharmaceutical delivery technologies.",
      icon: "advanced-drug-delivery",
      examCount: 0,
      questionCount: 0,
      lectureIds: [],
      specialKeys: {},
      dataFile: null,
      loaded: true,
      lectures: [],
      doctorBank: null,
      finalExam: null
    },
    {
      id: "clinical-pharmacy-practice",
      name: "Clinical Pharmacy Practice",
      description: "Patient-centered pharmacotherapy, clinical case evaluation, drug therapy monitoring, and evidence-based interventions.",
      icon: "clinical-pharmacy-practice",
      examCount: 11,
      questionCount: 494,
      lectureIds: [
        "clin-lec-1", "clin-lec-2", "clin-lec-3", "clin-lec-4", "clin-lec-5",
        "clin-lec-6", "clin-lec-7", "clin-lec-8", "clin-lec-9", "clin-lec-10", "clin-lec-11"
      ],
      specialKeys: {
        "doctor-bank-clinical-pharmacy-practice": { kind: "doctor", label: "Doctor Bank" }
      },
      dataFile: "data/clinical-pharmacy-practice.js",
      loaded: false,
      lectures: [],
      doctorBank: null,
      finalExam: null
    },
    {
      id: "food-analysis",
      name: "Food Analysis",
      description: "Analytical techniques for food composition, safety testing, adulteration detection, and nutritional quality control.",
      icon: "food-analysis",
      examCount: 0,
      questionCount: 0,
      lectureIds: [],
      specialKeys: {},
      dataFile: null,
      loaded: true,
      lectures: [],
      doctorBank: null,
      finalExam: null
    },
    {
      id: "medical-microbiology",
      name: "Medical Microbiology",
      description: "Pathogenesis, bacterial virulence factors, infectious diseases, Gram-negative & Gram-positive pathogens, fungi, and immunology.",
      icon: "medical-microbiology",
      examCount: 11,
      questionCount: 762,
      lectureIds: [
        "micro-lec-1", "micro-lec-2", "micro-lec-3", "micro-lec-4", "micro-lec-5",
        "micro-lec-6", "micro-lec-7", "micro-lec-8", "micro-lec-9", "micro-lec-10", "micro-lec-11"
      ],
      specialKeys: {
        "final-exam-medical-microbiology": { kind: "final", label: "Final Exam" },
        "doctor-bank-medical-microbiology": { kind: "doctor", label: "Doctor Bank" }
      },
      dataFile: "data/medical-microbiology.js",
      loaded: false,
      lectures: [],
      doctorBank: null,
      finalExam: null
    },
    {
      id: "medicinal-chemistry-1",
      name: "Medicinal Chemistry 1",
      description: "Structure-activity relationships (SAR), drug design principles, physicochemical properties, and receptor-ligand interactions.",
      icon: "medicinal-chemistry-1",
      examCount: 0,
      questionCount: 0,
      lectureIds: [],
      specialKeys: {},
      dataFile: null,
      loaded: true,
      lectures: [],
      doctorBank: null,
      finalExam: null
    },
    {
      id: "pharmacology-3",
      name: "Pharmacology 3",
      description: "Diabetes mellitus & antidiabetic drugs, thyroid pharmacology, antimicrobial chemotherapy, anti-TB & antifungals, and cancer chemotherapy.",
      icon: "pharmacology-3",
      examCount: 8,
      questionCount: 693,
      lectureIds: [
        "phrm-lec-1", "phrm-lec-2", "phrm-lec-3", "phrm-lec-4",
        "phrm-lec-5", "phrm-lec-6", "phrm-lec-7", "phrm-lec-8"
      ],
      specialKeys: {
        "final-exam-pharmacology-3": { kind: "final", label: "Final Exam" },
        "doctor-bank-pharma3-dr-marwa-revision": { kind: "doctor", label: "مراجعة د. مروة" },
        "doctor-bank-pharma3-dr-marwa": { kind: "doctor", label: "Dr. Marwa Bank" },
        "doctor-bank-pharma3-dr-merihan": { kind: "doctor", label: "Dr. Merihan Bank" }
      },
      dataFile: "data/pharmacology-3.js",
      loaded: false,
      lectures: [],
      doctorBank: null,
      finalExam: null
    },
    {
      id: "phytotherapy",
      name: "Phytotherapy",
      description: "Evidence-based herbal medicine, active phytoconstituents, clinical applications, and herb-drug interactions.",
      icon: "phytotherapy",
      examCount: 0,
      questionCount: 0,
      lectureIds: [],
      specialKeys: {},
      dataFile: null,
      loaded: true,
      lectures: [],
      doctorBank: null,
      finalExam: null
    }
  ];

  const EXAM_SCHEDULE = [
    { id: "micro", name: "Medical Microbiology", subjectName: "Medical Microbiology", day: "Sat", date: "2026-12-26", start: "10:00", end: "12:00", timeLabel: "10:00 – 12:00 PM" },
    { id: "clin", name: "Clinical Pharmacy Practice", subjectName: "Clinical Pharmacy Practice", day: "Wed", date: "2026-12-30", start: "10:00", end: "12:00", timeLabel: "10:00 – 12:00 PM" },
    { id: "phrm", name: "Pharmacology 3", subjectName: "Pharmacology 3", day: "Mon", date: "2027-01-04", start: "10:00", end: "12:00", timeLabel: "10:00 – 12:00 PM" },
    { id: "medc", name: "Medicinal Chemistry 1", subjectName: "Medicinal Chemistry 1", day: "Sat", date: "2027-01-09", start: "10:00", end: "12:00", timeLabel: "10:00 – 12:00 PM" },
    { id: "phyto", name: "Phytotherapy", subjectName: "Phytotherapy", day: "Thu", date: "2027-01-14", start: "10:00", end: "12:00", timeLabel: "10:00 – 12:00 PM" },
    { id: "food", name: "Food Analysis", subjectName: "Food Analysis", day: "Sun", date: "2027-01-17", start: "12:30", end: "13:30", timeLabel: "12:30 – 1:30 PM" },
    { id: "cosm", name: "Cosmetic Preparations", subjectName: null, day: "Sun", date: "2027-01-17", start: "12:30", end: "13:30", timeLabel: "12:30 – 1:30 PM" },
    { id: "adds", name: "Advanced Drug Delivery System", subjectName: "Advanced Drug Delivery System", day: "Thu", date: "2027-01-21", start: "12:30", end: "14:30", timeLabel: "12:30 – 2:30 PM" }
  ];

  window.__MNU_SUBJECT_DATA = window.__MNU_SUBJECT_DATA || {};
  const _loadingPromises = {};
  let pendingPlatformUpdate = false;
  let isFirstBootRender = true;
  let isInstantBack = false;
  const viewWrapCls = () => (isFirstBootRender || isInstantBack || (window.MNU_FX && window.MNU_FX.mnuArrive && state.view !== "results")) ? "view-instant" : "view-fade";
  let examWakeLock = null;
  let quizTimerInterval = null;
  let homeCountdownTimer = null;

  /* ==========================================================================
     1. Utilities, Date/Cairo Time & Safe Formatters
     ========================================================================== */
  const shortDateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
  const sessionDateFormatter = new Intl.DateTimeFormat(undefined, { day: "numeric", month: "short", year: "numeric" });
  let cairoPartsFormatter = null;
  try {
    cairoPartsFormatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Cairo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  } catch (e) {
    cairoPartsFormatter = null;
  }

  function getCairoNow(ts) {
    const ms = ts != null ? ts : Date.now();
    if (cairoPartsFormatter) {
      try {
        const parts = {};
        for (const p of cairoPartsFormatter.formatToParts(new Date(ms))) {
          if (p.type !== "literal") parts[p.type] = Number(p.value);
        }
        const hh = parts.hour === 24 ? 0 : parts.hour;
        const cairoAsUtc = Date.UTC(parts.year, parts.month - 1, parts.day, hh, parts.minute, parts.second || 0);
        const offsetMs = cairoAsUtc - ms;
        return { ms, y: parts.year, m: parts.month, d: parts.day, hh, mm: parts.minute, offsetMs };
      } catch (e) {}
    }
    const offsetMs = 72e5;
    const d = new Date(ms + offsetMs);
    return { ms, y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), hh: d.getUTCHours(), mm: d.getUTCMinutes(), offsetMs };
  }

  function cairoLocalToUtcMs(y, m, d, hh, mm) {
    // Compute exact UTC instant for Africa/Cairo wall-clock time (handles Egypt DST & standard time cleanly)
    const approxUtc = Date.UTC(y, m - 1, d, hh, mm);
    const probe = getCairoNow(approxUtc);
    const offsetMs = Math.round(probe.offsetMs / 6e4) * 6e4;
    return approxUtc - offsetMs;
  }

  function getExamStatus(exam, ts) {
    const now = getCairoNow(ts);
    const [y, m, d] = exam.date.split("-").map(Number);
    const [sh, sm] = exam.start.split(":").map(Number);
    const [eh, em] = exam.end.split(":").map(Number);
    const startMs = cairoLocalToUtcMs(y, m, d, sh, sm);
    const endMs = cairoLocalToUtcMs(y, m, d, eh, em);

    if (now.ms >= endMs) return { status: "done", label: "Done ✓", shortLabel: "Done ✓", daysLeft: 0 };
    if (now.ms >= startMs && now.ms < endMs) return { status: "live", label: "Exam Now", shortLabel: "Exam Now", daysLeft: 0 };

    const todayUtc = Date.UTC(now.y, now.m - 1, now.d);
    const examDayUtc = Date.UTC(y, m - 1, d);
    const days = Math.round((examDayUtc - todayUtc) / 864e5);

    if (days <= 0) {
      const remMs = Math.max(0, startMs - now.ms);
      const hrs = Math.floor(remMs / 36e5);
      const mins = Math.floor((remMs % 36e5) / 6e4);
      return {
        status: "today",
        label: hrs > 0 ? `Today • in ${hrs}h ${mins}m` : `Today • in ${Math.max(1, mins)}m`,
        shortLabel: "Today",
        daysLeft: 0
      };
    }
    if (days === 1) return { status: "tomorrow", label: "Tomorrow", shortLabel: "Tomorrow", daysLeft: 1 };
    return { status: "upcoming", label: `${days} Days Left`, shortLabel: `${days}d left`, daysLeft: days };
  }

  function getExamStartUtcMs(exam) {
    const [y, m, d] = exam.date.split("-").map(Number);
    const [sh, sm] = exam.start.split(":").map(Number);
    return cairoLocalToUtcMs(y, m, d, sh, sm);
  }

  function formatLiveCountdownParts(targetMs) {
    const rem = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    const d = Math.floor(rem / 86400);
    const h = Math.floor((rem % 86400) / 3600);
    const m = Math.floor((rem % 3600) / 60);
    const s = rem % 60;
    const pad = (n) => String(n).padStart(2, "0");
    return { rem, d: pad(d), h: pad(h), m: pad(m), s: pad(s) };
  }

  function formatShortDate(isoDate) {
    try {
      const [y, m, d] = String(isoDate).split("-").map(Number);
      if (!y || !m || !d) return "";
      return shortDateFormatter.format(new Date(Date.UTC(y, m - 1, d)));
    } catch (e) {
      return "";
    }
  }

  function formatSafeSessionDate(val) {
    try {
      const dt = new Date(val);
      if (Number.isNaN(dt.getTime())) return "Recent";
      return sessionDateFormatter.format(dt);
    } catch (e) {
      return "Recent";
    }
  }

  function formatCountdown(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeSearchText(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632))
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function stripHtmlToText(html) {
    if (!html) return "";
    return String(html)
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&ndash;/gi, "–")
      .replace(/&mdash;/gi, "—")
      .replace(/&rarr;/gi, "→")
      .replace(/\s+/g, " ")
      .trim();
  }

  function buildNormalizedMap(raw) {
    // Maps every normalized character back to its original string index for accurate Arabic/accent highlighting
    let norm = "";
    const map = [];
    let prevSpace = false;
    for (let i = 0; i < raw.length; i++) {
      const ch = raw[i];
      if (/[\u064B-\u065F\u0670\u0640]/.test(ch)) continue;
      const base = ch
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[أإآٱ]/g, "ا")
        .replace(/ة/g, "ه")
        .replace(/ى/g, "ي")
        .replace(/[٠-٩]/g, (c) => String(c.charCodeAt(0) - 1632))
        .toLowerCase();
      if (!base) continue;
      for (let j = 0; j < base.length; j++) {
        const c = base[j];
        if (/\s/.test(c)) {
          if (!prevSpace && norm.length > 0) {
            norm += " ";
            map.push(i);
            prevSpace = true;
          }
        } else {
          norm += c;
          map.push(i);
          prevSpace = false;
        }
      }
    }
    return { norm, map };
  }

  function appendHighlightedText(container, text, query) {
    const raw = String(text || "");
    const tokens = normalizeSearchText(query).split(" ").filter((w) => w.length >= 2);
    if (!tokens.length) {
      container.appendChild(document.createTextNode(raw));
      return;
    }
    const { norm, map } = buildNormalizedMap(raw);
    const ranges = [];
    for (const tok of tokens) {
      let idx = norm.indexOf(tok);
      while (idx !== -1) {
        const start = map[idx];
        const endCharIdx = map[idx + tok.length - 1];
        if (start !== undefined && endCharIdx !== undefined) {
          let end = endCharIdx + 1;
          while (end < raw.length && /[\u0300-\u036f\u064B-\u065F\u0670]/.test(raw[end])) end++;
          ranges.push([start, end]);
        }
        idx = norm.indexOf(tok, idx + tok.length);
      }
    }
    if (!ranges.length) {
      container.appendChild(document.createTextNode(raw));
      return;
    }
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [ranges[0]];
    for (let i = 1; i < ranges.length; i++) {
      const last = merged[merged.length - 1];
      if (ranges[i][0] <= last[1]) last[1] = Math.max(last[1], ranges[i][1]);
      else merged.push(ranges[i]);
    }
    let pos = 0;
    for (const [start, end] of merged) {
      if (start > pos) container.appendChild(document.createTextNode(raw.slice(pos, start)));
      const mark = document.createElement("mark");
      mark.className = "cmd-mark";
      mark.textContent = raw.slice(start, end);
      container.appendChild(mark);
      pos = end;
    }
    if (pos < raw.length) container.appendChild(document.createTextNode(raw.slice(pos)));
  }

  /* ==========================================================================
     2. Storage, Preferences, Progress & Spaced Review State
     ========================================================================== */
  function loadPrefs() {
    const defaults = { examMode: "practice", timerEnabled: false, fontScale: "md", pdfTheme: "normal", pdfDarkMode: false, pdfViewMode: "scroll" };
    try {
      const raw = localStorage.getItem(PREFS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const mode = parsed.examMode === "exam" ? "exam" : "practice";
        const pdfTheme = ["normal", "dark", "sepia"].includes(parsed.pdfTheme)
          ? parsed.pdfTheme
          : (parsed.pdfDarkMode ? "dark" : "normal");
        return {
          examMode: mode,
          timerEnabled: typeof parsed.timerEnabled === "boolean" ? parsed.timerEnabled : mode === "exam",
          fontScale: ["md", "lg", "xl"].includes(parsed.fontScale) ? parsed.fontScale : "md",
          pdfTheme,
          pdfDarkMode: pdfTheme === "dark",
          pdfViewMode: parsed.pdfViewMode === "slide" ? "slide" : "scroll"
        };
      }
    } catch (e) {}
    return defaults;
  }

  function savePrefs() {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  function sanitizeProgress(raw) {
    const p = raw && typeof raw === "object" ? raw : {};
    const attempts = p.attempts && typeof p.attempts === "object" && !Array.isArray(p.attempts) ? p.attempts : {};
    const history = Array.isArray(p.history)
      ? p.history
          .filter((h) => h && typeof h === "object" && typeof h.title === "string")
          .slice(0, 50)
          .map((h) => ({
            key: String(h.key || ""),
            subjectId: h.subjectId ? String(h.subjectId) : null,
            title: String(h.title),
            pct: Math.max(0, Math.min(100, Number(h.pct) || 0)),
            correct: Math.max(0, Number(h.correct) || 0),
            total: Math.max(1, Number(h.total) || 1),
            mode: h.mode === "exam" ? "exam" : "practice",
            ...(typeof h.timed === "boolean" ? { timed: h.timed } : {}),
            date: h.date && !Number.isNaN(new Date(h.date).getTime()) ? h.date : new Date().toISOString()
          }))
      : [];
    const mistakes = {};
    if (p.mistakes && typeof p.mistakes === "object" && !Array.isArray(p.mistakes)) {
      for (const [subId, arr] of Object.entries(p.mistakes)) {
        if (Array.isArray(arr)) {
          mistakes[subId] = Array.from(new Set(arr.filter((id) => typeof id === "string" && id)));
        }
      }
    }
    const inProgress = p.inProgress && typeof p.inProgress === "object" && !Array.isArray(p.inProgress) ? p.inProgress : {};
    const completedSolutions = p.completedSolutions && typeof p.completedSolutions === "object" && !Array.isArray(p.completedSolutions) ? p.completedSolutions : {};
    const giveNameMastered = p.giveNameMastered && typeof p.giveNameMastered === "object" && !Array.isArray(p.giveNameMastered) ? p.giveNameMastered : {};
    const sr = p.sr && typeof p.sr === "object" && !Array.isArray(p.sr) ? p.sr : {};

    // Clean orphaned sr records not present in any mistakes array
    const allMistakeIds = new Set(Object.values(mistakes).flat());
    for (const qId of Object.keys(sr)) {
      if (!allMistakeIds.has(qId)) delete sr[qId];
    }
    return { attempts, history, mistakes, inProgress, completedSolutions, giveNameMastered, sr };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return sanitizeProgress(JSON.parse(raw));
    } catch (e) {}
    return sanitizeProgress({});
  }

  function saveProgress(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      try {
        if (data && data.completedSolutions) {
          Object.values(data.completedSolutions).forEach((sol) => {
            if (sol && sol.answersById && Object.keys(sol.answersById).length > 0) {
              delete sol.answers;
              delete sol.flagged;
            }
          });
        }
        if (data && Array.isArray(data.history) && data.history.length > 25) {
          data.history = data.history.slice(0, 25);
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch (e) {}
    }
  }

  function recordMistakeState(subjectId, qId, isCorrect) {
    if (!subjectId || !qId) return;
    progress.mistakes = progress.mistakes || {};
    progress.sr = progress.sr || {};
    const list = Array.isArray(progress.mistakes[subjectId]) ? progress.mistakes[subjectId] : [];
    const idx = list.indexOf(qId);
    const now = Date.now();
    const prev = progress.sr[qId];

    if (isCorrect) {
      if (idx !== -1) {
        list.splice(idx, 1);
        progress.mistakes[subjectId] = list;
        delete progress.sr[qId];
        saveProgress(progress);
      } else if (prev) {
        delete progress.sr[qId];
        saveProgress(progress);
      }
    } else {
      if (idx === -1) {
        list.push(qId);
        progress.mistakes[subjectId] = list;
      }
      // Newly missed question is IMMEDIATELY due for review (nextDue: now)
      progress.sr[qId] = {
        box: 1,
        wrongCount: (prev && prev.wrongCount ? prev.wrongCount : 0) + 1,
        lastReviewed: now,
        nextDue: now
      };
      saveProgress(progress);
    }
  }

  function getSubjectDueReviewCount(sub) {
    if (!sub || !progress.mistakes || !Array.isArray(progress.mistakes[sub.id])) return 0;
    const now = Date.now();
    const sr = progress.sr || {};
    return progress.mistakes[sub.id].filter((id) => {
      const rec = sr[id];
      return !rec || !rec.nextDue || rec.nextDue <= now;
    }).length;
  }

  function getSubjectMistakeQuestions(sub) {
    if (!sub || !progress.mistakes || !Array.isArray(progress.mistakes[sub.id])) return [];
    const want = new Set(progress.mistakes[sub.id]);
    if (want.size === 0) return [];
    const seen = new Set();
    const out = [];
    const collect = (arr) => {
      if (!Array.isArray(arr)) return;
      for (const q of arr) {
        if (q && want.has(q.id) && !seen.has(q.id)) {
          seen.add(q.id);
          out.push(q);
        }
      }
    };
    for (const lec of sub.lectures || []) {
      collect(lec.questions);
      collect(lec.extraQuestions);
    }
    getDoctorBanks(sub).forEach((db) => collect(db.questions));
    if (sub.finalExam) collect(sub.finalExam.questions);

    const now = Date.now();
    const sr = progress.sr || {};
    out.sort((a, b) => {
      const ra = sr[a.id] || { nextDue: 0, wrongCount: 1 };
      const rb = sr[b.id] || { nextDue: 0, wrongCount: 1 };
      const dueA = (ra.nextDue || 0) <= now ? 0 : 1;
      const dueB = (rb.nextDue || 0) <= now ? 0 : 1;
      if (dueA !== dueB) return dueA - dueB;
      return (rb.wrongCount || 0) - (ra.wrongCount || 0);
    });
    return out;
  }

  let progress = loadProgress();
  const prefs = loadPrefs();

  const state = {
    view: "home",
    selectedSubjectId: null,
    selectedLectureId: null,
    lectureSearchQuery: "",
    studySearchQuery: "",
    navFilter: "all",
    giveNameSearch: "",
    giveNameMastered: progress.giveNameMastered || {},
    cmdQuery: "",
    cmdFacet: "all",
    cmdActiveIdx: 0,
    pendingScrollSection: null,
    examSetup: null,
    quiz: null,
    reviewFilter: "all",
    giveNameTopic: "all",
    showNavGrid: false,
    showFullSchedule: false
  };

  function applyFontScale() {
    document.documentElement.setAttribute("data-font-scale", prefs.fontScale || "md");
  }
  applyFontScale();

  /* ==========================================================================
     3. Subject Data Loading & Key Resolution (Full Parity for Main, Extra, Final, Doctor)
     ========================================================================== */
  function getDoctorBanks(sub) {
    if (!sub) return [];
    if (Array.isArray(sub.doctorBanks) && sub.doctorBanks.length) return sub.doctorBanks;
    return sub.doctorBank ? [sub.doctorBank] : [];
  }

  function getGiveNameBank(sub) {
    return getDoctorBanks(sub).find((b) => Array.isArray(b.giveName) && b.giveName.length > 0) || null;
  }

  function applyStudioIconsToSubject(sub) {
    if (sub.finalExam) sub.finalExam.icon = STUDIO_ASSETS.finalExam;
    getDoctorBanks(sub).forEach((db) => { db.icon = STUDIO_ASSETS.doctorBank; });
  }

  function ensureSubjectLoaded(sub) {
    if (!sub || sub.loaded || !sub.dataFile) return Promise.resolve(sub);
    if (window.__MNU_SUBJECT_DATA[sub.id]) {
      const d = window.__MNU_SUBJECT_DATA[sub.id];
      sub.lectures = d.lectures || [];
      sub.doctorBank = d.doctorBank || null;
      sub.doctorBanks = Array.isArray(d.doctorBanks) ? d.doctorBanks : null;
      sub.finalExam = d.finalExam || null;
      applyStudioIconsToSubject(sub);
      sub.loaded = true;
      return Promise.resolve(sub);
    }
    if (!_loadingPromises[sub.id]) {
      _loadingPromises[sub.id] = new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = `./${sub.dataFile}?v=${ASSET_VER}`;
        script.async = true;
        script.onload = () => {
          const d = window.__MNU_SUBJECT_DATA[sub.id];
          if (d) {
            sub.lectures = d.lectures || [];
            sub.doctorBank = d.doctorBank || null;
            sub.doctorBanks = Array.isArray(d.doctorBanks) ? d.doctorBanks : null;
            sub.finalExam = d.finalExam || null;
            applyStudioIconsToSubject(sub);
            sub.loaded = true;
            resolve(sub);
          } else {
            delete _loadingPromises[sub.id];
            reject(new Error("Subject data missing"));
          }
        };
        script.onerror = () => {
          delete _loadingPromises[sub.id];
          reject(new Error("Network error loading subject"));
        };
        document.head.appendChild(script);
      });
    }
    return _loadingPromises[sub.id];
  }

  function getSubjectExamCount(sub) {
    return sub.loaded ? sub.lectures.length : sub.examCount || 0;
  }

  function getSubjectLectureIds(sub) {
    return sub.loaded ? sub.lectures.map((l) => l.id) : sub.lectureIds || [];
  }

  function getSubjectTotalQuestions(sub) {
    if (!sub.loaded) return sub.questionCount || 0;
    let total = 0;
    for (const l of sub.lectures || []) {
      total += (l.questions || []).length + (l.extraQuestions || []).length;
    }
    for (const db of getDoctorBanks(sub)) { if (Array.isArray(db.questions)) total += db.questions.length; }
    if (sub.finalExam && Array.isArray(sub.finalExam.questions)) total += sub.finalExam.questions.length;
    return total;
  }

  function resolveQuizKeyMeta(quizKey) {
    const isExtra = typeof quizKey === "string" && quizKey.endsWith("-extra");
    const baseKey = isExtra ? quizKey.slice(0, -6) : quizKey;

    for (const sub of SUBJECTS) {
      if (sub.loaded) {
        const lec = (sub.lectures || []).find((l) => l.id === baseKey);
        if (lec) {
          return {
            subjectId: sub.id,
            kind: isExtra ? "extra" : "lecture",
            label: isExtra ? `${sub.name} — ${lec.title} (Extra Qs)` : `${sub.name} — ${lec.title}`,
            lecture: lec
          };
        }
        if (sub.finalExam && sub.finalExam.id === quizKey) {
          return { subjectId: sub.id, kind: "final", label: `${sub.name} — ${sub.finalExam.title}` };
        }
        const matchedDb = getDoctorBanks(sub).find((db) => db.id === quizKey);
        if (matchedDb) {
          return { subjectId: sub.id, kind: "doctor", label: `${sub.name} — ${matchedDb.title}` };
        }
      } else {
        if ((sub.lectureIds || []).includes(baseKey)) {
          const num = baseKey.split("-").pop();
          return {
            subjectId: sub.id,
            kind: isExtra ? "extra" : "lecture",
            label: isExtra ? `${sub.name} — Exam ${num} (Extra Qs)` : `${sub.name} — Exam ${num}`
          };
        }
        if (sub.specialKeys && sub.specialKeys[quizKey]) {
          const sp = sub.specialKeys[quizKey];
          return { subjectId: sub.id, kind: sp.kind, label: `${sub.name} — ${sp.label}` };
        }
      }
    }
    return null;
  }

  /* ==========================================================================
     4. Screen Wake Lock, Toast & Modals
     ========================================================================== */
  async function syncExamWakeLock() {
    if (typeof navigator === "undefined" || !("wakeLock" in navigator)) return;
    const shouldLock = state && state.view === "quiz" && document.visibilityState === "visible";
    try {
      if (shouldLock && !examWakeLock) {
        examWakeLock = await navigator.wakeLock.request("screen");
        examWakeLock.addEventListener("release", () => { examWakeLock = null; });
      } else if (!shouldLock && examWakeLock) {
        const lock = examWakeLock;
        examWakeLock = null;
        await lock.release();
      }
    } catch (e) {
      examWakeLock = null;
    }
  }
  document.addEventListener("visibilitychange", () => { syncExamWakeLock(); });

  function showToast(message, options) {
    const el = document.getElementById("toastEl");
    if (!el) return;
    clearTimeout(el._timer);
    el.replaceChildren();

    const span = document.createElement("span");
    span.textContent = message;
    el.appendChild(span);

    if (options && options.actionLabel && typeof options.onAction === "function") {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ml-2.5 rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-black hover:brightness-105";
      btn.textContent = options.actionLabel;
      btn.addEventListener("click", () => {
        el.classList.add("hidden");
        options.onAction();
      });
      el.appendChild(btn);
    }

    el.classList.remove("hidden");
    el.classList.add("toast-enter");
    const duration = (options && options.duration) || (options && options.actionLabel ? 8000 : 2800);
    el._timer = setTimeout(() => {
      el.classList.add("hidden");
      el.classList.remove("toast-enter");
    }, duration);
  }

  const appModal = document.getElementById("appModal");
  function openModal(title, body, actions) {
    document.getElementById("modalTitle").textContent = title;
    const bodyEl = document.getElementById("modalBody");
    bodyEl.textContent = body;
    bodyEl.style.whiteSpace = "pre-line";
    const actEl = document.getElementById("modalActions");
    actEl.replaceChildren();
    (actions || []).forEach((act) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = act.label;
      btn.className = act.primary
        ? "gold-btn rounded-xl px-4 py-2.5 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
        : act.danger
          ? "rounded-xl bg-rose-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-rose-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          : "rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-200 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75";
      btn.addEventListener("click", () => {
        closeModal();
        if (act.onClick) act.onClick();
      });
      actEl.appendChild(btn);
    });
    if (appModal && !appModal.open) appModal.showModal();
  }
  function closeModal() {
    if (appModal && appModal.open) appModal.close();
  }
  if (appModal) {
    appModal.addEventListener("click", (e) => {
      if (e.target === appModal) closeModal();
    });
  }

  const notifModal = document.getElementById("notifModal");
  const notifBellBtn = document.getElementById("notifBellBtn");
  const notifUnreadDot = document.getElementById("notifUnreadDot");

  function renderNotifModalBody() {
    const eyebrow = document.getElementById("notifModalEyebrow");
    const title = document.getElementById("notifModalTitle");
    const content = document.getElementById("notifModalContent");
    if (!APP_RELEASE || !APP_RELEASE.id) {
      eyebrow.textContent = "Announcements";
      title.textContent = "No New Announcements";
      content.replaceChildren();
      const p = document.createElement("p");
      p.className = "text-slate-300";
      p.textContent = "You’re all caught up. When new exams, subjects, or cohort announcements are published, they’ll appear right here.";
      content.appendChild(p);
      return;
    }
    eyebrow.textContent = APP_RELEASE.date ? `Update • ${APP_RELEASE.date}` : "New Update";
    title.textContent = APP_RELEASE.title || "Platform Update";
    content.replaceChildren();
    if (APP_RELEASE.body) {
      const p = document.createElement("p");
      p.className = "text-slate-300";
      p.textContent = APP_RELEASE.body;
      content.appendChild(p);
    }
    if (Array.isArray(APP_RELEASE.items) && APP_RELEASE.items.length > 0) {
      const ul = document.createElement("ul");
      ul.className = "mt-3 space-y-2 text-xs sm:text-sm text-slate-200";
      APP_RELEASE.items.forEach((item) => {
        const li = document.createElement("li");
        li.className = "flex items-start gap-2";
        const dot = document.createElement("span");
        dot.className = "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400";
        const txt = document.createElement("span");
        txt.textContent = item;
        li.appendChild(dot);
        li.appendChild(txt);
        ul.appendChild(li);
      });
      content.appendChild(ul);
    }
  }

  function openNotifModal() {
    renderNotifModalBody();
    if (APP_RELEASE && APP_RELEASE.id) {
      try { localStorage.setItem(NOTIF_SEEN_KEY, APP_RELEASE.id); } catch (e) {}
      if (notifUnreadDot) notifUnreadDot.classList.add("hidden");
    }
    if (notifModal && !notifModal.open) notifModal.showModal();
  }
  function closeNotifModal() {
    if (notifModal && notifModal.open) notifModal.close();
  }

  /* ==========================================================================
     5. Quiz Engine (Study Mode + Reload-Resilient Timed Exam)
     ========================================================================== */
  function prepareQuestions(rawQuestions, savedOrder) {
    const byId = new Map();
    rawQuestions.forEach((q) => { if (q && q.id) byId.set(q.id, q); });

    let ordered = null;
    if (savedOrder && Array.isArray(savedOrder.questionIds) && savedOrder.questionIds.length === rawQuestions.length) {
      const matched = savedOrder.questionIds.map((id) => byId.get(id)).filter(Boolean);
      if (matched.length === rawQuestions.length) ordered = matched;
    }
    if (!ordered) {
      ordered = rawQuestions.slice();
    }

    return ordered.map((q) => {
      const baseOpts = (q.options || []).slice();
      const savedOptOrder = savedOrder && savedOrder.optionOrders && q.id && Array.isArray(savedOrder.optionOrders[q.id])
        ? savedOrder.optionOrders[q.id]
        : null;
      const optOrder = savedOptOrder && savedOptOrder.length === baseOpts.length
        ? savedOptOrder.slice()
        : baseOpts.map((_, idx) => idx);
      const mappedOpts = optOrder.map((origIdx) => baseOpts[origIdx]);
      const mappedAns = optOrder.indexOf(q.ans);
      return {
        ...q,
        topic: q.topic || "General",
        options: mappedOpts,
        ans: mappedAns >= 0 ? mappedAns : q.ans,
        _optOrder: optOrder
      };
    });
  }

  function canAutoSaveKey(key) {
    return !!key && !key.endsWith("-mistakes") && !key.endsWith("-retry") && key !== "comprehensive-global";
  }

  function getCompletedSolution(key) {
    if (!canAutoSaveKey(key) || !progress.completedSolutions) return null;
    const sol = progress.completedSolutions[key];
    return sol && (sol.answers || sol.answersById) ? sol : null;
  }

  function getSavedQuiz(key, expectedTotal) {
    if (!canAutoSaveKey(key) || !progress.inProgress) return null;
    const saved = progress.inProgress[key];
    if (!saved || saved.total !== expectedTotal) return null;
    const ansCount = saved.answers ? Object.keys(saved.answers).length : 0;
    if (ansCount === 0 && (!saved.currentIndex || saved.currentIndex === 0)) return null;
    return saved;
  }

  function saveActiveQuizState(isPausedExit = false) {
    const qz = state.quiz;
    if (!qz || qz.finished || !canAutoSaveKey(qz.quizKey)) return;
    const ansCount = Object.keys(qz.answers || {}).length;
    if (ansCount === 0 && qz.currentIndex === 0) return;

    const optionOrders = {};
    const questionIds = qz.questions.map((q) => {
      if (q.id && Array.isArray(q._optOrder)) optionOrders[q.id] = q._optOrder;
      return q.id;
    });

    const remSec = qz.endsAt
      ? Math.max(1, Math.ceil((qz.endsAt - Date.now()) / 1000))
      : null;

    progress.inProgress = progress.inProgress || {};
    progress.inProgress[qz.quizKey] = {
      currentIndex: qz.currentIndex,
      answers: qz.answers,
      flagged: qz.flagged,
      mode: qz.mode || "practice",
      timerEnabled: !!qz.endsAt,
      total: qz.questions.length,
      answeredCount: ansCount,
      questionIds,
      optionOrders,
      startedAt: qz.startedAt || null,
      durationSec: qz.durationSec || null,
      endsAt: isPausedExit ? null : (qz.endsAt || null),
      remainingSec: remSec,
      updatedAt: Date.now()
    };
    saveProgress(progress);
  }

  function clearSavedQuiz(key) {
    if (progress.inProgress && progress.inProgress[key]) {
      delete progress.inProgress[key];
      saveProgress(progress);
    }
  }

  function stopQuizTimer() {
    if (quizTimerInterval) {
      clearInterval(quizTimerInterval);
      quizTimerInterval = null;
    }
  }

  function startQuizTimerIfNeeded() {
    stopQuizTimer();
    const qz = state.quiz;
    if (!qz || qz.finished || !qz.endsAt) return;

    const tick = () => {
      if (!state.quiz || state.quiz.finished || state.view !== "quiz") {
        stopQuizTimer();
        return;
      }
      const remSec = Math.max(0, Math.ceil((state.quiz.endsAt - Date.now()) / 1000));
      const pill = document.getElementById("examTimerPill");
      if (pill) {
        pill.textContent = formatCountdown(remSec);
        const urgent = remSec <= 120;
        pill.className = urgent
          ? "tabular-nums inline-flex items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/20 px-2.5 py-1 text-xs font-extrabold text-rose-200 animate-pulse"
          : "tabular-nums inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 text-xs font-extrabold text-amber-200";
      }
      if (remSec <= 0) {
        stopQuizTimer();
        showToast("Time's up! Exam submitted automatically.");
        finishQuiz();
      }
    };

    tick();
    quizTimerInterval = setInterval(tick, 1000);
  }

  function startQuizSession({
    title,
    subtitle,
    quizKey,
    rawQuestions,
    questions,
    mode,
    timerEnabled,
    returnView,
    returnSubjectId,
    resumeIfSaved = true,
    startAtIndex = null
  }) {
    const sourceQuestions = rawQuestions || questions || [];
    const saved = resumeIfSaved ? getSavedQuiz(quizKey, sourceQuestions.length) : null;
    if (!resumeIfSaved) clearSavedQuiz(quizKey);

    const effectiveMode = saved ? (saved.mode || "practice") : (mode || prefs.examMode || "practice");
    const useTimer = saved
      ? !!(saved.timerEnabled || saved.endsAt || (typeof saved.remainingSec === "number" && saved.remainingSec > 0))
      : timerEnabled !== undefined
        ? !!timerEnabled
        : !!prefs.timerEnabled;
    const prepared = rawQuestions
      ? prepareQuestions(rawQuestions, saved)
      : sourceQuestions;

    const maxIdx = Math.max(0, prepared.length - 1);
    const startIdx = typeof startAtIndex === "number"
      ? Math.min(Math.max(0, startAtIndex), maxIdx)
      : saved
        ? Math.min(Math.max(0, saved.currentIndex || 0), maxIdx)
        : 0;

    let startedAt = null;
    let durationSec = null;
    let endsAt = null;
    if (useTimer) {
      const defaultDur = Math.min(150, Math.max(5, prepared.length)) * 60;
      if (saved && saved.endsAt && saved.endsAt > Date.now()) {
        startedAt = saved.startedAt || Date.now();
        durationSec = saved.durationSec || defaultDur;
        endsAt = saved.endsAt;
      } else if (saved && typeof saved.remainingSec === "number" && saved.remainingSec > 0) {
        startedAt = Date.now();
        durationSec = saved.durationSec || defaultDur;
        endsAt = startedAt + saved.remainingSec * 1000;
      } else {
        startedAt = Date.now();
        durationSec = defaultDur;
        endsAt = startedAt + durationSec * 1000;
      }
    }

    state.quiz = {
      title,
      subtitle,
      quizKey,
      rawQuestions: rawQuestions || null,
      questions: prepared,
      mode: effectiveMode,
      currentIndex: startIdx,
      answers: saved && saved.answers ? { ...saved.answers } : {},
      flagged: saved && saved.flagged ? { ...saved.flagged } : {},
      startedAt,
      durationSec,
      endsAt,
      finished: false,
      returnView: returnView || "home",
      returnSubjectId: returnSubjectId || null
    };
    state.showNavGrid = false;
    state.navFilter = "all";
    state.view = "quiz";
    renderViewWithTransition();
    window.scrollTo(0, 0);

    if (saved && typeof startAtIndex !== "number") {
      showToast(`Resumed from Q${startIdx + 1} (${Object.keys(state.quiz.answers).length}/${prepared.length} saved)`);
    }
  }

  function finishQuiz() {
    if (!state.quiz || state.quiz.finished) return;
    stopQuizTimer();
    state.quiz.finished = true;

    const qz = state.quiz;
    const total = qz.questions.length;
    const subId = qz.returnSubjectId || state.selectedSubjectId;
    let correct = 0;

    qz.questions.forEach((q, idx) => {
      const userAns = qz.answers[idx];
      const isRight = userAns === q.ans;
      if (isRight) correct += 1;
      const ownerSub = q._ownerSubjectId || subId;
      if (qz.mode === "exam" && userAns !== undefined && ownerSub) {
        recordMistakeState(ownerSub, q.id, isRight);
      }
    });

    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const key = qz.quizKey;
    const nowIso = new Date().toISOString();

    clearSavedQuiz(key);

    if (canAutoSaveKey(key)) {
      const prev = progress.attempts[key];
      const count = (prev && typeof prev.attemptsCount === "number" ? prev.attemptsCount : prev ? 1 : 0) + 1;
      progress.attempts[key] = {
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        bestCorrect: !prev || pct >= prev.bestPct ? correct : prev.bestCorrect,
        lastPct: pct,
        lastCorrect: correct,
        total,
        attemptsCount: count,
        lastDate: nowIso
      };

      // Map display option index back to canonical original option index for accurate Review Answers!
      const answersById = {};
      const flaggedById = {};
      qz.questions.forEach((q, idx) => {
        if (!q || !q.id) return;
        const dispAns = qz.answers[idx];
        if (dispAns !== undefined) {
          answersById[q.id] = Array.isArray(q._optOrder) ? q._optOrder[dispAns] : dispAns;
        }
        if (qz.flagged[idx]) flaggedById[q.id] = true;
      });

      progress.completedSolutions = progress.completedSolutions || {};
      progress.completedSolutions[key] = {
        title: qz.title,
        subtitle: qz.subtitle || "",
        subjectId: subId || null,
        answersById,
        flaggedById,
        correct,
        total,
        pct,
        mode: qz.mode || "practice",
        timed: !!qz.endsAt,
        completedAt: nowIso
      };
      qz.completedAt = nowIso;
    }

    progress.history.unshift({
      key,
      subjectId: subId || null,
      title: qz.title,
      pct,
      correct,
      total,
      mode: qz.mode || "practice",
      timed: !!qz.endsAt,
      date: nowIso
    });
    progress.history = progress.history.slice(0, 50);
    saveProgress(progress);

    state.reviewFilter = "all";
    state.view = "results";
    renderViewWithTransition();
    window.scrollTo(0, 0);

    if (pendingPlatformUpdate) {
      showToast("Answers saved! A new platform version is ready.", {
        actionLabel: "Refresh",
        onAction: () => window.location.reload()
      });
    }
  }

  function navigateWithGuard(targetView, subjectId = undefined) {
    if (state.view !== "quiz" || !state.quiz || state.quiz.finished) {
      stopQuizTimer();
      state.view = targetView;
      if (subjectId !== undefined) state.selectedSubjectId = subjectId;
      window.scrollTo(0, 0);
      renderViewWithTransition();
      return;
    }
    const qz = state.quiz;
    const canSave = canAutoSaveKey(qz.quizKey);
    const ansCount = Object.keys(qz.answers || {}).length;
    const total = qz.questions.length;

    openModal(
      canSave && ansCount > 0 ? "Save & Exit Exam?" : "Leave Current Session?",
      canSave && ansCount > 0
        ? `Your progress (${ansCount}/${total} answered) is saved automatically on this device. You can continue from Question ${qz.currentIndex + 1} anytime.`
        : "Exit back to the menu? Any answers you select are saved automatically.",
      [
        { label: "Keep Going", primary: false },
        {
          label: canSave && ansCount > 0 ? "Save & Exit" : "Exit",
          primary: canSave && ansCount > 0,
          danger: !(canSave && ansCount > 0),
          onClick: () => {
            stopQuizTimer();
            if (canSave) saveActiveQuizState(true);
            state.quiz = null;
            state.view = targetView;
            if (subjectId !== undefined) state.selectedSubjectId = subjectId;
            renderViewWithTransition();
            window.scrollTo(0, 0);
            if (canSave && ansCount > 0) {
              showToast(`Progress saved (${ansCount}/${total}) — resume anytime!`);
            }
          }
        }
      ]
    );
  }

  function getPausedEntries() {
    const map = progress.inProgress || {};
    const list = [];
    for (const [key, entry] of Object.entries(map)) {
      if (!entry || !entry.total) continue;
      const ansCount = entry.answers ? Object.keys(entry.answers).length : entry.answeredCount || 0;
      if (ansCount === 0 && (!entry.currentIndex || entry.currentIndex === 0)) continue;
      const meta = resolveQuizKeyMeta(key);
      list.push({
        key,
        label: meta ? meta.label : key,
        subjectId: meta ? meta.subjectId : null,
        kind: meta ? meta.kind : "lecture",
        currentIndex: entry.currentIndex || 0,
        answeredCount: ansCount,
        total: entry.total,
        mode: entry.mode || "practice",
        timerEnabled: !!(entry.timerEnabled || entry.endsAt || (typeof entry.remainingSec === "number" && entry.remainingSec > 0)),
        endsAt: entry.endsAt || null,
        updatedAt: entry.updatedAt || 0
      });
    }
    return list.sort((a, b) => b.updatedAt - a.updatedAt);
  }

  async function shareExamResult(qz, correct, total, pct) {
    const sub = SUBJECTS.find((s) => s.id === (qz.returnSubjectId || state.selectedSubjectId));
    const subName = sub ? sub.name : "MNU Pharmacy";
    const title = `${qz.title} — ${pct}% (${correct}/${total})`;
    const text = `I scored ${pct}% (${correct}/${total}) on "${qz.title}" (${subName}) — MNU 2nd Wave 2023 Pharmacy Exam Platform`;
    const url = window.location.origin + window.location.pathname;
    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share({ title, text, url });
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(`${text}\n${url}`);
        showToast("Result copied — ready to share!");
        return;
      }
    } catch (e) {}
    showToast("Score ready: " + title);
  }

  /* ==========================================================================
     6. Print Helpers (Android/iOS/Desktop-Proof Exam Questions PDF + Lecture PDF)
     ========================================================================== */
  let _examPrintStartedAt = 0;

  function clearExamPrintMode() {
    document.documentElement.classList.remove("printing-exam-pdf");
    document.body.classList.remove("printing-exam-pdf");
    const root = document.getElementById("examPrintRoot");
    if (root) {
      root.innerHTML = "";
      root.classList.add("hidden");
      root.setAttribute("aria-hidden", "true");
    }
  }


  function sanitizePdfWinAnsi(str) {
    return String(str == null ? "" : str)
      .replace(/\r\n?|\n/g, " ")
      .replace(/\u2026/g, "...")
      .replace(/[\u2013\u2014\u2212]/g, "-")
      .replace(/[\u2018\u2019\u2032]/g, "'")
      .replace(/[\u201C\u201D\u2033]/g, '"')
      .replace(/\u2022/g, "*")
      .replace(/\u03B1/g, "alpha")
      .replace(/\u03B2/g, "beta")
      .replace(/\u03B3/g, "gamma")
      .replace(/\u03B4/g, "delta")
      .replace(/\u03BC|\u00B5/g, "u")
      .replace(/\u2192/g, "->")
      .replace(/\u2190/g, "<-")
      .replace(/\u2191/g, "(up)")
      .replace(/\u2193/g, "(down)")
      .replace(/\u2264/g, "<=")
      .replace(/\u2265/g, ">=")
      .replace(/\u00D7/g, "x")
      .replace(/\u00B1/g, "+/-")
      .replace(/\u00B0/g, " deg")
      .replace(/\u00BD/g, "1/2")
      .replace(/\u00B9/g, "1")
      .replace(/\u00B2/g, "2")
      .replace(/\u00B3/g, "3")
      .replace(/\u2082/g, "2")
      .replace(/\u2083/g, "3")
      .replace(/\u207A/g, "+")
      .replace(/\u207B/g, "-")
      .replace(/[\u2713\u2714]/g, "[OK]")
      .replace(/[\u2715\u2716\u2717]/g, "[X]")
      .replace(/[^\x20-\x7E]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function pdfEscapeLit(str) {
    return str.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  }

  function wrapPdfText(text, maxWidthPt, fontSize, isBold) {
    const clean = sanitizePdfWinAnsi(text);
    if (!clean) return [];
    const avgCharW = fontSize * (isBold ? 0.545 : 0.515);
    const maxChars = Math.max(18, Math.floor(maxWidthPt / avgCharW));
    const words = clean.split(" ");
    const lines = [];
    let cur = "";
    for (let i = 0; i < words.length; i++) {
      let w = words[i];
      while (w.length > maxChars) {
        if (cur) { lines.push(cur); cur = ""; }
        lines.push(w.slice(0, maxChars - 1) + "-");
        w = w.slice(maxChars - 1);
      }
      const next = cur ? cur + " " + w : w;
      if (next.length <= maxChars) {
        cur = next;
      } else {
        if (cur) lines.push(cur);
        cur = w;
      }
    }
    if (cur) lines.push(cur);
    return lines;
  }

  function buildSolvedExamPdfBlob(subjectName, examTitle, examSubtitle, questions, userAnswers, extraQuestions, writtenItems, writtenSectionTitle) {
    const PAGE_W = 595.28;
    const PAGE_H = 841.89;
    const ML = 42;
    const MR = 42;
    const MT = 46;
    const MB = 50;
    const CW = PAGE_W - ML - MR;
    const pages = [];
    let ops = [];
    let y = PAGE_H - MT;

    const pushPage = () => {
      if (ops.length) pages.push(ops);
      ops = [];
      y = PAGE_H - MT;
    };
    const ensureSpace = (needed) => {
      if (y - needed < MB) pushPage();
    };
    const drawRect = (x, bottomY, w, h, fillRgb, strokeRgb, lineW) => {
      ops.push("q");
      if (fillRgb) ops.push(`${fillRgb} rg`);
      if (strokeRgb) {
        ops.push(`${strokeRgb} RG`);
        ops.push(`${lineW || 0.6} w`);
      }
      ops.push(`${x.toFixed(2)} ${bottomY.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re ${fillRgb && strokeRgb ? "B" : fillRgb ? "f" : "S"}`);
      ops.push("Q");
    };
    const drawTextLine = (text, x, baselineY, fontKey, size, rgb) => {
      ops.push(`BT /${fontKey} ${size} Tf ${rgb} rg 1 0 0 1 ${x.toFixed(2)} ${baselineY.toFixed(2)} Tm (${pdfEscapeLit(text)}) Tj ET`);
    };

    const qList = Array.isArray(questions) ? questions : [];
    const exList = Array.isArray(extraQuestions) ? extraQuestions : [];
    const wrList = Array.isArray(writtenItems) ? writtenItems : [];
    const totalMcqs = qList.length + exList.length;
    const metaParts = [];
    if (totalMcqs > 0) metaParts.push(`${totalMcqs} Solved MCQs`);
    if (wrList.length > 0) metaParts.push(`${wrList.length} Solved Written / Complete`);
    metaParts.push("Answer Key & Explanations");

    // Page 1 Academic Header Banner
    const titleLines = wrapPdfText(examTitle || "Solved Exam", CW - 28, 16, true);
    const subStr = metaParts.join("  |  ") + (examSubtitle ? "  -  " + examSubtitle : "");
    const subLines = wrapPdfText(subStr, CW - 28, 9, false);
    const bannerH = 26 + titleLines.length * 20 + subLines.length * 13 + 12;
    drawRect(ML, y - bannerH, CW, bannerH, "0.07 0.10 0.17", null);
    drawRect(ML, y - 4, CW, 4, "0.83 0.65 0.22", null);
    let by = y - 19;
    drawTextLine(sanitizePdfWinAnsi(`MNU 2ND WAVE 2023  |  FACULTY OF PHARMACY (LEVEL 4)  |  ${subjectName || "Pharmacy"}`), ML + 14, by, "F2", 8, "0.95 0.80 0.36");
    by -= 20;
    titleLines.forEach((ln) => {
      drawTextLine(ln, ML + 14, by, "F2", 15.5, "1 1 1");
      by -= 20;
    });
    subLines.forEach((ln) => {
      drawTextLine(ln, ML + 14, by, "F1", 9, "0.82 0.86 0.92");
      by -= 13;
    });
    y -= bannerH + 16;

    const drawSectionBanner = (kicker, heading) => {
      ensureSpace(44);
      drawRect(ML, y - 34, CW, 34, "0.96 0.95 0.92", "0.85 0.78 0.60", 0.7);
      drawRect(ML, y - 34, 4, 34, "0.75 0.54 0.12", null);
      drawTextLine(sanitizePdfWinAnsi(kicker), ML + 12, y - 13, "F2", 7.5, "0.60 0.40 0.05");
      drawTextLine(sanitizePdfWinAnsi(heading), ML + 12, y - 27, "F2", 11.5, "0.10 0.14 0.22");
      y -= 44;
    };

    const drawMcqList = (list, ansMap, startOffset) => {
      list.forEach((q, idx) => {
        const stemLines = wrapPdfText(`Q${startOffset + idx + 1}. ${q.q || ""}`, CW - 16, 10.5, true);
        const ua = ansMap && ansMap[idx] !== undefined ? ansMap[idx] : null;
        const optBlocks = (q.options || []).map((opt, oi) => {
          const isCorr = oi === q.ans;
          const isWrong = ua !== null && ua === oi && !isCorr;
          const prefix = `${OPTION_LETTERS[oi] || oi + 1}. `;
          const suffix = isCorr ? "   [CORRECT]" : isWrong ? "   [Your Answer]" : "";
          const lines = wrapPdfText(prefix + opt + suffix, CW - 30, 9.5, isCorr);
          return { lines, isCorr, isWrong, h: lines.length * 13 + (isCorr || isWrong ? 8 : 3) };
        });
        const expLines = q.exp ? wrapPdfText("Explanation: " + q.exp, CW - 28, 8.8, false) : [];
        const expH = expLines.length ? expLines.length * 12 + 12 : 0;
        const totalH = stemLines.length * 14 + 8 + optBlocks.reduce((s, o) => s + o.h, 0) + expH + 14;

        if (totalH < PAGE_H - MT - MB - 20) ensureSpace(totalH);
        else ensureSpace(stemLines.length * 14 + 48);

        // Stem
        stemLines.forEach((ln) => {
          ensureSpace(16);
          drawTextLine(ln, ML + 4, y - 11, "F2", 10.5, "0.08 0.11 0.18");
          y -= 14;
        });
        y -= 4;

        // Options
        optBlocks.forEach((ob) => {
          ensureSpace(ob.h + 4);
          if (ob.isCorr) {
            const boxH = ob.lines.length * 13 + 6;
            drawRect(ML + 8, y - boxH, CW - 12, boxH, "0.92 0.99 0.95", "0.65 0.89 0.78", 0.5);
            drawRect(ML + 8, y - boxH, 3.2, boxH, "0.04 0.58 0.40", null);
            let oy = y - 11.5;
            ob.lines.forEach((ln) => {
              drawTextLine(ln, ML + 16, oy, "F2", 9.5, "0.02 0.35 0.24");
              oy -= 13;
            });
            y -= boxH + 3;
          } else if (ob.isWrong) {
            const boxH = ob.lines.length * 13 + 6;
            drawRect(ML + 8, y - boxH, CW - 12, boxH, "0.99 0.93 0.94", "0.92 0.68 0.72", 0.5);
            drawRect(ML + 8, y - boxH, 3.2, boxH, "0.82 0.16 0.26", null);
            let oy = y - 11.5;
            ob.lines.forEach((ln) => {
              drawTextLine(ln, ML + 16, oy, "F1", 9.5, "0.58 0.10 0.18");
              oy -= 13;
            });
            y -= boxH + 3;
          } else {
            let oy = y - 10;
            ob.lines.forEach((ln) => {
              drawTextLine(ln, ML + 16, oy, "F1", 9.5, "0.20 0.24 0.31");
              oy -= 13;
            });
            y -= ob.lines.length * 13 + 2;
          }
        });

        // Explanation
        if (expLines.length) {
          const boxH = expLines.length * 12 + 8;
          ensureSpace(boxH + 4);
          drawRect(ML + 8, y - boxH, CW - 12, boxH, "0.97 0.97 0.95", "0.88 0.85 0.78", 0.45);
          drawRect(ML + 8, y - boxH, 2.5, boxH, "0.75 0.52 0.10", null);
          let ey = y - 11;
          expLines.forEach((ln) => {
            drawTextLine(ln, ML + 15, ey, "F3", 8.8, "0.24 0.27 0.33");
            ey -= 12;
          });
          y -= boxH + 4;
        }

        // Thin question separator
        y -= 4;
        if (y > MB + 8) {
          drawRect(ML, y, CW, 0.5, "0.88 0.90 0.93", null);
          y -= 10;
        }
      });
    };

    if (qList.length > 0) drawMcqList(qList, userAnswers, 0);
    if (exList.length > 0) {
      drawSectionBanner("ADDITIONAL HIGH-YIELD COVERAGE", `Extra Questions (+${exList.length}) - Solved`);
      drawMcqList(exList, null, qList.length);
    }
    if (wrList.length > 0) {
      if (qList.length > 0 || exList.length > 0) {
        drawSectionBanner("OFFICIAL WRITTEN & SHORT-ANSWER BANK", `${writtenSectionTitle || "Written & Complete Questions"} (${wrList.length}) - Solved`);
      }
      wrList.forEach((it, i) => {
        const qLines = wrapPdfText(`${i + 1}. ${it.q || ""}`, CW - 16, 10.5, true);
        const aLines = wrapPdfText(`Answer: ${it.ans || ""}`, CW - 28, 9.8, true);
        const nLines = it.note ? wrapPdfText(`Note: ${it.note}`, CW - 28, 8.8, false) : [];
        const aBoxH = aLines.length * 13 + 8;
        const nBoxH = nLines.length ? nLines.length * 12 + 8 : 0;
        const totalH = qLines.length * 14 + aBoxH + nBoxH + 18;
        ensureSpace(Math.min(totalH, 160));
        qLines.forEach((ln) => {
          ensureSpace(16);
          drawTextLine(ln, ML + 4, y - 11, "F2", 10.5, "0.08 0.11 0.18");
          y -= 14;
        });
        y -= 4;
        ensureSpace(aBoxH + 4);
        drawRect(ML + 8, y - aBoxH, CW - 12, aBoxH, "0.92 0.99 0.95", "0.65 0.89 0.78", 0.5);
        drawRect(ML + 8, y - aBoxH, 3.2, aBoxH, "0.04 0.58 0.40", null);
        let ay = y - 12;
        aLines.forEach((ln) => {
          drawTextLine(ln, ML + 16, ay, "F2", 9.8, "0.02 0.35 0.24");
          ay -= 13;
        });
        y -= aBoxH + 4;
        if (nLines.length) {
          ensureSpace(nBoxH + 4);
          drawRect(ML + 8, y - nBoxH, CW - 12, nBoxH, "0.97 0.97 0.95", "0.88 0.85 0.78", 0.45);
          let ny = y - 11;
          nLines.forEach((ln) => {
            drawTextLine(ln, ML + 15, ny, "F3", 8.8, "0.24 0.27 0.33");
            ny -= 12;
          });
          y -= nBoxH + 4;
        }
        y -= 4;
        if (y > MB + 8) {
          drawRect(ML, y, CW, 0.5, "0.88 0.90 0.93", null);
          y -= 10;
        }
      });
    }
    if (ops.length) pages.push(ops);
    if (pages.length === 0) pages.push([]);

    // Add clean footers with Page X of Y to every page
    const totalPages = pages.length;
    pages.forEach((pOps, pi) => {
      pOps.push("q 0.86 0.88 0.91 rg 42 34 511.28 0.5 re f Q");
      pOps.push(`BT /F1 8 Tf 0.45 0.49 0.56 rg 1 0 0 1 42 22 Tm (${pdfEscapeLit("MNU 2nd Wave 2023  |  Pharmacy Exam Platform  |  Solved Answer Key")}) Tj ET`);
      const pgLabel = `Page ${pi + 1} of ${totalPages}`;
      pOps.push(`BT /F2 8 Tf 0.35 0.39 0.46 rg 1 0 0 1 ${(PAGE_W - MR - pgLabel.length * 4.5).toFixed(2)} 22 Tm (${pdfEscapeLit(pgLabel)}) Tj ET`);
    });

    // Assemble valid PDF-1.4 binary
    const objs = [];
    const addObj = (body) => { objs.push(body); return objs.length; };
    const fontF1 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    const fontF2 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const fontF3 = addObj("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>");
    const pagesObjNum = objs.length + 1;
    objs.push(""); // placeholder for /Pages
    const pageObjNums = [];
    pages.forEach((pOps) => {
      const stream = pOps.join("\n");
      const contentNum = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
      const pNum = addObj(`<< /Type /Page /Parent ${pagesObjNum} 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 ${fontF1} 0 R /F2 ${fontF2} 0 R /F3 ${fontF3} 0 R >> >> /Contents ${contentNum} 0 R >>`);
      pageObjNums.push(pNum);
    });
    objs[pagesObjNum - 1] = `<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(" ")}] /Count ${pageObjNums.length} >>`;
    const catalogNum = addObj(`<< /Type /Catalog /Pages ${pagesObjNum} 0 R >>`);

    let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
    const offsets = [0];
    objs.forEach((body, idx) => {
      offsets.push(pdf.length);
      pdf += `${idx + 1} 0 obj\n${body}\nendobj\n`;
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
    for (let i = 1; i <= objs.length; i++) {
      pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root ${catalogNum} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return new Blob([bytes], { type: "application/pdf" });
  }

  // Universal Apple Liquid Glass Filling Download UI (Circular Ring + Liquid Fill Bar + Floating HUD)
  let _dlHudHideTimer = 0;
  function makeFillingRingSvg(pct) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    const dash = (56.55 * (1 - p / 100)).toFixed(2);
    return `<svg class="mnu-dl-ring-svg h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-opacity="0.24" stroke-width="2.3"/><circle class="mnu-dl-ring-arc" cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-dasharray="56.55" stroke-dashoffset="${dash}" transform="rotate(-90 12 12)"/><path d="M12 8.2v5.4m0 0-2.1-2.1m2.1 2.1 2.1-2.1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }

  function updateDownloadHud(pct, label, mode = "loading") {
    clearTimeout(_dlHudHideTimer);
    let hud = document.getElementById("mnuDlHud");
    if (!hud) {
      hud = document.createElement("div");
      hud.id = "mnuDlHud";
      hud.className = "mnu-dl-hud";
      hud.setAttribute("role", "status");
      hud.setAttribute("aria-live", "polite");
      document.body.appendChild(hud);
    }
    const p = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    hud.style.setProperty("--dl-pct", `${p}%`);
    hud.classList.toggle("is-done", mode === "done");
    hud.classList.toggle("is-err", mode === "error");
    const ic = mode === "done"
      ? `<svg class="h-4 w-4 shrink-0 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`
      : makeFillingRingSvg(p);
    hud.innerHTML = `<div class="mnu-dl-hud-row">${ic}<span class="mnu-dl-hud-label">${escapeHtml(label || "Downloading PDF…")}</span><span class="mnu-dl-hud-pct tabular-nums">${mode === "done" ? "100%" : p + "%"}</span></div><div class="mnu-dl-hud-track"><div class="mnu-dl-hud-bar"></div></div>`;
    requestAnimationFrame(() => hud.classList.add("is-visible"));
    hud.classList.remove("is-actionable");
    if (mode === "done" || mode === "error") {
      _dlHudHideTimer = setTimeout(() => { hud.classList.remove("is-visible"); }, 1900);
    }
  }

  let _readyHudBlobUrls = [];
  function showInteractiveDownloadReadyHud(fileName, blobOrFiles, directUrl, subtitleLabel) {
    clearTimeout(_dlHudHideTimer);
    if (_readyHudBlobUrls.length) {
      _readyHudBlobUrls.forEach((u) => { try { URL.revokeObjectURL(u); } catch (_) {} });
      _readyHudBlobUrls = [];
    }
    let hud = document.getElementById("mnuDlHud");
    if (!hud) {
      hud = document.createElement("div");
      hud.id = "mnuDlHud";
      hud.className = "mnu-dl-hud";
      hud.setAttribute("role", "status");
      hud.setAttribute("aria-live", "polite");
      document.body.appendChild(hud);
    }
    const isMulti = Array.isArray(blobOrFiles);
    const filesList = isMulti ? blobOrFiles : null;
    const singleBlob = isMulti ? null : blobOrFiles;
    const totalBytes = isMulti
      ? filesList.reduce((acc, f) => acc + (f ? f.size : 0), 0)
      : (singleBlob ? singleBlob.size : 0);
    const sizeMb = totalBytes > 0 ? `${(totalBytes / (1024 * 1024)).toFixed(1)} MB` : "";
    const labelText = subtitleLabel || `${fileName}${sizeMb ? ` (${sizeMb})` : ""}`;
    const btnText = isMulti ? `Tap to Save ${filesList.length} PDFs` : "Tap to Save";
    hud.style.setProperty("--dl-pct", "100%");
    hud.classList.remove("is-err");
    hud.classList.add("is-done", "is-actionable");
    const openLinkHtml = (!isMulti && directUrl)
      ? `<a class="mnu-dl-hud-open-link" href="${escapeHtml(directUrl)}" target="_blank" rel="noopener noreferrer">Open</a>`
      : "";
    hud.innerHTML = `<div class="mnu-dl-hud-row"><svg class="h-4 w-4 shrink-0 text-emerald-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span class="mnu-dl-hud-label">${escapeHtml(labelText)}</span><span class="mnu-dl-hud-pct">Ready</span></div><div class="mnu-dl-hud-actions"><button type="button" class="mnu-dl-hud-save-btn" id="mnuReadySaveBtn"><svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg><span>${escapeHtml(btnText)}</span></button>${openLinkHtml}<button type="button" class="mnu-dl-hud-close" id="mnuReadyCloseBtn" aria-label="Dismiss"><svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div>`;
    requestAnimationFrame(() => hud.classList.add("is-visible"));

    const dismiss = () => {
      hud.classList.remove("is-visible", "is-actionable");
      if (_readyHudBlobUrls.length) {
        const urls = _readyHudBlobUrls.slice();
        _readyHudBlobUrls = [];
        setTimeout(() => { urls.forEach((u) => { try { URL.revokeObjectURL(u); } catch (_) {} }); }, 20000);
      }
    };
    const closeBtn = hud.querySelector("#mnuReadyCloseBtn");
    if (closeBtn) closeBtn.addEventListener("click", dismiss);

    const saveBtn = hud.querySelector("#mnuReadySaveBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", async () => {
        // Fresh synchronous user gesture: unlocks native iOS Share Sheet for 1 or ALL PDFs at once!
        if (typeof navigator.share === "function" && typeof File === "function") {
          try {
            const shareFiles = isMulti
              ? filesList
              : (singleBlob ? [new File([singleBlob], fileName, { type: singleBlob.type || "application/pdf" })] : []);
            if (shareFiles.length && (!navigator.canShare || navigator.canShare({ files: shareFiles }))) {
              await navigator.share({ files: shareFiles });
              dismiss();
              updateDownloadHud(100, isMulti ? `Saved ${shareFiles.length} PDFs` : `Saved: ${fileName}`, "done");
              return;
            }
          } catch (e) {
            if (e && e.name === "AbortError") return;
          }
        }
        if (isMulti && filesList.length) {
          dismiss();
          filesList.forEach((f, idx) => {
            setTimeout(() => {
              const u = URL.createObjectURL(f);
              _readyHudBlobUrls.push(u);
              const a = document.createElement("a");
              a.href = u;
              a.download = f.name;
              a.rel = "noopener";
              a.style.display = "none";
              document.body.appendChild(a);
              a.click();
              setTimeout(() => a.remove(), 4000);
            }, idx * 320);
          });
          updateDownloadHud(100, `Downloading ${filesList.length} PDFs…`, "done");
          return;
        }
        if (singleBlob) {
          const u = URL.createObjectURL(singleBlob);
          _readyHudBlobUrls.push(u);
          const a = document.createElement("a");
          a.href = u;
          a.download = fileName;
          a.rel = "noopener";
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          setTimeout(() => a.remove(), 4000);
          dismiss();
          updateDownloadHud(100, `Saved: ${fileName}`, "done");
          return;
        }
        if (directUrl) {
          window.open(directUrl, "_blank", "noopener,noreferrer");
          dismiss();
        }
      });
    }
    _dlHudHideTimer = setTimeout(dismiss, 60000);
  }
  window.__mnuShowReadyDownloadHud = showInteractiveDownloadReadyHud;

  function setBtnDownloadProgress(btn, pct, shortLabel) {
    if (!btn) return;
    if (!btn.dataset.mnuOrigHtml) btn.dataset.mnuOrigHtml = btn.innerHTML;
    const p = Math.max(6, Math.min(100, Math.round(Number(pct) || 0)));
    btn.classList.add("mnu-dl-filling");
    btn.classList.remove("mnu-dl-done");
    btn.style.setProperty("--dl-pct", `${p}%`);
    btn.setAttribute("aria-busy", "true");
    btn.innerHTML = `<span class="relative z-[2] inline-flex items-center justify-center gap-1.5">${makeFillingRingSvg(p)}<span class="tabular-nums">${escapeHtml(shortLabel || `${p}%`)}</span></span>`;
  }

  function finishBtnDownloadProgress(btn, ok = true) {
    if (!btn) return;
    const orig = btn.dataset.mnuOrigHtml;
    if (ok) {
      btn.style.setProperty("--dl-pct", "100%");
      btn.classList.add("mnu-dl-done");
      btn.innerHTML = `<span class="relative z-[2] inline-flex items-center justify-center gap-1"><svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>Saved</span></span>`;
    }
    setTimeout(() => {
      btn.classList.remove("mnu-dl-filling", "mnu-dl-done");
      btn.style.removeProperty("--dl-pct");
      btn.removeAttribute("aria-busy");
      if (orig !== undefined) {
        btn.innerHTML = orig;
        delete btn.dataset.mnuOrigHtml;
      }
    }, ok ? 1400 : 350);
  }

  async function printExamQuestionsAsPdf(subjectName, examTitle, examSubtitle, questions, userAnswers, extraQuestions, writtenItems, writtenSectionTitle, triggerBtn = null) {
    const hasQ = Array.isArray(questions) && questions.length > 0;
    const hasEx = Array.isArray(extraQuestions) && extraQuestions.length > 0;
    const hasWr = Array.isArray(writtenItems) && writtenItems.length > 0;
    if (!hasQ && !hasEx && !hasWr) {
      showToast("No questions available to export.");
      return;
    }
    const shortTitle = (examTitle || "Solved Exam").slice(0, 34);
    try {
      setBtnDownloadProgress(triggerBtn, 32, "32%");
      updateDownloadHud(32, `Preparing ${shortTitle}…`, "loading");
      const pdfBlob = buildSolvedExamPdfBlob(subjectName, examTitle, examSubtitle, questions, userAnswers, extraQuestions, writtenItems, writtenSectionTitle);
      setBtnDownloadProgress(triggerBtn, 85, "85%");
      updateDownloadHud(85, `Saving ${shortTitle}…`, "loading");
      const slug = sanitizePdfWinAnsi(`${subjectName || "MNU"}-${examTitle || "Exam"}-Solved`).replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 72) || "MNU-Solved-Exam";
      const fileName = `${slug}.pdf`;
      const ua = navigator.userAgent || "";
      const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isInApp = /Telegram|WhatsApp|FBAN|FBAV|Instagram|Line\/|wv\)/i.test(ua);

      if ((isIOS || isInApp) && typeof navigator.share === "function" && typeof File === "function") {
        try {
          const pdfFile = new File([pdfBlob], fileName, { type: "application/pdf" });
          if (!navigator.canShare || navigator.canShare({ files: [pdfFile] })) {
            await navigator.share({ files: [pdfFile] });
            finishBtnDownloadProgress(triggerBtn, true);
            updateDownloadHud(100, `Saved: ${fileName}`, "done");
            return;
          }
        } catch (shareErr) {
          if (shareErr && shareErr.name === "AbortError") {
            finishBtnDownloadProgress(triggerBtn, false);
            updateDownloadHud(100, "Cancelled", "error");
            return;
          }
        }
      }

      const blobUrl = URL.createObjectURL(pdfBlob);
      if (isIOS || isInApp) {
        const opened = window.open(blobUrl, "_blank", "noopener");
        if (!opened) {
          const a = document.createElement("a");
          a.href = blobUrl;
          a.download = fileName;
          a.target = "_blank";
          a.rel = "noopener";
          a.style.display = "none";
          document.body.appendChild(a);
          a.click();
          setTimeout(() => a.remove(), 4000);
        }
        finishBtnDownloadProgress(triggerBtn, true);
        updateDownloadHud(100, "Opened PDF — Tap Share › Save or Print", "done");
        setTimeout(() => URL.revokeObjectURL(blobUrl), 90000);
        return;
      }

      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName;
      a.rel = "noopener";
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(blobUrl);
      }, 90000);
      finishBtnDownloadProgress(triggerBtn, true);
      updateDownloadHud(100, `Downloaded: ${fileName}`, "done");
    } catch (e) {
      finishBtnDownloadProgress(triggerBtn, false);
      updateDownloadHud(0, "Could not generate Solved PDF", "error");
      showToast("Could not generate Solved PDF — please try again.");
    }
  }

  async function printLecturePdfFile(url, title) {
    if (!url) return;
    showToast("Preparing Lecture PDF for print…");
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const ct = (res.headers.get("content-type") || "").toLowerCase();
      if (ct.includes("text/html")) throw new Error("Invalid PDF response");
      const blob = await res.blob();
      const pdfBlob = new Blob([blob], { type: "application/pdf" });
      const fileName = url.split("/").pop().split("?")[0] || "lecture.pdf";
      const ua = navigator.userAgent || "";
      const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isMob = isIOS || /Android/i.test(ua);
      if (isMob && navigator.share && navigator.canShare) {
        try {
          const file = new File([pdfBlob], fileName, { type: "application/pdf" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file] });
            return;
          }
        } catch (e) {
          if (e && e.name === "AbortError") return;
          if (isIOS) {
            showInteractiveDownloadReadyHud(fileName, pdfBlob, new URL(url, window.location.href).href, `Ready to Print/Save: ${fileName}`);
            return;
          }
        }
      }
      const objUrl = URL.createObjectURL(pdfBlob);
      if (isMob) {
        const w = window.open(objUrl, "_blank", "noopener");
        if (!w) showInteractiveDownloadReadyHud(fileName, pdfBlob, new URL(url, window.location.href).href, `Ready to Print/Save: ${fileName}`);
        setTimeout(() => URL.revokeObjectURL(objUrl), 60000);
        return;
      }
      const iframe = document.createElement("iframe");
      iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;opacity:0;pointer-events:none";
      iframe.src = objUrl;
      iframe.onload = () => {
        setTimeout(() => {
          try {
            iframe.contentWindow.focus();
            iframe.contentWindow.print();
          } catch (e) {
            window.open(objUrl, "_blank", "noopener");
          }
        }, 250);
      };
      document.body.appendChild(iframe);
      setTimeout(() => {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        URL.revokeObjectURL(objUrl);
      }, 60000);
    } catch (e) {
      showToast("Could not prepare PDF for print — try Download PDF.");
    }
  }

  /* ==========================================================================
     7. View Renderers (Home, Subject, Study, Progress, Quiz, Results, GiveName)
     ========================================================================== */
  function renderHome() {
    const schedule = EXAM_SCHEDULE.map((item) => ({ ...item, st: getExamStatus(item) }));
    const nextExam = schedule.find((item) => item.st.status !== "done");
    const doneFinalsCount = schedule.filter((item) => item.st.status === "done").length;
    const showSched = !!state.showFullSchedule;

    const withSchedule = SUBJECTS.map((sub) => {
      const sch = EXAM_SCHEDULE.find((s) => s.subjectName === sub.name) || null;
      const st = sch ? getExamStatus(sch) : null;
      const isDone = !!(st && st.status === "done");
      const cnt = getSubjectExamCount(sub);
      return { sub, sch, st, isDone, cnt };
    });

    const byDate = (a, b) => {
      if (a.sch && b.sch && a.sch.date !== b.sch.date) return a.sch.date.localeCompare(b.sch.date);
      return a.sub.name.localeCompare(b.sub.name);
    };

    const activeUpcoming = withSchedule.filter((x) => !x.isDone && x.cnt > 0).sort(byDate);
    const upcomingEmpty = withSchedule.filter((x) => !x.isDone && x.cnt === 0).sort(byDate);
    const completedSubjects = withSchedule.filter((x) => x.isDone).sort(byDate);

    const courseMeta = (sub, cnt) => {
      const qTotal = getSubjectTotalQuestions(sub);
      if (sub.id === "clinical-pharmacy-practice") return `${cnt} Lectures · ${qTotal} MCQs · Doctor Bank & PDFs`;
      if (sub.id === "medical-microbiology") return `${cnt} Lectures · ${qTotal} MCQs · Give Name & Final`;
      return `${cnt} Lectures · Exam Bank`;
    };

    const renderShowcaseCard = ({ sub, sch, st, isDone, cnt }, isFullWidth) => {
      const lecIds = getSubjectLectureIds(sub);
      const doneCnt = lecIds.filter((id) => progress.attempts[id] || (window.MNU_FX && window.MNU_FX.isLectureManuallyDone(id))).length;
      const pct = cnt > 0 ? Math.round((doneCnt / cnt) * 100) : 0;
      const mistakesCnt = Array.isArray(progress.mistakes[sub.id]) ? progress.mistakes[sub.id].length : 0;
      const isNext = !isDone && !!(nextExam && nextExam.subjectName === sub.name);
      const pillText = isDone
        ? (sch ? `Completed · ${formatShortDate(sch.date)}` : "Completed")
        : isNext && sch
          ? `Up Next · ${formatShortDate(sch.date)}`
          : sch && st
            ? `${formatShortDate(sch.date)} · ${st.shortLabel}`
            : "Active Course";

      const subAccent = getSubjectAccent(sub.id);
      return `
        <button
          type="button"
          data-subject-id="${sub.id}"
          style="--subject-accent:${subAccent}"
          class="group subject-card subject-accent-card mnu-tilt-card ${isDone ? "surface-obsidian opacity-85 hover:opacity-100" : "bento-featured gold-rim surface-gold"} surface-interactive ${isFullWidth ? "lg:col-span-2" : ""} flex flex-col justify-between rounded-3xl p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
        >
          <div class="flex items-center gap-4 sm:gap-5">
            ${renderUiIconBadge(sub.icon, "xl", subAccent)}
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                ${isDone ? `
                  <span class="tabular-nums inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                    <svg width="12" height="12" class="mnu-draw-icon h-3 w-3 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path pathLength="1" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                    ${pillText}
                  </span>
                ` : `
                  <span class="status-available-pill tabular-nums">
                    <span class="status-available-dot" aria-hidden="true"></span>
                    ${pillText}
                  </span>
                `}
                ${mistakesCnt > 0 ? `
                  <span class="tabular-nums inline-flex items-center rounded-full border border-rose-400/35 bg-rose-500/12 px-2 py-0.5 text-[10px] font-bold text-rose-200">
                    ${mistakesCnt} ${mistakesCnt === 1 ? "Mistake" : "Mistakes"}
                  </span>
                ` : ""}
              </div>
              <h3 class="mt-2 text-base font-extrabold tracking-tight text-white sm:text-xl leading-snug">${escapeHtml(sub.name)}</h3>
              <p class="tabular-nums mt-1 text-xs font-medium text-slate-300/90">${courseMeta(sub, cnt)}</p>
            </div>
          </div>

          <div class="mt-5 flex items-center justify-between gap-4 border-t border-white/[0.10] pt-4">
            <div class="flex items-center gap-3 min-w-0">
              <div class="mnu-sub-ring mnu-tilt-pop" aria-label="${pct}% completed">
                <svg viewBox="0 0 56 56" aria-hidden="true">
                  <circle class="mnu-sub-ring-track" cx="28" cy="28" r="23" />
                  <circle class="mnu-sub-ring-fill" cx="28" cy="28" r="23" stroke-dasharray="144.51" stroke-dashoffset="${(144.51 * (1 - pct / 100)).toFixed(2)}" />
                </svg>
                <span class="mnu-sub-ring-val">${pct}%</span>
              </div>
              <div class="min-w-0">
                <div class="tabular-nums text-xs font-bold text-white">${doneCnt} / ${cnt} Done</div>
                <div class="mt-1 h-1.5 w-24 sm:w-28 overflow-hidden rounded-full bg-white/[0.10]">
                  <div class="subject-accent-bar h-full rounded-full transition-[width] duration-500" style="width: ${pct}%"></div>
                </div>
              </div>
            </div>
            <span class="${isDone ? "lec-glass-btn" : "lec-cta-gold mnu-glint-sweep"} shrink-0">
              <span>${isDone ? "Review" : "Open Course"}</span>
              <span class="${isDone ? "inline-flex" : "lec-cta-arrow"}">
                <svg width="13" height="13" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </span>
            </span>
          </div>
        </button>
      `;
    };

    return `
      <div class="${viewWrapCls()}">
        <!-- Royal Institutional Masthead (8 cols) & Compact Next Exam Card (4 cols) -->
        <section class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
          ${(() => {
            const totalUnlockedLecs = withSchedule.reduce((acc, x) => acc + (x.cnt > 0 ? x.cnt : 0), 0);
            const totalDoneLecs = withSchedule.reduce((acc, x) => {
              if (x.cnt <= 0) return acc;
              const ids = getSubjectLectureIds(x.sub);
              return acc + ids.filter((id) => progress.attempts[id] || (window.MNU_FX && window.MNU_FX.isLectureManuallyDone(id))).length;
            }, 0);
            const resumeTarget = (activeUpcoming[0] && activeUpcoming[0].sub) || (completedSubjects[0] && completedSubjects[0].sub) || null;
            return `
          <div id="homeHeroMasthead" class="sheen-card mnu-tilt-card gold-rim surface-gold flex items-center rounded-3xl p-4 sm:p-6 lg:col-span-8">
            <div class="mnu-hero-stack">
              <div class="mnu-hero-capsule mnu-tilt-pop">
                <div class="mnu-hero-capsule-inner">
                  <img
                    decoding="async"
                    fetchpriority="high"
                    src="${MNU_LOGO_URI}"
                    alt="MNU 2nd Wave 2023 Crest"
                    width="74"
                    height="74"
                    class="mnu-hero-crest-img"
                  />
                  <div class="mnu-hero-brand">
                    <p class="mnu-hero-eyebrow">Mansoura National University · PharmD L4</p>
                    <h1 translate="no" class="mnu-hero-title">
                      <span class="gold-gradient-text">MNU 2nd Wave 2023</span>
                    </h1>
                  </div>
                </div>
              </div>

            </div>
          </div>`;
          })()}

          <div class="sheen-card mnu-tilt-card mnu-next-card group surface-obsidian flex flex-col justify-between rounded-3xl p-4 sm:p-5 lg:col-span-4">
            <div>
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90">
                  ${nextExam ? "Next Exam" : "Finals Done"}
                </span>
                <span class="tabular-nums text-[10px] font-semibold text-slate-400">
                  ${doneFinalsCount}/${schedule.length} Done
                </span>
              </div>

              <div class="mt-2.5 flex items-center gap-3">
                ${renderUiIconBadge(STUDIO_ASSETS.schedule, "sm", "#d4af37")}
                <div class="min-w-0">
                  ${nextExam ? `
                    <h2 class="truncate text-xs font-extrabold text-white sm:text-sm">${escapeHtml(nextExam.name)}</h2>
                    <p class="tabular-nums mt-0.5 text-[11px] text-slate-400">${nextExam.day}, ${formatShortDate(nextExam.date)} · ${nextExam.timeLabel}</p>
                  ` : `
                    <h2 class="text-xs font-extrabold text-amber-200 sm:text-sm">All Finals Completed</h2>
                    <p class="mt-0.5 text-[11px] text-slate-400">Best of luck, 2nd Wave 2023.</p>
                  `}
                </div>
              </div>

              ${nextExam && nextExam.st.status !== "live" ? (() => {
                const targetMs = getExamStartUtcMs(nextExam);
                const c = formatLiveCountdownParts(targetMs);
                const urgent = nextExam.st.status === "today";
                return `
                  <div id="homeLiveClock" data-target-ms="${targetMs}" class="mnu-pro-countdown ${urgent ? "is-urgent" : ""}" aria-label="Time remaining until ${escapeHtml(nextExam.name)}">
                    <div class="mnu-cd-unit"><span id="cdDays" class="mnu-cd-val">${c.d}</span><span class="mnu-cd-lbl">Days</span></div>
                    <div class="mnu-cd-unit"><span id="cdHrs" class="mnu-cd-val">${c.h}</span><span class="mnu-cd-lbl">Hrs</span></div>
                    <div class="mnu-cd-unit"><span id="cdMin" class="mnu-cd-val">${c.m}</span><span class="mnu-cd-lbl">Min</span></div>
                    <div class="mnu-cd-unit is-sec"><span id="cdSec" class="mnu-cd-val">${c.s}</span><span class="mnu-cd-lbl">Sec</span></div>
                  </div>
                `;
              })() : ""}
            </div>

            <div class="mt-3 flex items-center justify-between gap-2 border-t border-white/[0.09] pt-2.5">
              ${nextExam ? `
                <span class="forge-status-pill ${nextExam.st.status === "today" || nextExam.st.status === "live" ? "is-urgent" : "is-gold"} tabular-nums">
                  <span class="forge-pulse-dot" aria-hidden="true"></span>
                  <span>${nextExam.st.label}</span>
                </span>
              ` : `
                <span class="forge-status-pill is-done">
                  <span class="inline-flex items-center gap-1">${IC.check}Completed</span>
                </span>
              `}

              <button id="toggleScheduleBtn" type="button" aria-expanded="${showSched ? "true" : "false"}" aria-controls="scheduleAccordionWrap" class="inline-flex min-h-[32px] items-center gap-1 rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold text-slate-200 transition-colors hover:border-amber-400/40 hover:bg-white/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                <svg width="13" height="13" class="h-3.5 w-3.5 shrink-0 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="17" rx="3" fill="currentColor" fill-opacity="0.14" />
                  <path d="M8 2v4m8-4v4M3 10h18" />
                </svg>
                <span id="toggleScheduleLabel">${showSched ? "Hide" : "Schedule"}</span>
                <svg id="toggleScheduleChev" width="12" height="12" class="h-3 w-3 transition-transform duration-300 ${showSched ? "rotate-180" : ""}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        <!-- Expandable Official Final Exam Timetable (Smooth 0fr <-> 1fr Symmetric Accordion!) -->
        <div id="scheduleAccordionWrap" class="mnu-accordion ${showSched ? "is-open" : ""}" aria-hidden="${showSched ? "false" : "true"}">
          <div class="mnu-accordion-inner">
            <section class="surface-obsidian mt-4 rounded-3xl p-4 sm:p-5">
              <div class="mb-3 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2.5">
                <h2 class="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300/90">Official Level 4 Schedule</h2>
                <span class="text-[10px] text-slate-400">Egypt Time (Africa/Cairo)</span>
              </div>
              <div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                ${schedule.map((item) => {
                  const isDone = item.st.status === "done";
                  const isHot = item.st.status === "today" || item.st.status === "live";
                  const cls = isDone
                    ? "border-white/10 bg-white/[0.03] text-slate-400"
                    : isHot
                      ? "border-rose-400/40 bg-rose-500/15 text-rose-200"
                      : "border-amber-400/30 bg-amber-400/10 text-amber-200";
                  return `
                    <div class="flex items-center justify-between gap-2 rounded-2xl border border-white/[0.07] ${isDone ? "opacity-55" : "bg-white/[0.03]"} px-3 py-2.5">
                      <div class="min-w-0">
                        <div class="truncate text-xs font-bold ${isDone ? "text-slate-400 line-through" : "text-white"}">${escapeHtml(item.name)}</div>
                        <div class="tabular-nums mt-0.5 text-[10px] text-slate-400">${item.day}, ${formatShortDate(item.date)} • ${item.timeLabel}</div>
                      </div>
                      <span class="tabular-nums shrink-0 rounded-lg border px-2 py-0.5 text-[10px] font-bold ${cls}">${item.st.shortLabel}</span>
                    </div>
                  `;
                }).join("")}
              </div>
            </section>
          </div>
        </div>

        <!-- 1) Up Next & Active Courses -->
        ${activeUpcoming.length ? `
          <section id="subjectsSection" class="mt-7 scroll-mt-24">
            <div class="flex items-baseline justify-between gap-2">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/90">Focus Now</p>
                <h2 class="mt-0.5 text-lg font-extrabold tracking-tight text-white sm:text-2xl">Up Next</h2>
              </div>
              <span class="tabular-nums text-[11px] font-semibold text-amber-300/85">${activeUpcoming.length} Active</span>
            </div>
            <div class="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
              ${activeUpcoming.map((item) => renderShowcaseCard(item, activeUpcoming.length === 1)).join("")}
            </div>
          </section>
        ` : ""}

        <!-- 2) Upcoming Finals -->
        ${upcomingEmpty.length ? `
          <section class="mt-8">
            <div class="flex items-baseline justify-between gap-2">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/80">Upcoming Finals</p>
                <h2 class="mt-0.5 text-base font-extrabold tracking-tight text-white sm:text-xl">Scheduled Subjects</h2>
              </div>
              <span class="tabular-nums text-[11px] font-semibold text-slate-400">${upcomingEmpty.length} Scheduled</span>
            </div>
            <div class="mt-3 flex flex-col gap-2">
              ${upcomingEmpty.map(({ sub, sch, st }) => `
                <button
                  type="button"
                  data-subject-id="${sub.id}"
                  class="group subject-card upcoming-full-card surface-obsidian surface-interactive flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left sm:px-4 sm:py-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
                >
                  <div class="flex min-w-0 flex-1 items-center gap-3">
                    ${renderUiIconBadge(sub.icon, "xs", getSubjectAccent(sub.id))}
                    <div class="min-w-0 flex-1">
                      <h3 class="truncate text-xs font-bold text-white sm:text-sm">${escapeHtml(sub.name)}</h3>
                    </div>
                  </div>
                  <div class="flex shrink-0 items-center gap-2">
                    <span class="tabular-nums inline-flex items-center rounded-lg border border-amber-400/20 bg-amber-400/[0.07] px-2.5 py-1 text-[10px] font-semibold text-amber-200/90 sm:text-[11px]">
                      ${sch && st ? `${sch.day} ${formatShortDate(sch.date)} · ${st.shortLabel}` : "Coming Soon"}
                    </span>
                    <svg class="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-amber-200 ui-ic-right" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="m176 128l-80 80V48Z" opacity=".2"/><path d="m181.66 122.34l-80-80A8 8 0 0 0 88 48v160a8 8 0 0 0 13.66 5.66l80-80a8 8 0 0 0 0-11.32M104 188.69V67.31L164.69 128Z"/></g></svg>
                  </div>
                </button>
              `).join("")}
            </div>
          </section>
        ` : ""}

        <!-- 3) Completed Exams -->
        ${completedSubjects.length ? `
          <section class="mt-9">
            <div class="flex items-baseline justify-between gap-2">
              <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">Completed Exams</p>
              <span class="tabular-nums text-[10px] font-medium text-slate-500">${completedSubjects.length} Finished</span>
            </div>
            <div class="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-2">
              ${completedSubjects.map((item) => renderShowcaseCard(item, completedSubjects.length === 1)).join("")}
            </div>
          </section>
        ` : ""}
      </div>
    `;
  }

  function renderSubjectLoading(sub) {
    return `
      <div class="${viewWrapCls()}">
        <button id="backToHomeBtn" type="button" class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-1 text-xs font-semibold text-slate-400 hover:text-amber-300 transition-colors">
          ${IC.left}<span>All Subjects</span>
        </button>
        <div class="gold-rim surface-gold mt-4 flex flex-col items-center justify-center rounded-3xl p-12 text-center">
          ${renderUiIconBadge(sub.icon, "lg", getSubjectAccent(sub.id))}
          <h2 class="mt-4 text-lg font-bold text-white">Loading ${escapeHtml(sub.name)}…</h2>
          <p class="mt-1 text-xs text-slate-400">Preparing exams &amp; study summaries…</p>
          <div class="mt-4 h-1.5 w-40 overflow-hidden rounded-full bg-white/10">
            <div class="splash-bar-fill h-full w-full origin-left rounded-full bg-gradient-to-r from-amber-500 via-yellow-200 to-amber-400"></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSubject() {
    const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
    if (!sub) {
      state.view = "home";
      return renderHome();
    }
    if (!sub.loaded && sub.dataFile) return renderSubjectLoading(sub);

    const lecList = sub.lectures || [];
    const totalQ = getSubjectTotalQuestions(sub);
    const pdfLecs = lecList.filter((l) => !!l.pdfUrl);
    const totalPdfCount = pdfLecs.length + getDoctorBanks(sub).filter((db) => !!db.pdfUrl).length;
    const doneLecs = lecList.filter((l) => progress.attempts[l.id] || (window.MNU_FX && window.MNU_FX.isLectureManuallyDone(l.id)));
    const attemptedLecs = lecList.filter((l) => progress.attempts[l.id]);
    const avgBest = attemptedLecs.length > 0
      ? Math.round(attemptedLecs.reduce((acc, l) => acc + (progress.attempts[l.id].bestPct || 0), 0) / attemptedLecs.length)
      : null;

    const lecQuery = normalizeSearchText(state.lectureSearchQuery);
    const filteredLecs = lecQuery
      ? lecList.filter((l) => normalizeSearchText(`${l.number} ${l.title} ${l.subtitle || ""}`).includes(lecQuery))
      : lecList;

    const mistakesQs = getSubjectMistakeQuestions(sub);
    const mistakesCnt = mistakesQs.length;
    const dueCnt = getSubjectDueReviewCount(sub);

    return `
      <div class="${viewWrapCls()}">
        <nav aria-label="Breadcrumb" class="flex items-center gap-2 text-xs text-slate-400">
          <button id="backToHomeBtn" type="button" class="inline-flex min-h-[34px] items-center gap-1 rounded-lg px-1 font-semibold text-slate-400 hover:text-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
            <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Subjects
          </button>
          <span class="text-slate-600" aria-hidden="true">/</span>
          <span class="truncate font-semibold text-slate-200">${escapeHtml(sub.name)}</span>
        </nav>

        <!-- Subject Masthead -->
        <section data-vt-subject-hero class="sheen-card gold-rim surface-gold subject-accent-card mt-3 rounded-3xl p-4 sm:p-5">
          <div class="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-3.5">
                ${renderUiIconBadge(sub.icon, "lg", getSubjectAccent(sub.id))}
                <div class="min-w-0">
                  <h1 class="text-xl font-extrabold tracking-tight text-white sm:text-3xl leading-tight">${escapeHtml(sub.name)}</h1>
                  <div class="tabular-nums mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
                    <span class="forge-mini-tag is-gold">${lecList.length} Lectures</span>
                    <span class="forge-mini-tag">${totalQ} MCQs</span>
                    <span class="forge-mini-tag is-emerald">${doneLecs.length}/${lecList.length} Done${avgBest !== null ? ` · ${avgBest}%` : ""}</span>
                  </div>
                </div>
              </div>
            </div>
            ${totalPdfCount >= 1 ? `
              <div class="sm:shrink-0">
                <button id="downloadAllPdfsBtn" type="button" title="Download all ${totalPdfCount} lecture PDFs as ZIP" class="mnu-download-all-hero lg-dl-pill w-full sm:w-auto inline-flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-xs font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                  <span class="inline-flex items-center gap-2.5">
                    <span class="lg-dl-icon-orb" aria-hidden="true">
                      <svg width="19" height="19" class="pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".30" d="M3.5 14.5C3.5 13.67 4.17 13 5 13h14c.83 0 1.5.67 1.5 1.5v2.75A3.75 3.75 0 0 1 16.75 21h-9.5A3.75 3.75 0 0 1 3.5 17.25V14.5Z"/><path fill="currentColor" opacity=".55" d="M7.5 17a.75.75 0 0 1 .75-.75h7.5a.75.75 0 0 1 0 1.5h-7.5A.75.75 0 0 1 7.5 17Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 2.75a1 1 0 0 1 1 1v7.34l2.22-2.22a1 1 0 1 1 1.41 1.41l-3.92 3.92a1 1 0 0 1-1.42 0L7.37 10.28a1 1 0 1 1 1.41-1.41L11 11.09V3.75a1 1 0 0 1 1-1Z"/></g></svg>
                    </span>
                    <span class="text-[13px] font-extrabold tracking-tight">Download All PDFs</span>
                  </span>
                  <span class="lg-dl-count tabular-nums">${totalPdfCount} ZIP</span>
                </button>
              </div>
            ` : ""}
          </div>
        </section>

        ${sub.finalExam || getDoctorBanks(sub).length > 0 || lecList.length > 0 ? `
          <!-- Featured Assessments -->
          <section class="mt-6">
            <h2 class="text-base font-extrabold tracking-tight text-white sm:text-lg">Featured Assessments</h2>

            <div class="mt-2.5 flex flex-col gap-2.5">
              ${getDoctorBanks(sub).map((db) => {
                const att = progress.attempts[db.id];
                const saved = getSavedQuiz(db.id, db.questions.length);
                const sol = getCompletedSolution(db.id);
                return `
                  <div class="group forge-acc-item emerald-rim surface-obsidian rounded-2xl border border-emerald-400/25">
                    <div class="forge-acc-head flex items-center gap-3 px-3.5 py-3 cursor-pointer select-none" role="button" tabindex="0" aria-expanded="false">
                      ${renderUiIconBadge(STUDIO_ASSETS.doctorBank, "sm", "#3b82f6")}
                      <div class="min-w-0 flex-1">
                        <h3 class="text-sm font-extrabold text-white leading-snug sm:text-[15px]">${escapeHtml(db.title)}</h3>
                        ${db.subtitle ? `<p class="mt-0.5 text-[11px] font-medium text-slate-400 leading-snug line-clamp-1">${escapeHtml(db.subtitle)}</p>` : ""}
                        <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span class="forge-mini-tag is-emerald tabular-nums">${db.questions.length} MCQs</span>
                          ${att ? `<span class="forge-mini-tag is-emerald tabular-nums inline-flex items-center gap-1"><svg class="uim-micro-ic uim-check-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88"/></g></svg><span>${att.bestPct}%</span></span>` : ""}
                          ${saved ? `<span class="forge-mini-tag is-gold tabular-nums inline-flex items-center gap-1"><svg class="uim-micro-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88M112 96v64a8 8 0 0 1-16 0V96a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0V96a8 8 0 0 1 16 0"/></g></svg><span>Q${saved.currentIndex + 1}</span></span>` : ""}
                        </div>
                      </div>
                      <span class="forge-acc-chev shrink-0" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>
                    </div>
                    <div class="forge-acc-body" aria-hidden="true">
                      <div class="forge-acc-inner">
                        <div class="forge-acc-content border-t border-white/[0.07] px-3.5 pb-3.5 pt-3">
                          <div class="mnu-lec-dock">
                            <button type="button" data-dr-bank-id="${escapeHtml(db.id)}" class="start-doctor-bank-btn mnu-lec-primary-cta mnu-cta-emerald mnu-glint-sweep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                              <span class="mnu-lec-cta-icon" aria-hidden="true"><svg class="h-[20px] w-[20px] shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 32a96 96 0 1 0 96 96a96 96 0 0 0-96-96m-20 136V88l64 40Z" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m48.24-94.78l-64-40A8 8 0 0 0 100 88v80a8 8 0 0 0 12.24 6.78l64-40a8 8 0 0 0 0-13.56M116 153.57v-51.14L156.91 128Z"/></g></svg></span>
                              <span>${saved ? `Continue (Q${saved.currentIndex + 1})` : `MCQs (${db.questions.length})`}</span>
                            </button>
                            <div class="mnu-lec-tiles">
                              ${db.pdfUrl ? `
                                <button type="button" data-pdf-url="${escapeHtml(db.pdfUrl)}" data-pdf-title="${escapeHtml(`${sub.name} — ${db.title}`)}" title="Read Doctor Bank PDF inside platform" class="view-pdf-btn mnu-tile-btn mnu-tile-slides focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75">
                                  <span class="mnu-tile-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4 10.5V2.75H20V10.5C20 13.5641 20 15.0962 18.9958 16.0481C17.9916 17 16.3753 17 13.1429 17H10.8571C7.62465 17 6.00841 17 5.00421 16.0481C4 15.0962 4 13.5641 4 10.5Z" opacity=".48"/><path fill="currentColor" d="M12.75 17V20.5361L14.3359 21.3291C14.7061 21.5144 14.8558 21.9646 14.6709 22.335C14.4857 22.7054 14.0355 22.8559 13.665 22.6709L12 21.8389L10.3359 22.6709C9.96545 22.8561 9.51434 22.7054 9.3291 22.335C9.14421 21.9646 9.29471 21.5143 9.66504 21.3291L11.25 20.5361V17H12.75Z"/><path fill="currentColor" d="M22 1.25C22.4142 1.25 22.75 1.58579 22.75 2C22.75 2.41421 22.4142 2.75 22 2.75H2C1.58579 2.75 1.25 2.41421 1.25 2C1.25 1.58579 1.58579 1.25 2 1.25H22Z"/></svg></span>
                                  <span class="mnu-tile-lbl">PDF</span>
                                </button>
                                <button type="button" data-pdf-url="${escapeHtml(db.pdfUrl)}" data-pdf-name="${escapeHtml(db.pdfName || db.pdfUrl.split("?")[0].split("/").pop() || "doctor-bank.pdf")}" title="Download Doctor Bank PDF" aria-label="Download Doctor Bank PDF" class="download-pdf-btn mnu-tile-btn mnu-tile-pdf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                  <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".36" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg></span>
                                  <span class="mnu-tile-lbl">Save</span>
                                </button>
                              ` : ""}
                              <button type="button" data-dr-bank-id="${escapeHtml(db.id)}" title="Download Solved Doctor Bank MCQs as PDF" class="print-doctor-bank-pdf-btn mnu-tile-btn mnu-tile-solved focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 88h-56V32Z" opacity=".2"/><path d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                                <span class="mnu-tile-lbl">Solved</span>
                              </button>
                              ${saved ? `
                                <button type="button" data-dr-bank-id="${escapeHtml(db.id)}" title="Restart Doctor Bank" class="restart-doctor-bank-btn mnu-tile-btn focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                  <span class="mnu-tile-ic" aria-hidden="true"><svg class="h-[19px] w-[19px]" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M216 128a88 88 0 1 1-88-88a88 88 0 0 1 88 88" opacity=".2"/><path d="M224 48v48a8 8 0 0 1-8 8h-48a8 8 0 0 1 0-16h28.69l-14.63-14.63a79.56 79.56 0 0 0-56.13-23.43h-.45a79.52 79.52 0 0 0-55.89 22.77a8 8 0 0 1-11.18-11.44a96 96 0 0 1 135 .79L208 76.69V48a8 8 0 0 1 16 0m-37.59 135.29a80 80 0 0 1-112.47-.66L59.31 168H88a8 8 0 0 0 0-16H40a8 8 0 0 0-8 8v48a8 8 0 0 0 16 0v-28.69l14.63 14.63A95.43 95.43 0 0 0 130 222.06h.53a95.36 95.36 0 0 0 67.07-27.33a8 8 0 0 0-11.18-11.44Z"/></g></svg></span>
                                  <span class="mnu-tile-lbl">Restart</span>
                                </button>
                              ` : ""}
                              ${sol ? `
                                <button type="button" data-review-key="${escapeHtml(db.id)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn mnu-tile-btn mnu-tile-review focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75">
                                  <span class="mnu-tile-ic" aria-hidden="true"><svg class="h-[19px] w-[19px]" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 56c-80 0-112 72-112 72s32 72 112 72s112-72 112-72s-32-72-112-72m0 112a40 40 0 1 1 40-40a40 40 0 0 1-40 40" opacity=".2"/><path d="M247.31 124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57 61.26 162.88 48 128 48S61.43 61.26 36.34 86.35C17.51 105.18 9 124 8.69 124.76a8 8 0 0 0 0 6.5c.35.79 8.82 19.57 27.65 38.4C61.43 194.74 93.12 208 128 208s66.57-13.26 91.66-38.34c18.83-18.83 27.3-37.61 27.65-38.4a8 8 0 0 0 0-6.5M128 192c-30.78 0-57.67-11.19-79.93-33.25A133.5 133.5 0 0 1 25 128a133.3 133.3 0 0 1 23.07-30.75C70.33 75.19 97.22 64 128 64s57.67 11.19 79.93 33.25A133.5 133.5 0 0 1 231.05 128c-7.21 13.46-38.62 64-103.05 64m0-112a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32"/></g></svg></span>
                                  <span class="mnu-tile-lbl">Review</span>
                                </button>
                              ` : ""}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                `;
              }).join("")}

              ${sub.finalExam ? (() => {
                const att = progress.attempts[sub.finalExam.id];
                const saved = getSavedQuiz(sub.finalExam.id, sub.finalExam.questions.length);
                const sol = getCompletedSolution(sub.finalExam.id);
                return `
                  <div class="group forge-acc-item gold-rim surface-gold rounded-2xl">
                    <div class="forge-acc-head flex items-center gap-3 px-3.5 py-3 cursor-pointer select-none" role="button" tabindex="0" aria-expanded="false">
                      ${renderUiIconBadge(STUDIO_ASSETS.finalExam, "sm", "#d4af37")}
                      <div class="min-w-0 flex-1">
                        <h3 class="text-sm font-extrabold text-white leading-snug sm:text-[15px]">${escapeHtml(sub.finalExam.title)}</h3>
                        <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span class="forge-mini-tag is-gold tabular-nums">${sub.finalExam.questions.length} Qs</span>
                          ${att ? `<span class="forge-mini-tag is-emerald tabular-nums inline-flex items-center gap-1"><svg class="uim-micro-ic uim-check-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88"/></g></svg><span>${att.bestPct}%</span></span>` : ""}
                          ${saved ? `<span class="forge-mini-tag is-gold tabular-nums inline-flex items-center gap-1"><svg class="uim-micro-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88M112 96v64a8 8 0 0 1-16 0V96a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0V96a8 8 0 0 1 16 0"/></g></svg><span>Q${saved.currentIndex + 1}</span></span>` : ""}
                        </div>
                      </div>
                      <span class="forge-acc-chev shrink-0" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>
                    </div>
                    <div class="forge-acc-body" aria-hidden="true">
                      <div class="forge-acc-inner">
                        <div class="forge-acc-content border-t border-white/[0.07] px-3.5 pb-3.5 pt-3">
                          <p class="mb-2.5 text-[11.5px] leading-relaxed text-slate-300/85">${escapeHtml(sub.finalExam.subtitle)}</p>
                          <div class="mnu-lec-dock">
                            <button id="startFinalExamBtn" type="button" class="mnu-lec-primary-cta mnu-glint-sweep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                              <span class="mnu-lec-cta-icon" aria-hidden="true"><svg class="h-[20px] w-[20px] shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M216 113.07v53.22a8 8 0 0 1-2 5.31c-11.3 12.59-38.9 36.4-86 36.4s-74.68-23.81-86-36.4a8 8 0 0 1-2-5.31v-53.22L128 160Z" opacity=".2"/><path d="m251.76 88.94l-120-64a8 8 0 0 0-7.52 0l-120 64a8 8 0 0 0 0 14.12L32 117.87v48.42a15.9 15.9 0 0 0 4.06 10.65C49.16 191.53 78.51 216 128 216a130 130 0 0 0 48-8.76V240a8 8 0 0 0 16 0v-40.49a115.6 115.6 0 0 0 27.94-22.57a15.9 15.9 0 0 0 4.06-10.65v-48.42l27.76-14.81a8 8 0 0 0 0-14.12M128 200c-43.27 0-68.72-21.14-80-33.71V126.4l76.24 40.66a8 8 0 0 0 7.52 0L176 143.47v46.34c-12.6 5.88-28.48 10.19-48 10.19m80-33.75a97.8 97.8 0 0 1-16 14.25v-45.57l16-8.53Zm-20-47.31l-.22-.13l-56-29.87a8 8 0 0 0-7.52 14.12L171 128l-43 22.93L25 96l103-54.93L231 96Z"/></g></svg></span>
                              <span>${saved ? `Continue (Q${saved.currentIndex + 1})` : sol ? "Retake Final" : "Start Final Exam"}</span>
                            </button>
                            <div class="mnu-lec-tiles">
                              <button id="printFinalExamPdfBtn" type="button" title="Download Solved Final Exam as PDF" class="mnu-tile-btn mnu-tile-solved focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 88h-56V32Z" opacity=".2"/><path d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                                <span class="mnu-tile-lbl">Solved PDF</span>
                              </button>
                              ${sol ? `
                                <button type="button" data-review-key="${escapeHtml(sub.finalExam.id)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn mnu-tile-btn mnu-tile-review focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75">
                                  <span class="mnu-tile-ic" aria-hidden="true"><svg class="h-[19px] w-[19px]" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 56c-80 0-112 72-112 72s32 72 112 72s112-72 112-72s-32-72-112-72m0 112a40 40 0 1 1 40-40a40 40 0 0 1-40 40" opacity=".2"/><path d="M247.31 124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57 61.26 162.88 48 128 48S61.43 61.26 36.34 86.35C17.51 105.18 9 124 8.69 124.76a8 8 0 0 0 0 6.5c.35.79 8.82 19.57 27.65 38.4C61.43 194.74 93.12 208 128 208s66.57-13.26 91.66-38.34c18.83-18.83 27.3-37.61 27.65-38.4a8 8 0 0 0 0-6.5M128 192c-30.78 0-57.67-11.19-79.93-33.25A133.5 133.5 0 0 1 25 128a133.3 133.3 0 0 1 23.07-30.75C70.33 75.19 97.22 64 128 64s57.67 11.19 79.93 33.25A133.5 133.5 0 0 1 231.05 128c-7.21 13.46-38.62 64-103.05 64m0-112a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32"/></g></svg></span>
                                  <span class="mnu-tile-lbl">Review</span>
                                </button>
                              ` : ""}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                `;
              })() : ""}

              ${(() => { const gnBank = getGiveNameBank(sub); return gnBank ? `
                  <div class="group forge-acc-item gold-rim surface-obsidian rounded-2xl border border-amber-400/28">
                    <div class="forge-acc-head flex items-center gap-3 px-3.5 py-3 cursor-pointer select-none" role="button" tabindex="0" aria-expanded="false">
                      ${renderUiIconBadge("notes", "sm", "#f59e0b")}
                      <div class="min-w-0 flex-1">
                        <h3 class="text-sm font-extrabold text-white leading-snug sm:text-[15px]">${escapeHtml(gnBank.writtenLabel || "Written & Complete")}</h3>
                        <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <span class="forge-mini-tag is-gold tabular-nums">${gnBank.giveName.length} Qs</span>
                        </div>
                      </div>
                      <span class="forge-acc-chev shrink-0" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>
                    </div>
                    <div class="forge-acc-body" aria-hidden="true">
                      <div class="forge-acc-inner">
                        <div class="forge-acc-content border-t border-white/[0.07] px-3.5 pb-3.5 pt-3">
                          <div class="mnu-lec-dock">
                            <button id="openGiveNameBtn" type="button" class="mnu-lec-primary-cta mnu-glint-sweep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                              <span class="mnu-lec-cta-icon" aria-hidden="true"><svg class="h-[20px] w-[20px] shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 32a96 96 0 1 0 96 96a96 96 0 0 0-96-96m-20 136V88l64 40Z" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m48.24-94.78l-64-40A8 8 0 0 0 100 88v80a8 8 0 0 0 12.24 6.78l64-40a8 8 0 0 0 0-13.56M116 153.57v-51.14L156.91 128Z"/></g></svg></span>
                              <span>Start Complete</span>
                            </button>
                            <div class="mnu-lec-tiles">
                              <button id="printWrittenPdfBtn" type="button" title="Download Solved Written & Complete Bank as PDF" class="mnu-tile-btn mnu-tile-solved focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 88h-56V32Z" opacity=".2"/><path d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                                <span class="mnu-tile-lbl">Solved PDF</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ` : ""; })()}

              <!-- My Mistakes Card -->
              <div class="group forge-acc-item rose-rim surface-obsidian rounded-2xl border border-rose-400/25">
                <div class="forge-acc-head flex items-center gap-3 px-3.5 py-3 cursor-pointer select-none" role="button" tabindex="0" aria-expanded="false">
                  ${renderUiIconBadge(STUDIO_ASSETS.mistakes, "sm", "#f43f5e")}
                  <div class="min-w-0 flex-1">
                    <h3 class="text-sm font-extrabold text-white leading-snug sm:text-[15px]">My Mistakes</h3>
                    <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                      <span class="forge-status-pill ${mistakesCnt > 0 ? "is-urgent" : "is-done"} tabular-nums !py-0.5 !px-2 !text-[10px]">
                        ${mistakesCnt > 0 ? `<span class="forge-pulse-dot" aria-hidden="true"></span>` : ""}
                        <span>${mistakesCnt > 0 ? (dueCnt > 0 ? `${dueCnt} Due Now` : `${mistakesCnt} Saved`) : "Clean ✓"}</span>
                      </span>
                    </div>
                  </div>
                  <span class="forge-acc-chev shrink-0" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>
                </div>
                <div class="forge-acc-body" aria-hidden="true">
                  <div class="forge-acc-inner">
                    <div class="forge-acc-content border-t border-white/[0.07] px-3.5 pb-3.5 pt-3">
                      <div class="mnu-lec-dock">
                        <button id="startMistakesBtn" type="button" ${mistakesCnt === 0 ? "disabled" : ""} class="mnu-lec-primary-cta mnu-cta-rose mnu-glint-sweep disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400">
                          <span class="mnu-lec-cta-icon" aria-hidden="true"><svg class="h-[20px] w-[20px] shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M176 128a48 48 0 1 1-48-48a48 48 0 0 1 48 48" opacity=".2"/><path d="M221.87 83.16A104.1 104.1 0 1 1 195.67 49l22.67-22.68a8 8 0 0 1 11.32 11.32l-96 96a8 8 0 0 1-11.32-11.32l27.72-27.72a40 40 0 1 0 17.87 31.09a8 8 0 1 1 16-.9a56 56 0 1 1-22.38-41.65l22.75-22.75a87.88 87.88 0 1 0 23.13 29.67a8 8 0 0 1 14.44-6.9"/></g></svg></span>
                          <span>${mistakesCnt > 0 ? `Review Mistakes (${mistakesCnt})` : "No Mistakes Yet"}</span>
                        </button>
                        ${mistakesCnt > 0 ? `
                          <div class="mnu-lec-tiles">
                            <button id="printMistakesPdfBtn" type="button" title="Download Solved Mistakes as PDF" class="mnu-tile-btn mnu-tile-solved focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                              <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 88h-56V32Z" opacity=".2"/><path d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                              <span class="mnu-tile-lbl">Solved PDF</span>
                            </button>
                            <button id="clearMistakesBtn" type="button" title="Clear all saved mistakes" class="mnu-tile-btn mnu-tile-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/75">
                              <span class="mnu-tile-ic" aria-hidden="true"><svg class="h-[18px] w-[18px]" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M200 56v152a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8V56Z" opacity=".2"/><path d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16M96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0"/></g></svg></span>
                              <span class="mnu-tile-lbl">Clear</span>
                            </button>
                          </div>
                        ` : ""}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ` : ""}

        <!-- Course Modules Grid + Lecture Quick Filter -->
        <section class="mt-9">
          <div class="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300/85">Course Modules</p>
              <h2 class="mt-0.5 text-lg font-extrabold text-white sm:text-xl">Exams &amp; Study Materials</h2>
            </div>
            ${lecList.length > 4 ? `
              <div class="relative w-full sm:w-72">
                <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M192 112a80 80 0 1 1-80-80a80 80 0 0 1 80 80" opacity=".2"/><path d="m229.66 218.34l-50.06-50.06a88.21 88.21 0 1 0-11.32 11.31l50.06 50.07a8 8 0 0 0 11.32-11.32M40 112a72 72 0 1 1 72 72a72.08 72.08 0 0 1-72-72"/></g></svg>
                <input
                  id="lectureFilterInput"
                  type="search"
                  dir="auto"
                  autocomplete="off"
                  value="${escapeHtml(state.lectureSearchQuery)}"
                  aria-label="Filter lectures in ${escapeHtml(sub.name)}"
                  placeholder="Filter lectures by topic…"
                  class="min-h-[38px] w-full rounded-xl border border-white/12 bg-black/45 py-1.5 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-amber-400/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/40 sm:text-sm"
                />
              </div>
            ` : ""}
          </div>

          <div id="lecturesGrid" class="mt-3 flex flex-col gap-2.5">
            ${lecList.map((lec) => {
              const att = progress.attempts[lec.id];
              const saved = getSavedQuiz(lec.id, lec.questions.length);
              const sol = getCompletedSolution(lec.id);
              const hasNotes = lec.studyNotes && lec.studyNotes.length > 0;
              const extra = Array.isArray(lec.extraQuestions) && lec.extraQuestions.length > 0 ? lec.extraQuestions : null;
              const extraKey = `${lec.id}-extra`;
              const extraAtt = extra ? progress.attempts[extraKey] : null;
              const extraSaved = extra ? getSavedQuiz(extraKey, extra.length) : null;
              const extraSol = extra ? getCompletedSolution(extraKey) : null;
              const lecHay = normalizeSearchText(`${lec.number} ${lec.title} ${lec.subtitle || ""}`);
              const lecHidden = lecQuery && !lecHay.includes(lecQuery) ? "hidden" : "";

              const isManualDone = !!(window.MNU_FX && window.MNU_FX.isLectureManuallyDone(lec.id));
              const isLecDone = !!att || isManualDone;
              const lecNumRaw = String(lec.number ?? "").trim();
              const lecNumCode = /^\d+$/.test(lecNumRaw) ? lecNumRaw.padStart(2, "0") : lecNumRaw.toUpperCase();
              const lecLower = `${lec.id || ""} ${lec.title || ""}`.toLowerCase();
              let lecTone = "tone-gold";
              let lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 216H48a8 8 0 0 1-6.86-12.12l30.48-50.8c13.23-2.48 32-1.41 56.37 10.92c32.25 16.33 54.75 12.91 67.5 7.65l19.34 32.23A8 8 0 0 1 208 216" opacity=".2"/><path d="M221.69 199.77L160 96.92V40h8a8 8 0 0 0 0-16H88a8 8 0 0 0 0 16h8v56.92L34.31 199.77A16 16 0 0 0 48 224h160a16 16 0 0 0 13.72-24.23Zm-110.83-96.52a7.93 7.93 0 0 0 1.14-4.11V40h32v59.14a7.93 7.93 0 0 0 1.14 4.11L183.36 167c-12 2.37-29.07 1.37-51.75-10.11c-15.91-8.05-31.05-12.32-45.22-12.81ZM48 208l28.54-47.58c14.25-1.73 30.31 1.85 47.82 10.72c19 9.61 35 12.88 48 12.88a69.9 69.9 0 0 0 19.55-2.7L208 208Z"/></g></svg>`;
              /* Keep real lecture topic icon & color even when completed (Authentic Phosphor Duotone) */
              if (/insulin|diabet|glucose|hypoglyc/.test(lecLower)) {
                lecTone = "tone-cyan";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="m196 116l-89.66 89.66a8 8 0 0 1-5.65 2.34H48v-52.69a8 8 0 0 1 2.34-5.65L140 60Z" opacity=".2"/><path d="m237.66 66.34l-48-48a8 8 0 0 0-11.32 11.32L196.69 48L168 76.69l-34.34-34.35a8 8 0 0 0-11.32 11.32l6.35 6.34l-84 84A15.86 15.86 0 0 0 40 155.31v49.38l-21.66 21.65a8 8 0 0 0 11.32 11.32L51.31 216h49.38a15.86 15.86 0 0 0 11.31-4.69l84-84l6.34 6.35a8 8 0 0 0 11.32-11.32L179.31 88L208 59.31l18.34 18.35a8 8 0 0 0 11.32-11.32M100.69 200H56v-44.69l18-18l20.34 20.35a8 8 0 0 0 11.32-11.32L85.31 126L98 113.31l20.34 20.35a8 8 0 0 0 11.32-11.32L109.31 102L140 71.31L184.69 116Z"/></g></svg>`;
              } else if (/thyroid|endocrin/.test(lecLower)) {
                lecTone = "tone-amber";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M225.12 119.71c-7.86 30.94-29.31 32.71-37.36 32.23h-1A36 36 0 1 1 128 180a36 36 0 1 1-58.72-28.06h-1c-8 .48-29.5-1.29-37.36-32.23C22.79 87.84 15.78 48 47.07 48S128 95.8 128 127.67C128 95.8 177.64 48 208.93 48s24.28 39.84 16.19 71.71" opacity=".2"/><path d="M232.7 50.48C229 45.7 221.84 40 209 40c-16.85 0-38.46 11.28-57.81 30.16A140 140 0 0 0 136 87.53V56a8 8 0 0 0-16 0v31.53a140 140 0 0 0-15.15-17.37C85.49 51.28 63.88 40 47 40c-12.84 0-20 5.7-23.7 10.48c-6.82 8.77-12.18 24.08-.21 71.2c6.05 23.83 19.51 33 30.63 36.42A44 44 0 0 0 128 205.27a44 44 0 0 0 74.28-47.17c11.12-3.4 24.57-12.59 30.63-36.42c6.72-26.44 11.94-55.58-.21-71.2M92 208a28.12 28.12 0 0 1-3.14-56a8 8 0 1 0-1.76-15.9a43.64 43.64 0 0 0-20.74 7.9c-8.43.09-22-3.57-27.76-26.26c-2.88-11.35-11.6-45.88-2.66-57.44C37.37 58.46 40.09 56 47 56c27.27 0 73 44.88 73 71.67V180a28 28 0 0 1-28 28m125.4-90.26c-5.77 22.69-19.33 26.34-27.77 26.26a43.6 43.6 0 0 0-20.74-7.95a8 8 0 1 0-1.76 15.9A28.11 28.11 0 1 1 136 180v-52.33C136 100.88 181.69 56 209 56c6.95 0 9.66 2.46 11.1 4.3c8.95 11.56.18 46.09-2.7 57.44"/></g></svg>`;
              } else if (/penicillin|chemotherapy|principle/.test(lecLower)) {
                lecTone = "tone-violet";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M216 56v56c0 96-88 120-88 120s-88-24-88-120V56a8 8 0 0 1 8-8h160a8 8 0 0 1 8 8" opacity=".2"/><path d="M88 128a8 8 0 0 1 8-8h24V96a8 8 0 0 1 16 0v24h24a8 8 0 0 1 0 16h-24v24a8 8 0 0 1-16 0v-24H96a8 8 0 0 1-8-8m136-72v56c0 52.72-25.52 84.67-46.93 102.19c-23.06 18.86-46 25.27-47 25.53a8 8 0 0 1-4.2 0c-1-.26-23.91-6.67-47-25.53C57.52 196.67 32 164.72 32 112V56a16 16 0 0 1 16-16h160a16 16 0 0 1 16 16m-16 0H48v56c0 37.3 13.82 67.51 41.07 89.81A128.3 128.3 0 0 0 128 223.62a129.3 129.3 0 0 0 39.41-22.2C194.34 179.16 208 149.07 208 112Z"/></g></svg>`;
              } else if (/cephalosporin|carbapenem|vancomycin|polymyxin|monobactam/.test(lecLower)) {
                lecTone = "tone-blue";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="m160 160l-50.75 50.75a45.26 45.26 0 0 1-64 0a45.26 45.26 0 0 1 0-64L96 96Z" opacity=".2"/><path d="M216.43 39.6a53.27 53.27 0 0 0-75.33 0L39.6 141.09a53.26 53.26 0 0 0 75.32 75.31l101.51-101.49a53.32 53.32 0 0 0 0-75.31M103.61 205.09a37.26 37.26 0 0 1-52.7-52.69L96 107.31L148.7 160Zm101.5-101.49L160 148.69L107.32 96l45.1-45.09a37.26 37.26 0 0 1 52.69 52.69m-15.43-21.26a8 8 0 0 1 0 11.32l-24 24a8 8 0 1 1-11.31-11.32l24-24a8 8 0 0 1 11.31 0"/></g></svg>`;
              } else if (/protein|aminoglycoside|macrolide|chloramphenicol/.test(lecLower)) {
                lecTone = "tone-rose";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M210.26 210.26c-17.23 17.23-68-5.63-113.46-51.06S28.51 63 45.74 45.74s68 5.63 113.46 51.06s68.29 96.2 51.06 113.46" opacity=".2"/><path d="M196.12 128c24.65-34.61 37.22-70.38 19.74-87.86S162.61 35.23 128 59.88C93.39 35.23 57.62 22.66 40.14 40.14S35.23 93.39 59.88 128c-24.65 34.61-37.22 70.38-19.74 87.86c5.63 5.63 13.15 8.14 21.91 8.14c18.48 0 42.48-11.17 66-27.88C151.47 212.83 175.47 224 194 224c8.76 0 16.29-2.52 21.91-8.14c17.43-17.48 4.86-53.25-19.79-87.86m8.43-76.55c7.64 7.64 2.48 32.4-18.52 63.28a300 300 0 0 0-21.19-23.57A300 300 0 0 0 141.27 70c30.88-21 55.64-26.2 63.28-18.55M176.29 128a289 289 0 0 1-22.76 25.53A289 289 0 0 1 128 176.29a289 289 0 0 1-25.53-22.76A289 289 0 0 1 79.71 128A298.6 298.6 0 0 1 128 79.71a289 289 0 0 1 25.53 22.76A289 289 0 0 1 176.29 128M51.45 51.45c2.2-2.21 5.83-3.35 10.62-3.35c11.82 0 30.69 6.9 52.65 21.9a304 304 0 0 0-23.56 21.16A300 300 0 0 0 70 114.73C49 83.85 43.81 59.09 51.45 51.45m0 153.1c-7.64-7.64-2.45-32.4 18.55-63.28a300 300 0 0 0 21.19 23.57A304 304 0 0 0 114.73 186c-30.88 21-55.64 26.2-63.28 18.55m153.1 0c-7.64 7.65-32.4 2.48-63.28-18.52a304 304 0 0 0 23.57-21.19A300 300 0 0 0 186 141.27c21 30.88 26.19 55.64 18.55 63.28M140 128a12 12 0 1 1-12-12a12 12 0 0 1 12 12"/></g></svg>`;
              } else if (/tetracycline|quinolone|folate|uti|clindamycin/.test(lecLower)) {
                lecTone = "tone-emerald";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M103.8 140.1L128 128l24.2 12.1a72 72 0 0 1 39.8 64.4v3.5H64v-3.5a72 72 0 0 1 39.8-64.4M192 51.5V48H64v3.5a72 72 0 0 0 39.8 64.4L128 128l24.2-12.1A72 72 0 0 0 192 51.5" opacity=".2"/><path d="M200 204.5V232a8 8 0 0 1-16 0v-27.5a63.67 63.67 0 0 0-35.38-57.25l-48.4-24.19A79.58 79.58 0 0 1 56 51.5V24a8 8 0 0 1 16 0v27.5a63.67 63.67 0 0 0 35.38 57.25l48.4 24.19A79.58 79.58 0 0 1 200 204.5m-40-4.5H72.17a63.6 63.6 0 0 1 3.23-16h72.71a8 8 0 0 0 0-16H83.46a63.7 63.7 0 0 1 14.65-15.08A8 8 0 1 0 88.64 140A80.27 80.27 0 0 0 56 204.5V232a8 8 0 0 0 16 0v-16h88a8 8 0 0 0 0-16m32-184a8 8 0 0 0-8 8v16H96a8 8 0 0 0 0 16h87.83a63.6 63.6 0 0 1-3.23 16h-72.71a8 8 0 1 0 0 16h64.65a63.7 63.7 0 0 1-14.65 15.08a8 8 0 0 0 9.47 12.9A80.27 80.27 0 0 0 200 51.5V24a8 8 0 0 0-8-8"/></g></svg>`;
              } else if (/tb|tubercul|mycobacter/.test(lecLower)) {
                lecTone = "tone-orange";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M184 132a56 56 0 1 1-56-56a56 56 0 0 1 56 56" opacity=".2"/><path d="M185.68 104.28q-1.4-2.88-3.06-5.6a60 60 0 0 0-26.92-78a8 8 0 0 0-7.4 14.19a44 44 0 0 1 22.42 49.53a63.85 63.85 0 0 0-85.46 0a44 44 0 0 1 22.44-49.53a8 8 0 1 0-7.4-14.19a60 60 0 0 0-26.93 78a63 63 0 0 0-3.05 5.58A60.07 60.07 0 0 0 16 164a8 8 0 0 0 16 0a44.09 44.09 0 0 1 32.89-42.58A63.94 63.94 0 0 0 109 193.11a44 44 0 0 1-56.65 8a8 8 0 1 0-8.62 13.47A60 60 0 0 0 126.74 196h2.52a60 60 0 0 0 83.05 18.59a8 8 0 1 0-8.62-13.47a44 44 0 0 1-56.65-8a63.94 63.94 0 0 0 44.07-71.69A44.09 44.09 0 0 1 224 164a8 8 0 0 0 16 0a60.07 60.07 0 0 0-54.32-59.72M128 84a47.9 47.9 0 0 1 35.56 15.79a44 44 0 0 1-71.13 0A47.9 47.9 0 0 1 128 84m.12 49.92l-.12.2l-.12-.2zM80 132a47.6 47.6 0 0 1 1.44-11.65a44 44 0 0 1 36 58.46A48.07 48.07 0 0 1 80 132m58.57 46.81a44 44 0 0 1 36-58.46a48 48 0 0 1-36 58.46"/></g></svg>`;
              } else if (/fungal|viral|antifung|antivir/.test(lecLower)) {
                lecTone = "tone-fuchsia";
                lecSvg = `<svg class="uim-topic-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 40a88 88 0 1 0 88 88a88 88 0 0 0-88-88m-20 88a20 20 0 1 1 20-20a20 20 0 0 1-20 20" opacity=".2"/><path d="M136 108a28 28 0 1 0-28 28a28 28 0 0 0 28-28m-28 12a12 12 0 1 1 12-12a12 12 0 0 1-12 12m68-8a16 16 0 1 1-16 16a16 16 0 0 1 16-16m-32 64a16 16 0 1 1-16-16a16 16 0 0 1 16 16m96-56h-16.34a95.52 95.52 0 0 0-22.39-53.95l12.39-12.39a8 8 0 0 0-11.32-11.32L190 54.73a95.52 95.52 0 0 0-54-22.39V16a8 8 0 0 0-16 0v16.34a95.52 95.52 0 0 0-53.95 22.39L53.66 42.34a8 8 0 0 0-11.32 11.32l12.39 12.39a95.52 95.52 0 0 0-22.39 54H16a8 8 0 0 0 0 16h16.34A95.52 95.52 0 0 0 54.73 190l-12.39 12.34a8 8 0 0 0 11.32 11.32l12.39-12.39a95.52 95.52 0 0 0 54 22.39V240a8 8 0 0 0 16 0v-16.34A95.52 95.52 0 0 0 190 201.27l12.39 12.39a8 8 0 0 0 11.32-11.32L201.27 190a95.52 95.52 0 0 0 22.39-54H240a8 8 0 0 0 0-16m-112 88a80 80 0 1 1 80-80a80.09 80.09 0 0 1-80 80"/></g></svg>`;
              }
              return `
                <div data-lec-hay="${escapeHtml(lecHay)}" data-lec-acc-id="${escapeHtml(lec.id)}" class="lec-card-item forge-acc-item ${lecTone} surface-obsidian rounded-2xl ${lecHidden}">
                  <div class="forge-acc-head flex items-center gap-3 px-3.5 py-3 cursor-pointer select-none" role="button" tabindex="0" aria-expanded="false">
                    <div data-hold-lec="${escapeHtml(lec.id)}" role="button" tabindex="0" aria-pressed="${isLecDone ? "true" : "false"}" aria-label="${isLecDone ? "Completed" : "Mark completed"}: ${escapeHtml(lec.title)}" title="Hold to toggle completed" class="lec-glass-squircle ${lecTone} ${isLecDone ? "is-completed" : ""} shrink-0 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                      ${lecSvg}
                    </div>
                    <div class="min-w-0 flex-1">
                      <h3 class="text-sm font-bold text-white leading-snug sm:text-[15px]">${escapeHtml(lec.title)}</h3>
                      <div class="mt-1.5 flex flex-wrap items-center gap-1.5">
                        ${lecNumCode ? `<span class="forge-mini-tag is-code tabular-nums">${/^\d+$/.test(lecNumCode) ? `L${lecNumCode}` : escapeHtml(lecNumCode)}</span>` : ""}
                        <span class="forge-mini-tag tabular-nums">${lec.questions.length} Qs</span>
                        ${att ? `<span class="forge-mini-tag is-emerald tabular-nums inline-flex items-center gap-1"><svg class="uim-micro-ic uim-check-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88"/></g></svg><span>${att.bestPct}%</span></span>` : ""}
                        ${saved ? `<span class="forge-mini-tag is-gold tabular-nums inline-flex items-center gap-1"><svg class="uim-micro-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88M112 96v64a8 8 0 0 1-16 0V96a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0V96a8 8 0 0 1 16 0"/></g></svg><span>Q${saved.currentIndex + 1}</span></span>` : ""}
                        ${extra ? `<span class="forge-mini-tag is-emerald tabular-nums">+${extra.length} Extra</span>` : ""}
                      </div>
                    </div>
                    <span class="forge-acc-chev shrink-0" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>
                    </span>
                  </div>

                  <div class="forge-acc-body" aria-hidden="true">
                    <div class="forge-acc-inner">
                      <div class="forge-acc-content border-t border-white/[0.07] px-3.5 pb-3.5 pt-3">
                        <div class="mnu-lec-dock">
                          <button type="button" data-lec-id="${lec.id}" class="start-lec-btn mnu-lec-primary-cta mnu-glint-sweep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                            <span class="mnu-lec-cta-icon" aria-hidden="true"><svg class="h-[20px] w-[20px] shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 32a96 96 0 1 0 96 96a96 96 0 0 0-96-96m-20 136V88l64 40Z" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m48.24-94.78l-64-40A8 8 0 0 0 100 88v80a8 8 0 0 0 12.24 6.78l64-40a8 8 0 0 0 0-13.56M116 153.57v-51.14L156.91 128Z"/></g></svg></span>
                            <span>${saved ? `Continue Exam (Q${saved.currentIndex + 1})` : sol ? "Retake Exam" : "Start Exam"}</span>
                          </button>
                          <div class="mnu-lec-tiles">
                            ${hasNotes ? `
                              <button type="button" data-study-lec="${lec.id}" class="open-study-btn mnu-tile-btn mnu-tile-notes focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4.72718 2.73332C5.03258 2.42535 5.46135 2.22456 6.27103 2.11478C7.10452 2.00177 8.2092 2 9.7931 2H14.2069C15.7908 2 16.8955 2.00177 17.729 2.11478C18.5387 2.22456 18.9674 2.42535 19.2728 2.73332C19.5782 3.0413 19.7773 3.47368 19.8862 4.2902C19.9982 5.13073 20 6.24474 20 7.84202L20 18H7.42598C6.34236 18 5.96352 18.0057 5.67321 18.0681C5.15982 18.1785 4.71351 18.4151 4.38811 18.7347C4.27837 18.8425 4.22351 18.8964 4.09696 19.2397C4.02435 19.4367 4 19.5687 4 19.7003V7.84202C4 6.24474 4.00176 5.13073 4.11382 4.2902C4.22268 3.47368 4.42179 3.0413 4.72718 2.73332Z" opacity=".48"/><path fill="currentColor" d="M20.0003 18C19.9985 18.4741 19.9931 18.8868 19.9759 19.25H8.00027C7.58605 19.25 7.25027 19.5858 7.25027 20C7.25027 20.4142 7.58605 20.75 8.00027 20.75H19.7385C19.625 21.0517 19.4704 21.2539 19.2708 21.4141C18.9642 21.66 18.5336 21.8205 17.721 21.9082C16.8843 21.9984 15.7755 22 14.1858 22H9.75515C8.16514 22 7.05572 21.9985 6.21902 21.9082C5.40635 21.8205 4.97576 21.6601 4.66921 21.4141C4.36282 21.1681 4.16325 20.8228 4.05398 20.1709C4.04579 20.122 4.0376 20.0717 4.03054 20.0205C3.99045 19.7292 3.9704 19.5826 4.09695 19.2393C4.22339 18.8962 4.2783 18.8421 4.38796 18.7344C4.71328 18.4149 5.15989 18.1788 5.67312 18.0684C5.96341 18.0059 6.34258 18 7.42605 18H20.0003Z"/></svg></span>
                                <span class="mnu-tile-lbl">Notes</span>
                              </button>
                            ` : ""}
                            ${lec.pdfUrl ? `
                              <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-title="${escapeHtml(lec.title)}" title="Read Lecture Slides inside platform" class="view-pdf-btn mnu-tile-btn mnu-tile-slides focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4 10.5V2.75H20V10.5C20 13.5641 20 15.0962 18.9958 16.0481C17.9916 17 16.3753 17 13.1429 17H10.8571C7.62465 17 6.00841 17 5.00421 16.0481C4 15.0962 4 13.5641 4 10.5Z" opacity=".48"/><path fill="currentColor" d="M12.75 17V20.5361L14.3359 21.3291C14.7061 21.5144 14.8558 21.9646 14.6709 22.335C14.4857 22.7054 14.0355 22.8559 13.665 22.6709L12 21.8389L10.3359 22.6709C9.96545 22.8561 9.51434 22.7054 9.3291 22.335C9.14421 21.9646 9.29471 21.5143 9.66504 21.3291L11.25 20.5361V17H12.75Z"/><path fill="currentColor" d="M22 1.25C22.4142 1.25 22.75 1.58579 22.75 2C22.75 2.41421 22.4142 2.75 22 2.75H2C1.58579 2.75 1.25 2.41421 1.25 2C1.25 1.58579 1.58579 1.25 2 1.25H22Z"/></svg></span>
                                <span class="mnu-tile-lbl">Slides</span>
                              </button>
                              <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-name="${escapeHtml(lec.pdfName || lec.pdfUrl.split("?")[0].split("/").pop() || "lecture.pdf")}" title="Download Lecture PDF" aria-label="Download Lecture PDF" class="download-pdf-btn mnu-tile-btn mnu-tile-pdf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".36" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg></span>
                                <span class="mnu-tile-lbl">PDF</span>
                              </button>
                            ` : ""}
                            <button type="button" data-print-lec="${lec.id}" title="Download Solved MCQs as PDF" class="print-lec-pdf-btn mnu-tile-btn mnu-tile-solved focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                              <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 88h-56V32Z" opacity=".2"/><path d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                              <span class="mnu-tile-lbl">Solved</span>
                            </button>
                            ${sol ? `
                              <button type="button" data-review-key="${lec.id}" data-review-sub="${sub.id}" class="review-solution-btn mnu-tile-btn mnu-tile-review focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75">
                                <span class="mnu-tile-ic" aria-hidden="true"><svg class="h-[19px] w-[19px]" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 56c-80 0-112 72-112 72s32 72 112 72s112-72 112-72s-32-72-112-72m0 112a40 40 0 1 1 40-40a40 40 0 0 1-40 40" opacity=".2"/><path d="M247.31 124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57 61.26 162.88 48 128 48S61.43 61.26 36.34 86.35C17.51 105.18 9 124 8.69 124.76a8 8 0 0 0 0 6.5c.35.79 8.82 19.57 27.65 38.4C61.43 194.74 93.12 208 128 208s66.57-13.26 91.66-38.34c18.83-18.83 27.3-37.61 27.65-38.4a8 8 0 0 0 0-6.5M128 192c-30.78 0-57.67-11.19-79.93-33.25A133.5 133.5 0 0 1 25 128a133.3 133.3 0 0 1 23.07-30.75C70.33 75.19 97.22 64 128 64s57.67 11.19 79.93 33.25A133.5 133.5 0 0 1 231.05 128c-7.21 13.46-38.62 64-103.05 64m0-112a48 48 0 1 0 48 48a48.05 48.05 0 0 0-48-48m0 80a32 32 0 1 1 32-32a32 32 0 0 1-32 32"/></g></svg></span>
                                <span class="mnu-tile-lbl">Review</span>
                              </button>
                            ` : ""}
                          </div>
                        </div>

                        ${extra || sol || extraSol || saved || extraSaved ? `
                          <div class="mt-2 flex flex-wrap items-center gap-1.5">
                            ${extra ? `
                              <button type="button" data-extra-lec="${lec.id}" class="start-extra-btn lec-extra-btn min-h-[32px] py-1 px-2.5 text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                                <span class="lec-extra-badge">NEW</span>
                                <span>${extraSaved ? `Continue +${extra.length} (Q${extraSaved.currentIndex + 1})` : extraAtt ? `✓ ${extraAtt.bestPct}% · +${extra.length} Qs` : `+${extra.length} Extra Qs`}</span>
                              </button>
                            ` : ""}
                            ${sol ? `
                              <button type="button" data-review-key="${escapeHtml(lec.id)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn lec-util-chip chip-review">
                                <span class="inline-flex items-center gap-1">${IC.check}Review (${sol.pct}%)</span>
                              </button>
                            ` : ""}
                            ${extraSol ? `
                              <button type="button" data-review-key="${escapeHtml(extraKey)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn lec-util-chip chip-review">
                                <span>Review +${extra.length}</span>
                              </button>
                            ` : ""}
                            ${saved ? `<button type="button" data-restart-lec="${lec.id}" class="restart-lec-btn lec-util-chip">Restart</button>` : ""}
                            ${extraSaved ? `<button type="button" data-restart-extra="${lec.id}" class="restart-extra-btn lec-util-chip">Restart +${extra.length}</button>` : ""}
                          </div>
                        ` : ""}
                      </div>
                    </div>
                  </div>
                </div>
              `;
            }).join("")}
            <div id="lecFilterEmpty" class="surface-obsidian col-span-full ${filteredLecs.length === 0 ? "" : "hidden"} rounded-2xl p-8 text-center text-sm text-slate-400">
              No lectures match your filter.
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderStudy() {
    const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
    const lecIdx = sub ? sub.lectures.findIndex((l) => l.id === state.selectedLectureId) : -1;
    const lec = sub && lecIdx >= 0 ? sub.lectures[lecIdx] : null;
    if (!sub || !lec) {
      state.view = "home";
      return renderHome();
    }
    const notes = lec.studyNotes || [];
    const prevLec = lecIdx > 0 ? sub.lectures[lecIdx - 1] : null;
    const nextLec = lecIdx < sub.lectures.length - 1 ? sub.lectures[lecIdx + 1] : null;

    return `
      <div class="${viewWrapCls()} mx-auto max-w-4xl study-prose study-prose-padded">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button id="backFromStudyBtn" type="button" class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-1 text-xs font-semibold text-slate-400 hover:text-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
            <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to ${escapeHtml(sub.name)}
          </button>

          <div class="flex flex-wrap items-center gap-2">
            <!-- Font Size Controls -->
            <div class="inline-flex items-center gap-0.5 rounded-xl border border-white/12 bg-white/[0.04] p-0.5" role="group" aria-label="Text size">
              <button type="button" data-font-step="-1" title="Decrease text size" aria-label="Decrease text size" class="font-scale-btn flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white">A−</button>
              <button type="button" data-font-step="1" title="Increase text size" aria-label="Increase text size" class="font-scale-btn flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold text-slate-300 hover:bg-white/10 hover:text-white">A+</button>
            </div>
            ${lec.pdfUrl ? `
              <div class="inline-flex items-center gap-2">
                <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-title="${escapeHtml(lec.title)}" title="Read Lecture Slides inside platform" class="view-pdf-btn mnu-tile-btn mnu-tile-slides !flex-row !min-h-[38px] !px-3 !py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/75">
                  <span class="mnu-tile-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4 10.5V2.75H20V10.5C20 13.5641 20 15.0962 18.9958 16.0481C17.9916 17 16.3753 17 13.1429 17H10.8571C7.62465 17 6.00841 17 5.00421 16.0481C4 15.0962 4 13.5641 4 10.5Z" opacity=".48"/><path fill="currentColor" d="M12.75 17V20.5361L14.3359 21.3291C14.7061 21.5144 14.8558 21.9646 14.6709 22.335C14.4857 22.7054 14.0355 22.8559 13.665 22.6709L12 21.8389L10.3359 22.6709C9.96545 22.8561 9.51434 22.7054 9.3291 22.335C9.14421 21.9646 9.29471 21.5143 9.66504 21.3291L11.25 20.5361V17H12.75Z"/><path fill="currentColor" d="M22 1.25C22.4142 1.25 22.75 1.58579 22.75 2C22.75 2.41421 22.4142 2.75 22 2.75H2C1.58579 2.75 1.25 2.41421 1.25 2C1.25 1.58579 1.58579 1.25 2 1.25H22Z"/></svg></span>
                  <span class="mnu-tile-lbl">Slides</span>
                </button>
                <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-name="${escapeHtml(lec.pdfName || lec.pdfUrl.split("?")[0].split("/").pop() || "lecture.pdf")}" title="Download Lecture PDF" aria-label="Download Lecture PDF" class="download-pdf-btn mnu-tile-btn mnu-tile-pdf !flex-row !min-h-[38px] !px-3 !py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                  <span class="mnu-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".36" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg></span>
                  <span class="mnu-tile-lbl">PDF</span>
                </button>
              </div>
            ` : ""}
            <button id="studyPrintPdfBtn" type="button" title="Print or Save Study Notes as clean PDF" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400/35 hover:text-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
              <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M18 14.5C18 17.3284 17.9998 20.2424 17.1211 21.1211C16.2424 21.9998 14.8284 22 12 22C9.17158 22 7.75759 21.9998 6.87891 21.1211C6.00023 20.2424 6 17.3284 6 14.5H18ZM9 19C8.58579 19 8.25 19.3358 8.25 19.75C8.25 20.1642 8.58579 20.5 9 20.5H13C13.4142 20.5 13.75 20.1642 13.75 19.75C13.75 19.3358 13.4142 19 13 19H9ZM9 16C8.58579 16 8.25 16.3358 8.25 16.75C8.25 17.1642 8.58579 17.5 9 17.5H15C15.4142 17.5 15.75 17.1642 15.75 16.75C15.75 16.3358 15.4142 16 15 16H9Z" clip-rule="evenodd"/><path fill="currentColor" d="M17 9C17.5523 9 18 9.44772 18 10C18 10.5523 17.5523 11 17 11C16.4477 11 16 10.5523 16 10C16 9.44772 16.4477 9 17 9Z"/><path fill="currentColor" d="M9 9.25C9.41421 9.25 9.75 9.58579 9.75 10C9.75 10.4142 9.41421 10.75 9 10.75H6C5.58579 10.75 5.25 10.4142 5.25 10C5.25 9.58579 5.58579 9.25 6 9.25H9Z"/><path fill="currentColor" d="M12 2C14.8283 2 16.2424 2.00025 17.1211 2.87891C17.6133 3.37122 17.8296 4.03157 17.9248 5.01465C17.3658 4.99979 16.7476 4.99998 16.0703 5H7.92969C7.25208 4.99998 6.63346 4.99977 6.07422 5.01465C6.1694 4.03147 6.38657 3.37125 6.87891 2.87891C7.75759 2.00034 9.1717 2 12 2Z"/><g fill="currentColor" opacity=".5"><path d="M13 19C13.4142 19 13.75 19.3358 13.75 19.75C13.75 20.1642 13.4142 20.5 13 20.5H9C8.58579 20.5 8.25 20.1642 8.25 19.75C8.25 19.3358 8.58579 19 9 19H13Z"/><path d="M16 6C18.8284 6 20.2424 6.00023 21.1211 6.87891C21.9998 7.75759 22 9.17157 22 12C22 14.8284 21.9998 16.2424 21.1211 17.1211C20.6265 17.6156 19.9622 17.8322 18.9717 17.9268C18.9996 17.2041 19 15.3521 19 14.5C19.2761 14.5 19.5 14.2761 19.5 14C19.5 13.7239 19.2761 13.5 19 13.5H5C4.72386 13.5 4.5 13.7239 4.5 14C4.5 14.2761 4.72386 14.5 5 14.5C4.99999 15.3522 5.00035 17.204 5.02832 17.9268C4.0378 17.8322 3.37346 17.6156 2.87891 17.1211C2.00023 16.2424 2 14.8284 2 12C2 9.17157 2.00023 7.75759 2.87891 6.87891C3.75759 6.00023 5.17157 6 8 6H16Z"/><path d="M15 16C15.4142 16 15.75 16.3358 15.75 16.75C15.75 17.1642 15.4142 17.5 15 17.5H9C8.58579 17.5 8.25 17.1642 8.25 16.75C8.25 16.3358 8.58579 16 9 16H15Z"/></g></svg>
              <span>Print / PDF</span>
            </button>
            <button id="studyTopPracticeBtn" type="button" class="gold-btn rounded-xl px-4 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm">
              <span>Start Exam</span>${IC.right}
            </button>
          </div>
        </div>

        <div class="sheen-card gold-rim surface-gold mt-4 rounded-3xl p-6 sm:p-8">
          <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300/90">High-Yield Study Summary</p>
          <h1 class="mt-2 text-xl font-extrabold text-white sm:text-2xl">${escapeHtml(lec.title)}</h1>
          <p class="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">${escapeHtml(lec.subtitle)}</p>

          ${notes.length > 1 ? `
            <div class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
              <div class="flex flex-wrap gap-1.5" aria-label="Jump to section">
                ${notes.map((sec, idx) => {
                  const cleanTitle = sec.title.replace(/^\s*\d+[\.\)]\s*/, "");
                  const label = cleanTitle.length > 28 ? cleanTitle.slice(0, 28) + "…" : cleanTitle;
                  return `
                    <button
                      type="button"
                      data-jump-sec="study-sec-${idx}"
                      class="study-jump-btn rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-semibold text-slate-300 hover:border-amber-400/40 hover:text-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
                    >
                      ${idx + 1}. ${escapeHtml(label)}
                    </button>
                  `;
                }).join("")}
              </div>
              <div class="no-print relative w-full sm:w-56">
                <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M192 112a80 80 0 1 1-80-80a80 80 0 0 1 80 80" opacity=".2"/><path d="m229.66 218.34l-50.06-50.06a88.21 88.21 0 1 0-11.32 11.31l50.06 50.07a8 8 0 0 0 11.32-11.32M40 112a72 72 0 1 1 72 72a72.08 72.08 0 0 1-72-72"/></g></svg>
                <input
                  id="studySearchInput"
                  type="search"
                  dir="auto"
                  autocomplete="off"
                  value="${escapeHtml(state.studySearchQuery)}"
                  aria-label="Filter sections in this summary"
                  placeholder="Find in summary…"
                  class="min-h-[34px] w-full rounded-xl border border-white/12 bg-black/45 py-1 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-amber-400/55 focus-visible:outline-none"
                />
              </div>
            </div>
          ` : ""}
        </div>

        <div id="studySectionsWrap" class="mt-5 space-y-4">
          ${notes.map((sec, idx) => {
            const bodyHtml = sec.html
              ? sec.html
              : Array.isArray(sec.bullets)
                ? `<ul class="space-y-2 text-xs sm:text-sm text-slate-200 list-disc pl-5">${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
                : "";
            const hay = normalizeSearchText(`${sec.title} ${sec.badge || ""} ${stripHtmlToText(bodyHtml)}`);
            return `
              <section id="study-sec-${idx}" data-study-hay="${escapeHtml(hay)}" class="study-sec-card surface-obsidian scroll-mt-24 rounded-2xl p-5 sm:p-6">
                <div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
                  <h2 class="text-base font-bold text-white sm:text-lg">${escapeHtml(sec.title)}</h2>
                  ${sec.badge ? `<span class="rounded-lg border border-amber-400/25 bg-amber-400/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">${escapeHtml(sec.badge)}</span>` : ""}
                </div>
                <div class="overflow-x-auto">${bodyHtml}</div>
              </section>
            `;
          }).join("")}
          <div id="studyNoMatch" class="surface-obsidian hidden rounded-2xl p-8 text-center text-sm text-slate-400">
            No study note sections match your search.
          </div>
        </div>

        <div class="no-print gold-rim surface-gold mt-7 rounded-2xl p-5 text-center sm:flex sm:items-center sm:justify-between sm:p-6 sm:text-left">
          <div>
            <h3 class="text-base font-bold text-white">Ready to test your mastery?</h3>
            <p class="mt-1 text-xs text-slate-300">Launch the exam covering every section in this summary (${lec.questions.length} MCQs${lec.extraQuestions && lec.extraQuestions.length ? ` + ${lec.extraQuestions.length} Extra` : ""}).</p>
          </div>
          <div class="mt-4 flex flex-wrap justify-center gap-2 sm:mt-0 sm:justify-end">
            ${lec.extraQuestions && lec.extraQuestions.length ? `
              <button id="studyBottomExtraBtn" type="button" class="lec-extra-btn min-h-[44px]">
                <span class="lec-extra-badge">NEW</span>
                <span>+${lec.extraQuestions.length} Extra Qs</span>
              </button>
            ` : ""}
            <button id="studyBottomQuizBtn" type="button" class="gold-btn min-h-[44px] w-full rounded-xl px-6 py-2.5 text-sm sm:w-auto">
              <span>Start Exam</span>${IC.right}
            </button>
          </div>
        </div>

        <!-- Prev / Next Lecture Flow -->
        ${prevLec || nextLec ? `
          <div class="no-print mt-5 flex items-center justify-between gap-3">
            ${prevLec ? `
              <button type="button" data-study-nav="${prevLec.id}" class="study-nav-lec-btn surface-obsidian inline-flex min-h-[42px] max-w-[48%] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400/40 hover:text-amber-200">
                <span class="shrink-0">←</span>
                <span class="truncate">${escapeHtml(prevLec.title)}</span>
              </button>
            ` : "<span></span>"}
            ${nextLec ? `
              <button type="button" data-study-nav="${nextLec.id}" class="study-nav-lec-btn surface-obsidian inline-flex min-h-[42px] max-w-[48%] items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400/40 hover:text-amber-200">
                <span class="truncate">${escapeHtml(nextLec.title)}</span>
                <span class="shrink-0">→</span>
              </button>
            ` : ""}
          </div>
        ` : ""}

        <!-- Floating Liquid-Glass Study Notes Dock (Safe Padding — Zero Overlap!) -->
        <div class="no-print study-floating-dock" role="toolbar" aria-label="Study notes quick actions">
          ${notes.length > 1 ? `
            <div id="studyTocPopover" class="study-toc-popover hidden">
              <div class="mb-1.5 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90">Jump to Section</div>
              <div class="space-y-1">
                ${notes.map((sec, idx) => `
                  <button type="button" data-jump-sec="study-sec-${idx}" class="study-jump-btn flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-amber-200">
                    <span class="tabular-nums text-[10px] font-bold text-amber-300/80">${idx + 1}.</span>
                    <span class="truncate">${escapeHtml(sec.title.replace(/^\s*\d+[\.\)]\s*/, ""))}</span>
                  </button>
                `).join("")}
              </div>
            </div>
            <button id="studyTocToggleBtn" type="button" aria-expanded="false" class="study-dock-btn">
              <svg width="15" height="15" class="h-4 w-4 shrink-0 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h10"/></svg>
              <span>Contents</span>
            </button>
          ` : ""}
          ${lec.pdfUrl ? `
            <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-title="${escapeHtml(lec.title)}" class="view-pdf-btn study-dock-btn">
              <svg width="15" height="15" class="h-4 w-4 shrink-0 text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
              <span>Slides</span>
            </button>
          ` : ""}
          <button id="studyDockExamBtn" type="button" class="study-dock-btn is-primary">
            <span>Take Exam</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderMistakes() {
    const activeSubjects = SUBJECTS.filter((s) => getSubjectExamCount(s) > 0);
    const subjectEntries = activeSubjects.map((sub) => {
      const ids = Array.isArray(progress.mistakes && progress.mistakes[sub.id]) ? progress.mistakes[sub.id] : [];
      return { sub, count: ids.length, ids };
    });
    const withMistakes = subjectEntries.filter((e) => e.count > 0).sort((a, b) => b.count - a.count);
    const cleanSubs = subjectEntries.filter((e) => e.count === 0);
    const totalMistakes = withMistakes.reduce((sum, e) => sum + e.count, 0);

    return `
      <section class="${isInstantBack ? "view-instant" : "view-fade"} pb-24 md:pb-8">
        <!-- Hero Aggregated Mistakes Header -->
        <div class="gold-rim surface-gold relative overflow-hidden rounded-3xl p-5 sm:p-7">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-4">
              ${renderUiIconBadge("mistakes", "lg", "#f43f5e")}
              <div>
                <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Review</p>
                <h1 class="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">My Mistakes</h1>
                <p class="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  ${totalMistakes > 0
                    ? `${totalMistakes} ${totalMistakes === 1 ? "question" : "questions"} across ${withMistakes.length} ${withMistakes.length === 1 ? "subject" : "subjects"}`
                    : "No saved mistakes yet."}
                </p>
              </div>
            </div>
            ${totalMistakes > 0 ? `
              <button id="startGlobalMistakesBtn" type="button" class="gold-btn cta-liquid-wave inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs font-extrabold text-[#08090d] shadow-lg sm:text-sm">
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M22 12C22 10.9648 21.4695 9.92953 20.4086 9.35258L7.59661 2.38548C5.53435 1.26402 3 2.72368 3 5.0329L3 12H22Z" clip-rule="evenodd"/><path fill="currentColor" d="M7.59662 21.6145L20.4086 14.6474C21.4695 14.0705 22 13.0352 22 12H3L3 18.9671C3 21.2763 5.53435 22.736 7.59662 21.6145Z" opacity=".5"/></svg>
                <span>Review All (${totalMistakes})</span>
                ${IC.right}
              </button>
            ` : `
              <button id="mistakesBackSubjectsBtn" type="button" class="gold-btn inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs font-extrabold text-[#08090d] sm:text-sm">
                <span>Browse Subjects</span>
                ${IC.right}
              </button>
            `}
          </div>
        </div>

        <!-- Per-Subject Mistakes Cards -->
        ${withMistakes.length > 0 ? `
          <div class="mt-6">
            <div class="mb-3 flex items-center justify-between px-1">
              <h2 class="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-300/90">By Subject (${withMistakes.length})</h2>
              
            </div>
            <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              ${withMistakes.map(({ sub, count }, idx) => {
                const accent = getSubjectAccent(sub.id);
                return `
                  <article class="mistakes-sub-card flex flex-col justify-between p-5" style="--sub-accent:${accent}; --tile-i:${idx}">
                    <div>
                      <div class="flex items-start justify-between gap-3">
                        <div class="flex items-center gap-3.5 min-w-0">
                          ${renderUiIconBadge(sub.icon, "md", accent)}
                          <div class="min-w-0">
                            <p class="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Mistakes</p>
                            <h3 class="mt-0.5 truncate text-base font-extrabold text-white">${escapeHtml(sub.name)}</h3>
                          </div>
                        </div>
                        <span class="shrink-0 tabular-nums rounded-full border border-rose-400/35 bg-rose-500/15 px-2.5 py-1 text-xs font-extrabold text-rose-200">
                          ${count}
                        </span>
                      </div>
                      <p class="mt-3 text-xs leading-relaxed text-slate-400">
                        ${count} saved ${count === 1 ? "question" : "questions"}
                      </p>
                    </div>
                    <div class="mnu-lec-dock mt-4 pt-3 border-t border-white/[0.07]">
                      <button type="button" data-sub-id="${sub.id}" class="practice-sub-mistakes-btn mnu-lec-primary-cta mnu-glint-sweep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                        <span class="mnu-lec-cta-icon" aria-hidden="true"><svg class="h-[19px] w-[19px] shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 32a96 96 0 1 0 96 96a96 96 0 0 0-96-96m-20 136V88l64 40Z" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m48.24-94.78l-64-40A8 8 0 0 0 100 88v80a8 8 0 0 0 12.24 6.78l64-40a8 8 0 0 0 0-13.56M116 153.57v-51.14L156.91 128Z"/></g></svg></span>
                        <span>Practice (${count})</span>
                      </button>
                      <div class="mnu-lec-tiles">
                        <button type="button" data-sub-id="${sub.id}" class="clear-sub-mistakes-btn mnu-tile-btn mnu-tile-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400/75" aria-label="Clear ${escapeHtml(sub.name)} mistakes" title="Clear subject mistakes">
                          <span class="mnu-tile-ic" aria-hidden="true"><svg class="h-[18px] w-[18px]" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M200 56v152a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8V56Z" opacity=".2"/><path d="M216 48h-40v-8a24 24 0 0 0-24-24h-48a24 24 0 0 0-24 24v8H40a8 8 0 0 0 0 16h8v144a16 16 0 0 0 16 16h128a16 16 0 0 0 16-16V64h8a8 8 0 0 0 0-16M96 40a8 8 0 0 1 8-8h48a8 8 0 0 1 8 8v8H96Zm96 168H64V64h128Zm-80-104v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0m48 0v64a8 8 0 0 1-16 0v-64a8 8 0 0 1 16 0"/></g></svg></span>
                          <span class="mnu-tile-lbl">Clear</span>
                        </button>
                      </div>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          </div>
        ` : `
          <div class="surface-obsidian mt-6 rounded-3xl p-8 text-center">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <svg class="h-7 w-7" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M232 128c0 12.51-17.82 21.95-22.68 33.69c-4.68 11.32 1.42 30.65-7.78 39.85s-28.53 3.1-39.85 7.78C150 214.18 140.5 232 128 232s-22-17.82-33.69-22.68c-11.32-4.68-30.65 1.42-39.85-7.78s-3.1-28.53-7.78-39.85C41.82 150 24 140.5 24 128s17.82-22 22.68-33.69c4.68-11.31-1.42-30.65 7.78-39.85s28.54-3.1 39.85-7.78C106.05 41.82 115.5 24 128 24s22 17.82 33.69 22.68c11.32 4.68 30.65-1.42 39.85 7.78s3.1 28.53 7.78 39.85C214.18 106.05 232 115.5 232 128" opacity=".2"/><path d="M225.86 102.82c-3.77-3.94-7.67-8-9.14-11.57c-1.36-3.27-1.44-8.69-1.52-13.94c-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52c-3.56-1.47-7.63-5.37-11.57-9.14C146.28 23.51 138.44 16 128 16s-18.27 7.51-25.18 14.14c-3.94 3.77-8 7.67-11.57 9.14c-3.25 1.36-8.69 1.44-13.94 1.52c-9.76.15-20.82.31-28.51 8s-7.8 18.75-8 28.51c-.08 5.25-.16 10.67-1.52 13.94c-1.47 3.56-5.37 7.63-9.14 11.57C23.51 109.72 16 117.56 16 128s7.51 18.27 14.14 25.18c3.77 3.94 7.67 8 9.14 11.57c1.36 3.27 1.44 8.69 1.52 13.94c.15 9.76.31 20.82 8 28.51s18.75 7.85 28.51 8c5.25.08 10.67.16 13.94 1.52c3.56 1.47 7.63 5.37 11.57 9.14c6.9 6.63 14.74 14.14 25.18 14.14s18.27-7.51 25.18-14.14c3.94-3.77 8-7.67 11.57-9.14c3.27-1.36 8.69-1.44 13.94-1.52c9.76-.15 20.82-.31 28.51-8s7.85-18.75 8-28.51c.08-5.25.16-10.67 1.52-13.94c1.47-3.56 5.37-7.63 9.14-11.57c6.63-6.9 14.14-14.74 14.14-25.18s-7.51-18.27-14.14-25.18m-11.55 39.29c-4.79 5-9.75 10.17-12.38 16.52c-2.52 6.1-2.63 13.07-2.73 19.82c-.1 7-.21 14.33-3.32 17.43s-10.39 3.22-17.43 3.32c-6.75.1-13.72.21-19.82 2.73c-6.35 2.63-11.52 7.59-16.52 12.38S132 224 128 224s-9.15-4.92-14.11-9.69s-10.17-9.75-16.52-12.38c-6.1-2.52-13.07-2.63-19.82-2.73c-7-.1-14.33-.21-17.43-3.32s-3.22-10.39-3.32-17.43c-.1-6.75-.21-13.72-2.73-19.82c-2.63-6.35-7.59-11.52-12.38-16.52S32 132 32 128s4.92-9.15 9.69-14.11s9.75-10.17 12.38-16.52c2.52-6.1 2.63-13.07 2.73-19.82c.1-7 .21-14.33 3.32-17.43s10.39-3.22 17.43-3.32c6.75-.1 13.72-.21 19.82-2.73c6.35-2.63 11.52-7.59 16.52-12.38S124 32 128 32s9.15 4.92 14.11 9.69s10.17 9.75 16.52 12.38c6.1 2.52 13.07 2.63 19.82 2.73c7 .1 14.33.21 17.43 3.32s3.22 10.39 3.32 17.43c.1 6.75.21 13.72 2.73 19.82c2.63 6.35 7.59 11.52 12.38 16.52S224 124 224 128s-4.92 9.15-9.69 14.11m-40.65-43.77a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0"/></g></svg>
            </div>
            <h2 class="mt-4 text-lg font-extrabold text-white">All Clear — Zero Saved Mistakes</h2>
            <p class="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
              Whenever you miss an MCQ in Pharmacology 3, Clinical Pharmacy, or Microbiology, it will appear here organized inside its own subject card.
            </p>
          </div>
        `}

        <!-- Clean Subjects Row (0 mistakes) -->
        ${withMistakes.length > 0 && cleanSubs.length > 0 ? `
          <div class="surface-obsidian mt-6 rounded-2xl p-4 sm:p-5">
            <p class="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-emerald-300/85">Clean Subjects (0 Mistakes)</p>
            <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              ${cleanSubs.map(({ sub }) => `
                <button type="button" data-open-sub="${sub.id}" class="mistakes-open-sub-btn mnu-clean-sub-card flex items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/75">
                  <span class="flex min-w-0 items-center gap-3">
                    ${renderUiIconBadge(sub.icon, "xs", getSubjectAccent(sub.id))}
                    <span class="truncate text-xs font-bold text-slate-100 sm:text-[13px]">${escapeHtml(sub.name)}</span>
                  </span>
                  <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-emerald-400/25 bg-emerald-500/12 text-emerald-300" aria-hidden="true"><svg class="h-4 w-4" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M232 128c0 12.51-17.82 21.95-22.68 33.69c-4.68 11.32 1.42 30.65-7.78 39.85s-28.53 3.1-39.85 7.78C150 214.18 140.5 232 128 232s-22-17.82-33.69-22.68c-11.32-4.68-30.65 1.42-39.85-7.78s-3.1-28.53-7.78-39.85C41.82 150 24 140.5 24 128s17.82-22 22.68-33.69c4.68-11.31-1.42-30.65 7.78-39.85s28.54-3.1 39.85-7.78C106.05 41.82 115.5 24 128 24s22 17.82 33.69 22.68c11.32 4.68 30.65-1.42 39.85 7.78s3.1 28.53 7.78 39.85C214.18 106.05 232 115.5 232 128" opacity=".2"/><path d="M225.86 102.82c-3.77-3.94-7.67-8-9.14-11.57c-1.36-3.27-1.44-8.69-1.52-13.94c-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52c-3.56-1.47-7.63-5.37-11.57-9.14C146.28 23.51 138.44 16 128 16s-18.27 7.51-25.18 14.14c-3.94 3.77-8 7.67-11.57 9.14c-3.25 1.36-8.69 1.44-13.94 1.52c-9.76.15-20.82.31-28.51 8s-7.8 18.75-8 28.51c-.08 5.25-.16 10.67-1.52 13.94c-1.47 3.56-5.37 7.63-9.14 11.57C23.51 109.72 16 117.56 16 128s7.51 18.27 14.14 25.18c3.77 3.94 7.67 8 9.14 11.57c1.36 3.27 1.44 8.69 1.52 13.94c.15 9.76.31 20.82 8 28.51s18.75 7.85 28.51 8c5.25.08 10.67.16 13.94 1.52c3.56 1.47 7.63 5.37 11.57 9.14c6.9 6.63 14.74 14.14 25.18 14.14s18.27-7.51 25.18-14.14c3.94-3.77 8-7.67 11.57-9.14c3.27-1.36 8.69-1.44 13.94-1.52c9.76-.15 20.82-.31 28.51-8s7.85-18.75 8-28.51c.08-5.25.16-10.67 1.52-13.94c1.47-3.56 5.37-7.63 9.14-11.57c6.63-6.9 14.14-14.74 14.14-25.18s-7.51-18.27-14.14-25.18m-11.55 39.29c-4.79 5-9.75 10.17-12.38 16.52c-2.52 6.1-2.63 13.07-2.73 19.82c-.1 7-.21 14.33-3.32 17.43s-10.39 3.22-17.43 3.32c-6.75.1-13.72.21-19.82 2.73c-6.35 2.63-11.52 7.59-16.52 12.38S132 224 128 224s-9.15-4.92-14.11-9.69s-10.17-9.75-16.52-12.38c-6.1-2.52-13.07-2.63-19.82-2.73c-7-.1-14.33-.21-17.43-3.32s-3.22-10.39-3.32-17.43c-.1-6.75-.21-13.72-2.73-19.82c-2.63-6.35-7.59-11.52-12.38-16.52S32 132 32 128s4.92-9.15 9.69-14.11s9.75-10.17 12.38-16.52c2.52-6.1 2.63-13.07 2.73-19.82c.1-7 .21-14.33 3.32-17.43s10.39-3.22 17.43-3.32c6.75-.1 13.72-.21 19.82-2.73c6.35-2.63 11.52-7.59 16.52-12.38S124 32 128 32s9.15 4.92 14.11 9.69s10.17 9.75 16.52 12.38c6.1 2.52 13.07 2.63 19.82 2.73c7 .1 14.33.21 17.43 3.32s3.22 10.39 3.32 17.43c.1 6.75.21 13.72 2.73 19.82c2.63 6.35 7.59 11.52 12.38 16.52S224 124 224 128s-4.92 9.15-9.69 14.11m-40.65-43.77a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                </button>
              `).join("")}
            </div>
          </div>
        ` : ""}
      </section>
    `;
  }

  function renderProgress() {
    const history = progress.history || [];
    const totalDone = history.length;
    const avgPct = totalDone > 0 ? Math.round(history.reduce((a, h) => a + h.pct, 0) / totalDone) : 0;
    const bestPct = totalDone > 0 ? Math.max(...history.map((h) => h.pct)) : 0;
    const totalMistakes = Object.values(progress.mistakes || {}).reduce((a, arr) => a + (Array.isArray(arr) ? arr.length : 0), 0);
    const paused = getPausedEntries();

    // Subject mastery breakdown for active subjects (includes manually completed lectures cleanly)
    const activeSubjects = SUBJECTS.filter((s) => getSubjectExamCount(s) > 0);
    const subjectStats = activeSubjects.map((sub) => {
      const lecIds = getSubjectLectureIds(sub);
      const attempted = lecIds.filter((id) => progress.attempts[id]);
      const completed = lecIds.filter((id) =>
        progress.attempts[id] || (window.MNU_FX && window.MNU_FX.isLectureManuallyDone && window.MNU_FX.isLectureManuallyDone(id))
      );
      const avg = attempted.length > 0
        ? Math.round(attempted.reduce((a, id) => a + (progress.attempts[id].bestPct || 0), 0) / attempted.length)
        : null;
      const pct = lecIds.length > 0 ? Math.round((completed.length / lecIds.length) * 100) : 0;
      const mCount = Array.isArray(progress.mistakes[sub.id]) ? progress.mistakes[sub.id].length : 0;
      return { sub, done: completed.length, total: lecIds.length, pct, avg, mCount };
    });

    let sparkHtml = "";
    if (history.length >= 2) {
      const recent = history.slice(0, 16).reverse();
      const w = 560, h = 110, padX = 16, padY = 14;
      const step = (w - 2 * padX) / Math.max(1, recent.length - 1);
      const pts = recent.map((item, idx) => ({
        x: +(padX + idx * step).toFixed(1),
        y: +(h - padY - (Math.max(0, Math.min(100, item.pct)) / 100) * (h - 2 * padY)).toFixed(1),
        pct: item.pct,
        title: item.title
      }));
      const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
      const areaD = `${pathD} L${pts[pts.length - 1].x},${h - padY} L${pts[0].x},${h - padY} Z`;
      const delta = pts[pts.length - 1].pct - pts[0].pct;

      sparkHtml = `
        <section class="surface-obsidian mt-6 rounded-2xl p-5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300/90">Score Trend</h2>
              <p class="mt-0.5 text-[11px] text-slate-400">Last ${recent.length} completed exams</p>
            </div>
            <span class="tabular-nums rounded-lg border ${delta >= 0 ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300" : "border-rose-500/30 bg-rose-500/10 text-rose-300"} px-2.5 py-1 text-xs font-bold">
              ${delta >= 0 ? "+" : ""}${delta}% trend
            </span>
          </div>
          <div class="mt-3">
            <svg viewBox="0 0 ${w} ${h}" class="sparkline-svg h-28 w-full overflow-visible" role="img" aria-label="Exam score trend sparkline">
              <defs>
                <linearGradient id="mnuSparkFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#d4af37" stop-opacity="0.32" />
                  <stop offset="100%" stop-color="#d4af37" stop-opacity="0" />
                </linearGradient>
              </defs>
              <line class="spark-grid" x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4" />
              <line class="spark-grid" x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="3 4" />
              <line class="spark-grid" x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(255,255,255,0.12)" />
              <path d="${areaD}" fill="url(#mnuSparkFill)" />
              <path class="spark-line" d="${pathD}" fill="none" stroke="#f7e39c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
              ${pts.map((p) => `<circle class="spark-dot" cx="${p.x}" cy="${p.y}" r="3.6" fill="#050609" stroke="#f7e39c" stroke-width="2"><title>${escapeHtml(p.title)}: ${p.pct}%</title></circle>`).join("")}
            </svg>
          </div>
        </section>
      `;
    }

    return `
      <div class="${viewWrapCls()} mx-auto max-w-4xl">
        <div class="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300/85">Personal Analytics</p>
            <h1 class="mt-1 text-2xl font-extrabold text-white">My Progress</h1>
            <p class="mt-1 text-xs text-slate-400 sm:text-sm">Your progress, scores, and saved answers stay safely stored on your device.</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <button id="openSyncCodeBtn" type="button" class="gold-btn rounded-xl px-3.5 py-2 text-xs font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
              Sync Code
            </button>
            <button id="exportProgressBtn" type="button" class="rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-400/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
              Export JSON
            </button>
            <button id="importProgressBtn" type="button" class="rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
              Import
            </button>
            <input id="importProgressFile" type="file" accept="application/json,.json" class="sr-only" aria-label="Import progress JSON file" />
            ${totalDone > 0 || totalMistakes > 0 || paused.length > 0 ? `
              <button id="resetProgressBtn" type="button" class="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400">
                Reset
              </button>
            ` : ""}
          </div>
        </div>

        <!-- 4-Column KPI Row -->
        <div class="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          <div class="surface-obsidian rounded-2xl p-4 sm:p-5 text-center">
            <div class="tabular-nums text-2xl font-extrabold text-white sm:text-3xl">${totalDone}</div>
            <div class="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">Completed</div>
          </div>
          <div class="gold-rim surface-gold rounded-2xl p-4 sm:p-5 text-center">
            <div class="tabular-nums text-2xl font-extrabold text-amber-300 sm:text-3xl">${totalDone > 0 ? avgPct + "%" : "—"}</div>
            <div class="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">Average</div>
          </div>
          <div class="surface-obsidian rounded-2xl p-4 sm:p-5 text-center">
            <div class="tabular-nums text-2xl font-extrabold text-emerald-400 sm:text-3xl">${totalDone > 0 ? bestPct + "%" : "—"}</div>
            <div class="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">Best Score</div>
          </div>
          <div class="surface-obsidian rounded-2xl p-4 sm:p-5 text-center">
            <div class="tabular-nums text-2xl font-extrabold ${totalMistakes > 0 ? "text-rose-300" : "text-emerald-400"} sm:text-3xl">${totalMistakes}</div>
            <div class="mt-1 text-[11px] font-medium text-slate-400 sm:text-xs">Active Mistakes</div>
          </div>
        </div>

        ${totalMistakes > 0 ? `
          <div class="surface-obsidian mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-rose-400/30 px-4 py-3.5 sm:px-5">
            <div>
              <div class="text-xs font-extrabold text-rose-200 sm:text-sm">${totalMistakes} Active ${totalMistakes === 1 ? "Mistake" : "Mistakes"} Ready for Spaced Review</div>
              <div class="mt-0.5 text-[11px] text-slate-400">Practice missed questions across all subjects in one focused session.</div>
            </div>
            <button id="startGlobalMistakesBtn" type="button" class="rounded-xl border border-rose-400/45 bg-rose-500/18 px-4 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/25 transition-colors">
              <span>Review All Mistakes (${totalMistakes})</span>${IC.right}
            </button>
          </div>
        ` : ""}

        <!-- Subject Mastery Breakdown -->
        ${subjectStats.length > 0 ? `
          <section class="mt-6">
            <div class="flex items-center justify-between">
              <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300/90">Subject Mastery</h2>
            </div>
            <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              ${subjectStats.map(({ sub, done, total, pct, avg, mCount }) => `
                <div class="surface-obsidian flex flex-col justify-between gap-3 rounded-2xl p-4">
                  <div class="flex items-center justify-between gap-3">
                    <div class="flex min-w-0 items-center gap-3">
                      ${renderUiIconBadge(sub.icon, "xs", getSubjectAccent(sub.id))}
                      <div class="min-w-0">
                        <div class="truncate text-sm font-bold text-white">${escapeHtml(sub.name)}</div>
                        <div class="tabular-nums text-[11px] text-slate-400">${done}/${total} exams${avg !== null ? ` • Avg ${avg}%` : ""}</div>
                      </div>
                    </div>
                    <button type="button" data-open-sub="${sub.id}" class="prog-open-sub-btn shrink-0 rounded-xl border border-white/15 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-amber-400/40 hover:text-amber-200">
                      <span class="inline-flex items-center gap-1">Open${IC.right}</span>
                    </button>
                  </div>
                  <div>
                    <div class="mastery-track">
                      <div class="mastery-fill ${pct >= 75 ? "mastery-high" : pct >= 40 ? "mastery-mid" : "mastery-low"}" style="width:${pct}%"></div>
                    </div>
                    ${mCount > 0 ? `<div class="mt-1.5 text-[11px] font-semibold text-rose-300">${mCount} active ${mCount === 1 ? "mistake" : "mistakes"} saved</div>` : ""}
                  </div>
                </div>
              `).join("")}
            </div>
          </section>
        ` : ""}

        ${sparkHtml}

        ${paused.length > 0 ? `
          <div class="mt-7">
            <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-amber-300/90">Paused Exams</h2>
            <div class="mt-3 space-y-2.5">
              ${paused.map((p) => `
                <div class="surface-obsidian flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 sm:px-5">
                  <div class="min-w-0 flex-1">
                    <div class="truncate text-sm font-bold text-white">${escapeHtml(p.label)}</div>
                    <div class="tabular-nums mt-0.5 text-[11px] text-slate-400">Paused at Q${p.currentIndex + 1} • ${p.answeredCount}/${p.total} answered • ${p.mode === "exam" ? (p.timerEnabled ? "Timed Exam" : "Untimed Exam") : (p.timerEnabled ? "Timed Study" : "Study Mode")}</div>
                  </div>
                  <div class="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      data-resume-key="${escapeHtml(p.key)}"
                      data-resume-sub="${escapeHtml(p.subjectId || "")}"
                      class="resume-paused-btn gold-btn rounded-xl px-4 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                    >
                      <span class="inline-flex items-center gap-1">Resume${IC.right}</span>
                    </button>
                    <button
                      type="button"
                      data-discard-key="${escapeHtml(p.key)}"
                      title="Discard paused progress"
                      class="discard-paused-btn rounded-xl border border-white/12 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-400 hover:bg-rose-500/20 hover:text-rose-200"
                    >
                      Discard
                    </button>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        <div class="mt-8">
          <h2 class="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Recent Sessions</h2>
          ${history.length === 0 ? `
            <div class="surface-obsidian mt-3 rounded-2xl p-10 text-center">
              <p class="text-sm text-slate-300">No completed exams recorded yet.</p>
              <button id="progGoHomeBtn" type="button" class="gold-btn mt-4 rounded-xl px-5 py-2.5 text-sm">
                Explore Subjects
              </button>
            </div>
          ` : `
            <div class="mt-3 space-y-2.5">
              ${history.map((h) => {
                const hasSol = !!getCompletedSolution(h.key);
                return `
                  <div class="surface-obsidian flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3.5 sm:px-5">
                    <div class="min-w-0 flex-1">
                      <div class="truncate text-sm font-bold text-white">${escapeHtml(h.title)}</div>
                      <div class="tabular-nums mt-0.5 text-[11px] text-slate-400">
                        ${formatSafeSessionDate(h.date)} • ${h.correct}/${h.total} correct • ${h.mode === "exam" ? (h.timed === false ? "Untimed Exam" : "Timed Exam") : (h.timed ? "Timed Study" : "Study Mode")}
                      </div>
                    </div>
                    <div class="flex shrink-0 items-center gap-2">
                      ${hasSol ? `
                        <button
                          type="button"
                          data-review-key="${escapeHtml(h.key)}"
                          data-review-sub="${escapeHtml(h.subjectId || "")}"
                          class="review-solution-btn rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/22 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                        >
                          <span class="inline-flex items-center gap-1">Review${IC.right}</span>
                        </button>
                      ` : ""}
                      <span class="tabular-nums shrink-0 rounded-xl px-3 py-1.5 text-sm font-extrabold ${h.pct >= 75 ? "bg-emerald-500/15 text-emerald-300" : h.pct >= 50 ? "bg-amber-400/15 text-amber-300" : "bg-rose-500/15 text-rose-300"}">
                        ${h.pct}%
                      </span>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          `}
        </div>
      </div>
    `;
  }

  function renderQuiz() {
    const qz = state.quiz;
    if (!qz) return renderHome();
    const q = qz.questions[qz.currentIndex];
    const total = qz.questions.length;
    const userAns = qz.answers[qz.currentIndex];
    const answered = userAns !== undefined;
    const isFlagged = !!qz.flagged[qz.currentIndex];
    const answeredCount = Object.keys(qz.answers).length;
    const leftCount = total - answeredCount;
    const flaggedCount = Object.values(qz.flagged).filter(Boolean).length;
    const pctDone = Math.round(((qz.currentIndex + 1) / total) * 100);
    const showFeedback = qz.mode === "practice" && answered;
    const filter = state.navFilter || "all";
    const filteredIdx = qz.questions
      .map((_, i) => i)
      .filter((i) => (filter === "unanswered" ? qz.answers[i] === undefined : filter !== "flagged" || !!qz.flagged[i]));

    const remSec = qz.endsAt ? Math.max(0, Math.ceil((qz.endsAt - Date.now()) / 1000)) : null;
    const nextQ = qz.currentIndex < total - 1 ? qz.questions[qz.currentIndex + 1] : null;

    return `
      <div class="grid grid-cols-1 gap-5 lg:grid-cols-12 quiz-prose">
        <!-- Exam Room Main Column -->
        <div class="lg:col-span-8">
          <div class="mnu-quiz-hud surface-obsidian rounded-2xl px-3.5 py-3 sm:px-4">
            <div class="flex items-center justify-between gap-2">
              <button id="quizExitBtn" type="button" class="mnu-lg-pill shrink-0 inline-flex items-center gap-1.5 whitespace-nowrap min-h-[36px] px-3 py-1.5 text-xs font-bold text-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                ${IC.x}<span>${canAutoSaveKey(qz.quizKey) ? "Save & Exit" : "Exit"}</span>
              </button>
              <div class="flex shrink-0 items-center gap-2">
                ${remSec !== null ? `
                  <span id="examTimerPill" role="timer" aria-live="off" class="mnu-lg-pill tabular-nums inline-flex items-center gap-1.5 min-h-[36px] ${remSec <= 120 ? "mnu-lg-rose text-rose-200 animate-pulse" : "mnu-lg-gold text-amber-200"} px-3 py-1 text-xs font-extrabold">
                    ${formatCountdown(remSec)}
                  </span>
                ` : ""}
                <div class="hidden items-center gap-0.5 rounded-full border border-white/12 bg-white/[0.05] p-0.5 sm:inline-flex" role="group" aria-label="Text size">
                  <button type="button" data-font-step="-1" title="Smaller text" aria-label="Smaller text" class="font-scale-btn flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-slate-300 hover:bg-white/10 hover:text-white">A−</button>
                  <button type="button" data-font-step="1" title="Larger text" aria-label="Larger text" class="font-scale-btn flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold text-slate-300 hover:bg-white/10 hover:text-white">A+</button>
                </div>
                <button id="toggleNavGridBtn" type="button" aria-expanded="${state.showNavGrid ? "true" : "false"}" class="mnu-lg-pill mnu-lg-gold tabular-nums min-h-[36px] px-3 py-1.5 text-xs font-bold text-amber-200 lg:hidden">
                  Grid (${answeredCount}/${total})
                </button>
              </div>
            </div>
            <div class="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-t border-white/[0.07] pt-2">
              <div class="truncate text-xs font-extrabold text-white sm:text-sm">${escapeHtml(qz.title)}</div>
              <div class="tabular-nums text-[11px] font-medium text-slate-400">
                ${answeredCount}/${total} answered · ${qz.mode === "exam" ? (qz.endsAt ? "Timed Exam" : "Untimed Exam") : (qz.endsAt ? "Timed Study" : "Study Mode")}
              </div>
            </div>
          </div>

          <div class="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]" role="progressbar" aria-valuenow="${qz.currentIndex + 1}" aria-valuemin="1" aria-valuemax="${total}" aria-label="Question progress">
            <div class="quiz-progress-fill subject-accent-bar h-full rounded-full" style="width: ${pctDone}%"></div>
          </div>

          <div class="quiz-deck-stage relative mt-4">
            <div class="quiz-peek-card surface-obsidian rounded-3xl p-5 sm:p-7" aria-hidden="true">
              <div class="flex items-center gap-2">
                <span data-peek-badge class="tabular-nums rounded-lg border border-amber-400/30 bg-amber-400/12 px-2.5 py-1 text-xs font-bold text-amber-200">${nextQ ? `Q${qz.currentIndex + 2} / ${total}` : ""}</span>
                <span data-peek-topic class="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300">${nextQ ? escapeHtml(nextQ.topic || "General") : ""}</span>
              </div>
              <p data-peek-stem class="mt-4 line-clamp-3 text-base font-bold leading-relaxed text-slate-200">${nextQ ? escapeHtml(nextQ.q) : ""}</p>
            </div>

            <div class="quiz-active-card relative z-10 gold-rim surface-obsidian ${(qz._lastGlideIdx !== qz.currentIndex ? ((qz._lastGlideIdx = qz.currentIndex), qz._glideDir === "prev" ? "quiz-glide-prev" : "quiz-glide-next") : "")} rounded-3xl p-5 sm:p-7">
            <span class="mnu-q-watermark" aria-hidden="true">${String(qz.currentIndex + 1).padStart(2, "0")}</span>
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="mnu-q-pill tabular-nums">
                  <span class="mnu-q-dot" aria-hidden="true"></span>
                  <span class="mnu-q-cur">Q${qz.currentIndex + 1}</span>
                  <span class="mnu-q-sep">/</span>
                  <span class="mnu-q-tot">${total}</span>
                </span>
                <span class="mnu-topic-pill">
                  ${escapeHtml(q.topic || "General")}
                </span>
              </div>

              <div class="flex items-center gap-1.5">
                <button id="waShareQBtn" type="button" title="Share question on WhatsApp" class="mnu-lg-pill mnu-lg-emerald inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1 text-xs font-bold text-emerald-200 transition-colors hover:bg-emerald-500/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                  <svg class="h-4 w-4 shrink-0" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M128 32a96 96 0 0 0-83.11 144.07l-12.47 37.39a8 8 0 0 0 10.12 10.12l37.39-12.47A96 96 0 1 0 128 32m24 152a80 80 0 0 1-80-80a32 32 0 0 1 32-32l16 32l-12.32 18.47a48.2 48.2 0 0 0 25.85 25.85L152 136l32 16a32 32 0 0 1-32 32" opacity=".2"/><path d="m187.58 144.84l-32-16a8 8 0 0 0-8 .5l-14.69 9.8a40.55 40.55 0 0 1-16-16l9.8-14.69a8 8 0 0 0 .5-8l-16-32A8 8 0 0 0 104 64a40 40 0 0 0-40 40a88.1 88.1 0 0 0 88 88a40 40 0 0 0 40-40a8 8 0 0 0-4.42-7.16M152 176a72.08 72.08 0 0 1-72-72a24 24 0 0 1 19.29-23.54l11.48 23L101 118a8 8 0 0 0-.73 7.51a56.47 56.47 0 0 0 30.15 30.15A8 8 0 0 0 138 155l14.62-9.74l23 11.48A24 24 0 0 1 152 176M128 24a104 104 0 0 0-91.82 152.88l-11.35 34.05a16 16 0 0 0 20.24 20.24l34.05-11.35A104 104 0 1 0 128 24m0 192a87.87 87.87 0 0 1-44.06-11.81a8 8 0 0 0-6.54-.67L40 216l12.47-37.4a8 8 0 0 0-.66-6.54A88 88 0 1 1 128 216"/></g></svg>
                  <span>Share</span>
                </button>
                <button id="flagBtn" type="button" aria-pressed="${isFlagged ? "true" : "false"}" class="min-h-[34px] rounded-lg border px-3 py-1 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 ${isFlagged ? "border-amber-400/60 bg-amber-400/15 text-amber-200" : "border-white/10 bg-white/[0.04] text-slate-400 hover:text-white"}">
                  ${isFlagged ? `${IC.starOn}<span>Flagged</span>` : `${IC.starOff}<span>Flag</span>`}
                </button>
              </div>
            </div>

            <h2 id="quizQuestionStem" class="quiz-stem mt-5 max-w-[70ch] text-base font-bold leading-relaxed text-white sm:text-lg">
              ${escapeHtml(q.q)}
            </h2>

            <div class="mt-5 space-y-2.5 sm:space-y-3" role="radiogroup" aria-labelledby="quizQuestionStem">
              ${q.options.map((opt, oi) => {
                let tileCls = "option-tile";
                let badgeCls = "bg-white/[0.07] text-slate-300 border border-white/10";
                let badgeInner = OPTION_LETTERS[oi] || oi + 1;
                if (showFeedback) {
                  if (oi === q.ans) {
                    tileCls += " option-correct mnu-opt-pop-ok";
                    badgeCls = "bg-emerald-500 text-white border border-emerald-300";
                    badgeInner = `<svg class="mnu-draw-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 13l4 4L19 7"/></svg>`;
                  } else if (oi === userAns && oi !== q.ans) {
                    tileCls += " option-wrong mnu-opt-pop-bad";
                    badgeCls = "bg-rose-500 text-white border border-rose-300";
                    badgeInner = `<svg class="mnu-draw-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M6 6l12 12"/><path pathLength="1" d="M18 6L6 18"/></svg>`;
                  }
                } else if (oi === userAns) {
                  tileCls += " option-selected";
                  badgeCls = "bg-amber-400 text-black border border-amber-300";
                }
                return `
                  <button
                    type="button"
                    role="radio"
                    aria-checked="${oi === userAns ? "true" : "false"}"
                    data-opt-idx="${oi}"
                    ${showFeedback ? "disabled" : ""}
                    class="quiz-opt-btn ${tileCls} flex min-h-[54px] w-full items-start gap-3.5 rounded-2xl p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 sm:p-4"
                  >
                    <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${badgeCls}">
                      ${badgeInner}
                    </span>
                    <span class="quiz-opt-text pt-0.5 text-sm leading-relaxed text-slate-100">${escapeHtml(opt)}</span>
                  </button>
                `;
              }).join("")}
            </div>

            ${showFeedback ? `
              <div class="mnu-feedback-pop mt-5 rounded-2xl border border-l-4 ${userAns === q.ans ? "border-emerald-500/30 border-l-emerald-400 bg-emerald-500/[0.08]" : "border-rose-500/30 border-l-rose-400 bg-rose-500/[0.08]"} p-4 sm:p-5" role="status" aria-live="polite">
                <div class="text-xs font-extrabold uppercase tracking-wider ${userAns === q.ans ? "text-emerald-300" : "text-rose-300"} flex items-center gap-1.5">
                  ${userAns === q.ans
                    ? `<svg class="mnu-draw-icon h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 13l4 4L19 7"/></svg><span>Correct Answer</span>`
                    : `<svg class="mnu-draw-icon h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M6 6l12 12"/><path pathLength="1" d="M18 6L6 18"/></svg><span>Incorrect — Correct Answer: ${OPTION_LETTERS[q.ans] || q.ans + 1}</span>`}
                </div>
                <p class="quiz-exp-text mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">${escapeHtml(q.exp || "")}</p>
              </div>
            ` : ""}

            <div class="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <button
                id="prevQBtn"
                type="button"
                ${qz.currentIndex === 0 ? "disabled" : ""}
                class="min-h-[44px] rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 sm:text-sm"
              >
                ${IC.left}<span>Previous</span>
              </button>

              ${qz.currentIndex < total - 1 ? `
                <button id="nextQBtn" type="button" class="gold-btn min-h-[44px] rounded-xl px-6 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm">
                  <span>Next</span>${IC.right}
                </button>
              ` : `
                <button id="submitExamBtn" type="button" title="Hold or click to finish exam" class="gold-btn mnu-hold-submit mnu-glint-sweep min-h-[46px] px-6 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm">
                  <span>Hold to Finish</span>${IC.check}
                </button>
              `}
            </div>
            <p class="mt-3 text-center text-[11px] font-medium text-slate-500 md:hidden">← Swipe left or right to switch questions →</p>
          </div>
          </div>
        </div>

        <!-- Sticky Question Navigator -->
        <aside class="${state.showNavGrid ? "block" : "hidden"} lg:block lg:col-span-4">
          <div class="surface-obsidian sticky top-20 rounded-3xl p-5">
            <div class="flex items-center justify-between">
              <h3 class="text-xs font-bold uppercase tracking-[0.16em] text-slate-300">Question Navigator</h3>
              <span class="tabular-nums text-xs font-semibold text-amber-300">${answeredCount}/${total}</span>
            </div>

            <div class="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter question navigator">
              ${[["all", `All (${total})`], ["unanswered", `Left (${leftCount})`], ["flagged", `Flagged (${flaggedCount})`]].map(([key, label]) => `
                <button
                  type="button"
                  data-nav-filter="${key}"
                  aria-pressed="${filter === key ? "true" : "false"}"
                  class="nav-filter-btn tabular-nums rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 ${filter === key ? "bg-amber-400/20 text-amber-200 border border-amber-400/45" : "border border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white"}"
                >
                  ${label}
                </button>
              `).join("")}
            </div>

            <div class="mt-3 flex flex-wrap items-center gap-3 text-[10px] font-medium text-slate-400">
              ${qz.mode === "practice" ? `
                <span class="inline-flex items-center gap-1"><span class="h-2 w-2 rounded-full bg-emerald-400"></span>Correct</span>
                <span class="inline-flex items-center gap-1"><span class="h-2 w-2 rounded-full bg-rose-400"></span>Wrong</span>
              ` : `
                <span class="inline-flex items-center gap-1"><span class="h-2 w-2 rounded-full bg-amber-300"></span>Answered</span>
              `}
              <span class="inline-flex items-center gap-1"><span class="h-2 w-2 rounded-full bg-amber-400"></span>Flagged</span>
            </div>

            <div class="mt-3.5 grid max-h-[44vh] grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-8 lg:grid-cols-5 xl:grid-cols-6">
              ${filteredIdx.length === 0 ? `
                <div class="col-span-full py-6 text-center text-xs text-slate-500">No questions in this filter.</div>
              ` : filteredIdx.map((idx) => {
                const item = qz.questions[idx];
                const ans = qz.answers[idx];
                const isCur = idx === qz.currentIndex;
                const flg = !!qz.flagged[idx];
                let cls = "bg-white/[0.03] text-slate-400 border-white/[0.08]";
                if (qz.mode === "practice" && ans !== undefined) {
                  cls = ans === item.ans
                    ? "bg-emerald-500/18 text-emerald-300 border-emerald-500/40"
                    : "bg-rose-500/18 text-rose-300 border-rose-500/40";
                } else if (ans !== undefined) {
                  cls = "bg-amber-400/18 text-amber-200 border-amber-400/45";
                }
                return `
                  <button
                    type="button"
                    data-jump-idx="${idx}"
                    aria-label="Go to question ${idx + 1}"
                    aria-current="${isCur ? "step" : "false"}"
                    class="jump-q-btn tabular-nums relative flex h-10 items-center justify-center rounded-xl border text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75 ${cls} ${isCur ? "nav-q-active ring-2 ring-amber-400 ring-offset-2 ring-offset-[#0b0d13]" : ""}"
                  >
                    ${idx + 1}
                    ${flg ? '<span class="nav-flag-dot absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-[#0b0d13]"></span>' : ""}
                  </button>
                `;
              }).join("")}
            </div>

            <button id="sideSubmitBtn" type="button" class="mt-5 min-h-[44px] w-full rounded-xl border border-amber-400/35 bg-amber-400/10 py-2.5 text-xs font-bold text-amber-200 hover:bg-amber-400/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
              Submit &amp; Grade Exam
            </button>

            <div class="mt-4 hidden flex-wrap items-center justify-center gap-2.5 border-t border-white/[0.06] pt-3 text-[11px] text-slate-500 lg:flex">
              <span><kbd class="kbd-key rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">1-4 / A-D</kbd> Answer</span>
              <span><kbd class="kbd-key rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">← →</kbd> Move</span>
              <span><kbd class="kbd-key rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">F</kbd> Flag</span>
            </div>
          </div>
        </aside>
      </div>
    `;
  }

  function renderResults() {
    const qz = state.quiz;
    if (!qz) return renderHome();
    const total = qz.questions.length;
    let correct = 0, wrong = 0, skipped = 0;
    qz.questions.forEach((q, idx) => {
      const a = qz.answers[idx];
      if (a === undefined) skipped += 1;
      else if (a === q.ans) correct += 1;
      else wrong += 1;
    });
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
    const verdict = pct >= 90 ? "Outstanding" : pct >= 75 ? "Strong Performance" : pct >= 60 ? "Good Effort" : "Keep Practicing";
    const ringColor = pct >= 75 ? "#10b981" : pct >= 50 ? "#d4af37" : "#f43f5e";
    const circ = 2 * Math.PI * 52;
    const offset = circ * (1 - pct / 100);

    const topicMap = new Map();
    qz.questions.forEach((q, idx) => {
      const t = q.topic || "General";
      if (!topicMap.has(t)) topicMap.set(t, { topic: t, correct: 0, total: 0 });
      const entry = topicMap.get(t);
      entry.total += 1;
      if (qz.answers[idx] === q.ans) entry.correct += 1;
    });
    const topics = Array.from(topicMap.values())
      .map((t) => ({ ...t, pct: Math.round((t.correct / t.total) * 100) }))
      .sort((a, b) => a.pct - b.pct || b.total - a.total);
    const weakTopics = topics.filter((t) => t.pct < 75);

    const reviewItems = qz.questions
      .map((q, idx) => ({ q, idx, userAns: qz.answers[idx], flagged: !!qz.flagged[idx] }))
      .filter((item) => {
        if (state.reviewFilter === "wrong") return item.userAns !== item.q.ans;
        if (state.reviewFilter === "flagged") return item.flagged;
        return true;
      });

    return `
      <div class="${viewWrapCls()} mx-auto max-w-4xl">
        <div class="sheen-card mnu-tilt-card mnu-res-hero p-6 sm:p-8" style="--res-ring:${ringColor}">
          <div class="flex flex-col items-center text-center">
            <div class="mnu-res-ring-wrap mnu-tilt-pop">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.08)" stroke-width="9" fill="none" />
                <circle class="mnu-res-ring-glow" cx="60" cy="60" r="52" stroke="${ringColor}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" />
              </svg>
              <div class="tabular-nums absolute inset-0 flex flex-col items-center justify-center">
                <span class="mnu-res-pct">${pct}%</span>
                <span class="mt-1 text-xs font-bold text-slate-400">${correct} / ${total}</span>
              </div>
            </div>

            <p class="mt-4 text-[11px] font-bold uppercase tracking-[0.22em]" style="color:${ringColor}">${verdict}</p>
            <h1 class="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">${escapeHtml(qz.title)}</h1>
            ${qz.completedAt ? `<p class="mt-1 text-[11px] font-medium text-emerald-300/85" class="mt-1 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-300/85"><svg class="uim-micro-ic uim-check-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88"/></g></svg><span>Saved on this device · ${formatSafeSessionDate(qz.completedAt)}</span></p>` : ""}

            <div class="mnu-res-stats">
              <div class="mnu-res-stat" style="--st-c:#10b981">
                <b>${correct}</b>
                <span>Correct</span>
              </div>
              <div class="mnu-res-stat" style="--st-c:#f43f5e">
                <b>${wrong}</b>
                <span>Wrong</span>
              </div>
              <div class="mnu-res-stat" style="--st-c:#94a3b8">
                <b>${skipped}</b>
                <span>Skipped</span>
              </div>
            </div>

            <div class="mnu-res-actions">
              ${wrong + skipped > 0 ? `
                <button id="retryWrongBtn" type="button" class="mnu-res-primary mnu-glint-sweep">
                  <span>Retry Missed (${wrong + skipped})</span>
                  <svg class="h-4 w-4 ui-ic-right" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m45.66-93.66a8 8 0 0 1 0 11.32l-32 32a8 8 0 0 1-11.32-11.32L148.69 136H88a8 8 0 0 1 0-16h60.69l-18.35-18.34a8 8 0 0 1 11.32-11.32Z"/></g></svg>
                </button>
              ` : ""}
              <div class="mnu-res-grid">
                <button id="printResultsPdfBtn" type="button" style="--rt-c:#f59e0b" class="mnu-res-tile">
                  <span class="mnu-res-tile-ic" aria-hidden="true"><svg class="pro-dl-svg" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 88h-56V32Z" opacity=".2"/><path d="m213.66 82.34l-56-56A8 8 0 0 0 152 24H56a16 16 0 0 0-16 16v176a16 16 0 0 0 16 16h144a16 16 0 0 0 16-16V88a8 8 0 0 0-2.34-5.66M160 51.31L188.69 80H160ZM200 216H56V40h88v48a8 8 0 0 0 8 8h48zm-42.34-61.66a8 8 0 0 1 0 11.32l-24 24a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L120 164.69V120a8 8 0 0 1 16 0v44.69l10.34-10.35a8 8 0 0 1 11.32 0"/></g></svg></span>
                  <span>Save PDF</span>
                </button>
                <button id="shareResultBtn" type="button" style="--rt-c:#38bdf8" class="mnu-res-tile">
                  <span class="mnu-res-tile-ic" aria-hidden="true"><svg class="uim-ic-pop" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M208 200a32 32 0 1 1-32-32a32 32 0 0 1 32 32M176 88a32 32 0 1 0-32-32a32 32 0 0 0 32 32" opacity=".2"/><path d="M176 160a39.9 39.9 0 0 0-28.62 12.09l-46.1-29.63a39.8 39.8 0 0 0 0-28.92l46.1-29.63a40 40 0 1 0-8.66-13.45l-46.1 29.63a40 40 0 1 0 0 55.82l46.1 29.63A40 40 0 1 0 176 160m0-128a24 24 0 1 1-24 24a24 24 0 0 1 24-24M64 152a24 24 0 1 1 24-24a24 24 0 0 1-24 24m112 72a24 24 0 1 1 24-24a24 24 0 0 1-24 24"/></g></svg></span>
                  <span>Share</span>
                </button>
                <button id="retakeFullBtn" type="button" style="--rt-c:#8b5cf6" class="mnu-res-tile">
                  <span class="mnu-res-tile-ic" aria-hidden="true"><svg class="uim-ic-spin" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M216 128a88 88 0 1 1-88-88a88 88 0 0 1 88 88" opacity=".2"/><path d="M224 48v48a8 8 0 0 1-8 8h-48a8 8 0 0 1 0-16h28.69l-14.63-14.63a79.56 79.56 0 0 0-56.13-23.43h-.45a79.52 79.52 0 0 0-55.89 22.77a8 8 0 0 1-11.18-11.44a96 96 0 0 1 135 .79L208 76.69V48a8 8 0 0 1 16 0m-37.59 135.29a80 80 0 0 1-112.47-.66L59.31 168H88a8 8 0 0 0 0-16H40a8 8 0 0 0-8 8v48a8 8 0 0 0 16 0v-28.69l14.63 14.63A95.43 95.43 0 0 0 130 222.06h.53a95.36 95.36 0 0 0 67.07-27.33a8 8 0 0 0-11.18-11.44Z"/></g></svg></span>
                  <span>Retake</span>
                </button>
                <button id="backAfterResultBtn" type="button" style="--rt-c:#94a3b8" class="mnu-res-tile">
                  <span class="mnu-res-tile-ic" aria-hidden="true"><svg class="uim-ic-back" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24m0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88m48-88a8 8 0 0 1-8 8h-60.69l18.35 18.34a8 8 0 0 1-11.32 11.32l-32-32a8 8 0 0 1 0-11.32l32-32a8 8 0 0 1 11.32 11.32L107.31 120H168a8 8 0 0 1 8 8"/></g></svg></span>
                  <span>${qz.returnView === "progress" ? "Progress" : "Subject"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        ${topics.length >= 2 ? `
          <section class="surface-obsidian mt-6 rounded-3xl p-5 sm:p-6">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
              <div>
                <p class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300/90">Topic Mastery Breakdown</p>
                <h2 class="mt-0.5 text-base font-extrabold text-white">Weakest Topics First</h2>
              </div>
              ${weakTopics.length > 0 ? `
                <button id="practiceWeakTopicsBtn" type="button" class="rounded-xl border border-rose-400/40 bg-rose-500/15 px-3.5 py-2 text-xs font-bold text-rose-200 hover:bg-rose-500/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400">
                  <span>Practice Weak Topics (${weakTopics.length})</span>${IC.right}
                </button>
              ` : `
                <span class="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300"><svg class="uim-micro-ic uim-check-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88"/></g></svg><span>All Topics Strong</span></span>
              `}
            </div>
            <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              ${topics.map((t) => {
                const barCls = t.pct >= 80 ? "mastery-high" : t.pct >= 60 ? "mastery-mid" : "mastery-low";
                const txtCls = t.pct >= 80 ? "text-emerald-300" : t.pct >= 60 ? "text-amber-300" : "text-rose-300";
                return `
                  <div class="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                    <div class="flex items-center justify-between gap-2 text-xs">
                      <span class="truncate font-semibold text-slate-200">${escapeHtml(t.topic)}</span>
                      <span class="tabular-nums shrink-0 font-bold ${txtCls}">${t.pct}% <span class="text-slate-500 font-medium">(${t.correct}/${t.total})</span></span>
                    </div>
                    <div class="mastery-track mt-2">
                      <div class="mastery-fill ${barCls}" style="width:${t.pct}%"></div>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </section>
        ` : ""}

        <div class="mt-8 flex flex-wrap items-center justify-between gap-3">
          <h2 class="text-lg font-extrabold text-white">Detailed Answer Review</h2>
          <div class="tabular-nums flex flex-wrap gap-2">
            ${[["all", `All (${total})`], ["wrong", `Wrong & Skipped (${wrong + skipped})`], ["flagged", `Flagged (${Object.values(qz.flagged).filter(Boolean).length})`]].map(([key, label]) => `
              <button
                type="button"
                data-filter="${key}"
                class="review-filter-btn min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${state.reviewFilter === key ? "bg-amber-400 text-black font-bold" : "border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/10"}"
              >
                ${label}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="mt-4 space-y-4">
          ${reviewItems.length === 0 ? `
            <div class="surface-obsidian rounded-2xl p-8 text-center text-sm text-slate-400">
              No questions match this filter.
            </div>
          ` : reviewItems.map(({ q, idx, userAns, flagged }) => {
            const isRight = userAns === q.ans;
            return `
              <div class="review-card-perf surface-obsidian rounded-2xl p-5 border-l-4 ${isRight ? "border-l-emerald-500" : "border-l-rose-500"}">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="tabular-nums text-xs font-bold text-slate-400">Q${idx + 1}</span>
                    <span class="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-300">${escapeHtml(q.topic || "General")}</span>
                    ${flagged ? '<span class="rounded-md bg-amber-400/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300">Flagged</span>' : ""}
                  </div>
                  <span class="text-xs font-bold ${isRight ? "text-emerald-400" : "text-rose-400"}">
                    ${isRight ? `${IC.check}<span>Correct</span>` : userAns === undefined ? `${IC.skip}<span>Skipped</span>` : `${IC.x}<span>Incorrect</span>`}
                  </span>
                </div>

                <p class="mt-3 text-sm font-semibold text-white sm:text-base">${escapeHtml(q.q)}</p>

                <div class="mt-3 space-y-1.5 text-xs sm:text-sm">
                  ${q.options.map((opt, oi) => {
                    const isCorr = oi === q.ans;
                    let cls = "text-slate-400 bg-white/[0.02] border-white/[0.05]";
                    if (isCorr) cls = "text-emerald-200 bg-emerald-500/12 border-emerald-500/35 font-semibold";
                    else if (oi === userAns && !isCorr) cls = "text-rose-200 bg-rose-500/12 border-rose-500/35";
                    return `
                      <div class="flex items-start gap-2 rounded-xl border px-3 py-2 ${cls}">
                        <span class="font-bold">${OPTION_LETTERS[oi] || oi + 1}.</span>
                        <span>${escapeHtml(opt)}</span>
                      </div>
                    `;
                  }).join("")}
                </div>

                ${q.exp ? `
                  <div class="mt-3 rounded-xl bg-white/[0.025] px-3.5 py-2.5 text-xs leading-relaxed text-slate-300">
                    <strong class="text-amber-300">Explanation:</strong> ${escapeHtml(q.exp)}
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  function renderGiveName() {
    const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
    const gnBank = getGiveNameBank(sub);
    if (!sub || !gnBank || !gnBank.giveName) return renderSubject();
    const all = gnBank.giveName;
    const topics = ["all", ...Array.from(new Set(all.map((g) => g.topic)))];
    const activeTopic = state.giveNameTopic || "all";
    const query = normalizeSearchText(state.giveNameSearch);
    const list = activeTopic === "all" ? all : all.filter((g) => g.topic === activeTopic);
    const masteredCnt = all.filter((g) => !!state.giveNameMastered[g.id]).length;

    const gnEyebrow = gnBank.writtenEyebrow || "Dr. Soha Lotfy • Give Name Bank";
    const gnHeading = gnBank.writtenTitle || "Official “Give Name” Questions";
    const gnLabel = gnBank.writtenLabel || "Give Name";

    return `
      <div class="${viewWrapCls()} mx-auto max-w-4xl">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button id="backFromGiveNameBtn" type="button" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 sm:text-sm">
            ${IC.left}<span>Back to ${escapeHtml(sub.name)}</span>
          </button>
          <button id="switchToDrMcqBtn" type="button" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/18 px-4 py-1.5 text-xs font-bold text-emerald-100 hover:bg-emerald-500/28 sm:text-sm">
            <span>Switch to Official MCQs (${gnBank.questions.length})</span>${IC.right}
          </button>
        </div>

        <section class="sheen-card emerald-rim surface-obsidian mt-5 rounded-3xl border border-emerald-400/25 bg-gradient-to-br from-[#0e1917] via-[#0b0d13] to-[#12100a] p-6 sm:p-7">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300/90">${escapeHtml(gnEyebrow)}</p>
                <span id="gnMasteredBadge" class="tabular-nums rounded-md border border-emerald-400/35 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                  ${masteredCnt} / ${all.length} Mastered
                </span>
              </div>
              <h1 class="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">
                ${escapeHtml(gnHeading)} (${all.length})
              </h1>
              <p class="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Tap any question to reveal the exact lecture-grounded model answer, then mark it as mastered.
              </p>
            </div>
            <div class="flex shrink-0 gap-2">
              <button id="gnShowAllBtn" type="button" class="min-h-[38px] rounded-xl border border-amber-400/40 bg-amber-400/12 px-3.5 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-400/22">
                Show All
              </button>
              <button id="gnHideAllBtn" type="button" class="min-h-[38px] rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10">
                Hide All
              </button>
            </div>
          </div>

          <div class="mt-4 relative max-w-md">
            <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M192 112a80 80 0 1 1-80-80a80 80 0 0 1 80 80" opacity=".2"/><path d="m229.66 218.34l-50.06-50.06a88.21 88.21 0 1 0-11.32 11.31l50.06 50.07a8 8 0 0 0 11.32-11.32M40 112a72 72 0 1 1 72 72a72.08 72.08 0 0 1-72-72"/></g></svg>
            <input
              id="gnSearchInput"
              type="search"
              dir="auto"
              autocomplete="off"
              value="${escapeHtml(state.giveNameSearch)}"
              aria-label="Search ${escapeHtml(gnLabel)} questions"
              placeholder="Search ${escapeHtml(gnLabel)} questions or answers…"
              class="min-h-[38px] w-full rounded-xl border border-white/12 bg-black/45 py-1.5 pl-9 pr-3 text-xs text-white placeholder-slate-400 focus:border-emerald-400/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/40 sm:text-sm"
            />
          </div>

          <div class="mt-4 flex flex-wrap gap-2">
            ${topics.map((t) => {
              const cnt = t === "all" ? all.length : all.filter((x) => x.topic === t).length;
              const active = activeTopic === t;
              return `
                <button
                  type="button"
                  data-gn-topic="${escapeHtml(t)}"
                  class="gn-topic-btn rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${active ? "bg-emerald-400 text-black font-bold" : "border border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/10"}"
                >
                  ${t === "all" ? `All (${cnt})` : `${escapeHtml(t)} (${cnt})`}
                </button>
              `;
            }).join("")}
          </div>
        </section>

        <div class="mt-5 space-y-3.5">
          ${list.map((g, idx) => {
            const isM = !!state.giveNameMastered[g.id];
            const hay = normalizeSearchText(`${g.topic} ${g.q} ${g.ans} ${g.note || ""}`);
            const hidden = query && !hay.includes(query) ? "hidden" : "";
            return `
              <div data-gn-hay="${escapeHtml(hay)}" class="gn-item-card gn-card-perf surface-obsidian rounded-2xl p-5 ${isM ? "gn-mastered" : ""} ${hidden}">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex items-center gap-2">
                    <span class="tabular-nums rounded-lg bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-xs font-extrabold text-emerald-300">Q${idx + 1}</span>
                    <span class="rounded-md bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">${escapeHtml(g.topic)}</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <button
                      type="button"
                      data-gn-master="${escapeHtml(g.id)}"
                      aria-pressed="${isM ? "true" : "false"}"
                      class="gn-master-btn min-h-[34px] rounded-xl border px-3 py-1 text-xs font-bold transition-colors ${isM ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200" : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-emerald-400/35 hover:text-emerald-200"}"
                    >
                      ${isM ? "Got it ✓" : "Mark Got it"}
                    </button>
                    <button
                      type="button"
                      class="gn-toggle-btn min-h-[34px] rounded-xl border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-xs font-bold text-amber-200 hover:bg-amber-400/20 transition-colors"
                      data-gn-target="gn-ans-${escapeHtml(g.id)}"
                    >
                      Show Answer
                    </button>
                  </div>
                </div>

                <p class="mt-3 text-sm font-semibold leading-relaxed text-white sm:text-base">${escapeHtml(g.q)}</p>

                <div id="gn-ans-${escapeHtml(g.id)}" class="gn-ans-box mt-3 hidden rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
                  <div class="text-xs font-extrabold uppercase tracking-wider text-emerald-300">Model Answer (From Lecture)</div>
                  <p class="mt-1 text-sm font-bold text-white">${escapeHtml(g.ans)}</p>
                  ${g.note ? `<p class="mt-1.5 text-xs leading-relaxed text-slate-300">${escapeHtml(g.note)}</p>` : ""}
                </div>
              </div>
            `;
          }).join("")}
          <div id="gnNoMatch" class="surface-obsidian hidden rounded-2xl p-8 text-center text-xs text-slate-400 sm:text-sm">
            No ${escapeHtml(gnLabel)} questions match your search.
          </div>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
     8. Navigation, Launchers, Solution Review & Reading Progress Bar
     ========================================================================== */
  function updateReadingProgressBar() {
    const bar = document.getElementById("readingProgressBar");
    if (!bar) return;
    if (state.view !== "study") {
      bar.style.transform = "scaleX(0)";
      bar.style.opacity = "0";
      return;
    }
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 20 ? Math.max(0, Math.min(1, window.scrollY / maxScroll)) : 0;
    bar.style.opacity = "1";
    bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }
  let readBarRaf = 0;
  window.addEventListener("scroll", () => {
    if (state.view !== "study" || readBarRaf) return;
    readBarRaf = requestAnimationFrame(() => {
      readBarRaf = 0;
      updateReadingProgressBar();
    });
  }, { passive: true });

  function renderExamSetup() {
    const cfg = state.examSetup;
    if (!cfg || !Array.isArray(cfg.rawQuestions)) {
      state.view = state.selectedSubjectId ? "subject" : "home";
      return state.view === "subject" ? renderSubject() : renderHome();
    }
    const sub = SUBJECTS.find((s) => s.id === (cfg.returnSubjectId || state.selectedSubjectId));
    const qCount = cfg.rawQuestions.length;
    const defaultMins = Math.min(150, Math.max(5, qCount));
    const sol = getCompletedSolution(cfg.quizKey);
    const att = progress.attempts[cfg.quizKey];
    const isExam = prefs.examMode === "exam";
    const timerOn = !!prefs.timerEnabled;

    return `
      <div class="${viewWrapCls()} mx-auto max-w-2xl">
        <button id="backFromSetupBtn" type="button" class="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-1 text-xs font-semibold text-slate-400 hover:text-amber-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
          <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to ${escapeHtml(sub ? sub.name : "Subjects")}
        </button>

        <section class="exam-setup-card sheen-card gold-rim surface-gold mt-4 rounded-3xl p-6 sm:p-8">
          <div class="flex flex-wrap items-center gap-2">
            <span class="tabular-nums rounded-lg border border-amber-400/35 bg-amber-400/12 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
              ${qCount} Questions
            </span>
            <span class="tabular-nums rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
              ${timerOn ? `${defaultMins} Min Timer` : "No Time Limit"}
            </span>
            ${att ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300"><svg class="uim-micro-ic uim-check-ic" viewBox="0 0 256 256" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M224 128a96 96 0 1 1-96-96a96 96 0 0 1 96 96" opacity=".2"/><path d="M173.66 98.34a8 8 0 0 1 0 11.32l-56 56a8 8 0 0 1-11.32 0l-24-24a8 8 0 0 1 11.32-11.32L112 148.69l50.34-50.35a8 8 0 0 1 11.32 0M232 128A104 104 0 1 1 128 24a104.11 104.11 0 0 1 104 104m-16 0a88 88 0 1 0-88 88a88.1 88.1 0 0 0 88-88"/></g></svg><span>Best: ${att.bestPct}%</span></span>` : ""}
          </div>

          <h1 class="mt-3 text-xl font-extrabold tracking-tight text-white sm:text-2xl">${escapeHtml(cfg.title)}</h1>
          ${cfg.subtitle ? `<p class="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">${escapeHtml(cfg.subtitle)}</p>` : ""}

          <!-- Mode Picker (Inside Exam Entry) -->
          <div class="mt-6">
            <p class="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300/90">Choose Your Mode</p>
            <div class="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-2" role="radiogroup" aria-label="Exam mode">
              <button
                type="button"
                role="radio"
                aria-checked="${!isExam ? "true" : "false"}"
                data-setup-mode="practice"
                class="setup-mode-btn setup-mode-tile ${!isExam ? "is-selected" : ""} rounded-2xl p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-extrabold text-white">Study Mode</span>
                  <span class="setup-check-dot ${!isExam ? "is-on" : ""}" aria-hidden="true"></span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Instant right/wrong feedback &amp; clinical rationale after every question.
                </p>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked="${isExam ? "true" : "false"}"
                data-setup-mode="exam"
                class="setup-mode-btn setup-mode-tile ${isExam ? "is-selected" : ""} rounded-2xl p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
              >
                <div class="flex items-center justify-between gap-2">
                  <span class="text-sm font-extrabold text-white">Exam Simulation</span>
                  <span class="setup-check-dot ${isExam ? "is-on" : ""}" aria-hidden="true"></span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-slate-400">
                  Real exam feel — answers &amp; explanations are revealed after submission.
                </p>
              </button>
            </div>
          </div>

          <!-- Countdown Timer Control -->
          <div class="mt-5 rounded-2xl border border-white/[0.08] bg-black/30 p-4">
            <div class="flex items-center justify-between gap-3">
              <div>
                <div class="text-xs font-bold text-white sm:text-sm">Countdown Timer</div>
                <div class="text-[11px] text-slate-400">${timerOn ? `${defaultMins} minutes • pauses cleanly if you Save & Exit` : "Untimed — solve at your own pace"}</div>
              </div>
              <button
                id="setupTimerToggleBtn"
                type="button"
                role="switch"
                aria-checked="${timerOn ? "true" : "false"}"
                class="setup-switch ${timerOn ? "is-on" : ""} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
              >
                <span class="setup-switch-thumb"></span>
              </button>
            </div>
          </div>

          <!-- Primary Start CTA (Liquid-Wave Animated Sheen) -->
          <div class="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <button id="launchConfiguredExamBtn" type="button" class="gold-btn cta-liquid-wave flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
              <span>${isExam ? (timerOn ? `Start Timed Exam (${defaultMins}m)` : "Start Exam Simulation") : (timerOn ? `Start Timed Study (${defaultMins}m)` : "Start Study Mode")}</span>
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>

          ${cfg.studyLecId || cfg.pdfUrl || sol ? `
            <div class="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-white/[0.08] pt-4 text-xs">
              ${cfg.studyLecId ? `<button type="button" data-study-lec="${escapeHtml(cfg.studyLecId)}" class="open-study-btn rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 font-semibold text-amber-200 hover:bg-white/10">Read Study Notes</button>` : ""}
              ${cfg.pdfUrl ? `<button type="button" data-pdf-url="${escapeHtml(cfg.pdfUrl)}" data-pdf-title="${escapeHtml(cfg.pdfTitle || cfg.title)}" class="view-pdf-btn rounded-xl border border-white/12 bg-white/[0.04] px-3 py-1.5 font-semibold text-slate-200 hover:bg-white/10">View Lecture PDF</button>` : ""}
              ${sol ? `<button type="button" data-review-key="${escapeHtml(cfg.quizKey)}" data-review-sub="${escapeHtml(cfg.returnSubjectId || "")}" class="review-solution-btn rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 font-bold text-emerald-200 hover:bg-emerald-500/22">Review Last Result (${sol.pct}%)</button>` : ""}
            </div>
          ` : ""}
        </section>
      </div>
    `;
  }

  function updateNavActive() {
    const isMistakes = state.view === "mistakes";
    const isProgress = state.view === "progress";
    const isSubjects = ["home", "subject", "study", "givename", "exam-setup", "quiz", "results"].includes(state.view);

    const setDesktop = (id, active) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.className = active
        ? "inline-flex items-center gap-1.5 rounded-lg bg-amber-400/15 border border-amber-400/30 px-3.5 py-1.5 text-xs font-semibold text-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
        : "inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3.5 py-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75";
      if (active) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    };
    setDesktop("navHomeBtn", isSubjects);
    setDesktop("navMistakesBtn", isMistakes);
    setDesktop("navProgressBtn", isProgress);

    const setMobile = (id, active) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (active) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    };
    setMobile("mobHomeBtn", isSubjects);
    setMobile("mobMistakesBtn", isMistakes);
    setMobile("mobProgressBtn", isProgress);

    const glassNavPill = document.getElementById("glassNavPill");
    if (glassNavPill) {
      glassNavPill.setAttribute("data-active-idx", isProgress ? "2" : isMistakes ? "1" : "0");
    }

    const totalMistakes = Object.values(progress.mistakes || {}).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    );
    const badgeLabel = totalMistakes > 99 ? "99+" : String(totalMistakes);
    const mobBadge = document.getElementById("mobMistakesBadge");
    if (mobBadge) {
      mobBadge.textContent = badgeLabel;
      mobBadge.classList.toggle("hidden", totalMistakes === 0);
    }
    const navBadge = document.getElementById("navMistakesBadge");
    if (navBadge) {
      navBadge.textContent = badgeLabel;
      navBadge.classList.toggle("hidden", totalMistakes === 0);
    }

    const headerBackBtn = document.getElementById("headerBackBtn");
    if (headerBackBtn) {
      const showBack = state.view !== "home";
      headerBackBtn.classList.toggle("is-visible", showBack);
      headerBackBtn.setAttribute("aria-hidden", showBack ? "false" : "true");
      headerBackBtn.tabIndex = showBack ? 0 : -1;
      const lbl = document.getElementById("headerBackLabel");
      if (lbl) {
        lbl.textContent = (state.view === "subject" || state.view === "progress" || state.view === "mistakes") ? "Home" : "Back";
      }
    }
  }

  function renderViewWithTransition(opts = {}) {
    // Direct synchronous DOM swap + pure GPU .view-fade spring entrance (or 0ms instant when opts.instant is true):
    // Eliminates document.startViewTransition() compositor snapshot stalls (0–8ms click-to-paint!).
    const prevInstant = isInstantBack;
    if (opts && opts.instant) isInstantBack = true;
    try {
      render();
    } finally {
      isInstantBack = prevInstant;
    }
    const root = document.getElementById("appRoot");
    if (root) {
      if (!root.hasAttribute("tabindex")) root.setAttribute("tabindex", "-1");
      root.focus({ preventScroll: true });
    }
  }

  function render() {
    if (document.body.classList.contains("printing-exam-pdf") && Date.now() - _examPrintStartedAt > 600) {
      clearExamPrintMode();
    }
    updateNavActive();
    syncSubjectAccent();
    const root = document.getElementById("appRoot");
    if (!root) return;
    if (state.view === "home") root.innerHTML = renderHome();
    else if (state.view === "subject") root.innerHTML = renderSubject();
    else if (state.view === "study") root.innerHTML = renderStudy();
    else if (state.view === "progress") root.innerHTML = renderProgress();
    else if (state.view === "mistakes") root.innerHTML = renderMistakes();
    else if (state.view === "exam-setup") root.innerHTML = renderExamSetup();
    else if (state.view === "quiz") root.innerHTML = renderQuiz();
    else if (state.view === "results") root.innerHTML = renderResults();
    else if (state.view === "givename") root.innerHTML = renderGiveName();

    bindViewEvents();
    syncExamWakeLock();
    updateReadingProgressBar();
    if (state.view === "quiz") startQuizTimerIfNeeded();
    else stopQuizTimer();
    if (window.__mnuOnViewRendered) window.__mnuOnViewRendered();
    if (isFirstBootRender) isFirstBootRender = false;

    // Live 1-second architectural digital countdown ticker on Home (Zero forced reflows!)
    if (homeCountdownTimer) {
      clearInterval(homeCountdownTimer);
      homeCountdownTimer = null;
    }
    if (state.view === "home") {
      let tickFlip = false;
      homeCountdownTimer = setInterval(() => {
        if (state.view !== "home" || document.visibilityState !== "visible") return;
        const el = document.getElementById("homeLiveClock");
        if (!el) return;
        const targetMs = Number(el.getAttribute("data-target-ms"));
        if (!targetMs) return;
        const c = formatLiveCountdownParts(targetMs);
        if (c.rem <= 0) { render(); return; }
        const dEl = document.getElementById("cdDays");
        const hEl = document.getElementById("cdHrs");
        const mEl = document.getElementById("cdMin");
        const sEl = document.getElementById("cdSec");
        if (dEl && dEl.textContent !== c.d) dEl.textContent = c.d;
        if (hEl && hEl.textContent !== c.h) hEl.textContent = c.h;
        if (mEl && mEl.textContent !== c.m) mEl.textContent = c.m;
        if (sEl && sEl.textContent !== c.s) {
          sEl.textContent = c.s;
          tickFlip = !tickFlip;
          sEl.classList.remove("mnu-cd-tick-a", "mnu-cd-tick-b");
          sEl.classList.add(tickFlip ? "mnu-cd-tick-a" : "mnu-cd-tick-b");
        }
      }, 1000);
    }
  }

  function openSubject(subId, sourceCardEl = null, clickPt = null) {
    const sub = SUBJECTS.find((s) => s.id === subId);
    if (!sub) return;
    if (getSubjectExamCount(sub) === 0) {
      showToast(`${sub.name} exams will be uploaded soon.`);
      return;
    }

    if (window.MNU_FX && window.MNU_FX.mnuColorWash) {
      window.MNU_FX.mnuColorWash(sourceCardEl, getSubjectAccent(subId), clickPt);
    }

    // Zero-freeze 0ms synchronous swap + WAAPI Color Wash & mnuArrive stagger (no ViewTransition snapshot stall!)
    state.selectedSubjectId = subId;
    state.lectureSearchQuery = "";
    state.view = "subject";
    window.scrollTo(0, 0);
    renderViewWithTransition();

    if (!sub.loaded && sub.dataFile) {
      ensureSubjectLoaded(sub)
        .then(() => {
          if (state.view === "subject" && state.selectedSubjectId === sub.id) render();
        })
        .catch(() => {
          showToast("Could not load subject data. Check your connection and try again.");
          state.view = "home";
          renderViewWithTransition();
        });
    }
  }

  function openExamSetup(cfg) {
    state.examSetup = cfg;
    state.view = "exam-setup";
    renderViewWithTransition();
    window.scrollTo(0, 0);
  }

  function launchLectureById(lecId, resumeIfSaved = true, startAtIndex = null, skipSetup = false) {
    const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
    const lec = sub && sub.lectures.find((l) => l.id === lecId);
    if (!lec) return;
    const saved = resumeIfSaved ? getSavedQuiz(lec.id, lec.questions.length) : null;
    if (!skipSetup && !saved && typeof startAtIndex !== "number") {
      if (!resumeIfSaved) clearSavedQuiz(lec.id);
      openExamSetup({
        title: `${sub.name} — ${lec.title}`,
        subtitle: lec.subtitle,
        quizKey: lec.id,
        rawQuestions: lec.questions,
        returnView: "subject",
        returnSubjectId: sub.id,
        studyLecId: lec.studyNotes && lec.studyNotes.length ? lec.id : null,
        pdfUrl: lec.pdfUrl || null,
        pdfTitle: lec.title
      });
      return;
    }
    startQuizSession({
      title: `${sub.name} — ${lec.title}`,
      subtitle: lec.subtitle,
      quizKey: lec.id,
      rawQuestions: lec.questions,
      returnView: "subject",
      returnSubjectId: sub.id,
      resumeIfSaved,
      startAtIndex
    });
  }

  function launchExtraLectureById(lecId, resumeIfSaved = true, startAtIndex = null, skipSetup = false) {
    const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
    const lec = sub && sub.lectures.find((l) => l.id === lecId);
    if (!lec || !Array.isArray(lec.extraQuestions) || !lec.extraQuestions.length) return;
    const extraKey = `${lec.id}-extra`;
    const saved = resumeIfSaved ? getSavedQuiz(extraKey, lec.extraQuestions.length) : null;
    if (!skipSetup && !saved && typeof startAtIndex !== "number") {
      if (!resumeIfSaved) clearSavedQuiz(extraKey);
      openExamSetup({
        title: `${sub.name} — ${lec.title} (New Questions)`,
        subtitle: `${lec.subtitle} • +${lec.extraQuestions.length} Newly Added Questions`,
        quizKey: extraKey,
        rawQuestions: lec.extraQuestions,
        returnView: "subject",
        returnSubjectId: sub.id,
        studyLecId: lec.studyNotes && lec.studyNotes.length ? lec.id : null,
        pdfUrl: lec.pdfUrl || null,
        pdfTitle: lec.title
      });
      return;
    }
    startQuizSession({
      title: `${sub.name} — ${lec.title} (New Questions)`,
      subtitle: `${lec.subtitle} • +${lec.extraQuestions.length} Newly Added Questions`,
      quizKey: extraKey,
      rawQuestions: lec.extraQuestions,
      returnView: "subject",
      returnSubjectId: sub.id,
      resumeIfSaved,
      startAtIndex
    });
  }

  function resumePausedQuizByKey(key, hintSubjectId) {
    const meta = resolveQuizKeyMeta(key);
    const subId = hintSubjectId || (meta && meta.subjectId);
    const sub = SUBJECTS.find((s) => s.id === subId) || SUBJECTS.find((s) => getSubjectExamCount(s) > 0);
    if (!sub) return;
    ensureSubjectLoaded(sub)
      .then(() => {
        state.selectedSubjectId = sub.id;
        const lec = (sub.lectures || []).find((l) => l.id === key);
        const extraLec = key && key.endsWith("-extra")
          ? (sub.lectures || []).find((l) => `${l.id}-extra` === key)
          : null;
        if (lec) {
          launchLectureById(lec.id, true);
        } else if (extraLec) {
          launchExtraLectureById(extraLec.id, true);
        } else if (sub.finalExam && sub.finalExam.id === key) {
          startQuizSession({
            title: `${sub.name} — ${sub.finalExam.title}`,
            subtitle: sub.finalExam.subtitle,
            quizKey: sub.finalExam.id,
            rawQuestions: sub.finalExam.questions,
            returnView: "subject",
            returnSubjectId: sub.id,
            resumeIfSaved: true
          });
        } else if (getDoctorBanks(sub).some((db) => db.id === key)) {
          const db = getDoctorBanks(sub).find((d) => d.id === key);
          startQuizSession({
            title: `${sub.name} — ${db.title}`,
            subtitle: db.subtitle,
            quizKey: db.id,
            rawQuestions: db.questions,
            returnView: "subject",
            returnSubjectId: sub.id,
            resumeIfSaved: true
          });
        } else {
          showToast("Saved exam could not be located.");
        }
      })
      .catch(() => showToast("Could not load subject data to resume."));
  }

  function openSavedSolution(key, hintSubjectId) {
    const sol = getCompletedSolution(key);
    if (!sol) {
      showToast("No saved solution found for this exam yet.");
      return;
    }
    const meta = resolveQuizKeyMeta(key);
    const subId = hintSubjectId || sol.subjectId || (meta && meta.subjectId) || state.selectedSubjectId;
    const sub = SUBJECTS.find((s) => s.id === subId) || SUBJECTS.find((s) => getSubjectExamCount(s) > 0);
    if (!sub) return;

    ensureSubjectLoaded(sub)
      .then(() => {
        state.selectedSubjectId = sub.id;
        let rawQs = null;
        let title = sol.title;
        let subtitle = sol.subtitle || "";

        const lec = (sub.lectures || []).find((l) => l.id === key);
        const extraLec = key && key.endsWith("-extra")
          ? (sub.lectures || []).find((l) => `${l.id}-extra` === key)
          : null;

        if (lec) {
          rawQs = lec.questions;
          title = `${sub.name} — ${lec.title}`;
          subtitle = lec.subtitle || "";
        } else if (extraLec && Array.isArray(extraLec.extraQuestions)) {
          rawQs = extraLec.extraQuestions;
          title = `${sub.name} — ${extraLec.title} (New Questions)`;
          subtitle = `${extraLec.subtitle || ""} • +${extraLec.extraQuestions.length} Newly Added Questions`;
        } else if (sub.finalExam && sub.finalExam.id === key) {
          rawQs = sub.finalExam.questions;
          title = `${sub.name} — ${sub.finalExam.title}`;
          subtitle = sub.finalExam.subtitle || "";
        } else if (getDoctorBanks(sub).some((db) => db.id === key)) {
          const db = getDoctorBanks(sub).find((d) => d.id === key);
          rawQs = db.questions;
          title = `${sub.name} — ${db.title}`;
          subtitle = db.subtitle || "";
        }

        if (!rawQs || !rawQs.length) {
          showToast("Saved exam questions could not be located.");
          return;
        }

        const prepared = prepareQuestions(rawQs, false, false);
        const answers = {};
        const flagged = {};
        prepared.forEach((q, idx) => {
          if (sol.answersById && q.id && sol.answersById[q.id] !== undefined) {
            answers[idx] = sol.answersById[q.id];
          } else if (sol.answers && sol.answers[idx] !== undefined) {
            answers[idx] = sol.answers[idx];
          }
          if ((sol.flaggedById && q.id && sol.flaggedById[q.id]) || (sol.flagged && sol.flagged[idx])) {
            flagged[idx] = true;
          }
        });

        state.quiz = {
          title,
          subtitle,
          quizKey: key,
          rawQuestions: rawQs,
          questions: prepared,
          mode: sol.mode || "practice",
          currentIndex: 0,
          answers,
          flagged,
          finished: true,
          completedAt: sol.completedAt || null,
          returnView: state.view === "progress" ? "progress" : "subject",
          returnSubjectId: sub.id
        };
        state.reviewFilter = "all";
        state.view = "results";
        renderViewWithTransition();
        window.scrollTo(0, 0);
      })
      .catch(() => showToast("Could not load subject data to review answers."));
  }

  function startGlobalMistakesSession() {
    const subsWithMistakes = SUBJECTS.filter(
      (s) => Array.isArray(progress.mistakes[s.id]) && progress.mistakes[s.id].length > 0 && s.dataFile
    );
    if (!subsWithMistakes.length) {
      showToast("No mistakes saved yet — great job!");
      return;
    }
    Promise.allSettled(subsWithMistakes.map((s) => ensureSubjectLoaded(s))).then(() => {
      const combined = [];
      for (const s of subsWithMistakes) {
        const qs = getSubjectMistakeQuestions(s);
        for (const q of qs) combined.push({ ...q, _ownerSubjectId: s.id });
      }
      if (!combined.length) {
        showToast("No mistakes saved yet — great job!");
        return;
      }
      startQuizSession({
        title: "All Subjects — My Mistakes",
        subtitle: `Focused spaced review across ${subsWithMistakes.length} ${subsWithMistakes.length === 1 ? "subject" : "subjects"}`,
        quizKey: "all-mistakes",
        rawQuestions: combined,
        mode: "practice",
        timerEnabled: false,
        resumeIfSaved: false,
        returnView: "progress",
        returnSubjectId: null
      });
    });
  }

  function selectQuizAnswer(optIdx) {
    const qz = state.quiz;
    if (!qz || qz.finished) return;
    const idx = qz.currentIndex;
    const q = qz.questions[idx];
    if (!q || optIdx < 0 || optIdx >= q.options.length) return;
    if (qz.mode === "practice" && qz.answers[idx] !== undefined) return;

    const beforeCard = qz.mode === "practice" ? document.querySelector(".quiz-active-card") : null;
    const beforeH = beforeCard ? beforeCard.getBoundingClientRect().height : 0;

    const isRight = optIdx === q.ans;
    qz.answers[idx] = optIdx;
    const ownerSubId = q._ownerSubjectId || qz.returnSubjectId || state.selectedSubjectId;
    if (qz.mode === "practice") {
      if (ownerSubId) recordMistakeState(ownerSubId, q.id, isRight);
    }
    saveActiveQuizState();
    render();
    if (beforeH > 0 && window.MNU_FX && window.MNU_FX.glideElementFromHeight) {
      const nextCard = document.querySelector(".quiz-active-card");
      if (nextCard) window.MNU_FX.glideElementFromHeight(nextCard, beforeH, 360);
    }
  }

  /* ==========================================================================
     9. View Event Binding
     ========================================================================== */
  function bindViewEvents() {
    document.getElementById("toggleScheduleBtn")?.addEventListener("click", (ev) => {
      state.showFullSchedule = !state.showFullSchedule;
      const btn = ev.currentTarget;
      const wrap = document.getElementById("scheduleAccordionWrap");
      const lbl = document.getElementById("toggleScheduleLabel");
      const chev = document.getElementById("toggleScheduleChev");
      if (wrap) {
        wrap.classList.toggle("is-open", state.showFullSchedule);
        wrap.setAttribute("aria-hidden", state.showFullSchedule ? "false" : "true");
        if (btn) btn.setAttribute("aria-expanded", state.showFullSchedule ? "true" : "false");
        if (lbl) lbl.textContent = state.showFullSchedule ? "Hide" : "Schedule";
        if (chev) chev.classList.toggle("rotate-180", state.showFullSchedule);
      } else {
        render();
      }
    });

    document.querySelectorAll(".resume-paused-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        resumePausedQuizByKey(btn.getAttribute("data-resume-key"), btn.getAttribute("data-resume-sub"));
      });
    });

    document.querySelectorAll(".discard-paused-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-discard-key");
        if (!key) return;
        openModal(
          "Discard Paused Exam?",
          "This will remove your saved in-progress answers for this exam. Completed scores remain safe.",
          [
            { label: "Cancel", primary: false },
            {
              label: "Discard",
              danger: true,
              onClick: () => {
                clearSavedQuiz(key);
                showToast("Paused exam discarded.");
                render();
              }
            }
          ]
        );
      });
    });

    document.querySelectorAll(".review-solution-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openSavedSolution(btn.getAttribute("data-review-key"), btn.getAttribute("data-review-sub"));
      });
    });

    document.querySelectorAll(".subject-card").forEach((card) => {
      card.addEventListener("click", (ev) => openSubject(card.getAttribute("data-subject-id"), card, { x: ev.clientX, y: ev.clientY }));
    });

    document.querySelectorAll(".prog-open-sub-btn").forEach((btn) => {
      btn.addEventListener("click", () => openSubject(btn.getAttribute("data-open-sub")));
    });

    document.getElementById("backToHomeBtn")?.addEventListener("click", () => {
      if (window.__mnuPerformBack) window.__mnuPerformBack();
      else navigateWithGuard("home");
    });

    document.getElementById("downloadAllPdfsBtn")?.addEventListener("click", (e) => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (!sub || !window.MNU_FX) return;
      const cleanPdfFilename = (rawName, fallback) => {
        const base = String(rawName || fallback || "document.pdf").split("?")[0].split("#")[0].split("/").pop() || "document.pdf";
        const safe = base.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "document.pdf";
        return safe.toLowerCase().endsWith(".pdf") ? safe : `${safe}.pdf`;
      };
      const items = (sub.lectures || []).filter((l) => !!l.pdfUrl).map((l, idx) => ({
        url: l.pdfUrl,
        filename: cleanPdfFilename(l.pdfName || l.pdfUrl, `Lecture-${String(l.number || idx + 1).padStart(2, "0")}.pdf`)
      }));
      getDoctorBanks(sub).forEach((db) => {
        if (db.pdfUrl && !items.some((p) => p.url === db.pdfUrl)) {
          items.push({
            url: db.pdfUrl,
            filename: cleanPdfFilename(db.pdfName || db.pdfUrl, "Doctor-Bank.pdf")
          });
        }
      });
      window.MNU_FX.downloadAllPdfsZip(sub.name, items, e.currentTarget, showToast);
    });

    // Exam Setup (Inside Exam Entry) Controls
    document.getElementById("backFromSetupBtn")?.addEventListener("click", () => {
      if (window.__mnuPerformBack) window.__mnuPerformBack();
      else {
        const retView = (state.examSetup && state.examSetup.returnView) || "subject";
        const retSub = state.examSetup ? state.examSetup.returnSubjectId : state.selectedSubjectId;
        state.examSetup = null;
        state.view = retView === "subject" && !retSub ? "home" : retView;
        if (retSub) state.selectedSubjectId = retSub;
        renderViewWithTransition({ instant: true });
        window.scrollTo(0, 0);
      }
    });
    document.querySelectorAll(".setup-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextMode = btn.getAttribute("data-setup-mode") === "exam" ? "exam" : "practice";
        prefs.examMode = nextMode;
        prefs.timerEnabled = nextMode === "exam";
        savePrefs();
        render();
      });
    });
    document.getElementById("setupTimerToggleBtn")?.addEventListener("click", () => {
      prefs.timerEnabled = !prefs.timerEnabled;
      savePrefs();
      render();
    });
    document.getElementById("launchConfiguredExamBtn")?.addEventListener("click", () => {
      const cfg = state.examSetup;
      if (!cfg) return;
      state.examSetup = null;
      startQuizSession({
        title: cfg.title,
        subtitle: cfg.subtitle,
        quizKey: cfg.quizKey,
        rawQuestions: cfg.rawQuestions,
        mode: prefs.examMode,
        timerEnabled: prefs.timerEnabled,
        returnView: cfg.returnView,
        returnSubjectId: cfg.returnSubjectId,
        resumeIfSaved: false
      });
    });

    // Font Size Controls (Study & Quiz)
    document.querySelectorAll(".font-scale-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const steps = ["md", "lg", "xl"];
        const cur = steps.indexOf(prefs.fontScale);
        const dir = Number(btn.getAttribute("data-font-step")) || 0;
        const next = Math.max(0, Math.min(steps.length - 1, (cur < 0 ? 0 : cur) + dir));
        if (next !== cur) {
          prefs.fontScale = steps[next];
          savePrefs();
          applyFontScale();
          showToast(prefs.fontScale === "md" ? "Text size: Standard" : prefs.fontScale === "lg" ? "Text size: Large" : "Text size: Extra Large");
        }
      });
    });

    // In-place zero-flicker lecture filter inside Subject view
    const lecFilterInput = document.getElementById("lectureFilterInput");
    if (lecFilterInput) {
      let t = 0;
      lecFilterInput.addEventListener("input", (e) => {
        state.lectureSearchQuery = e.target.value;
        clearTimeout(t);
        t = setTimeout(() => {
          const q = normalizeSearchText(state.lectureSearchQuery);
          const terms = q ? q.split(" ").filter(Boolean) : [];
          let shown = 0;
          document.querySelectorAll(".lec-card-item").forEach((card) => {
            const hay = card.getAttribute("data-lec-hay") || "";
            const ok = !terms.length || terms.every((term) => hay.includes(term));
            card.classList.toggle("hidden", !ok);
            if (ok) shown += 1;
          });
          const empty = document.getElementById("lecFilterEmpty");
          if (empty) empty.classList.toggle("hidden", shown > 0);
        }, 60);
      });
    }

    // Lecture card actions
    document.querySelectorAll(".print-lec-pdf-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const lecId = btn.getAttribute("data-print-lec") || btn.getAttribute("data-pdf-lec");
        const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
        const lec = sub && (sub.lectures || []).find((l) => l.id === lecId);
        if (sub && lec) printExamQuestionsAsPdf(sub.name, lec.title, lec.subtitle, lec.questions, null, lec.extraQuestions, null, null, btn);
      });
    });

    document.querySelectorAll(".open-study-btn").forEach((btn) => {
      btn.addEventListener("click", (ev) => {
        if (window.MNU_FX && window.MNU_FX.mnuColorWash) {
          window.MNU_FX.mnuColorWash(btn, getSubjectAccent(state.selectedSubjectId), { x: ev.clientX, y: ev.clientY });
        }
        state.selectedLectureId = btn.getAttribute("data-study-lec");
        state.studySearchQuery = "";
        state.view = "study";
        renderViewWithTransition();
        window.scrollTo(0, 0);
      });
    });

    document.querySelectorAll(".study-nav-lec-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedLectureId = btn.getAttribute("data-study-nav");
        state.studySearchQuery = "";
        renderViewWithTransition();
        window.scrollTo(0, 0);
      });
    });

    document.querySelectorAll(".study-jump-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.getAttribute("data-jump-sec");
        const el = secId && document.getElementById(secId);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    // In-lecture study summary filter
    const studySearchInput = document.getElementById("studySearchInput");
    if (studySearchInput) {
      let t = 0;
      const applyStudyFilter = () => {
        const q = normalizeSearchText(state.studySearchQuery);
        const terms = q ? q.split(" ").filter(Boolean) : [];
        let visible = 0;
        document.querySelectorAll(".study-sec-card").forEach((sec) => {
          const hay = sec.getAttribute("data-study-hay") || "";
          const match = !terms.length || terms.every((term) => hay.includes(term));
          sec.classList.toggle("hidden", !match);
          if (match) visible += 1;
        });
        const noMatch = document.getElementById("studyNoMatch");
        if (noMatch) noMatch.classList.toggle("hidden", visible > 0);
        updateReadingProgressBar();
      };
      if (state.studySearchQuery) applyStudyFilter();
      studySearchInput.addEventListener("input", (e) => {
        state.studySearchQuery = e.target.value;
        clearTimeout(t);
        t = setTimeout(applyStudyFilter, 80);
      });
    }

    if (state.view === "study" && state.pendingScrollSection) {
      const target = document.getElementById(state.pendingScrollSection);
      state.pendingScrollSection = null;
      if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }

    // Forge UI Spring-Driven Accordion Reveal for Lecture Modules (Single-Open + Exit-First Collapse)
    document.querySelectorAll(".forge-acc-item").forEach((card) => {
      const head = card.querySelector(".forge-acc-head");
      const body = card.querySelector(".forge-acc-body");
      if (!head || !body) return;
      const toggleCard = (e) => {
        if (e && e.target && e.target.closest("[data-hold-lec]")) return;
        const willOpen = !card.classList.contains("is-open");
        const scope = card.parentElement || document;
        scope.querySelectorAll(".forge-acc-item.is-open").forEach((other) => {
          if (other !== card) {
            other.classList.remove("is-open");
            other.querySelector(".forge-acc-head")?.setAttribute("aria-expanded", "false");
            other.querySelector(".forge-acc-body")?.setAttribute("aria-hidden", "true");
          }
        });
        card.classList.toggle("is-open", willOpen);
        head.setAttribute("aria-expanded", willOpen ? "true" : "false");
        body.setAttribute("aria-hidden", willOpen ? "false" : "true");
      };
      head.addEventListener("click", toggleCard);
      head.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCard(e); }
      });
    });

    document.querySelectorAll(".start-lec-btn").forEach((btn) => {
      btn.addEventListener("click", () => launchLectureById(btn.getAttribute("data-lec-id"), true));
    });
    document.querySelectorAll(".start-extra-btn").forEach((btn) => {
      btn.addEventListener("click", () => launchExtraLectureById(btn.getAttribute("data-extra-lec"), true));
    });
    document.querySelectorAll(".restart-lec-btn").forEach((btn) => {
      btn.addEventListener("click", () => launchLectureById(btn.getAttribute("data-restart-lec"), false));
    });
    document.querySelectorAll(".restart-extra-btn").forEach((btn) => {
      btn.addEventListener("click", () => launchExtraLectureById(btn.getAttribute("data-restart-extra"), false));
    });

    // Featured bank buttons (Opens inside-exam setup when fresh; resumes directly if paused)
    const launchFeaturedBank = (sub, bank, resumeIfSaved) => {
      if (!sub || !bank) return;
      const saved = resumeIfSaved ? getSavedQuiz(bank.id, bank.questions.length) : null;
      if (!saved) {
        if (!resumeIfSaved) clearSavedQuiz(bank.id);
        openExamSetup({
          title: `${sub.name} — ${bank.title}`,
          subtitle: bank.subtitle,
          quizKey: bank.id,
          rawQuestions: bank.questions,
          returnView: "subject",
          returnSubjectId: sub.id
        });
        return;
      }
      startQuizSession({
        title: `${sub.name} — ${bank.title}`,
        subtitle: bank.subtitle,
        quizKey: bank.id,
        rawQuestions: bank.questions,
        returnView: "subject",
        returnSubjectId: sub.id,
        resumeIfSaved: true
      });
    };
    document.getElementById("startFinalExamBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.finalExam) launchFeaturedBank(sub, sub.finalExam, true);
    });
    document.querySelectorAll(".start-doctor-bank-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
        const dbId = btn.getAttribute("data-dr-bank-id");
        const db = getDoctorBanks(sub).find((d) => d.id === dbId) || getDoctorBanks(sub)[0];
        if (sub && db) launchFeaturedBank(sub, db, true);
      });
    });
    document.querySelectorAll(".restart-doctor-bank-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
        const dbId = btn.getAttribute("data-dr-bank-id");
        const db = getDoctorBanks(sub).find((d) => d.id === dbId) || getDoctorBanks(sub)[0];
        if (sub && db) launchFeaturedBank(sub, db, false);
      });
    });

    // Give Name Bank events
    document.getElementById("openGiveNameBtn")?.addEventListener("click", () => {
      state.giveNameTopic = "all";
      state.giveNameSearch = "";
      state.view = "givename";
      renderViewWithTransition();
      window.scrollTo(0, 0);
    });
    document.getElementById("backFromGiveNameBtn")?.addEventListener("click", () => {
      if (window.__mnuPerformBack) window.__mnuPerformBack();
      else {
        state.view = "subject";
        renderViewWithTransition();
        window.scrollTo(0, 0);
      }
    });
    document.getElementById("switchToDrMcqBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      const db = getGiveNameBank(sub) || getDoctorBanks(sub)[0];
      if (sub && db) launchFeaturedBank(sub, db, true);
    });

    const gnSearchInput = document.getElementById("gnSearchInput");
    if (gnSearchInput) {
      let t = 0;
      gnSearchInput.addEventListener("input", (e) => {
        state.giveNameSearch = e.target.value;
        clearTimeout(t);
        t = setTimeout(() => {
          const q = normalizeSearchText(state.giveNameSearch);
          let shown = 0;
          document.querySelectorAll(".gn-item-card").forEach((card) => {
            const hay = card.getAttribute("data-gn-hay") || "";
            const ok = !q || hay.includes(q);
            card.classList.toggle("hidden", !ok);
            if (ok) shown += 1;
          });
          const noMatch = document.getElementById("gnNoMatch");
          if (noMatch) noMatch.classList.toggle("hidden", shown > 0);
        }, 70);
      });
    }

    document.querySelectorAll(".gn-master-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-gn-master");
        if (!id) return;
        state.giveNameMastered[id] = !state.giveNameMastered[id];
        const mastered = !!state.giveNameMastered[id];
        progress.giveNameMastered = progress.giveNameMastered || {};
        if (mastered) progress.giveNameMastered[id] = true;
        else delete progress.giveNameMastered[id];
        saveProgress(progress);

        btn.setAttribute("aria-pressed", mastered ? "true" : "false");
        btn.textContent = mastered ? "Got it ✓" : "Mark Got it";
        btn.className = mastered
          ? "gn-master-btn min-h-[34px] rounded-xl border px-3 py-1 text-xs font-bold transition-colors border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
          : "gn-master-btn min-h-[34px] rounded-xl border px-3 py-1 text-xs font-bold transition-colors border-white/12 bg-white/[0.04] text-slate-300 hover:border-emerald-400/35 hover:text-emerald-200";
        btn.closest(".gn-item-card")?.classList.toggle("gn-mastered", mastered);

        const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
        const badge = document.getElementById("gnMasteredBadge");
        const gnBank = getGiveNameBank(sub);
        if (badge && gnBank) {
          const tot = gnBank.giveName.length;
          const cnt = gnBank.giveName.filter((g) => !!state.giveNameMastered[g.id]).length;
          badge.textContent = `${cnt} / ${tot} Mastered`;
        }
      });
    });

    document.querySelectorAll(".gn-topic-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.giveNameTopic = btn.getAttribute("data-gn-topic");
        render();
      });
    });

    document.querySelectorAll(".gn-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById(btn.getAttribute("data-gn-target"));
        if (!box) return;
        const card = btn.closest(".gn-item-card");
        const mutate = () => {
          const hidden = box.classList.toggle("hidden");
          btn.textContent = hidden ? "Show Answer" : "Hide Answer";
        };
        if (card && window.MNU_FX && window.MNU_FX.glideHeight) {
          window.MNU_FX.glideHeight(card, mutate, 340);
        } else {
          mutate();
        }
      });
    });
    document.getElementById("gnShowAllBtn")?.addEventListener("click", () => {
      document.querySelectorAll(".gn-ans-box").forEach((el) => el.classList.remove("hidden"));
      document.querySelectorAll(".gn-toggle-btn").forEach((el) => { el.textContent = "Hide Answer"; });
    });
    document.getElementById("gnHideAllBtn")?.addEventListener("click", () => {
      document.querySelectorAll(".gn-ans-box").forEach((el) => el.classList.add("hidden"));
      document.querySelectorAll(".gn-toggle-btn").forEach((el) => { el.textContent = "Show Answer"; });
    });

    // Mistakes actions
    document.getElementById("startMistakesBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (!sub) return;
      const qs = getSubjectMistakeQuestions(sub);
      if (qs.length === 0) {
        showToast("No mistakes saved yet — great job!");
        return;
      }
      startQuizSession({
        title: `${sub.name} — My Mistakes`,
        subtitle: "Focused review of your missed questions. Correct answers clear automatically.",
        quizKey: `${sub.id}-mistakes`,
        rawQuestions: qs,
        mode: "practice",
        timerEnabled: false,
        resumeIfSaved: false,
        returnView: "subject",
        returnSubjectId: sub.id
      });
    });

    document.getElementById("startGlobalMistakesBtn")?.addEventListener("click", startGlobalMistakesSession);

    // Per-Subject Mistakes Hub Actions (Practice, Clear, Browse, Open Clean Subject)
    document.getElementById("mistakesBackSubjectsBtn")?.addEventListener("click", () => {
      navigateWithGuard("home");
    });
    document.querySelectorAll(".mistakes-open-sub-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subId = btn.getAttribute("data-open-sub");
        if (subId) openSubject(subId);
      });
    });
    document.querySelectorAll(".practice-sub-mistakes-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const subId = btn.getAttribute("data-sub-id");
        const sub = SUBJECTS.find((s) => s.id === subId);
        if (!sub) return;
        if (sub.dataFile && !sub.loaded) {
          showToast("Loading subject questions…");
          try { await ensureSubjectLoaded(sub); } catch (e) { showToast("Could not load subject."); return; }
        }
        const qs = getSubjectMistakeQuestions(sub);
        if (!qs.length) { showToast("No mistakes saved for this subject."); return; }
        state.selectedSubjectId = sub.id;
        startQuizSession({
          title: `${sub.name} — My Mistakes`,
          subtitle: "Focused review of your missed questions. Correct answers clear automatically.",
          quizKey: `${sub.id}-mistakes`,
          rawQuestions: qs,
          mode: "practice",
          timerEnabled: false,
          resumeIfSaved: false,
          returnView: "mistakes",
          returnSubjectId: sub.id
        });
      });
    });
    document.querySelectorAll(".clear-sub-mistakes-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const subId = btn.getAttribute("data-sub-id");
        const sub = SUBJECTS.find((s) => s.id === subId);
        if (!sub) return;
        openModal(
          "Clear Subject Mistakes?",
          `Remove all saved mistakes for ${sub.name}?`,
          [
            { label: "Cancel", primary: false },
            {
              label: "Clear",
              danger: true,
              onClick: () => {
                const ids = (progress.mistakes && progress.mistakes[sub.id]) || [];
                if (progress.sr) ids.forEach((id) => delete progress.sr[id]);
                if (progress.mistakes) progress.mistakes[sub.id] = [];
                saveProgress(progress);
                showToast(`Cleared ${sub.name} mistakes.`);
                render();
              }
            }
          ]
        );
      });
    });

    document.getElementById("clearMistakesBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (!sub) return;
      openModal(
        "Clear Saved Mistakes?",
        `This will empty your My Mistakes list for ${sub.name}.`,
        [
          { label: "Cancel", primary: false },
          {
            label: "Clear List",
            danger: true,
            onClick: () => {
              const ids = (progress.mistakes && progress.mistakes[sub.id]) || [];
              if (progress.sr) ids.forEach((id) => delete progress.sr[id]);
              if (progress.mistakes) progress.mistakes[sub.id] = [];
              saveProgress(progress);
              showToast("My Mistakes list cleared.");
              render();
            }
          }
        ]
      );
    });

    // Study view buttons
    document.getElementById("backFromStudyBtn")?.addEventListener("click", () => {
      if (window.__mnuPerformBack) window.__mnuPerformBack();
      else {
        state.view = "subject";
        renderViewWithTransition();
        window.scrollTo(0, 0);
      }
    });
    document.getElementById("studyPrintPdfBtn")?.addEventListener("click", () => {
      clearExamPrintMode();
      window.print();
    });
    document.getElementById("studyTopPracticeBtn")?.addEventListener("click", () => launchLectureById(state.selectedLectureId));
    document.getElementById("studyBottomQuizBtn")?.addEventListener("click", () => launchLectureById(state.selectedLectureId));
    document.getElementById("studyDockExamBtn")?.addEventListener("click", () => launchLectureById(state.selectedLectureId));
    document.getElementById("studyBottomExtraBtn")?.addEventListener("click", () => launchExtraLectureById(state.selectedLectureId));
    const tocBtn = document.getElementById("studyTocToggleBtn");
    const tocPop = document.getElementById("studyTocPopover");
    if (tocBtn && tocPop) {
      tocBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = !tocPop.classList.toggle("hidden");
        tocBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
      tocPop.querySelectorAll(".study-jump-btn").forEach((b) => {
        b.addEventListener("click", () => {
          tocPop.classList.add("hidden");
          tocBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    // PDF viewer & download buttons (Lazy-loads standalone PDF Studio v2 on demand — supports direct slide jump!)
    document.querySelectorAll(".view-pdf-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const url = btn.getAttribute("data-pdf-url");
        const title = btn.getAttribute("data-pdf-title");
        const pageAttr = btn.getAttribute("data-pdf-page");
        const pageNum = pageAttr ? Number(pageAttr) : null;
        ensurePdfStudioLoaded()
          .then(() => window.__mnuOpenPdfViewer && window.__mnuOpenPdfViewer(url, title, pageNum))
          .catch(() => showToast("Could not load PDF Studio."));
      });
    });
    const smartDownloadPdf = async (url, rawName, triggerBtn = null) => {
      if (!url) return;
      const _rawBase = String(rawName || url.split("/").pop() || "document.pdf").split("?")[0].split("#")[0].split("/").pop() || "document.pdf";
      const _cleanBase = _rawBase.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "") || "document.pdf";
      const safeName = _cleanBase.toLowerCase().endsWith(".pdf") ? _cleanBase : `${_cleanBase}.pdf`;
      const absUrl = new URL(url, window.location.href).href;
      const ua = navigator.userAgent || "";
      const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
      const isInApp = /Telegram|FBAN|FBAV|Instagram|WhatsApp|Line|Snapchat|TikTok|wv\)/i.test(ua) || (isIOS && !/Safari/i.test(ua));
      setBtnDownloadProgress(triggerBtn, 10, "10%");
      updateDownloadHud(10, `Downloading ${safeName}…`, "loading");
      try {
        const res = await fetch(absUrl, { cache: "no-cache" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const ct = (res.headers.get("content-type") || "").toLowerCase();
        if (ct.includes("text/html")) throw new Error("Server returned HTML instead of PDF");
        let pdfBlob;
        let headBytes = null;
        const totalBytes = Number(res.headers.get("content-length") || 0);
        if (res.body && typeof res.body.getReader === "function") {
          const reader = res.body.getReader();
          const chunks = [];
          let received = 0;
          let lastUi = 0;
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              if (!headBytes && value.byteLength >= 5) headBytes = value.subarray(0, 5);
              chunks.push(value);
              received += value.byteLength;
              const now = performance.now();
              if (now - lastUi > 60) {
                lastUi = now;
                const pct = totalBytes > 0
                  ? Math.min(96, Math.max(12, Math.round((received / totalBytes) * 100)))
                  : Math.min(92, 18 + Math.round(Math.log10(1 + received / 32768) * 32));
                setBtnDownloadProgress(triggerBtn, pct, `${pct}%`);
                updateDownloadHud(pct, `Downloading ${safeName}…`, "loading");
              }
            }
          }
          pdfBlob = new Blob(chunks, { type: "application/pdf" });
        } else {
          setBtnDownloadProgress(triggerBtn, 60, "60%");
          updateDownloadHud(60, `Downloading ${safeName}…`, "loading");
          const rawBuf = new Uint8Array(await res.arrayBuffer());
          headBytes = rawBuf.subarray(0, 5);
          pdfBlob = new Blob([rawBuf], { type: "application/pdf" });
        }
        // Verify genuine %PDF- signature so corrupt/HTML responses never download as broken PDFs
        if (headBytes && headBytes.length >= 5) {
          const isPdfSig = headBytes[0] === 0x25 && headBytes[1] === 0x50 && headBytes[2] === 0x44 && headBytes[3] === 0x46 && headBytes[4] === 0x2d;
          if (!isPdfSig) throw new Error("Invalid PDF header");
        }
        setBtnDownloadProgress(triggerBtn, 98, "98%");
        updateDownloadHud(98, `Saving ${safeName}…`, "loading");
        if ((isIOS || isInApp) && navigator.share && navigator.canShare) {
          try {
            const file = new File([pdfBlob], safeName, { type: "application/pdf" });
            if (navigator.canShare({ files: [file] })) {
              await navigator.share({ files: [file] });
              finishBtnDownloadProgress(triggerBtn, true);
              updateDownloadHud(100, `Saved: ${safeName}`, "done");
              return;
            }
          } catch (shErr) {
            if (shErr && shErr.name === "AbortError") {
              finishBtnDownloadProgress(triggerBtn, false);
              updateDownloadHud(100, "Cancelled", "error");
              return;
            }
            // Gesture expired during slow mobile fetch -> offer guaranteed 1-Tap Save HUD!
            finishBtnDownloadProgress(triggerBtn, true);
            showInteractiveDownloadReadyHud(safeName, pdfBlob, absUrl, `PDF Ready: ${safeName}`);
            return;
          }
        }
        if (isIOS || isInApp) {
          finishBtnDownloadProgress(triggerBtn, true);
          showInteractiveDownloadReadyHud(safeName, pdfBlob, absUrl, `PDF Ready: ${safeName}`);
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
        finishBtnDownloadProgress(triggerBtn, true);
        updateDownloadHud(100, `Downloaded: ${safeName}`, "done");
      } catch (err) {
        finishBtnDownloadProgress(triggerBtn, false);
        updateDownloadHud(0, `Opening ${safeName}…`, "error");
        const a = document.createElement("a");
        a.href = absUrl;
        a.download = safeName;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    };
    window.__mnuUniversalPdfDownload = smartDownloadPdf;
    document.querySelectorAll(".download-pdf-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const url = btn.getAttribute("data-pdf-url");
        const name = btn.getAttribute("data-pdf-name") || "document.pdf";
        smartDownloadPdf(url, name, btn);
      });
    });

    document.getElementById("printFinalExamPdfBtn")?.addEventListener("click", (e) => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.finalExam) printExamQuestionsAsPdf(sub.name, sub.finalExam.title, sub.finalExam.subtitle, sub.finalExam.questions, null, null, null, null, e.currentTarget);
    });
    document.querySelectorAll(".print-doctor-bank-pdf-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
        const dbId = btn.getAttribute("data-dr-bank-id");
        const db = getDoctorBanks(sub).find((d) => d.id === dbId) || getDoctorBanks(sub)[0];
        if (sub && db) {
          printExamQuestionsAsPdf(sub.name, db.title, db.subtitle, db.questions, null, null, null, null, e.currentTarget);
        }
      });
    });
    document.getElementById("printWrittenPdfBtn")?.addEventListener("click", (e) => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      const gnBank = getGiveNameBank(sub);
      if (sub && gnBank) {
        printExamQuestionsAsPdf(
          sub.name,
          gnBank.writtenLabel || "Written & Complete Bank",
          "Official Written & Complete Questions",
          [],
          null,
          null,
          gnBank.giveName,
          gnBank.writtenLabel || "Written & Complete Questions",
          e.currentTarget
        );
      }
    });
    document.getElementById("printMistakesPdfBtn")?.addEventListener("click", (e) => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (!sub) return;
      const qs = getSubjectMistakeQuestions(sub);
      if (qs.length) printExamQuestionsAsPdf(sub.name, "My Mistakes — Spaced Review", `${qs.length} saved questions`, qs, null, null, null, null, e.currentTarget);
    });

    // Progress page actions (Sync Code, Export, Safe Merge/Replace Import, Reset)
    document.getElementById("progGoHomeBtn")?.addEventListener("click", () => navigateWithGuard("home"));
    document.getElementById("openSyncCodeBtn")?.addEventListener("click", () => {
      const dlg = document.getElementById("syncCodeModal");
      const inp = document.getElementById("pasteSyncCodeInput");
      if (inp) inp.value = "";
      if (dlg && !dlg.open) dlg.showModal();
    });
    document.getElementById("exportProgressBtn")?.addEventListener("click", () => {
      try {
        const payload = {
          schema: "mnu-2nd-wave-progress-v2",
          build: APP_BUILD_ID,
          exportedAt: new Date().toISOString(),
          data: progress,
          fx: window.MNU_FX && window.MNU_FX.exportFxProgress ? window.MNU_FX.exportFxProgress() : null
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `mnu-progress-backup-${getCairoDateKey()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast("Progress backup downloaded.");
      } catch (e) {
        showToast("Could not export backup on this browser.");
      }
    });

    const importBtn = document.getElementById("importProgressBtn");
    const importFile = document.getElementById("importProgressFile");
    if (importBtn && importFile) {
      importBtn.addEventListener("click", () => importFile.click());
      importFile.addEventListener("change", (ev) => {
        const file = ev.target.files && ev.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result || ""));
            const rawData = parsed && parsed.data ? parsed.data : parsed;
            if (!rawData || typeof rawData !== "object" || typeof rawData.attempts !== "object" || !Array.isArray(rawData.history)) {
              throw new Error("Invalid schema");
            }
            const incoming = sanitizeProgress(rawData);
            const hasExisting = Object.keys(progress.attempts).length > 0 || progress.history.length > 0;

            const applyRestore = (mode) => {
              if (mode === "merge") {
                const mergedAttempts = { ...progress.attempts };
                for (const [k, v] of Object.entries(incoming.attempts)) {
                  const cur = mergedAttempts[k];
                  if (!cur || (v.bestPct || 0) >= (cur.bestPct || 0)) mergedAttempts[k] = v;
                }
                const mergedMistakes = { ...progress.mistakes };
                for (const [subId, arr] of Object.entries(incoming.mistakes)) {
                  mergedMistakes[subId] = Array.from(new Set([...(mergedMistakes[subId] || []), ...arr]));
                }
                const seenHist = new Set();
                const mergedHistory = [...progress.history, ...incoming.history]
                  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                  .filter((h) => {
                    const sig = `${h.key}|${h.date}|${h.pct}`;
                    if (seenHist.has(sig)) return false;
                    seenHist.add(sig);
                    return true;
                  })
                  .slice(0, 50);

                progress = sanitizeProgress({
                  attempts: mergedAttempts,
                  history: mergedHistory,
                  mistakes: mergedMistakes,
                  inProgress: { ...incoming.inProgress, ...progress.inProgress },
                  completedSolutions: { ...incoming.completedSolutions, ...progress.completedSolutions },
                  giveNameMastered: { ...incoming.giveNameMastered, ...progress.giveNameMastered },
                  sr: { ...incoming.sr, ...progress.sr }
                });
              } else {
                progress = incoming;
              }
              state.giveNameMastered = progress.giveNameMastered;
              saveProgress(progress);
              if (parsed && parsed.fx && window.MNU_FX && window.MNU_FX.importFxProgress) {
                window.MNU_FX.importFxProgress(parsed.fx, mode === "merge");
              }
              showToast(mode === "merge" ? "Backup merged with your current progress!" : "Progress backup restored successfully!");
              render();
            };

            if (hasExisting) {
              openModal(
                "Restore Backup",
                `Found ${incoming.history.length} sessions in this backup. Would you like to merge them with your current progress or replace it completely?`,
                [
                  { label: "Cancel", primary: false },
                  { label: "Replace All", danger: true, onClick: () => applyRestore("replace") },
                  { label: "Merge (Recommended)", primary: true, onClick: () => applyRestore("merge") }
                ]
              );
            } else {
              applyRestore("replace");
            }
          } catch (e) {
            showToast("Invalid backup file. Please choose a valid MNU JSON backup.");
          } finally {
            importFile.value = "";
          }
        };
        reader.readAsText(file);
      });
    }

    document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
      openModal(
        "Reset Saved Progress?",
        "This will clear your local exam history, paused sessions, mistakes, and best scores on this device.",
        [
          { label: "Cancel", primary: false },
          {
            label: "Reset All",
            danger: true,
            onClick: () => {
              progress = sanitizeProgress({});
              state.giveNameMastered = {};
              saveProgress(progress);
              if (window.MNU_FX && window.MNU_FX.clearFxProgress) window.MNU_FX.clearFxProgress();
              showToast("All progress & manual checks cleared.");
              render();
            }
          }
        ]
      );
    });

    // Quiz view bindings
    document.getElementById("quizExitBtn")?.addEventListener("click", () => {
      if (state.quiz) navigateWithGuard(state.quiz.returnView || "home", state.quiz.returnSubjectId);
    });
    document.getElementById("toggleNavGridBtn")?.addEventListener("click", () => {
      state.showNavGrid = !state.showNavGrid;
      render();
    });
    document.querySelectorAll(".nav-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.navFilter = btn.getAttribute("data-nav-filter") || "all";
        render();
      });
    });

    document.getElementById("waShareQBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      if (!qz) return;
      const q = qz.questions[qz.currentIndex];
      const opts = q.options.map((o, i) => `${OPTION_LETTERS[i] || i + 1}) ${o}`).join("\n");
      const msg = [
        "*MNU || 2nd Wave 2023 — Exam Platform*",
        `📌 ${qz.title} (Q ${qz.currentIndex + 1}/${qz.questions.length})`,
        "",
        `*Question:*\n${q.q}`,
        "",
        opts,
        "",
        `🔗 ${SITE_URL}`
      ].join("\n");
      window.open("https://wa.me/?text=" + encodeURIComponent(msg), "_blank", "noopener");
    });

    document.getElementById("flagBtn")?.addEventListener("click", () => {
      if (!state.quiz) return;
      state.quiz.flagged[state.quiz.currentIndex] = !state.quiz.flagged[state.quiz.currentIndex];
      saveActiveQuizState();
      render();
    });

    document.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectQuizAnswer(Number(btn.getAttribute("data-opt-idx"))));
    });

    document.getElementById("prevQBtn")?.addEventListener("click", () => {
      if (state.quiz && state.quiz.currentIndex > 0) {
        state.quiz._glideDir = "prev";
        state.quiz.currentIndex -= 1;
        saveActiveQuizState();
        render();
      }
    });
    document.getElementById("nextQBtn")?.addEventListener("click", () => {
      if (state.quiz && state.quiz.currentIndex < state.quiz.questions.length - 1) {
        state.quiz._glideDir = "next";
        state.quiz.currentIndex += 1;
        saveActiveQuizState();
        render();
      }
    });

    const promptSubmit = () => {
      if (!state.quiz) return;
      const total = state.quiz.questions.length;
      const done = Object.keys(state.quiz.answers).length;
      const left = total - done;
      openModal(
        "Submit Exam?",
        left > 0
          ? `You answered ${done} of ${total} questions (${left} unanswered). Submit now and see your score?`
          : `You answered all ${total} questions. Ready to see your score and review?`,
        [
          { label: "Review More", primary: false },
          { label: "Submit Exam", primary: true, onClick: finishQuiz }
        ]
      );
    };
    const _subBtn = document.getElementById("submitExamBtn");
      if (_subBtn) {
        if (window.MNU_FX && window.MNU_FX.attachHoldSubmit) window.MNU_FX.attachHoldSubmit(_subBtn, promptSubmit);
        else _subBtn.addEventListener("click", promptSubmit);
      }
    document.getElementById("sideSubmitBtn")?.addEventListener("click", promptSubmit);

    document.querySelectorAll(".jump-q-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!state.quiz) return;
        const nextIdx = Number(btn.getAttribute("data-jump-idx"));
        state.quiz._glideDir = nextIdx < state.quiz.currentIndex ? "prev" : "next";
        state.quiz.currentIndex = nextIdx;
        state.showNavGrid = false;
        saveActiveQuizState();
        render();
      });
    });

    // Results view bindings
    document.querySelectorAll(".review-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.getAttribute("data-filter");
        render();
      });
    });

    document.getElementById("practiceWeakTopicsBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      if (!qz) return;
      const map = new Map();
      qz.questions.forEach((q, idx) => {
        const t = q.topic || "General";
        if (!map.has(t)) map.set(t, { correct: 0, total: 0 });
        const entry = map.get(t);
        entry.total += 1;
        if (qz.answers[idx] === q.ans) entry.correct += 1;
      });
      const weak = new Set();
      for (const [topic, stat] of map.entries()) {
        if ((stat.correct / stat.total) * 100 < 75) weak.add(topic);
      }
      const qs = qz.questions.filter((q) => weak.has(q.topic || "General"));
      if (qs.length) {
        startQuizSession({
          title: `${qz.title} (Weak Topics)`,
          subtitle: `Focused practice on ${weak.size} weak ${weak.size === 1 ? "topic" : "topics"}`,
          quizKey: `${qz.quizKey}-mistakes`,
          rawQuestions: qs.map((q) => {
            const copy = { ...q };
            delete copy._optOrder;
            return copy;
          }),
          mode: "practice",
          timerEnabled: false,
          resumeIfSaved: false,
          returnView: qz.returnView,
          returnSubjectId: qz.returnSubjectId
        });
      }
    });

    document.getElementById("retryWrongBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      if (!qz) return;
      const missed = qz.questions.filter((q, idx) => qz.answers[idx] !== q.ans);
      if (missed.length) {
        startQuizSession({
          title: `${qz.title} (Missed Questions)`,
          subtitle: `Retrying ${missed.length} questions`,
          quizKey: `${qz.quizKey}-retry`,
          rawQuestions: missed.map((q) => {
            const copy = { ...q };
            delete copy._optOrder;
            return copy;
          }),
          mode: "practice",
          timerEnabled: false,
          resumeIfSaved: false,
          returnView: qz.returnView,
          returnSubjectId: qz.returnSubjectId
        });
      }
    });

    document.getElementById("printResultsPdfBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      const sub = SUBJECTS.find((s) => s.id === (qz?.returnSubjectId || state.selectedSubjectId));
      if (qz && qz.questions) {
        printExamQuestionsAsPdf(sub ? sub.name : "MNU Pharmacy", qz.title || "Exam Questions", qz.subtitle || "", qz.questions, qz.answers);
      }
    });

    document.getElementById("shareResultBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      if (!qz || !qz.questions) return;
      const total = qz.questions.length;
      let correct = 0;
      qz.questions.forEach((q, idx) => { if (qz.answers[idx] === q.ans) correct += 1; });
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      shareExamResult(qz, correct, total, pct);
    });

    document.getElementById("retakeFullBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      if (!qz) return;
      startQuizSession({
        title: qz.title,
        subtitle: qz.subtitle,
        quizKey: qz.quizKey,
        rawQuestions: qz.rawQuestions || qz.questions,
        mode: qz.mode,
        timerEnabled: !!qz.endsAt,
        resumeIfSaved: false,
        returnView: qz.returnView,
        returnSubjectId: qz.returnSubjectId
      });
    });

    document.getElementById("backAfterResultBtn")?.addEventListener("click", () => {
      const qz = state.quiz;
      const retView = (qz && qz.returnView) || "home";
      const retSub = qz ? qz.returnSubjectId : null;
      state.quiz = null;
      state.view = retView;
      if (retSub) state.selectedSubjectId = retSub;
      renderViewWithTransition();
      window.scrollTo(0, 0);
    });
  }

  /* ==========================================================================
     10. Announcements, Global Instant Search (Ctrl+K, Now Indexing Extra Qs!)
     ========================================================================== */
  if (notifBellBtn) {
    if (APP_RELEASE) {
      notifBellBtn.classList.remove("hidden");
      notifBellBtn.classList.add("flex");
    }
    notifBellBtn.addEventListener("click", openNotifModal);
  }
  document.getElementById("closeNotifXBtn")?.addEventListener("click", closeNotifModal);
  document.getElementById("closeNotifOkBtn")?.addEventListener("click", closeNotifModal);
  if (notifModal) {
    notifModal.addEventListener("click", (e) => {
      if (e.target === notifModal) closeNotifModal();
    });
  }
  (() => {
    if (!APP_RELEASE || !APP_RELEASE.id) return;
    let seen = null;
    try { seen = localStorage.getItem(NOTIF_SEEN_KEY); } catch (e) {}
    if (seen !== APP_RELEASE.id) {
      if (notifUnreadDot) notifUnreadDot.classList.remove("hidden");
      setTimeout(() => {
        if (!document.querySelector("dialog[open]")) openNotifModal();
      }, 950);
    }
  })();

  const searchModal = document.getElementById("searchModal");
  const cmdSearchInput = document.getElementById("cmdSearchInput");
  const cmdSearchResults = document.getElementById("cmdSearchResults");
  const cmdStatusText = document.getElementById("cmdStatusText");
  let _searchIndexCache = null;
  let _searchLoadedCount = -1;
  let _currentCmdItems = [];

  function buildSearchIndex() {
    const loadedCnt = SUBJECTS.filter((s) => s.loaded).length;
    if (_searchIndexCache && _searchLoadedCount === loadedCnt) return _searchIndexCache;
    const items = [];
    for (const sub of SUBJECTS) {
      if (!sub.loaded) continue;
      (sub.lectures || []).forEach((lec) => {
        items.push({
          type: "exam",
          badge: "Exam",
          title: lec.title,
          subtitle: `${sub.name} • ${lec.subtitle || ""}`,
          hay: normalizeSearchText(`${sub.name} ${lec.title} ${lec.subtitle || ""}`),
          subjectId: sub.id,
          lectureId: lec.id
        });
        (lec.studyNotes || []).forEach((sec, si) => {
          const text = sec.html ? stripHtmlToText(sec.html) : Array.isArray(sec.bullets) ? sec.bullets.join(" ") : "";
          items.push({
            type: "note",
            badge: "Study Note",
            title: sec.title,
            subtitle: `${lec.title} — ${text.slice(0, 120)}`,
            hay: normalizeSearchText(`${sub.name} ${lec.title} ${sec.title} ${sec.badge || ""} ${text}`),
            subjectId: sub.id,
            lectureId: lec.id,
            sectionId: `study-sec-${si}`
          });
        });
        (lec.questions || []).forEach((q, qi) => {
          items.push({
            type: "mcq",
            badge: `Q${qi + 1}`,
            title: stripHtmlToText(q.q),
            subtitle: `${lec.title} • ${stripHtmlToText(q.topic || sub.name)}`,
            hay: normalizeSearchText(`${stripHtmlToText(q.q)} ${q.topic || ""} ${(q.options || []).join(" ")} ${q.exp || ""} ${lec.title}`),
            subjectId: sub.id,
            sourceKind: "lecture",
            lectureId: lec.id,
            questionIndex: qi
          });
        });
        (lec.extraQuestions || []).forEach((q, qi) => {
          items.push({
            type: "mcq",
            badge: `Extra Q${qi + 1}`,
            title: stripHtmlToText(q.q),
            subtitle: `${lec.title} (New Questions) • ${stripHtmlToText(q.topic || sub.name)}`,
            hay: normalizeSearchText(`${stripHtmlToText(q.q)} ${q.topic || ""} ${(q.options || []).join(" ")} ${q.exp || ""} ${lec.title} extra new`),
            subjectId: sub.id,
            sourceKind: "extra",
            lectureId: lec.id,
            questionIndex: qi
          });
        });
      });

      if (sub.finalExam && Array.isArray(sub.finalExam.questions)) {
        items.push({
          type: "exam",
          badge: "Final Exam",
          title: sub.finalExam.title,
          subtitle: `${sub.name} • ${sub.finalExam.subtitle || ""}`,
          hay: normalizeSearchText(`${sub.name} ${sub.finalExam.title} ${sub.finalExam.subtitle || ""}`),
          subjectId: sub.id,
          sourceKind: "final"
        });
        sub.finalExam.questions.forEach((q, qi) => {
          items.push({
            type: "mcq",
            badge: `Final Q${qi + 1}`,
            title: q.q,
            subtitle: `${sub.finalExam.title} • ${q.topic || sub.name}`,
            hay: normalizeSearchText(`${q.q} ${q.topic || ""} ${(q.options || []).join(" ")} ${q.exp || ""}`),
            subjectId: sub.id,
            sourceKind: "final",
            questionIndex: qi
          });
        });
      }

      getDoctorBanks(sub).forEach((db) => {
        if (Array.isArray(db.questions)) {
          items.push({
            type: "exam",
            badge: "Doctor Bank",
            title: db.title,
            subtitle: `${sub.name} • ${db.subtitle || ""}`,
            hay: normalizeSearchText(`${sub.name} ${db.title} ${db.subtitle || ""}`),
            subjectId: sub.id,
            sourceKind: "doctor",
            doctorBankId: db.id
          });
          db.questions.forEach((q, qi) => {
            items.push({
              type: "mcq",
              badge: `Dr Q${qi + 1}`,
              title: q.q,
              subtitle: `${db.title} • ${q.topic || sub.name}`,
              hay: normalizeSearchText(`${q.q} ${q.topic || ""} ${(q.options || []).join(" ")} ${q.exp || ""}`),
              subjectId: sub.id,
              sourceKind: "doctor",
              doctorBankId: db.id,
              questionIndex: qi
            });
          });
        }
        if (Array.isArray(db.giveName)) {
          const gnBadge = db.writtenLabel || "Give Name";
          db.giveName.forEach((g, gi) => {
            items.push({
              type: "givename",
              badge: gnBadge,
              title: g.q,
              subtitle: `${g.topic || gnBadge} • Answer: ${g.ans}`,
              hay: normalizeSearchText(`${g.q} ${g.ans} ${g.topic || ""} ${g.note || ""}`),
              subjectId: sub.id,
              giveNameQuery: g.ans || g.q,
              giveNameIndex: gi
            });
          });
        }
      });
    }
    _searchIndexCache = items;
    _searchLoadedCount = loadedCnt;
    return items;
  }

  function updateCmdFacetButtons() {
    document.querySelectorAll(".cmd-facet-btn").forEach((btn) => {
      const active = btn.getAttribute("data-cmd-facet") === state.cmdFacet;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.className = active
        ? "cmd-facet-btn rounded-lg px-2.5 py-1 text-[11px] font-bold bg-amber-400/20 text-amber-200 border border-amber-400/45"
        : "cmd-facet-btn rounded-lg px-2.5 py-1 text-[11px] font-semibold text-slate-400 border border-transparent hover:text-white";
    });
  }

  function executeSearchResult(item) {
    if (!item) return;
    closeSearchModal();
    const sub = SUBJECTS.find((s) => s.id === item.subjectId);
    if (!sub) return;
    ensureSubjectLoaded(sub)
      .then(() => {
        state.selectedSubjectId = sub.id;
        if (item.type === "note") {
          state.selectedLectureId = item.lectureId;
          state.studySearchQuery = "";
          state.pendingScrollSection = item.sectionId || null;
          state.view = "study";
          renderViewWithTransition();
          return;
        }
        if (item.type === "givename") {
          state.giveNameTopic = "all";
          state.giveNameSearch = state.cmdQuery || "";
          state.view = "givename";
          renderViewWithTransition();
          window.scrollTo(0, 0);
          return;
        }
        if (item.type === "exam") {
          if (item.sourceKind === "final" && sub.finalExam) {
            startQuizSession({
              title: `${sub.name} — ${sub.finalExam.title}`,
              subtitle: sub.finalExam.subtitle,
              quizKey: sub.finalExam.id,
              rawQuestions: sub.finalExam.questions,
              returnView: "subject",
              returnSubjectId: sub.id
            });
          } else if (item.sourceKind === "doctor") {
            const db = getDoctorBanks(sub).find((d) => d.id === item.doctorBankId) || getDoctorBanks(sub)[0];
            if (db) {
              startQuizSession({
                title: `${sub.name} — ${db.title}`,
                subtitle: db.subtitle,
                quizKey: db.id,
                rawQuestions: db.questions,
                returnView: "subject",
                returnSubjectId: sub.id
              });
            }
          } else if (item.lectureId) {
            launchLectureById(item.lectureId, true);
          }
          return;
        }
        if (item.type === "mcq") {
          if (item.sourceKind === "lecture" && item.lectureId) {
            launchLectureById(item.lectureId, true, item.questionIndex);
          } else if (item.sourceKind === "extra" && item.lectureId) {
            launchExtraLectureById(item.lectureId, true, item.questionIndex);
          } else if (item.sourceKind === "final" && sub.finalExam) {
            startQuizSession({
              title: `${sub.name} — ${sub.finalExam.title}`,
              subtitle: sub.finalExam.subtitle,
              quizKey: sub.finalExam.id,
              rawQuestions: sub.finalExam.questions,
              returnView: "subject",
              returnSubjectId: sub.id,
              startAtIndex: item.questionIndex
            });
          } else if (item.sourceKind === "doctor") {
            const db = getDoctorBanks(sub).find((d) => d.id === item.doctorBankId) || getDoctorBanks(sub)[0];
            if (db) {
              startQuizSession({
                title: `${sub.name} — ${db.title}`,
                subtitle: db.subtitle,
                quizKey: db.id,
                rawQuestions: db.questions,
                returnView: "subject",
                returnSubjectId: sub.id,
                startAtIndex: item.questionIndex
              });
            }
          }
        }
      })
      .catch(() => showToast("Could not open item."));
  }

  function renderSearchResults() {
    if (!cmdSearchResults || !cmdStatusText) return;
    updateCmdFacetButtons();
    const index = buildSearchIndex();
    const rawQuery = state.cmdQuery || "";
    const normQuery = normalizeSearchText(rawQuery);
    const terms = normQuery ? normQuery.split(" ").filter(Boolean) : [];

    let filtered = index.filter((item) => state.cmdFacet === "all" || item.type === state.cmdFacet);
    if (terms.length > 0) {
      filtered = filtered.filter((item) => terms.every((t) => item.hay.includes(t)));
    }
    const totalMatches = filtered.length;
    const shown = filtered.slice(0, 35);
    _currentCmdItems = shown;
    if (state.cmdActiveIdx >= shown.length) state.cmdActiveIdx = 0;

    cmdStatusText.textContent = terms.length === 0
      ? `${totalMatches} indexed items`
      : `${totalMatches} ${totalMatches === 1 ? "match" : "matches"}`;

    cmdSearchResults.replaceChildren();
    if (shown.length === 0) {
      const empty = document.createElement("div");
      empty.className = "py-10 text-center text-xs text-slate-400 sm:text-sm";
      empty.textContent = terms.length ? "No matching questions, notes, or exams found." : "Loading question banks…";
      cmdSearchResults.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    shown.forEach((item, idx) => {
      const btn = document.createElement("button");
      const active = idx === state.cmdActiveIdx;
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.className = (active ? "cmd-item cmd-item-active" : "cmd-item") + (idx < 12 ? " s-item-pop" : "");
      if (idx < 12) btn.style.setProperty("--s-idx", String(idx));
      btn.dataset.cmdIdx = String(idx);

      const topRow = document.createElement("div");
      topRow.className = "flex w-full items-center justify-between gap-2";
      const badge = document.createElement("span");
      badge.className = item.sourceKind === "extra"
        ? "rounded-md border border-emerald-400/35 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-300"
        : "rounded-md border border-amber-400/30 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300";
      badge.textContent = item.badge;
      const hint = document.createElement("span");
      hint.className = "shrink-0 whitespace-nowrap text-[10px] text-slate-500";
      hint.textContent = "Open ↵";
      topRow.appendChild(badge);
      topRow.appendChild(hint);

      const contentCol = document.createElement("div");
      contentCol.className = "min-w-0 w-full";
      contentCol.appendChild(topRow);

      const titleEl = document.createElement("div");
      titleEl.className = "mt-1.5 line-clamp-2 text-xs font-semibold text-white sm:text-sm";
      appendHighlightedText(titleEl, item.title, rawQuery);
      contentCol.appendChild(titleEl);

      const subEl = document.createElement("div");
      subEl.className = "mt-0.5 line-clamp-1 text-[11px] text-slate-400";
      appendHighlightedText(subEl, item.subtitle, rawQuery);
      contentCol.appendChild(subEl);

      btn.appendChild(contentCol);
      btn.addEventListener("click", () => executeSearchResult(item));
      btn.addEventListener("mouseenter", () => {
        state.cmdActiveIdx = idx;
        cmdSearchResults.querySelectorAll(".cmd-item").forEach((el, j) => {
          el.setAttribute("aria-selected", j === idx ? "true" : "false");
          el.classList.toggle("cmd-item-active", j === idx);
        });
      });
      frag.appendChild(btn);
    });
    cmdSearchResults.appendChild(frag);
  }

  function openSearchModal(triggerEl = null) {
    if (!searchModal) return;
    state.cmdActiveIdx = 0;

    // Spatial Continuity: Morph Spotlight directly out of the Search button lens
    const calm = document.documentElement.classList.contains("perf-lite") ||
      !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const btn = (triggerEl && triggerEl.getBoundingClientRect) ? triggerEl : document.getElementById("globalSearchBtn");
    if (!calm && btn) {
      try {
        const r = btn.getBoundingClientRect();
        if (r.width > 0 && r.height > 0) {
          const vw = window.innerWidth || 1024;
          const vh = window.innerHeight || 768;
          const modalW = Math.min(640, vw - 24);
          const restX = vw * 0.5;
          const restY = Math.max(16, Math.min(vh * 0.08, 64)) + 34;
          const dx = Math.round((r.left + r.width * 0.5) - restX);
          const dy = Math.round((r.top + r.height * 0.5) - restY);
          const sx = Math.max(0.28, Math.min(0.82, +(r.width / Math.max(240, modalW)).toFixed(3)));
          searchModal.style.setProperty("--origin-dx", `${dx}px`);
          searchModal.style.setProperty("--origin-dy", `${dy}px`);
          searchModal.style.setProperty("--origin-sx", String(sx));
        }
      } catch (e) {}
    } else {
      searchModal.style.removeProperty("--origin-dx");
      searchModal.style.removeProperty("--origin-dy");
      searchModal.style.removeProperty("--origin-sx");
    }

    if (!searchModal.open) searchModal.showModal();
    if (cmdSearchInput) {
      cmdSearchInput.value = state.cmdQuery || "";
      cmdSearchInput.focus();
      cmdSearchInput.select();
    }
    const unloaded = SUBJECTS.filter((s) => s.dataFile && !s.loaded);
    if (unloaded.length > 0) {
      if (cmdStatusText) cmdStatusText.textContent = "Indexing question bank…";
      Promise.allSettled(unloaded.map((s) => ensureSubjectLoaded(s))).then(() => {
        _searchIndexCache = null;
        renderSearchResults();
      });
    }
    renderSearchResults();
  }
  function closeSearchModal() {
    if (searchModal && searchModal.open) searchModal.close();
  }

  document.getElementById("globalSearchBtn")?.addEventListener("click", (e) => openSearchModal(e.currentTarget));
  document.getElementById("closeSearchBtn")?.addEventListener("click", closeSearchModal);
  if (searchModal) {
    searchModal.addEventListener("click", (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }
  if (cmdSearchInput) {
    let t = 0;
    cmdSearchInput.addEventListener("input", (e) => {
      state.cmdQuery = e.target.value;
      state.cmdActiveIdx = 0;
      clearTimeout(t);
      t = setTimeout(renderSearchResults, 70);
    });
    cmdSearchInput.addEventListener("keydown", (e) => {
      if (!_currentCmdItems.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdActiveIdx = (state.cmdActiveIdx + 1) % _currentCmdItems.length;
        renderSearchResults();
        cmdSearchResults?.children[state.cmdActiveIdx]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdActiveIdx = (state.cmdActiveIdx - 1 + _currentCmdItems.length) % _currentCmdItems.length;
        renderSearchResults();
        cmdSearchResults?.children[state.cmdActiveIdx]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeSearchResult(_currentCmdItems[state.cmdActiveIdx]);
      }
    });
  }
  document.querySelectorAll(".cmd-facet-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.cmdFacet = btn.getAttribute("data-cmd-facet") || "all";
      state.cmdActiveIdx = 0;
      renderSearchResults();
      cmdSearchInput?.focus();
    });
  });

  /* ==========================================================================
     11. Header Navigation, Global Keyboard Shortcuts, Touch Swipes & Theme
     ========================================================================== */
  document.getElementById("navLogoBtn")?.addEventListener("click", () => navigateWithGuard("home"));
  document.getElementById("navHomeBtn")?.addEventListener("click", () => navigateWithGuard("home"));
  document.getElementById("navMistakesBtn")?.addEventListener("click", () => navigateWithGuard("mistakes"));
  document.getElementById("navProgressBtn")?.addEventListener("click", () => navigateWithGuard("progress"));
  document.getElementById("mobHomeBtn")?.addEventListener("click", () => navigateWithGuard("home"));
  document.getElementById("mobMistakesBtn")?.addEventListener("click", () => navigateWithGuard("mistakes"));
  document.getElementById("mobProgressBtn")?.addEventListener("click", () => navigateWithGuard("progress"));

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");

  function syncThemeUI() {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    document.documentElement.style.backgroundColor = isLight ? "#f6f3ec" : "#050609";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isLight ? "#f6f3ec" : "#050609");
    const cs = document.querySelector('meta[name="color-scheme"]');
    if (cs) cs.setAttribute("content", isLight ? "light" : "dark");
    if (themeIconSun) themeIconSun.classList.toggle("hidden", !isLight);
    if (themeIconMoon) themeIconMoon.classList.toggle("hidden", isLight);
  }
  function toggleTheme() {
    if (document.documentElement.getAttribute("data-theme") === "light") {
      document.documentElement.removeAttribute("data-theme");
      try { localStorage.setItem(THEME_KEY, "dark"); } catch (e) {}
      showToast("Obsidian & Gold Dark Mode");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      try { localStorage.setItem(THEME_KEY, "light"); } catch (e) {}
      showToast("Warm Paper Light Mode");
    }
    syncThemeUI();
    const activeIcon = document.documentElement.getAttribute("data-theme") === "light" ? themeIconSun : themeIconMoon;
    if (activeIcon) {
      activeIcon.classList.remove("mnu-theme-spin");
      requestAnimationFrame(() => activeIcon.classList.add("mnu-theme-spin"));
    }
  }
  syncThemeUI();
  themeToggleBtn?.addEventListener("click", toggleTheme);

  function encodeUtf8Base64(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (let i = 0; i < bytes.length; i += 0x8000) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    }
    return btoa(bin);
  }
  function decodeUtf8Base64(b64) {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  // Portable Cross-Device Sync Code Modal (Zero-Login Base64 UTF-8 Merge)
  const syncCodeModal = document.getElementById("syncCodeModal");
  const closeSyncCodeModal = () => { if (syncCodeModal && syncCodeModal.open) syncCodeModal.close(); };
  document.getElementById("closeSyncCodeBtn")?.addEventListener("click", closeSyncCodeModal);
  syncCodeModal?.addEventListener("click", (e) => { if (e.target === syncCodeModal) closeSyncCodeModal(); });
  document.getElementById("copySyncCodeBtn")?.addEventListener("click", async () => {
    try {
      const compact = {
        v: 18,
        p: {
          attempts: progress.attempts,
          history: (progress.history || []).slice(0, 30),
          mistakes: progress.mistakes,
          giveNameMastered: progress.giveNameMastered,
          sr: progress.sr
        },
        fx: window.MNU_FX && window.MNU_FX.exportFxProgress ? window.MNU_FX.exportFxProgress() : null
      };
      const jsonStr = JSON.stringify(compact);
      const b64 = encodeUtf8Base64(jsonStr);
      const code = `MNU-SYNC-${b64}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(code);
        showToast("Sync Code copied! Send it to your other device & paste.");
      } else {
        const inp = document.getElementById("pasteSyncCodeInput");
        if (inp) { inp.value = code; inp.select(); }
        showToast("Sync Code generated — copy from the box below.");
      }
    } catch (e) {
      showToast("Could not generate Sync Code on this browser.");
    }
  });
  document.getElementById("applySyncCodeBtn")?.addEventListener("click", () => {
    const inp = document.getElementById("pasteSyncCodeInput");
    const raw = (inp ? inp.value : "").trim();
    if (!raw.startsWith("MNU-SYNC-")) {
      showToast("Invalid Sync Code. It should start with MNU-SYNC-");
      return;
    }
    try {
      const jsonStr = decodeUtf8Base64(raw.slice(9));
      const parsed = JSON.parse(jsonStr);
      if (!parsed || !parsed.p || typeof parsed.p !== "object") throw new Error("Bad payload");
      const inc = sanitizeProgress(parsed.p);
      const mergedAttempts = { ...progress.attempts };
      for (const [k, v] of Object.entries(inc.attempts)) {
        const cur = mergedAttempts[k];
        if (!cur || (v.bestPct || 0) >= (cur.bestPct || 0)) mergedAttempts[k] = v;
      }
      const mergedMistakes = { ...progress.mistakes };
      for (const [subId, arr] of Object.entries(inc.mistakes)) {
        mergedMistakes[subId] = Array.from(new Set([...(mergedMistakes[subId] || []), ...arr]));
      }
      const seenH = new Set();
      const mergedHistory = [...progress.history, ...inc.history]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .filter((h) => {
          const sig = `${h.key}|${h.date}|${h.pct}`;
          if (seenH.has(sig)) return false;
          seenH.add(sig);
          return true;
        })
        .slice(0, 50);
      progress = sanitizeProgress({
        attempts: mergedAttempts,
        history: mergedHistory,
        mistakes: mergedMistakes,
        inProgress: progress.inProgress,
        completedSolutions: progress.completedSolutions,
        giveNameMastered: { ...inc.giveNameMastered, ...progress.giveNameMastered },
        sr: { ...inc.sr, ...progress.sr }
      });
      state.giveNameMastered = progress.giveNameMastered;
      saveProgress(progress);
      if (parsed.fx && window.MNU_FX && window.MNU_FX.importFxProgress) {
        window.MNU_FX.importFxProgress(parsed.fx, true);
      }
      closeSyncCodeModal();
      showToast("Device Sync Code merged successfully!");
      render();
    } catch (e) {
      showToast("Could not decode Sync Code — make sure you copied the full text.");
    }
  });

  // Unified Global Keyboard Shortcuts (Respects ALL open modals including PDF viewer!)
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchModal && searchModal.open) closeSearchModal();
      else openSearchModal();
      return;
    }

    const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
    const inEditable = tag === "input" || tag === "textarea" || tag === "select" || (e.target && e.target.isContentEditable);
    const anyDialogOpen = (!!document.querySelector("dialog[open]") || !!(window.__mnuIsPdfOpen && window.__mnuIsPdfOpen()));
    if (inEditable || anyDialogOpen) return;

    if (e.key === "/") {
      e.preventDefault();
      openSearchModal();
      return;
    }

    if (!e.metaKey && !e.ctrlKey && !e.altKey && (e.key === "t" || e.key === "T")) {
      e.preventDefault();
      toggleTheme();
      return;
    }

    // Pro Navigation Shortcuts on Home & Subject Views
    if (!e.metaKey && !e.ctrlKey && !e.altKey && (state.view === "home" || state.view === "subject" || state.view === "progress")) {
      const k = e.key.toLowerCase();
      if (k === "h" && state.view !== "home") {
        e.preventDefault();
        navigateWithGuard("home");
        return;
      }
      if (k === "p" && state.view !== "progress") {
        e.preventDefault();
        navigateWithGuard("progress");
        return;
      }
      if (state.view === "home" && /^[1-9]$/.test(e.key)) {
        const cards = Array.from(document.querySelectorAll(".subject-card[data-subject-id]"));
        const targetCard = cards[Number(e.key) - 1];
        if (targetCard) {
          e.preventDefault();
          openSubject(targetCard.getAttribute("data-subject-id"), targetCard);
          return;
        }
      }
      if (state.view === "subject" && k === "c" && window.MNU_FX) {
        const focusedLec = document.activeElement && document.activeElement.closest && document.activeElement.closest(".lec-card-item");
        const targetMedallion =
          (focusedLec && focusedLec.querySelector(".exam-medallion[data-hold-lec]")) ||
          document.querySelector(".lec-card-item:not(.hidden) .exam-medallion[data-hold-lec]:not(.is-completed)") ||
          document.querySelector(".lec-card-item:not(.hidden) .exam-medallion[data-hold-lec]");
        if (targetMedallion) {
          e.preventDefault();
          const lecId = targetMedallion.getAttribute("data-hold-lec");
          const isNowDone = window.MNU_FX.toggleLectureManualDone(lecId);
          if (navigator.vibrate) try { navigator.vibrate(15); } catch (err) {}
          showToast(isNowDone ? "Lecture marked completed ✓" : "Lecture completion removed");
          isInstantBack = true;
          try { render(); } finally { isInstantBack = false; }
          return;
        }
      }
    }

    if (state.view === "exam-setup" && e.key === "Enter") {
      e.preventDefault();
      document.getElementById("launchConfiguredExamBtn")?.click();
      return;
    }

    if (state.view === "quiz" && state.quiz && !state.quiz.finished) {
      const qz = state.quiz;
      if (e.key === "ArrowRight" && qz.currentIndex < qz.questions.length - 1) {
        qz._glideDir = "next";
        qz.currentIndex += 1;
        saveActiveQuizState();
        render();
      } else if (e.key === "ArrowLeft" && qz.currentIndex > 0) {
        qz._glideDir = "prev";
        qz.currentIndex -= 1;
        saveActiveQuizState();
        render();
      } else if (e.key === "Enter" && qz.mode === "practice" && qz.answers[qz.currentIndex] !== undefined) {
        if (qz.currentIndex < qz.questions.length - 1) {
          e.preventDefault();
          qz._glideDir = "next";
          qz.currentIndex += 1;
          saveActiveQuizState();
          render();
        }
      } else if (e.key === "f" || e.key === "F") {
        qz.flagged[qz.currentIndex] = !qz.flagged[qz.currentIndex];
        saveActiveQuizState();
        render();
      } else if (e.key === "g" || e.key === "G") {
        state.showNavGrid = !state.showNavGrid;
        render();
      } else if (["1", "2", "3", "4", "5"].includes(e.key)) {
        selectQuizAnswer(Number(e.key) - 1);
      } else if (["a", "b", "c", "d", "A", "B", "C", "D"].includes(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        selectQuizAnswer(e.key.toUpperCase().charCodeAt(0) - 65);
      }
    }
  });

  // Note: Quiz touch swipe is handled by MNU_FX.attachQuizSwipe (single unified Tinder-tilt handler — zero double-skip!)

  window.addEventListener("error", () => { try { saveActiveQuizState(); } catch (e) {} });
  window.addEventListener("unhandledrejection", () => { try { saveActiveQuizState(); } catch (e) {} });
  window.addEventListener("beforeunload", () => { try { saveActiveQuizState(); } catch (e) {} });

  let pdfStudioLoadPromise = null;
  function ensurePdfStudioLoaded() {
    if (window.MNUPdfStudio) return Promise.resolve(window.MNUPdfStudio);
    if (pdfStudioLoadPromise) return pdfStudioLoadPromise;
    pdfStudioLoadPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = vUrl("./js/pdf-reader.js");
      s.async = true;
      s.onload = () => resolve(window.MNUPdfStudio);
      s.onerror = () => { pdfStudioLoadPromise = null; reject(new Error("PDF Studio load failed")); };
      document.head.appendChild(s);
    });
    return pdfStudioLoadPromise;
  }

  // Predictive prefetch on hover/pointerdown/touchstart (0ms perceived navigation!)
  (() => {
    const root = document.getElementById("appRoot");
    if (!root) return;
    const prefetch = (e) => {
      const t = e.target;
      if (!t || !t.closest) return;
      const card = t.closest(".subject-card[data-subject-id]");
      if (card) {
        const sub = SUBJECTS.find((s) => s.id === card.getAttribute("data-subject-id"));
        if (sub && sub.dataFile && !sub.loaded) ensureSubjectLoaded(sub).catch(() => {});
        return;
      }
      if (t.closest(".view-pdf-btn, .download-pdf-btn")) {
        ensurePdfStudioLoaded().then((studio) => {
          if (studio && typeof studio.warm === "function") studio.warm();
        }).catch(() => {});
      }
    };
    root.addEventListener("pointerenter", prefetch, true);
    root.addEventListener("pointerdown", prefetch, { passive: true, capture: true });
    root.addEventListener("touchstart", prefetch, { passive: true, capture: true });
  })();

  /* ==========================================================================
     12. Service Worker, Safe Auto-Update, Install PWA & In-App Browser Banner
     ========================================================================== */
  (() => {
    let swReg = null;
    let notifiedBuild = null;
    let reloadingForSw = false;

    const isBusyStudying = () => {
      const pdfOpen = !!(window.__mnuIsPdfOpen && window.__mnuIsPdfOpen());
      const modalOpen = !!document.querySelector("dialog[open]");
      return pdfOpen || modalOpen || state.view === "study" || (state.view === "quiz" && state.quiz && !state.quiz.finished);
    };

    async function purgeShellCachesOnly() {
      try {
        if ("caches" in window) {
          const keys = await caches.keys();
          await Promise.all(keys.filter((k) => !k.startsWith("mnu-pdfs-")).map((k) => caches.delete(k)));
        }
      } catch (e) {}
    }

    async function applyUpdateNow(buildId) {
      if (reloadingForSw) return;
      reloadingForSw = true;
      try {
        if (buildId) sessionStorage.setItem("mnu_auto_reloaded_build", buildId);
        sessionStorage.setItem("mnu_skip_intro_once", "1");
      } catch (e) {}
      try {
        if (swReg && swReg.waiting) swReg.waiting.postMessage({ type: "SKIP_WAITING" });
        else if (navigator.serviceWorker && navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({ type: "PURGE_SHELL_CACHE" });
        }
      } catch (e) {}
      await purgeShellCachesOnly();
      if (swReg && typeof swReg.update === "function") {
        try { await swReg.update(); } catch (e) {}
      }
      setTimeout(() => window.location.reload(), 140);
    }

    function notifyUpdateAvailable(buildId) {
      if (notifiedBuild === buildId) return;
      notifiedBuild = buildId;
      pendingPlatformUpdate = true;

      if (state.view === "quiz" && state.quiz && !state.quiz.finished) {
        saveActiveQuizState();
        showToast("New update ready — will prompt once you finish this exam.");
        return;
      }

      // First-open seamless mobile auto-update (safe: never loops, never interrupts studying)
      let alreadyTried = false;
      try { alreadyTried = sessionStorage.getItem("mnu_auto_reloaded_build") === buildId; } catch (e) {}

      if (!alreadyTried && !isBusyStudying()) {
        if (swReg && typeof swReg.update === "function") swReg.update().catch(() => {});
        showToast("Updating to latest version…", { duration: 2400 });
        setTimeout(() => {
          if (!reloadingForSw && !isBusyStudying()) {
            applyUpdateNow(buildId);
          }
        }, 1600);
        return;
      }

      showToast("New platform version available!", {
        actionLabel: "Refresh",
        duration: 12000,
        onAction: () => { applyUpdateNow(buildId); }
      });
    }

    async function checkForUpdates() {
      if (window.location.protocol === "file:" || !navigator.onLine) return;
      if (swReg && typeof swReg.update === "function") swReg.update().catch(() => {});
      try {
        const res = await fetch(`./version.json?t=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const remoteVersion = data && (data.version || data.build);
        const remoteBuild = data && (data.build || data.version);
        const matchesCurrent =
          remoteVersion === APP_BUILD_ID ||
          remoteBuild === APP_BUILD_ID ||
          remoteBuild === `v${ASSET_VER}` ||
          (data && String(data.assetVer || "") === ASSET_VER);
        if (remoteVersion && !matchesCurrent) {
          notifyUpdateAvailable(remoteVersion);
        }
      } catch (e) {}
    }

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js", { updateViaCache: "none" })
          .then((reg) => {
            swReg = reg;
            reg.update().catch(() => {});
            if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
            reg.addEventListener("updatefound", () => {
              const installing = reg.installing;
              if (!installing) return;
              installing.addEventListener("statechange", () => {
                if (installing.state === "installed" && navigator.serviceWorker.controller) {
                  installing.postMessage({ type: "SKIP_WAITING" });
                }
              });
            });
          })
          .catch(() => {});

        // Automatic post-boot check (zero FCP/LCP cost; catches new deploys on first open!)
        setTimeout(checkForUpdates, 1200);
      });

      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (reloadingForSw) return;
        if (isBusyStudying()) {
          pendingPlatformUpdate = true;
          return;
        }
        reloadingForSw = true;
        try { sessionStorage.setItem("mnu_skip_intro_once", "1"); } catch (e) {}
        window.location.reload();
      });

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") checkForUpdates();
      });
      window.addEventListener("pageshow", (e) => {
        if (e && e.persisted) checkForUpdates();
      });
      window.addEventListener("online", checkForUpdates);
    } else if (window.location.protocol !== "file:") {
      window.addEventListener("load", () => setTimeout(checkForUpdates, 1200));
    }

    // PWA Install & Social In-App Browser Banner
    let deferredPrompt = window.__mnuInstallPrompt || null;
    const installBtn = document.getElementById("installAppBtn");
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    const ua = navigator.userAgent || "";
    const ref = (document.referrer || "").toLowerCase();
    const isIOS = /iPad|iPhone|iPod/.test(ua) && !window.MSStream;
    const isAndroid = /Android/i.test(ua);
    const isTelegram = /Telegram/i.test(ua) || ref.includes("t.me") || ref.includes("telegram") || typeof window.TelegramWebviewProxy !== "undefined" || typeof window.TelegramWebview !== "undefined";
    const isWhatsApp = /WhatsApp/i.test(ua) || ref.includes("whatsapp") || ref.includes("wl.co");
    const isSocialWebView = /FBAN|FBAV|FB_IAB|Instagram|Messenger|Snapchat|BytedanceWebview|musical_ly|Line\/|MicroMessenger|Twitter|; wv\)/i.test(ua);
    const inApp = isTelegram || isWhatsApp || isSocialWebView;
    const inAppName = isTelegram ? "Telegram" : isWhatsApp ? "WhatsApp" : "an in-app browser";

    const markInstallReady = (ready) => {
      if (!installBtn) return;
      if (ready) installBtn.setAttribute("data-install-ready", "1");
      else installBtn.removeAttribute("data-install-ready");
    };

    const openInExternalChrome = () => {
      const cleanUrl = window.location.origin + "/";
      const stripped = cleanUrl.replace(/^https?:\/\//, "");
      const scheme = window.location.protocol === "http:" ? "http" : "https";
      window.location.href = `intent://${stripped}#Intent;scheme=${scheme};package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(cleanUrl)};end`;
    };

    const copyPlatformLink = () => {
      const cleanUrl = window.location.origin + "/";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(cleanUrl).then(() => showToast("Link copied! Paste in Chrome or Safari to install.")).catch(() => showToast(cleanUrl));
      } else {
        showToast(cleanUrl);
      }
    };

    if (inApp && !isStandalone) {
      try {
        if (sessionStorage.getItem("mnu_inapp_banner_closed") !== "1") {
          const wrap = document.getElementById("topHeaderWrap");
          const banner = document.createElement("div");
          banner.id = "inAppBrowserBanner";
          banner.setAttribute("role", "region");
          banner.setAttribute("aria-label", "Open in external browser to install");
          banner.innerHTML = `
            <div class="flex min-w-0 flex-1 items-center gap-2.5">
              <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/15 text-amber-300">
                <svg class="h-[17px] w-[17px] shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg>
              </span>
              <div class="min-w-0">
                <div class="text-xs font-bold text-white">Opened inside ${escapeHtml(inAppName)}</div>
                <div class="text-[11px] text-slate-300">${isAndroid ? "Open in Chrome to install the app & save progress safely." : "Open in Safari (bottom-right compass icon) or copy link to install."}</div>
              </div>
            </div>
            <div class="flex shrink-0 items-center gap-1.5">
              ${isAndroid ? '<button id="inAppOpenChromeBtn" type="button" class="gold-btn rounded-xl px-3 py-1.5 text-[11px] font-bold">Open in Chrome</button>' : ""}
              <button id="inAppCopyLinkBtn" type="button" class="rounded-xl border border-white/15 bg-white/[0.08] px-2.5 py-1.5 text-[11px] font-bold text-slate-100 hover:bg-white/15">Copy Link</button>
              <button id="inAppDismissBtn" type="button" aria-label="Dismiss" class="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-xs text-slate-300 hover:bg-white/15"><svg class="h-3.5 w-3.5 uim-ic-x" viewBox="0 0 256 256" fill="none" aria-hidden="true"><path fill="currentColor" d="M208.49 191.51a12 12 0 0 1-17 17L128 145l-63.51 63.49a12 12 0 0 1-17-17L111 128L47.51 64.49a12 12 0 0 1 17-17L128 111l63.51-63.52a12 12 0 0 1 17 17L145 128Z"/></svg></button>
            </div>
          `;
          if (wrap && wrap.parentNode) {
            wrap.parentNode.insertBefore(banner, wrap.nextSibling);
            banner.style.marginTop = "10px";
            banner.style.marginLeft = "12px";
            banner.style.marginRight = "12px";
          }
          banner.querySelector("#inAppOpenChromeBtn")?.addEventListener("click", openInExternalChrome);
          banner.querySelector("#inAppCopyLinkBtn")?.addEventListener("click", copyPlatformLink);
          banner.querySelector("#inAppDismissBtn")?.addEventListener("click", () => {
            try { sessionStorage.setItem("mnu_inapp_banner_closed", "1"); } catch (e) {}
            banner.remove();
          });
        }
      } catch (e) {}
    }

    if (installBtn && !isStandalone) {
      installBtn.classList.remove("hidden");
      installBtn.classList.add("inline-flex");
      if (deferredPrompt) markInstallReady(true);
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredPrompt = e;
      window.__mnuInstallPrompt = e;
      if (installBtn && !isStandalone) {
        installBtn.classList.remove("hidden");
        installBtn.classList.add("inline-flex");
        markInstallReady(true);
      }
    });

    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      window.__mnuInstallPrompt = null;
      markInstallReady(false);
      if (installBtn) {
        installBtn.classList.add("hidden");
        installBtn.classList.remove("inline-flex");
      }
      showToast("App installed! Opens directly from your Home Screen.");
    });

    installBtn?.addEventListener("click", async () => {
      const prompt = deferredPrompt || window.__mnuInstallPrompt;
      if (prompt) {
        try {
          await prompt.prompt();
          const choice = await prompt.userChoice;
          deferredPrompt = null;
          window.__mnuInstallPrompt = null;
          markInstallReady(false);
          if (choice && choice.outcome === "accepted") {
            installBtn.classList.add("hidden");
            installBtn.classList.remove("inline-flex");
            showToast("Installing MNU Platform…");
          }
          return;
        } catch (err) {}
      }
      if (inApp) {
        const actions = [];
        if (isAndroid) actions.push({ label: "Open in Chrome", primary: true, onClick: openInExternalChrome });
        actions.push({ label: "Copy Link", primary: !isAndroid, onClick: copyPlatformLink });
        actions.push({ label: "Close", primary: false });
        openModal(
          `Cannot Install Inside ${inAppName}`,
          isAndroid
            ? `You opened this platform inside ${inAppName}, which blocks direct app installation. Tap “Open in Chrome” below (or tap ⋮ at the top right → Open in Chrome), then tap Install.`
            : `You opened this platform inside ${inAppName}. Tap the Safari/compass icon at the bottom right (or tap “Copy Link” and paste it in Safari), then tap Share (↑) → Add to Home Screen.`,
          actions
        );
      } else if (isIOS) {
        openModal(
          "Install MNU Platform on iPhone / iPad",
          "1) Tap the Share button (↑) at the bottom of Safari.\n2) Scroll down and tap “Add to Home Screen”.\n3) Tap “Add” — the app will launch fullscreen & work offline.",
          [{ label: "Got it", primary: true }]
        );
      } else {
        openModal(
          "Install MNU Platform",
          "Tap the browser menu (⋮) → “Install app” / “Add to Home screen” (or click the Install icon in the PC address bar). If already installed on this device, open MNU Pharmacy directly from your Home Screen or Apps menu.",
          [{ label: "Got it", primary: true }]
        );
      }
    });
  })();

  /* ==========================================================================
     13. Pull-to-Refresh (Touch) & Idle Data Prefetch
     ========================================================================== */
  (() => {
    const el = document.createElement("div");
    el.id = "ptrIndicator";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<svg id="ptrIcon" class="ptr-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><polyline points="21 3 21 9 15 9"/></svg><span id="ptrText" class="ptr-text">Pull to refresh</span>';
    document.body.appendChild(el);
    const icon = el.querySelector("#ptrIcon");
    const txt = el.querySelector("#ptrText");
    let sy = 0, sx = 0, tracking = false, armed = false, loading = false, pull = 0;

    const reset = () => {
      tracking = false;
      armed = false;
      pull = 0;
      el.classList.remove("ptr-active", "ptr-armed", "ptr-loading");
      el.style.transform = "translate3d(-50%, -72px, 0) scale(0.9)";
      el.style.opacity = "0";
      icon.style.transform = "rotate(0deg)";
    };

    // Always clear stuck PTR indicator on iOS bfcache / tab resume
    window.addEventListener("pageshow", () => { loading = false; reset(); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden && !tracking) { loading = false; reset(); } });

    document.addEventListener("touchstart", (e) => {
      if (!loading && state.view !== "quiz" && e.touches && e.touches.length === 1 && window.scrollY <= 1 && !(!!document.querySelector("dialog[open]") || !!(window.__mnuIsPdfOpen && window.__mnuIsPdfOpen()))) {
        const tx = e.touches[0].clientX;
        // Leave 32px left/right edge zone free for native Android/iOS swipe-back gestures!
        if (tx <= 32 || tx >= (window.innerWidth || 400) - 32) return;
        sy = e.touches[0].clientY;
        sx = tx;
        tracking = true;
        armed = false;
        pull = 0;
      }
    }, { passive: true });

    document.addEventListener("touchmove", (e) => {
      if (!tracking || loading || state.view === "quiz" || !e.touches || e.touches.length !== 1) return;
      if (window.scrollY > 1) { reset(); return; }
      const dy = e.touches[0].clientY - sy;
      const dx = Math.abs(e.touches[0].clientX - sx);
      if (dy <= 24 || dx > 0.8 * dy) { if (pull > 0) reset(); return; }
      pull = Math.min(104, 0.44 * (dy - 20));
      const ratio = Math.min(1, pull / 76);
      el.classList.add("ptr-active");
      el.style.opacity = String(Math.min(1, 1.15 * ratio));
      el.style.transform = `translate3d(-50%, ${Math.round(pull - 56)}px, 0) scale(${(0.92 + 0.08 * ratio).toFixed(3)})`;
      icon.style.transform = `rotate(${Math.round(270 * ratio)}deg)`;
      const nextArmed = pull >= 76;
      if (nextArmed !== armed) {
        armed = nextArmed;
        el.classList.toggle("ptr-armed", armed);
        txt.textContent = armed ? "Release to refresh" : "Pull to refresh";
        if (armed && navigator.vibrate) try { navigator.vibrate(10); } catch (err) {}
      }
    }, { passive: true });

    document.addEventListener("touchend", () => {
      if (!tracking || loading) return;
      if (armed) {
        loading = true;
        tracking = false;
        el.classList.add("ptr-loading");
        el.style.opacity = "1";
        el.style.transform = "translate3d(-50%, 16px, 0) scale(1)";
        txt.textContent = "Refreshing…";
        try { saveActiveQuizState(); } catch (e) {}
        let reloaded = false;
        const reload = () => {
          if (reloaded) return;
          reloaded = true;
          loading = false;
          reset();
          window.location.reload();
        };
        // Safety cap so Refreshing... can NEVER get stuck on iOS/slow networks
        setTimeout(reload, 1200);
        const purgeShell = ("caches" in window)
          ? caches.keys().then((ks) => Promise.all(ks.filter((k) => !k.startsWith("mnu-pdfs-")).map((k) => caches.delete(k)))).catch(() => {})
          : Promise.resolve();
        if ("serviceWorker" in navigator) {
          Promise.allSettled([
            purgeShell,
            navigator.serviceWorker.getRegistration().then((r) => (r ? r.update().catch(() => {}) : null))
          ]).finally(() => setTimeout(reload, 160));
        } else {
          purgeShell.finally(() => setTimeout(reload, 160));
        }
      } else {
        reset();
      }
    }, { passive: true });
    document.addEventListener("touchcancel", reset, { passive: true });

    // Instant Idle Pre-Hydration: loads primary upcoming subject silently in idle (NEVER downloads 1.7MB PDF.js on Home!)
    const idlePrefetch = () => {
      try {
        if (!location.protocol.startsWith("http") || (navigator.connection && navigator.connection.saveData)) return;
        const primarySub = SUBJECTS.find((s) => s.id === "clinical-pharmacy-practice" && s.dataFile && !s.loaded);
        if (primarySub) ensureSubjectLoaded(primarySub).catch(() => {});
      } catch (e) {}
    };
    if ("requestIdleCallback" in window) requestIdleCallback(idlePrefetch, { timeout: 1200 });
    else setTimeout(idlePrefetch, 450);
  })();

  /* ==========================================================================
     14. Pro PDF Studio v3 Bridge + 120fps Staggered Scroll Reveal + Tilt + History Stack
     ========================================================================== */
  (() => {
    const appRootEl = document.getElementById("appRoot");
    const prefetchedPdfs = new Set();
    const prefetchSubjectFirstPdf = () => {
      try {
        if (state.view !== "subject") return;
        if (navigator.connection && (navigator.connection.saveData || navigator.connection.effectiveType === "slow-2g" || navigator.connection.effectiveType === "2g")) return;
        const btn = document.querySelector(".view-pdf-btn[data-pdf-url]");
        const u = btn && btn.getAttribute("data-pdf-url");
        if (u && !prefetchedPdfs.has(u)) {
          prefetchedPdfs.add(u);
          ensurePdfStudioLoaded().then((studio) => {
            if (studio && typeof studio.warm === "function") studio.warm();
          }).catch(() => {});
          fetch(u, { priority: "low" }).catch(() => {});
        }
      } catch (e) {}
    };

    // Subtle Scroll-Linked Floating Header Elevation (Zero-cost rAF passive scroll)
    let hdrScrollRaf = 0;
    window.addEventListener("scroll", () => {
      if (hdrScrollRaf) return;
      hdrScrollRaf = requestAnimationFrame(() => {
        hdrScrollRaf = 0;
        document.documentElement.classList.toggle("is-scrolled", window.scrollY > 18);
      });
    }, { passive: true });

    // Single Unified 3D Perspective Tilt + Specular Sheen (Desktop fine pointer only; cached card rect = 0 layout reads per frame!)
    const finePtr = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (finePtr && !reducedMotion) {
      let activeCard = null;
      let activeRect = null;
      let rafId = 0;
      let lx = 0, ly = 0;
      const sel = ".bento-featured,.bento-compact,.sheen-card,.surface-interactive";
      window.addEventListener("scroll", () => { activeRect = null; }, { passive: true });
      document.addEventListener("pointermove", (ev) => {
        const card = ev.target && ev.target.closest ? ev.target.closest(sel) : null;
        if (activeCard && activeCard !== card) {
          activeCard.classList.remove("tilt-active");
          activeCard.style.removeProperty("--rx");
          activeCard.style.removeProperty("--ry");
          activeRect = null;
        }
        if (!card) { activeCard = null; activeRect = null; return; }
        if (card !== activeCard) {
          activeCard = card;
          activeRect = null;
        }
        lx = ev.clientX;
        ly = ev.clientY;
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            if (!activeCard || !activeCard.isConnected) return;
            if (!activeRect) activeRect = activeCard.getBoundingClientRect();
            const r = activeRect;
            if (r.width > 40 && r.height > 40) {
              const px = Math.max(0, Math.min(1, (lx - r.left) / r.width));
              const py = Math.max(0, Math.min(1, (ly - r.top) / r.height));
              activeCard.style.setProperty("--mx", Math.round(px * 100) + "%");
              activeCard.style.setProperty("--my", Math.round(py * 100) + "%");
              if (activeCard.matches(".bento-featured,.bento-compact,.surface-interactive")) {
                activeCard.style.setProperty("--ry", ((px - 0.5) * 4.5).toFixed(2) + "deg");
                activeCard.style.setProperty("--rx", ((0.5 - py) * 4.5).toFixed(2) + "deg");
                activeCard.classList.add("tilt-active");
              }
            }
          });
        }
      }, { passive: true });
      document.addEventListener("pointerleave", () => {
        if (activeCard) {
          activeCard.classList.remove("tilt-active");
          activeCard.style.removeProperty("--rx");
          activeCard.style.removeProperty("--ry");
          activeCard = null;
          activeRect = null;
        }
      }, { passive: true });
    }

    // 120fps Staggered Reveal Engine (Excludes content-visibility:auto long lists to guarantee ZERO mobile scroll stalls!)
    let srObserver = null;
    const SR_SELECTOR = [
      "section.sheen-card",
      ".bento-featured",
      ".bento-compact",
      ".subject-card",
      ".exam-setup-card",
      ".emerald-rim",
      ".rose-rim"
    ].join(",");

    const scrollPositions = new Map();
    const scrollKeyForCurrent = () => {
      if (state.view === "subject" && state.selectedSubjectId) return `subject:${state.selectedSubjectId}`;
      return state.view || "home";
    };

    function attachScrollReveals() {
      if (!appRootEl || reducedMotion || !("IntersectionObserver" in window)) return;
      if (state.view === "quiz" || isInstantBack) return; // Keep active exam room & Back navigation 0ms instant!

      if (srObserver) { srObserver.disconnect(); srObserver = null; }
      srObserver = new IntersectionObserver((entries) => {
        let batchIdx = 0;
        for (const en of entries) {
          if (!en.isIntersecting) continue;
          const el = en.target;
          const delay = Math.min(batchIdx * 28, 110);
          batchIdx += 1;
          el.style.setProperty("--sr-delay", `${delay}ms`);
          el.classList.add("sr-in");
          srObserver.unobserve(el);
        }
      }, { rootMargin: "0px 0px -16px 0px", threshold: 0.01 });

      const seen = new Set();
      const rawNodes = appRootEl.querySelectorAll(SR_SELECTOR);
      const eligible = [];
      rawNodes.forEach((el) => {
        if (seen.has(el) || el.closest("dialog")) return;
        let parent = el.parentElement;
        while (parent && parent !== appRootEl) {
          if (seen.has(parent)) return;
          parent = parent.parentElement;
        }
        seen.add(el);
        eligible.push(el);
      });

      // ZERO synchronous getBoundingClientRect() — 0ms forced reflow & zero overlap with mnuArrive (top 5 landmarks)!
      const instantCount = isFirstBootRender ? 4 : 5;
      for (let i = instantCount; i < eligible.length; i++) {
        const el = eligible[i];
        el.classList.add("sr-item");
        srObserver.observe(el);
      }

      // Safety net (never reads layout): ensure nothing ever remains hidden if IO is paused
      if (eligible.length > instantCount) {
        setTimeout(() => {
          for (let i = instantCount; i < eligible.length; i++) {
            const el = eligible[i];
            if (el.isConnected && !el.classList.contains("sr-in")) el.classList.add("sr-in");
          }
        }, 700);
      }
    }

    // Zero-Reload, Zero-Delay Root History & Native Mobile Swipe-Back Engine + Background Inert Lock
    const isOverlayOpen = () => (!!document.querySelector("dialog[open]") || !!(window.__mnuIsPdfOpen && window.__mnuIsPdfOpen()));
    const canGoBack = () => isOverlayOpen() || !!(state && state.view && state.view !== "home");
    const syncBackgroundInert = () => {
      const locked = isOverlayOpen();
      const targets = [
        document.getElementById("topHeaderWrap"),
        appRootEl,
        document.querySelector("footer"),
        document.getElementById("mobileBottomNav")
      ];
      for (let i = 0; i < targets.length; i++) {
        const node = targets[i];
        if (node && "inert" in node && node.inert !== locked) node.inert = locked;
      }
    };
    const syncHomeViewFlag = () => {
      document.documentElement.classList.toggle("is-home-view", !!(state && state.view === "home" && !isOverlayOpen()));
      syncBackgroundInert();
    };

    // Disable pointless horizontal edge swipe-back gesture when on the Home page (keeps edge clicks, vertical scroll & PTR 100% intact)
    (() => {
      let edgeTrack = false;
      let ex = 0, ey = 0;
      document.addEventListener("touchstart", (e) => {
        edgeTrack = false;
        if (!document.documentElement.classList.contains("is-home-view") && !(window.__mnuIsPdfOpen && window.__mnuIsPdfOpen())) return;
        if (!e.touches || e.touches.length !== 1) return;
        if (e.target && e.target.closest && e.target.closest(".overflow-x-auto,input,textarea,select")) return;
        const tx = e.touches[0].clientX;
        const vw = window.innerWidth || 400;
        if (tx <= 36 || tx >= vw - 36) {
          edgeTrack = true;
          ex = tx;
          ey = e.touches[0].clientY;
        }
      }, { passive: true });
      document.addEventListener("touchmove", (e) => {
        if (!edgeTrack || !e.touches || e.touches.length !== 1) return;
        const dx = Math.abs(e.touches[0].clientX - ex);
        const dy = Math.abs(e.touches[0].clientY - ey);
        if (dy > 10 && dy >= dx) { edgeTrack = false; return; }
        if (dx > 6 && dx > dy && e.cancelable) e.preventDefault();
      }, { passive: false });
      const clearEdge = () => { edgeTrack = false; };
      document.addEventListener("touchend", clearEdge, { passive: true });
      document.addEventListener("touchcancel", clearEdge, { passive: true });
    })();
    const viewRank = (key) => {
      if (!key || key === "home") return 0;
      if (key.endsWith(":modal")) return 4;
      if (key === "subject" || key === "progress") return 1;
      if (key === "study" || key === "exam-setup" || key === "quiz" || key === "givename") return 2;
      if (key === "results") return 3;
      return 1;
    };
    const getCurrentKey = () => {
      const modalOpen = isOverlayOpen();
      return (state ? state.view : "home") + (modalOpen ? ":modal" : "");
    };
    const buildHashForState = () => {
      if (window.__mnuIsPdfOpen && window.__mnuIsPdfOpen()) return `#${state.view}-pdf`;
      if (document.querySelector("dialog[open]")) return `#${state.view}-modal`;
      if (state.view === "progress") return "#progress";
      if (state.view === "subject" && state.selectedSubjectId) return `#subject/${state.selectedSubjectId}`;
      if (state.view === "study" && state.selectedSubjectId && state.selectedLectureId) return `#study/${state.selectedSubjectId}/${state.selectedLectureId}`;
      if (state.view === "givename" && state.selectedSubjectId) return `#givename/${state.selectedSubjectId}`;
      if (state.view === "exam-setup") return "#exam-setup";
      if (state.view === "quiz") return "#quiz";
      if (state.view === "results") return "#results";
      return "#home";
    };

    let handlingPop = false;
    let suppressNextPop = 0;
    let historyDepth = 0;
    let overlayHistoryPushed = false;
    let lastViewKey = "home";

    const popBrowserEntrySilently = () => {
      if (location.protocol === "file:" || historyDepth <= 0) return;
      historyDepth -= 1;
      suppressNextPop += 1;
      try { history.back(); } catch (e) { suppressNextPop = Math.max(0, suppressNextPop - 1); }
    };

    const performBackImmediate = (fromPopstate = false) => {
      // 1) Instant 0ms overlay close (ZERO underlying page re-render!)
      if (window.__mnuIsPdfOpen && window.__mnuIsPdfOpen()) {
        // Smart layered back: close color popover or Slides/Search drawer first WITHOUT kicking student out of PDF!
        if (window.__mnuPdfHandleBack && window.__mnuPdfHandleBack()) {
          if (fromPopstate && location.protocol !== "file:") {
            historyDepth += 1;
            overlayHistoryPushed = true;
            try { history.pushState({ mnuDepth: historyDepth, mnuKey: getCurrentKey() }, "", buildHashForState()); } catch (e) {}
          }
          syncHomeViewFlag();
          return true;
        }
        if (window.__mnuClosePdf) window.__mnuClosePdf(true);
        lastViewKey = getCurrentKey();
        syncHomeViewFlag();
        if (overlayHistoryPushed) {
          overlayHistoryPushed = false;
          if (!fromPopstate) popBrowserEntrySilently();
        }
        return true;
      }
      const openDlg = document.querySelector("dialog[open]");
      if (openDlg) {
        try { openDlg.close(); } catch (e) { openDlg.removeAttribute("open"); }
        lastViewKey = getCurrentKey();
        syncHomeViewFlag();
        if (overlayHistoryPushed) {
          overlayHistoryPushed = false;
          if (!fromPopstate) popBrowserEntrySilently();
        }
        return true;
      }
      if (!state || state.view === "home") return false;

      let deferredQuizSave = null;
      if (state.view === "quiz") {
        stopQuizTimer();
        // Defer JSON.stringify + localStorage write until AFTER instant back frame paints!
        const quizSnapshot = state.quiz;
        deferredQuizSave = () => {
          const cur = state.quiz;
          state.quiz = quizSnapshot;
          try { saveActiveQuizState(true); } catch (e) {}
          state.quiz = cur;
        };
        const retView = (state.quiz && state.quiz.returnView) || "subject";
        const retSub = state.quiz ? state.quiz.returnSubjectId : state.selectedSubjectId;
        state.quiz = null;
        state.view = retView === "subject" && !retSub ? "home" : retView;
        if (retSub) state.selectedSubjectId = retSub;
      } else if (state.view === "exam-setup") {
        const retView = (state.examSetup && state.examSetup.returnView) || "subject";
        const retSub = state.examSetup ? state.examSetup.returnSubjectId : state.selectedSubjectId;
        state.examSetup = null;
        state.view = retView === "subject" && !retSub ? "home" : retView;
        if (retSub) state.selectedSubjectId = retSub;
      } else if (state.view === "results") {
        const retView = (state.quiz && state.quiz.returnView) || "subject";
        const retSub = state.quiz ? state.quiz.returnSubjectId : state.selectedSubjectId;
        state.quiz = null;
        state.view = retView === "subject" && !retSub ? "home" : retView;
        if (retSub) state.selectedSubjectId = retSub;
      } else if (state.view === "study" || state.view === "givename") {
        state.view = state.selectedSubjectId ? "subject" : "home";
      } else {
        state.view = "home";
      }

      lastViewKey = state.view;
      syncHomeViewFlag();
      isInstantBack = true;
      handlingPop = true;
      try {
        render();
        const savedY = scrollPositions.get(scrollKeyForCurrent()) || 0;
        window.scrollTo(0, savedY);
      } finally {
        isInstantBack = false;
        handlingPop = false;
      }

      if (deferredQuizSave) setTimeout(deferredQuizSave, 0);

      if (!fromPopstate && location.protocol !== "file:") {
        if (historyDepth > 0) {
          popBrowserEntrySilently();
        } else {
          try { history.replaceState({ mnuDepth: 0, mnuKey: lastViewKey }, "", buildHashForState()); } catch (e) {}
        }
      }
      return true;
    };

    document.getElementById("headerBackBtn")?.addEventListener("click", () => {
      performBackImmediate(false);
    });

    const syncHistoryState = () => {
      syncHomeViewFlag();
      if (handlingPop || location.protocol === "file:") return;
      const curKey = getCurrentKey();
      const targetHash = buildHashForState();
      if (curKey === lastViewKey && location.hash === targetHash) return;

      const wasOverlay = lastViewKey.endsWith(":modal");
      const nowOverlay = curKey.endsWith(":modal");
      const prevRank = viewRank(lastViewKey);
      const nextRank = viewRank(curKey);

      if (nextRank > prevRank && !nowOverlay) {
        scrollPositions.set(lastViewKey === "subject" && state.selectedSubjectId ? `subject:${state.selectedSubjectId}` : lastViewKey, window.scrollY || 0);
      }

      lastViewKey = curKey;

      // Overlay closed via ✕ / backdrop / Esc: pop its pushed history entry cleanly so no ghost entry remains!
      if (wasOverlay && !nowOverlay) {
        if (overlayHistoryPushed) {
          overlayHistoryPushed = false;
          popBrowserEntrySilently();
        }
        return;
      }

      // Returning directly to Home via logo/tab: unwind stacked entries so Home stays at history depth 0 (zero phantom back swipe!)
      if (curKey === "home" && historyDepth > 0) {
        const stepsBack = historyDepth;
        historyDepth = 0;
        overlayHistoryPushed = false;
        suppressNextPop += 1;
        try {
          history.go(-stepsBack);
        } catch (e) {
          suppressNextPop = Math.max(0, suppressNextPop - 1);
          try { history.replaceState({ mnuDepth: 0, mnuKey: "home" }, "", "#home"); } catch (err) {}
        }
        return;
      }

      if (nextRank > prevRank) {
        historyDepth += 1;
        if (nowOverlay) overlayHistoryPushed = true;
        try {
          history.pushState({ mnuDepth: historyDepth, mnuKey: curKey }, "", targetHash);
        } catch (e) {}
      } else {
        try { history.replaceState({ mnuDepth: historyDepth, mnuKey: curKey }, "", targetHash); } catch (e) {}
      }
    };

    function applyInitialHash() {
      const h = (location.hash || "").replace(/^#/, "");
      if (!h || h === "home") return false;
      if (h === "progress") {
        state.view = "progress";
        render();
        return true;
      }
      const parts = h.split("/");
      if (parts[0] === "subject" && parts[1]) {
        const sub = SUBJECTS.find((s) => s.id === parts[1] && getSubjectExamCount(s) > 0);
        if (sub) {
          openSubject(sub.id);
          return true;
        }
      } else if (parts[0] === "study" && parts[1] && parts[2]) {
        const sub = SUBJECTS.find((s) => s.id === parts[1] && getSubjectExamCount(s) > 0);
        if (sub) {
          state.selectedSubjectId = sub.id;
          state.selectedLectureId = parts[2];
          state.view = "subject";
          render();
          ensureSubjectLoaded(sub).then(() => {
            if (sub.lectures.some((l) => l.id === parts[2])) {
              state.view = "study";
              render();
            }
          }).catch(() => {});
          return true;
        }
      } else if (parts[0] === "givename" && parts[1]) {
        const sub = SUBJECTS.find((s) => s.id === parts[1] && getSubjectExamCount(s) > 0);
        if (sub) {
          state.selectedSubjectId = sub.id;
          state.view = "subject";
          render();
          ensureSubjectLoaded(sub).then(() => {
            if (getGiveNameBank(sub)) {
              state.view = "givename";
              render();
            }
          }).catch(() => {});
          return true;
        }
      }
      return false;
    }

    let heroMorphObserver = null;
    const syncHeaderScrollMorph = () => {
      if (heroMorphObserver) { heroMorphObserver.disconnect(); heroMorphObserver = null; }
      const calm = document.documentElement.classList.contains("perf-lite") || reducedMotion;
      const heroEl = state.view === "home" ? document.getElementById("homeHeroMasthead") : null;
      if (!heroEl || calm || !("IntersectionObserver" in window)) {
        document.documentElement.classList.remove("header-crest-compact");
        return;
      }
      if (isFirstBootRender) document.documentElement.classList.add("header-crest-compact");
      heroMorphObserver = new IntersectionObserver((entries) => {
        const en = entries[0];
        if (!en) return;
        document.documentElement.classList.toggle("header-crest-compact", en.isIntersecting && state.view === "home");
      }, { threshold: 0.2 });
      heroMorphObserver.observe(heroEl);
    };

    window.__mnuOnViewRendered = () => {
      if (!isInstantBack) attachScrollReveals();
      syncHistoryState();
      syncHeaderScrollMorph();
      if (window.MNU_FX) {
        if (!isFirstBootRender && !isInstantBack && state.view !== "quiz" && window.MNU_FX.mnuArrive) {
          window.MNU_FX.mnuArrive(appRootEl, 32);
        }
        if (window.MNU_FX && window.MNU_FX.init3DTilt) window.MNU_FX.init3DTilt();
        const scheduleLens = () => {
          if (window.MNU_FX) window.MNU_FX.attachOpticalGlassLens();
        };
        if (isFirstBootRender || isInstantBack) {
          if ("requestIdleCallback" in window) requestIdleCallback(scheduleLens, { timeout: 600 });
          else setTimeout(scheduleLens, 120);
        } else {
          scheduleLens();
        }
        if (state.view === "subject") {
          window.MNU_FX.attachLectureHoldHandlers((lecId, isDone) => {
            showToast(isDone ? "Lecture marked completed ✓" : "Lecture completion removed");
            isInstantBack = true;
            try { render(); } finally { isInstantBack = false; }
          });
        } else if (state.view === "quiz" && state.quiz) {
          const qz = state.quiz;
          const total = qz.questions.length;
          const nQ = qz.currentIndex < total - 1 ? qz.questions[qz.currentIndex + 1] : null;
          const pQ = qz.currentIndex > 0 ? qz.questions[qz.currentIndex - 1] : null;
          const peekMeta = {
            next: nQ ? { badge: `Q${qz.currentIndex + 2} / ${total}`, topic: nQ.topic || "General", stem: nQ.q || "" } : null,
            prev: pQ ? { badge: `Q${qz.currentIndex} / ${total}`, topic: pQ.topic || "General", stem: pQ.q || "" } : null
          };
          window.MNU_FX.attachQuizSwipe(
            () => {
              if (state.quiz && state.quiz.currentIndex < state.quiz.questions.length - 1) {
                state.quiz._glideDir = "next";
                state.quiz.currentIndex += 1;
                saveActiveQuizState();
                render();
                window.scrollTo(0, 0);
              }
            },
            () => {
              if (state.quiz && state.quiz.currentIndex > 0) {
                state.quiz._glideDir = "prev";
                state.quiz.currentIndex -= 1;
                saveActiveQuizState();
                render();
                window.scrollTo(0, 0);
              }
            },
            peekMeta
          );
        }
      }
      if (state.view === "subject" && !isInstantBack) {
        if ("requestIdleCallback" in window) requestIdleCallback(prefetchSubjectFirstPdf, { timeout: 2200 });
        else setTimeout(prefetchSubjectFirstPdf, 600);
      }
    };

    // Initial Render + Deep-Link Hydration
    if (!applyInitialHash()) render();
    lastViewKey = getCurrentKey();
    historyDepth = 0;
    syncHomeViewFlag();

    // Smoothly dissolve silky animated MNU Crest Intro ONLY after non-blocking styles.css is ready (Zero FOUC + Zero Black Screen!)
    const launchIntro = document.getElementById("mnuLaunchIntro");
    if (launchIntro) {
      if (document.documentElement.classList.contains("no-launch-intro")) {
        launchIntro.remove();
      } else {
        const startDismiss = () => {
          const elapsed = performance.now ? performance.now() : 600;
          const holdMs = Math.max(110, Math.min(540, 620 - elapsed));
          setTimeout(() => {
            launchIntro.classList.add("is-exiting");
            if (appRootEl && !reducedMotion) {
              appRootEl.classList.add("mnu-post-intro-reveal");
              setTimeout(() => appRootEl.classList.remove("mnu-post-intro-reveal"), 400);
            }
            setTimeout(() => { launchIntro.remove(); }, 360);
          }, holdMs);
        };
        if (typeof window.__mnuWaitCss === "function") window.__mnuWaitCss(startDismiss);
        else startDismiss();
      }
    }

    [searchModal, appModal, notifModal, syncCodeModal].forEach((dlg) => {
      if (dlg) new MutationObserver(syncHistoryState).observe(dlg, { attributes: true, attributeFilter: ["open"] });
    });

    if (location.protocol !== "file:") {
      try {
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        history.replaceState({ mnuDepth: 0, mnuKey: lastViewKey }, "", buildHashForState());
      } catch (e) {}

      window.addEventListener("popstate", (ev) => {
        if (suppressNextPop > 0) {
          suppressNextPop -= 1;
          if (state.view === "home" && !isOverlayOpen() && location.hash !== "#home") {
            try { history.replaceState({ mnuDepth: 0, mnuKey: "home" }, "", "#home"); } catch (e) {}
          }
          syncHomeViewFlag();
          return;
        }
        const stDepth = ev && ev.state && typeof ev.state.mnuDepth === "number" ? ev.state.mnuDepth : Math.max(0, historyDepth - 1);
        historyDepth = stDepth;
        if (canGoBack()) {
          performBackImmediate(true);
        } else {
          lastViewKey = "home";
          overlayHistoryPushed = false;
          syncHomeViewFlag();
        }
      });
    }
    window.__mnuPerformBack = () => performBackImmediate(false);
    window.__mnuPdfBridge = {
      showToast,
      printPdfFile: printLecturePdfFile,
      getPrefs: () => prefs,
      savePrefs,
      normalizeSearchText,
      appendHighlightedText,
      buildNormalizedMap,
      onToggle: () => syncHistoryState()
    };
  })();

  // Silent Immediate Background PDF Pre-Cache into persistent mnu-pdfs-v5 (compressed 14.5 MB total, 2-way parallel)
  let _silentPdfCacheStarted = false;
  function startSilentPdfPrecache() {
    if (_silentPdfCacheStarted || typeof caches === "undefined" || !location.protocol.startsWith("http")) return;
    const conn = navigator.connection;
    if (conn && (conn.saveData || conn.effectiveType === "slow-2g")) return;
    _silentPdfCacheStarted = true;
    const queue = [
      "./pdfs/pharmacology-3/lec-02-thyroid.pdf",
      "./pdfs/pharmacology-3/lec-05-protein-synthesis-aminoglycosides-macrolides.pdf",
      "./pdfs/pharmacology-3/lec-08-cancer-chemotherapy.pdf",
      "./pdfs/pharmacology-3/lec-03-chemotherapy-principles-penicillins.pdf",
      "./pdfs/pharmacology-3/lec-07-antitb-antifungals.pdf",
      "./pdfs/pharmacology-3/lec-04-cephalosporins-beta-lactams-polymyxins.pdf",
      "./pdfs/pharmacology-3/lec-06-tetracyclines-quinolones-antifolates-uti.pdf",
      "./pdfs/pharmacology-3/dr-marwa-revision.pdf",
      "./pdfs/pharmacology-3/dr-marwa-doctor-bank.pdf",
      "./pdfs/pharmacology-3/dr-merihan-doctor-bank.pdf",
      "./pdfs/pharmacology-3/lec-01-insulin-antidiabetic.pdf"
    ];
    const run = async () => {
      try {
        const cache = await caches.open("mnu-pdfs-v5");
        let cursor = 0;
        const worker = async () => {
          while (cursor < queue.length) {
            const rel = queue[cursor++];
            while (document.documentElement.classList.contains("pdf-studio-open")) {
              await new Promise((r) => setTimeout(r, 1500));
            }
            const abs = new URL(rel, document.baseURI).href;
            const exists = await cache.match(abs);
            if (exists) continue;
            try {
              const res = await fetch(abs, { priority: "low" });
              if (res && res.status === 200) await cache.put(abs, res);
            } catch (e) {}
          }
        };
        await Promise.all([worker(), worker()]);
      } catch (e) {}
    };
    setTimeout(() => {
      if (typeof requestIdleCallback === "function") requestIdleCallback(() => run(), { timeout: 1200 });
      else run();
    }, 600);
  }
  startSilentPdfPrecache();

})();

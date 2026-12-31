/* ============================================================================
   MNU || 2nd Wave 2023 || Pharmacy Exam Platform — Core Engine (v19.6)
   Mansoura National University • Faculty of Pharmacy (Level 4)
   ============================================================================ */
(() => {
  "use strict";

  const APP_RELEASE = null;
  const APP_BUILD_ID = "2026-12-31-v19.20";
  const ASSET_VER = "142";
  const SUBJECT_ACCENTS = {
    "clinical-pharmacy-practice": "#d4af37",
    "medical-microbiology": "#3b82f6",
    "pharmacology-3": "#8b5cf6",
    "medicinal-chemistry-1": "#d97706",
    "phytotherapy": "#65a30d",
    "food-analysis": "#0284c7",
    "advanced-drug-delivery": "#6366f1"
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

  /* Bespoke Duotone-Stroke UI Icon System (Crisp 24x24 Lucide/SF-Symbols craft · Zero AI raster art) */
  const UI_ICONS = {
      "clinical-pharmacy-practice": "<path fill=\"currentColor\" d=\"M19 13C20.6569 13 22 14.3431 22 16C22 17.6569 20.6569 19 19 19C17.3431 19 16 17.6569 16 16C16 14.3431 17.3431 13 19 13Z\"/><path fill=\"currentColor\" d=\"M12 1.25C12.4142 1.25 12.75 1.58579 12.75 2V2.25098C12.8612 2.25266 12.9564 2.25682 13.0449 2.26465C14.8549 2.42486 16.2901 3.85988 16.4502 5.66992C16.4648 5.83529 16.4639 6.02272 16.4639 6.29785V7.52148C16.4636 11.6437 13.1223 14.9854 9 14.9854C4.71982 14.9853 1.25003 11.5155 1.25 7.23535V6.29785C1.24997 6.02269 1.25004 5.83531 1.26465 5.66992C1.42472 3.85978 2.85978 2.42472 4.66992 2.26465C4.82554 2.2509 5.00063 2.25002 5.25 2.25V2C5.25 1.58579 5.58579 1.25 6 1.25C6.41422 1.25 6.75 1.58579 6.75 2V4C6.75 4.41421 6.41422 4.75 6 4.75C5.58579 4.75 5.25 4.41421 5.25 4V3.75C4.9866 3.75018 4.88387 3.75153 4.80176 3.75879C3.71572 3.85486 2.85485 4.71571 2.75879 5.80176C2.75078 5.89235 2.75 6.00803 2.75 6.33691V7.23535C2.75003 10.6871 5.54825 13.4853 9 13.4854C12.2938 13.4854 14.9636 10.8153 14.9639 7.52148V6.33691C14.9639 6.00803 14.9631 5.89235 14.9551 5.80176C14.859 4.71571 13.9982 3.85483 12.9121 3.75879C12.8699 3.75507 12.8222 3.75318 12.75 3.75195V4C12.75 4.41421 12.4142 4.75 12 4.75C11.5858 4.75 11.25 4.41421 11.25 4V2C11.25 1.58579 11.5858 1.25 12 1.25Z\"/><path fill=\"currentColor\" d=\"M8.25 14.9495V17.0001C8.25 20.1757 10.8244 22.7501 14 22.7501H14.8824C16.6952 22.7501 18.2756 21.7587 19.1126 20.292C19.3594 19.8595 19.4822 19.3963 19.542 18.9512C19.3662 18.9833 19.1851 19 19 19C18.6649 19 18.3426 18.9451 18.0417 18.8437C17.9986 19.1108 17.926 19.3448 17.8098 19.5486C17.2289 20.5666 16.135 21.2501 14.8824 21.2501H14C11.6528 21.2501 9.75 19.3473 9.75 17.0001V14.9481C9.50334 14.9727 9.25314 14.9853 9.00001 14.9853C8.74699 14.9853 8.4968 14.9732 8.25 14.9495Z\" opacity=\".5\"/>",
      "medical-microbiology": "<g fill=\"currentColor\" opacity=\".5\"><path d=\"M20 16.9999C21.1046 16.9999 22 16.0672 22 14.9166C22 14.1967 21.217 13.2358 20.6309 12.6174C20.2839 12.2512 19.7161 12.2512 19.3691 12.6174C18.783 13.2358 18 14.1967 18 14.9166C18 16.0672 18.8954 16.9999 20 16.9999Z\"/><path d=\"M16.278 10.5675L17.7828 7.97012L9.37268 3.14331L2.65093 14.7456C1.31093 17.0585 2.10615 20.016 4.42709 21.3514C6.74803 22.6868 9.7158 21.8943 11.0558 19.5814L12.1751 17.6494L16.278 10.5675Z\"/></g><path fill=\"currentColor\" d=\"M9.28808 15.1231C9.49465 14.764 9.95347 14.6411 10.3125 14.8477L12.9258 16.3506L12.9268 16.3516L12.1748 17.6494L9.56445 16.1475C9.20547 15.9409 9.08152 15.4821 9.28808 15.1231Z\"/><path fill=\"currentColor\" d=\"M9.33593 11.3819C9.5425 11.0228 10.0013 10.8989 10.3603 11.1055L14.5625 13.5244L14.5644 13.5254L13.8125 14.8233L9.6123 12.4063C9.25327 12.1997 9.12936 11.7409 9.33593 11.3819Z\"/><path fill=\"currentColor\" d=\"M12.6943 9.37112C12.9008 9.0122 13.3588 8.88845 13.7178 9.09475L16.2764 10.5664L15.5264 11.8653L12.9697 10.3946C12.6111 10.1879 12.488 9.72995 12.6943 9.37112Z\"/><path fill=\"currentColor\" d=\"M8.2666 1.61819C8.47744 1.26178 8.93744 1.14377 9.29394 1.35451L10.126 1.84572L19.373 7.15334C19.7321 7.35956 19.8555 7.81762 19.6494 8.17678C19.4432 8.53603 18.9852 8.66031 18.626 8.45412L9.37206 3.14358L9.36621 3.13967L8.53027 2.64553C8.17394 2.43466 8.05587 1.97465 8.2666 1.61819Z\"/>",
      "pharmacology-3": "<path fill=\"currentColor\" d=\"M3.99057 13.6019C1.33648 10.9478 1.33648 6.64466 3.99057 3.99057C6.64466 1.33648 10.9478 1.33648 13.6019 3.99057L20.0094 10.3981C22.6635 13.0522 22.6635 17.3553 20.0094 20.0094C17.3553 22.6635 13.0522 22.6635 10.3981 20.0094L3.99057 13.6019Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M7.80716 17.4187L6.55371 16.1652L7.04923 16.0698C7.04892 16.0698 7.0493 16.0698 7.05022 16.0696L7.06408 16.0666C7.07846 16.0634 7.10306 16.0577 7.13728 16.0491C7.20572 16.0318 7.31261 16.0027 7.45319 15.9578C7.73439 15.868 8.15013 15.7152 8.66265 15.4683C9.68683 14.9747 11.1003 14.1036 12.6016 12.6023C14.1029 11.101 14.9741 9.68743 15.4678 8.66312C15.7148 8.15053 15.8677 7.73471 15.9575 7.45346C16.0024 7.31285 16.0316 7.20594 16.0488 7.13747C16.0575 7.10325 16.0631 7.07864 16.0663 7.06426L16.0693 7.05042C16.0695 7.04951 16.0696 7.04909 16.0695 7.0494L16.165 6.55389L17.4184 7.80727C17.4085 7.83993 17.3978 7.87414 17.3864 7.90986C17.2769 8.25256 17.0988 8.73396 16.819 9.31437C16.2591 10.476 15.2936 12.0316 13.6623 13.663C12.0309 15.2943 10.4754 16.2598 9.31384 16.8195C8.73348 17.0992 8.25214 17.2773 7.90946 17.3867C7.87385 17.3981 7.83974 17.4087 7.80716 17.4187Z\"/>",
      "medicinal-chemistry-1": "<path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M9.79986 4.80005V7.20015C9.79986 9.00005 8.39986 10.4 6.79986 12.8L4.39986 16.4C2.79986 18.8 4.19986 22 7.19986 22H16.7999C19.7999 22 21.1999 18.8 19.5999 16.4L17.1999 12.8C15.5999 10.4 14.1999 9.00005 14.1999 7.20015V4.80005H9.79986Z\" clip-rule=\"evenodd\" opacity=\".5\"/><path fill=\"currentColor\" fill-rule=\"evenodd\" d=\"M5.71098 14.4326C8.88042 14.2051 10.4495 14.3408 11.6543 14.8418L12.3457 15.1582C13.6382 15.6957 15.3499 15.8127 19.0069 15.5117L19.5997 16.4004C21.1995 18.8004 19.7998 22 16.7998 22H7.20024C4.20046 22 2.79993 18.8003 4.39946 16.4004L5.71098 14.4326ZM10.1993 17.6504C9.73008 17.6506 9.34968 18.0308 9.34965 18.5C9.34965 18.9693 9.73006 19.3494 10.1993 19.3496C10.6687 19.3496 11.0498 18.9694 11.0498 18.5C11.0498 18.0306 10.6686 17.6504 10.1993 17.6504Z\" clip-rule=\"evenodd\"/><path fill=\"currentColor\" d=\"M14.3995 2C15.0591 2 15.3887 2.00029 15.5938 2.20508C15.7988 2.41018 15.7989 2.74039 15.7989 3.40039C15.7989 4.06013 15.7988 4.38967 15.5938 4.59473C15.3887 4.79961 15.0592 4.7998 14.3995 4.7998H9.59965C8.93965 4.7998 8.60944 4.79973 8.40434 4.59473C8.19948 4.38966 8.19926 4.06003 8.19926 3.40039C8.19926 2.74039 8.19934 2.41018 8.40434 2.20508C8.60944 2.00008 8.93965 2 9.59965 2H14.3995Z\"/>",
      "phytotherapy": "<path fill=\"currentColor\" d=\"M12 2C12.4992 2 12.9986 2.10821 13.4629 2.3252C14.5712 2.84325 15.5689 3.62056 16.4316 4.56836C17.3062 5.52916 18.0422 6.66557 18.6143 7.88574C19.1839 9.10061 19.5906 10.399 19.8105 11.6895C19.935 12.4197 20 13.1474 20 13.8564C20 18.3539 16.4183 22 12 22V2Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M16.4316 4.56836C17.3062 5.52916 18.0422 6.66557 18.6143 7.88574C19.1839 9.10061 19.5906 10.399 19.8105 11.6895C19.935 12.4197 20 13.1474 20 13.8564C20 18.3539 16.4183 22 12 22V9L16.4316 4.56836Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M18.6143 7.88574C19.1839 9.10061 19.5906 10.399 19.8105 11.6895C19.935 12.4197 20 13.1474 20 13.8564C20 18.3539 16.4183 22 12 22V14.5L18.6143 7.88574Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M19.8105 11.6895C19.935 12.4197 20 13.1474 20 13.8564C20 18.3539 16.4183 22 12 22V19.5L19.8105 11.6895Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M12 22C7.58172 22 4 18.3539 4 13.8564C4.0001 9.39433 6.55344 4.18719 10.5371 2.3252C11.0014 2.10821 11.5008 2 12 2V22Z\"/>",
      "food-analysis": "<g fill=\"currentColor\" opacity=\".5\"><path d=\"M20 16.9999C21.1046 16.9999 22 16.0672 22 14.9166C22 14.1967 21.217 13.2358 20.6309 12.6174C20.2839 12.2512 19.7161 12.2512 19.3691 12.6174C18.783 13.2358 18 14.1967 18 14.9166C18 16.0672 18.8954 16.9999 20 16.9999Z\"/><path d=\"M16.278 10.5675L17.7828 7.97012L9.37268 3.14331L2.65093 14.7456C1.31093 17.0585 2.10615 20.016 4.42709 21.3514C6.74803 22.6868 9.7158 21.8943 11.0558 19.5814L12.1751 17.6494L16.278 10.5675Z\"/></g><path fill=\"currentColor\" d=\"M9.28808 15.1231C9.49465 14.764 9.95347 14.6411 10.3125 14.8477L12.9258 16.3506L12.9268 16.3516L12.1748 17.6494L9.56445 16.1475C9.20547 15.9409 9.08152 15.4821 9.28808 15.1231Z\"/><path fill=\"currentColor\" d=\"M9.33593 11.3819C9.5425 11.0228 10.0013 10.8989 10.3603 11.1055L14.5625 13.5244L14.5644 13.5254L13.8125 14.8233L9.6123 12.4063C9.25327 12.1997 9.12936 11.7409 9.33593 11.3819Z\"/><path fill=\"currentColor\" d=\"M12.6943 9.37112C12.9008 9.0122 13.3588 8.88845 13.7178 9.09475L16.2764 10.5664L15.5264 11.8653L12.9697 10.3946C12.6111 10.1879 12.488 9.72995 12.6943 9.37112Z\"/><path fill=\"currentColor\" d=\"M8.2666 1.61819C8.47744 1.26178 8.93744 1.14377 9.29394 1.35451L10.126 1.84572L19.373 7.15334C19.7321 7.35956 19.8555 7.81762 19.6494 8.17678C19.4432 8.53603 18.9852 8.66031 18.626 8.45412L9.37206 3.14358L9.36621 3.13967L8.53027 2.64553C8.17394 2.43466 8.05587 1.97465 8.2666 1.61819Z\"/>",
      "advanced-drug-delivery": "<path fill=\"currentColor\" d=\"M7.52918 7.52915C12.4678 2.59052 18.4729 0.588206 20.9423 3.05747C23.4116 5.5268 21.4092 11.5329 16.4706 16.4715C11.532 21.4099 5.52675 23.4115 3.0575 20.9422C0.588288 18.4729 2.59058 12.4678 7.52918 7.52915Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M3.05756 3.05755C5.52689 0.588221 11.532 2.59056 16.4706 7.52923C21.4093 12.4679 23.4116 18.473 20.9423 20.9423C18.473 23.4116 12.4679 21.4093 7.52924 16.4706C2.59059 11.532 0.588233 5.52688 3.05756 3.05755Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M12 9.5C13.3807 9.5 14.5 10.6193 14.5 12C14.5 13.3807 13.3807 14.5 12 14.5C10.6193 14.5 9.5 13.3807 9.5 12C9.5 10.6193 10.6193 9.5 12 9.5Z\"/>",
      "schedule": "<path fill=\"currentColor\" d=\"M2 11.75C2 7.97876 2 6.09315 3.17157 4.92157C4.34315 3.75 6.22876 3.75 10 3.75H14C17.7712 3.75 19.6569 3.75 20.8284 4.92157C22 6.09315 22 7.97876 22 11.75V13.75C22 17.5212 22 19.4069 20.8284 20.5784C19.6569 21.75 17.7712 21.75 14 21.75H10C6.22876 21.75 4.34315 21.75 3.17157 20.5784C2 19.4069 2 17.5212 2 13.75V11.75Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M7 16.0234C7.41421 16.0234 7.75 16.3592 7.75 16.7734C7.75 17.1877 7.41421 17.5234 7 17.5234C6.58579 17.5234 6.25 17.1877 6.25 16.7734C6.25 16.3592 6.58579 16.0234 7 16.0234Z\"/><path fill=\"currentColor\" d=\"M12 16.0234C12.4142 16.0234 12.75 16.3592 12.75 16.7734C12.75 17.1877 12.4142 17.5234 12 17.5234C11.5858 17.5234 11.25 17.1877 11.25 16.7734C11.25 16.3592 11.5858 16.0234 12 16.0234Z\"/><path fill=\"currentColor\" d=\"M17 16.0234C17.4142 16.0234 17.75 16.3592 17.75 16.7734C17.75 17.1877 17.4142 17.5234 17 17.5234C16.5858 17.5234 16.25 17.1877 16.25 16.7734C16.25 16.3592 16.5858 16.0234 17 16.0234Z\"/><path fill=\"currentColor\" d=\"M7 12C7.41421 12 7.75 12.3358 7.75 12.75C7.75 13.1642 7.41421 13.5 7 13.5C6.58579 13.5 6.25 13.1642 6.25 12.75C6.25 12.3358 6.58579 12 7 12Z\"/><path fill=\"currentColor\" d=\"M12 12C12.4142 12 12.75 12.3358 12.75 12.75C12.75 13.1642 12.4142 13.5 12 13.5C11.5858 13.5 11.25 13.1642 11.25 12.75C11.25 12.3358 11.5858 12 12 12Z\"/><path fill=\"currentColor\" d=\"M17 12C17.4142 12 17.75 12.3358 17.75 12.75C17.75 13.1642 17.4142 13.5 17 13.5C16.5858 13.5 16.25 13.1642 16.25 12.75C16.25 12.3358 16.5858 12 17 12Z\"/><path fill=\"currentColor\" d=\"M17 2.25C17.4142 2.25 17.75 2.58579 17.75 3V3.83008C19.1894 3.94533 20.1349 4.22766 20.8291 4.92188C21.637 5.73003 21.8871 6.87801 21.9648 8.75H2.03516C2.11291 6.87777 2.36378 5.73004 3.17188 4.92188C3.86603 4.22772 4.81081 3.94535 6.25 3.83008V3C6.25 2.58579 6.58579 2.25 7 2.25C7.41421 2.25 7.75 2.58579 7.75 3V3.76465C8.41527 3.75174 9.16095 3.75 10 3.75H14C14.839 3.75 15.5848 3.75175 16.25 3.76465V3C16.25 2.58579 16.5858 2.25 17 2.25Z\"/>",
      "finalExam": "<path fill=\"currentColor\" d=\"M14.2172 3.49965C12.7962 2.83345 11.2037 2.83345 9.78272 3.49965L3.0916 6.63659C2.0156 7.14105 1.73507 8.56352 2.25 9.54666L2.25 14.5C2.25 14.9142 2.58579 15.25 3 15.25C3.41421 15.25 3.75 14.9142 3.75 14.5V10.672L9.78281 13.5003C11.2038 14.1665 12.7963 14.1665 14.2173 13.5003L20.9084 10.3634C22.3639 9.68105 22.3639 7.31899 20.9084 6.63664L14.2172 3.49965Z\"/><path fill=\"currentColor\" d=\"M5 11.2581L9.78281 13.5003C11.2038 14.1665 12.7963 14.1665 14.2173 13.5003L19 11.2581V16.6252C19 17.6333 18.4965 18.577 17.6147 19.0654C16.1463 19.8786 13.796 20.9998 12 20.9998C10.204 20.9998 7.8537 19.8786 6.38533 19.0654C5.5035 18.577 5 17.6333 5 16.6252V11.2581Z\" opacity=\".5\"/>",
      "doctorBank": "<path fill=\"currentColor\" d=\"M21 15.9983V9.99826C21 7.16983 21 5.75562 20.1213 4.87694C19.3529 4.10856 18.175 4.01211 16 4H8C5.82497 4.01211 4.64706 4.10856 3.87868 4.87694C3 5.75562 3 7.16983 3 9.99826V15.9983C3 18.8267 3 20.2409 3.87868 21.1196C4.75736 21.9983 6.17157 21.9983 9 21.9983H15C17.8284 21.9983 19.2426 21.9983 20.1213 21.1196C21 20.2409 21 18.8267 21 15.9983Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M14.4883 10.4521C14.791 10.1696 15.2652 10.1857 15.5479 10.4883C15.8304 10.791 15.8143 11.2652 15.5117 11.5479L11.2256 15.5479C10.9374 15.8168 10.4903 15.8168 10.2021 15.5479L8.48828 13.9482C8.18548 13.6656 8.16953 13.1915 8.45215 12.8887C8.73475 12.5859 9.2089 12.569 9.51172 12.8516L10.7139 13.9736L14.4883 10.4521Z\"/><path fill=\"currentColor\" d=\"M14.5 2C15.3284 2 16 2.67157 16 3.5V4.5C16 5.32843 15.3284 6 14.5 6H9.5C8.67157 6 8 5.32843 8 4.5V3.5C8 2.67157 8.67157 2 9.5 2H14.5Z\"/>",
      "mistakes": "<path fill=\"currentColor\" d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M12 18.25C12.4142 18.25 12.75 18.5858 12.75 19V21.9727C12.5024 21.991 12.2523 22 12 22C11.7477 22 11.4976 21.991 11.25 21.9727V19C11.25 18.5858 11.5858 18.25 12 18.25Z\"/><path fill=\"currentColor\" d=\"M12 9.25C12.4142 9.25 12.75 9.58579 12.75 10V11.25H14C14.4142 11.25 14.75 11.5858 14.75 12C14.75 12.4142 14.4142 12.75 14 12.75H12.75V14C12.75 14.4142 12.4142 14.75 12 14.75C11.5858 14.75 11.25 14.4142 11.25 14V12.75H10C9.58579 12.75 9.25 12.4142 9.25 12C9.25 11.5858 9.58579 11.25 10 11.25H11.25V10C11.25 9.58579 11.5858 9.25 12 9.25Z\"/><path fill=\"currentColor\" d=\"M5 11.25C5.41421 11.25 5.75 11.5858 5.75 12C5.75 12.4142 5.41421 12.75 5 12.75H2.02734C2.00899 12.5024 2 12.2523 2 12C2 11.7477 2.00899 11.4976 2.02734 11.25H5Z\"/><path fill=\"currentColor\" d=\"M21.9727 11.25C21.991 11.4976 22 11.7477 22 12C22 12.2523 21.991 12.5024 21.9727 12.75H19C18.5858 12.75 18.25 12.4142 18.25 12C18.25 11.5858 18.5858 11.25 19 11.25H21.9727Z\"/><path fill=\"currentColor\" d=\"M12 2C12.2523 2 12.5024 2.00899 12.75 2.02734V5C12.75 5.41421 12.4142 5.75 12 5.75C11.5858 5.75 11.25 5.41421 11.25 5V2.02734C11.4976 2.00899 11.7477 2 12 2Z\"/>"
  };

  const UI_ICON_ACCENTS = {
    ...SUBJECT_ACCENTS,
    schedule: "#d4af37",
    finalExam: "#d4af37",
    doctorBank: "#10b981",
    mistakes: "#f43f5e"
  };

  const ART_ICONS = {
    "schedule": "./assets/icons/ui-schedule.webp",
    "advanced-drug-delivery": "./assets/icons/sub-drug-delivery.webp",
    "medicinal-chemistry-1": "./assets/icons/sub-med-chem.webp",
    "clinical-pharmacy-practice": "./assets/icons/sub-clinical.webp",
    "food-analysis": "./assets/icons/sub-food-analysis.webp",
    "medical-microbiology": "./assets/icons/sub-microbiology.webp",
    "phytotherapy": "./assets/icons/sub-phytotherapy.webp",
    "pharmacology-3": "./assets/icons/sub-pharmacology.webp"
  };

  function renderUiIconBadge(iconKey, size = "lg", accentOverride = null, extraCls = "") {
    const accent = accentOverride || UI_ICON_ACCENTS[iconKey] || "#d4af37";
    const artSrc = ART_ICONS[iconKey];
    if (artSrc) {
      return `<div class="ui-icon-badge is-art-icon ui-icon-${size}${extraCls ? ` ${extraCls}` : ""}" style="--icon-accent:${accent}" aria-hidden="true"><img src="${vUrl(artSrc)}" alt="" loading="eager" decoding="async" class="ui-art-icon-img" /></div>`;
    }
    const paths = UI_ICONS[iconKey] || UI_ICONS["clinical-pharmacy-practice"];
    return `<div class="ui-icon-badge ui-icon-${size}${extraCls ? ` ${extraCls}` : ""}" style="--icon-accent:${accent}" aria-hidden="true"><svg class="ui-icon-svg" viewBox="0 0 24 24" fill="none">${paths}</svg></div>`;
  }

  /* Crisp 14x14 Micro-UI Vector Icons (Replaces primitive Unicode arrows/checks/stars) */
  const IC = {
      "left": "<svg class=\"ui-micro-ic ui-ic-left\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M11.5956 8.30273L8.16485 11.6296C7.94505 11.8428 7.94505 12.1573 8.16485 12.3704L14.7953 18.8001C15.2091 19.2013 16 18.9581 16 18.4297V12.7071L11.5956 8.30273Z\"/><path fill=\"currentColor\" d=\"M16 11.2929L16 5.5703C16 5.04189 15.2091 4.79869 14.7953 5.1999L12.3136 7.60648L16 11.2929Z\" opacity=\".5\"/></svg>",
      "right": "<svg class=\"ui-micro-ic ui-ic-right\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M12.4044 8.30273L15.8351 11.6296C16.0549 11.8428 16.0549 12.1573 15.8351 12.3704L9.20467 18.8001C8.79094 19.2013 8 18.9581 8 18.4297V12.7071L12.4044 8.30273Z\"/><path fill=\"currentColor\" d=\"M8.00012 11.2929L8.00012 5.5703C8.00012 5.04189 8.79106 4.79869 9.20479 5.1999L11.6865 7.60648L8.00012 11.2929Z\" opacity=\".5\"/></svg>",
      "check": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M16.0303 8.96967C16.3232 9.26256 16.3232 9.73744 16.0303 10.0303L11.0303 15.0303C10.7374 15.3232 10.2626 15.3232 9.96967 15.0303L7.96967 13.0303C7.67678 12.7374 7.67678 12.2626 7.96967 11.9697C8.26256 11.6768 8.73744 11.6768 9.03033 11.9697L10.5 13.4393L12.7348 11.2045L14.9697 8.96967C15.2626 8.67678 15.7374 8.67678 16.0303 8.96967Z\"/></svg>",
      "x": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M8.96967 8.96967C9.26256 8.67678 9.73744 8.67678 10.0303 8.96967L12 10.9394L13.9697 8.96969C14.2626 8.6768 14.7374 8.6768 15.0303 8.96969C15.3232 9.26258 15.3232 9.73746 15.0303 10.0304L13.0607 12L15.0303 13.9696C15.3232 14.2625 15.3232 14.7374 15.0303 15.0303C14.7374 15.3232 14.2625 15.3232 13.9696 15.0303L12 13.0607L10.0304 15.0303C9.73746 15.3232 9.26258 15.3232 8.96969 15.0303C8.6768 14.7374 8.6768 14.2626 8.96969 13.9697L10.9394 12L8.96967 10.0303C8.67678 9.73744 8.67678 9.26256 8.96967 8.96967Z\"/></svg>",
      "starOn": "<svg class=\"ui-micro-ic\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M18.4834 16.7674C17.8471 16.9195 17.1829 17 16.5 17C11.8056 17 8 13.1944 8 8.50001C8 8.01653 8.04036 7.54249 8.11791 7.08105C8.08172 7.11586 8.04432 7.14792 8.00494 7.17781C7.72433 7.39083 7.37485 7.46991 6.67589 7.62806L6.03954 7.77204C3.57986 8.32856 2.35002 8.60682 2.05742 9.54774C1.76482 10.4887 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19042 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62117 22.3417 7.77267 21.8116 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0249 12 20.0249C12.3469 20.0249 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8116 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.4834 16.7674Z\"/><path fill=\"currentColor\" d=\"M9.15302 5.40838L8.82532 5.99623C8.46538 6.64194 8.28541 6.96479 8.0048 7.17781C8.04418 7.14791 8.08158 7.11586 8.11777 7.08105C8.04022 7.54249 7.99986 8.01653 7.99986 8.50001C7.99986 13.1944 11.8054 17 16.4999 17C17.1828 17 17.8469 16.9195 18.4833 16.7674L18.4649 16.5776C18.3928 15.8341 18.3568 15.4624 18.464 15.1177C18.5712 14.773 18.8094 14.4944 19.2859 13.9372L19.7198 13.4299C21.3966 11.4691 22.235 10.4886 21.9424 9.54773C21.6498 8.60682 20.42 8.32856 17.9603 7.77203L17.324 7.62805C16.625 7.4699 16.2755 7.39083 15.9949 7.17781C15.7143 6.96479 15.5343 6.64194 15.1744 5.99624L14.8467 5.40837C13.58 3.13612 12.9467 2 11.9999 2C11.053 2 10.4197 3.13613 9.15302 5.40838Z\" opacity=\".5\"/></svg>",
      "starOff": "<svg class=\"ui-micro-ic opacity-45\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M18.4834 16.7674C17.8471 16.9195 17.1829 17 16.5 17C11.8056 17 8 13.1944 8 8.50001C8 8.01653 8.04036 7.54249 8.11791 7.08105C8.08172 7.11586 8.04432 7.14792 8.00494 7.17781C7.72433 7.39083 7.37485 7.46991 6.67589 7.62806L6.03954 7.77204C3.57986 8.32856 2.35002 8.60682 2.05742 9.54774C1.76482 10.4887 2.60325 11.4691 4.2801 13.4299L4.71392 13.9372C5.19042 14.4944 5.42868 14.773 5.53586 15.1177C5.64305 15.4624 5.60703 15.8341 5.53498 16.5776L5.4694 17.2544C5.21588 19.8706 5.08912 21.1787 5.85515 21.7602C6.62117 22.3417 7.77267 21.8116 10.0757 20.7512L10.6715 20.4768C11.3259 20.1755 11.6531 20.0249 12 20.0249C12.3469 20.0249 12.6741 20.1755 13.3285 20.4768L13.9243 20.7512C16.2273 21.8116 17.3788 22.3417 18.1449 21.7602C18.9109 21.1787 18.7841 19.8706 18.5306 17.2544L18.4834 16.7674Z\"/><path fill=\"currentColor\" d=\"M9.15302 5.40838L8.82532 5.99623C8.46538 6.64194 8.28541 6.96479 8.0048 7.17781C8.04418 7.14791 8.08158 7.11586 8.11777 7.08105C8.04022 7.54249 7.99986 8.01653 7.99986 8.50001C7.99986 13.1944 11.8054 17 16.4999 17C17.1828 17 17.8469 16.9195 18.4833 16.7674L18.4649 16.5776C18.3928 15.8341 18.3568 15.4624 18.464 15.1177C18.5712 14.773 18.8094 14.4944 19.2859 13.9372L19.7198 13.4299C21.3966 11.4691 22.235 10.4886 21.9424 9.54773C21.6498 8.60682 20.42 8.32856 17.9603 7.77203L17.324 7.62805C16.625 7.4699 16.2755 7.39083 15.9949 7.17781C15.7143 6.96479 15.5343 6.64194 15.1744 5.99624L14.8467 5.40837C13.58 3.13612 12.9467 2 11.9999 2C11.053 2 10.4197 3.13613 9.15302 5.40838Z\" opacity=\".5\"/></svg>",
      "skip": "<svg class=\"ui-micro-ic opacity-60\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z\" opacity=\".5\"/><path fill=\"currentColor\" d=\"M12 18.25C12.4142 18.25 12.75 18.5858 12.75 19V21.9727C12.5024 21.991 12.2523 22 12 22C11.7477 22 11.4976 21.991 11.25 21.9727V19C11.25 18.5858 11.5858 18.25 12 18.25Z\"/><path fill=\"currentColor\" d=\"M12 9.25C12.4142 9.25 12.75 9.58579 12.75 10V11.25H14C14.4142 11.25 14.75 11.5858 14.75 12C14.75 12.4142 14.4142 12.75 14 12.75H12.75V14C12.75 14.4142 12.4142 14.75 12 14.75C11.5858 14.75 11.25 14.4142 11.25 14V12.75H10C9.58579 12.75 9.25 12.4142 9.25 12C9.25 11.5858 9.58579 11.25 10 11.25H11.25V10C11.25 9.58579 11.5858 9.25 12 9.25Z\"/><path fill=\"currentColor\" d=\"M5 11.25C5.41421 11.25 5.75 11.5858 5.75 12C5.75 12.4142 5.41421 12.75 5 12.75H2.02734C2.00899 12.5024 2 12.2523 2 12C2 11.7477 2.00899 11.4976 2.02734 11.25H5Z\"/><path fill=\"currentColor\" d=\"M21.9727 11.25C21.991 11.4976 22 11.7477 22 12C22 12.2523 21.991 12.5024 21.9727 12.75H19C18.5858 12.75 18.25 12.4142 18.25 12C18.25 11.5858 18.5858 11.25 19 11.25H21.9727Z\"/><path fill=\"currentColor\" d=\"M12 2C12.2523 2 12.5024 2.00899 12.75 2.02734V5C12.75 5.41421 12.4142 5.75 12 5.75C11.5858 5.75 11.25 5.41421 11.25 5V2.02734C11.4976 2.00899 11.7477 2 12 2Z\"/></svg>"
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
      questionCount: 640,
      lectureIds: [
        "phrm-lec-1", "phrm-lec-2", "phrm-lec-3", "phrm-lec-4",
        "phrm-lec-5", "phrm-lec-6", "phrm-lec-7", "phrm-lec-8"
      ],
      specialKeys: {
        "final-exam-pharmacology-3": { kind: "final", label: "Final Exam" },
        "doctor-bank-pharmacology-3": { kind: "doctor", label: "Doctor Bank" }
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
    if (sub.doctorBank) collect(sub.doctorBank.questions);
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
  function applyStudioIconsToSubject(sub) {
    if (sub.finalExam) sub.finalExam.icon = STUDIO_ASSETS.finalExam;
    if (sub.doctorBank) sub.doctorBank.icon = STUDIO_ASSETS.doctorBank;
  }

  function ensureSubjectLoaded(sub) {
    if (!sub || sub.loaded || !sub.dataFile) return Promise.resolve(sub);
    if (window.__MNU_SUBJECT_DATA[sub.id]) {
      const d = window.__MNU_SUBJECT_DATA[sub.id];
      sub.lectures = d.lectures || [];
      sub.doctorBank = d.doctorBank || null;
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
    if (sub.doctorBank && Array.isArray(sub.doctorBank.questions)) total += sub.doctorBank.questions.length;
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
        if (sub.doctorBank && sub.doctorBank.id === quizKey) {
          return { subjectId: sub.id, kind: "doctor", label: `${sub.name} — ${sub.doctorBank.title}` };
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
  let _examPrintToken = 0;
  let _examPrintStartedAt = 0;
  let _examPrintGuardsBound = false;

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

  function ensureExamPrintCleanupGuards() {
    if (_examPrintGuardsBound) return;
    _examPrintGuardsBound = true;
    // Android Chrome fires `afterprint` prematurely BEFORE the OS Print Spooler renders pages!
    // Never wipe #examPrintRoot on `afterprint` — only clean up after the user genuinely returns to the app.
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && document.body.classList.contains("printing-exam-pdf")) {
        const tok = _examPrintToken;
        setTimeout(() => {
          if (_examPrintToken === tok && document.visibilityState === "visible") clearExamPrintMode();
        }, 900);
      }
    });
    const onUserReturn = () => {
      if (document.body.classList.contains("printing-exam-pdf") && Date.now() - _examPrintStartedAt > 600) {
        clearExamPrintMode();
      }
    };
    window.addEventListener("pointerdown", onUserReturn, { passive: true, capture: true });
    window.addEventListener("keydown", onUserReturn, { passive: true, capture: true });
  }

  function printExamQuestionsAsPdf(subjectName, examTitle, examSubtitle, questions, userAnswers, extraQuestions, writtenItems, writtenSectionTitle) {
    const root = document.getElementById("examPrintRoot");
    if (!root || !Array.isArray(questions) || questions.length === 0) return;

    const renderQList = (list, ansMap, startOffset = 0) =>
      list
        .map((q, idx) => {
          const ua = ansMap && ansMap[idx] !== undefined ? ansMap[idx] : null;
          const optsHtml = (q.options || [])
            .map((opt, oi) => {
              const isCorr = oi === q.ans;
              const isWrong = ua !== null && ua === oi && !isCorr;
              const suffix = isCorr ? "  ✓" : isWrong ? "  ✕ (Your answer)" : "";
              const cls = isCorr ? "pdf-opt pdf-opt-correct" : isWrong ? "pdf-opt pdf-opt-wrong" : "pdf-opt";
              return `<div class="${cls}"><strong>${OPTION_LETTERS[oi] || oi + 1}.</strong> ${escapeHtml(opt)}${suffix}</div>`;
            })
            .join("");
          const expHtml = q.exp ? `<div class="pdf-exp"><strong>Explanation:</strong> ${escapeHtml(q.exp)}</div>` : "";
          return `
            <div class="pdf-q-card">
              <div class="pdf-q-stem">Q${startOffset + idx + 1}. ${escapeHtml(q.q)}</div>
              <div>${optsHtml}</div>
              ${expHtml}
            </div>
          `;
        })
        .join("");

    const mainHtml = renderQList(questions, userAnswers, 0);
    const extraHtml = Array.isArray(extraQuestions) && extraQuestions.length > 0
      ? `<div class="pdf-exam-header" style="margin-top:18px"><div class="pdf-exam-kicker">Additional High-Yield Coverage</div><div class="pdf-exam-title">Newly Added Extra Questions (+${extraQuestions.length})</div></div><div>${renderQList(extraQuestions, null, questions.length)}</div>`
      : "";
    const writtenHtml = Array.isArray(writtenItems) && writtenItems.length > 0
      ? `<div class="pdf-exam-header" style="margin-top:18px"><div class="pdf-exam-kicker">Official Written &amp; Short-Answer Bank</div><div class="pdf-exam-title">${escapeHtml(writtenSectionTitle || "Written & Complete Questions")} (${writtenItems.length})</div></div><div>${writtenItems.map((it, i) => `
          <div class="pdf-q-card">
            <div class="pdf-q-stem">${i + 1}. ${escapeHtml(it.q)}</div>
            <div class="pdf-opt pdf-opt-correct"><strong>Answer:</strong> ${escapeHtml(it.ans)}</div>
            ${it.note ? `<div class="pdf-exp"><strong>Note:</strong> ${escapeHtml(it.note)}</div>` : ""}
          </div>
        `).join("")}</div>`
      : "";

    const totalCount = questions.length + (Array.isArray(extraQuestions) ? extraQuestions.length : 0);
    const metaParts = [`${totalCount} MCQs`];
    if (Array.isArray(writtenItems) && writtenItems.length > 0) metaParts.push(`${writtenItems.length} ${writtenSectionTitle || "Written"}`);

    root.innerHTML = `
      <div class="pdf-exam-header">
        <div class="pdf-exam-kicker">MNU 2nd Wave 2023 • Faculty of Pharmacy (Level 4) • ${escapeHtml(subjectName)}</div>
        <div class="pdf-exam-title">${escapeHtml(examTitle)}</div>
        <div class="pdf-exam-sub">${escapeHtml(metaParts.join(" • "))}${examSubtitle ? ` — ${escapeHtml(examSubtitle)}` : ""}</div>
      </div>
      <div>${mainHtml}</div>
      ${extraHtml}
      ${writtenHtml}
    `;

    ensureExamPrintCleanupGuards();
    _examPrintToken += 1;
    _examPrintStartedAt = Date.now();
    root.classList.remove("hidden");
    root.removeAttribute("aria-hidden");
    document.documentElement.classList.add("printing-exam-pdf");
    document.body.classList.add("printing-exam-pdf");
    // Flush styles/layout synchronously before invoking native print (preserves mobile user gesture!)
    void root.offsetHeight;
    try {
      window.print();
    } catch (e) {
      clearExamPrintMode();
      showToast("Printing is not supported on this browser.");
    }
  }

  async function printLecturePdfFile(url, title) {
    if (!url) return;
    showToast("Preparing Lecture PDF for print…");
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const blob = await res.blob();
      const pdfBlob = new Blob([blob], { type: "application/pdf" });
      const fileName = url.split("/").pop().split("?")[0] || "lecture.pdf";
      const isMob = /iPad|iPhone|iPod|Android/i.test(navigator.userAgent);
      if (isMob && navigator.share && navigator.canShare) {
        try {
          const file = new File([pdfBlob], fileName, { type: "application/pdf" });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ files: [file], title: title || fileName });
            return;
          }
        } catch (e) {
          if (e && e.name === "AbortError") return;
        }
      }
      const objUrl = URL.createObjectURL(pdfBlob);
      if (isMob) {
        window.open(objUrl, "_blank", "noopener");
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
          class="group subject-card subject-accent-card ${isDone ? "surface-obsidian opacity-85 hover:opacity-100" : "bento-featured gold-rim surface-gold"} surface-interactive ${isFullWidth ? "lg:col-span-2" : ""} flex flex-col justify-between rounded-3xl p-5 sm:p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75"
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
            <div class="min-w-0 flex-1">
              <div class="flex items-center justify-between text-[11px]">
                <span class="font-medium text-slate-400">Progress (${doneCnt}/${cnt})</span>
                <span class="tabular-nums font-bold text-amber-300">${pct}%</span>
              </div>
              <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.10]">
                <div class="subject-accent-bar h-full rounded-full transition-[width] duration-300" style="width: ${pct}%"></div>
              </div>
            </div>
            <span class="${isDone ? "lec-glass-btn" : "lec-cta-gold"} shrink-0">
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
          <div id="homeHeroMasthead" class="sheen-card gold-rim surface-gold flex items-center rounded-3xl p-5 sm:p-7 lg:col-span-8">
            <div class="flex items-center gap-4 sm:gap-6">
              <div class="royal-crest-frame shrink-0">
                <div class="royal-crest-inner">
                  <img
                    decoding="async"
                    fetchpriority="high"
                    src="${MNU_LOGO_URI}"
                    alt="MNU 2nd Wave 2023 Crest"
                    width="92"
                    height="92"
                    class="h-[72px] w-[72px] rounded-full bg-[#050609] object-cover sm:h-[90px] sm:w-[90px]"
                  />
                </div>
              </div>
              <div class="min-w-0">
                <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/90 sm:text-[11px]">
                  Mansoura National University · PharmD Level 4
                </p>
                <h1 translate="no" class="mt-1.5 font-display text-xl font-bold tracking-[0.05em] text-white sm:text-3xl">
                  <span class="gold-gradient-text">MNU 2nd Wave 2023</span>
                </h1>
              </div>
            </div>
          </div>

          <div class="sheen-card group surface-obsidian flex flex-col justify-between rounded-3xl p-4 sm:p-5 lg:col-span-4">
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
                <span class="tabular-nums inline-flex items-center rounded-lg border ${nextExam.st.status === "today" || nextExam.st.status === "live" ? "border-rose-400/40 bg-rose-500/15 text-rose-200" : "border-amber-400/35 bg-amber-400/12 text-amber-200"} px-2.5 py-1 text-[11px] font-bold">
                  ${nextExam.st.label}
                </span>
              ` : `
                <span class="inline-flex items-center rounded-lg border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 text-[11px] font-bold text-amber-200">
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
                    <svg class="h-3.5 w-3.5 text-slate-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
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
    const totalPdfCount = pdfLecs.length + (sub.doctorBank && sub.doctorBank.pdfUrl ? 1 : 0);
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
        <section data-vt-subject-hero class="sheen-card gold-rim surface-gold subject-accent-card mt-3 rounded-3xl p-4 sm:p-6">
          <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-3.5 sm:gap-4">
                ${renderUiIconBadge(sub.icon, "lg", getSubjectAccent(sub.id))}
                <div class="min-w-0">
                  <p class="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-amber-300/90">Level 4 Pharmacy</p>
                  <h1 class="mt-0.5 text-xl font-extrabold tracking-tight text-white sm:text-3xl leading-tight">${escapeHtml(sub.name)}</h1>
                </div>
              </div>
              <p class="mt-3 max-w-2xl text-xs leading-relaxed text-slate-300 sm:text-sm">${escapeHtml(sub.description)}</p>
              <div class="tabular-nums mt-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                <span class="rounded-lg border border-amber-400/30 bg-amber-400/12 px-2.5 py-1 text-amber-200">${lecList.length} Lectures</span>
                <span class="rounded-lg border border-white/15 bg-white/[0.06] px-2.5 py-1 text-slate-200">${totalQ} MCQs</span>
                <span class="rounded-lg border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-1 text-emerald-300">
                  ${doneLecs.length}/${lecList.length} Done${avgBest !== null ? ` • Avg ${avgBest}%` : ""}
                </span>
              </div>
            </div>
            ${totalPdfCount >= 1 ? `
              <div class="sm:shrink-0">
                <button id="downloadAllPdfsBtn" type="button" title="Download all ${totalPdfCount} lecture PDFs in one ZIP archive" class="mnu-download-all-hero w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl px-4 py-3 text-xs font-extrabold transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                  <svg width="19" height="19" class="shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg>
                  <span class="flex flex-col items-start text-left leading-tight">
                    <span class="text-[12.5px] font-extrabold tracking-tight">Download All Lectures</span>
                    <span class="text-[10px] font-semibold opacity-80">${totalPdfCount} PDFs • ZIP Archive</span>
                  </span>
                </button>
              </div>
            ` : ""}
          </div>
        </section>

        ${sub.finalExam || sub.doctorBank || lecList.length > 0 ? `
          <!-- Featured Assessments -->
          <section class="mt-8">
            <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300/85">High-Yield Banks</p>
            <h2 class="mt-0.5 text-lg font-extrabold text-white sm:text-xl">Featured Assessments</h2>

            <div class="mt-4 grid grid-cols-1 gap-4 ${sub.finalExam && sub.doctorBank ? "md:grid-cols-2 lg:grid-cols-3" : (sub.finalExam || sub.doctorBank ? "md:grid-cols-2" : "max-w-xl")}">
              ${sub.doctorBank ? (() => {
                const att = progress.attempts[sub.doctorBank.id];
                const saved = getSavedQuiz(sub.doctorBank.id, sub.doctorBank.questions.length);
                const sol = getCompletedSolution(sub.doctorBank.id);
                return `
                  <div class="group emerald-rim surface-obsidian flex flex-col justify-between rounded-2xl border border-emerald-400/25 bg-gradient-to-br from-[#0e1917] via-[#0b0d13] to-[#091210] p-4">
                    <div>
                      <div class="flex items-center gap-3">
                        ${renderUiIconBadge(STUDIO_ASSETS.doctorBank, "md", "#10b981")}
                        <div class="min-w-0 flex-1">
                          <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300/90">${escapeHtml(sub.doctorBank.badge)}</p>
                          <h3 class="mt-0.5 text-sm font-extrabold text-white sm:text-base">${escapeHtml(sub.doctorBank.title)}</h3>
                        </div>
                      </div>

                      ${att || saved ? `
                        <div class="mt-2.5 flex flex-wrap items-center gap-1.5">
                          ${att ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">✓ Best: ${att.bestPct}% (${att.bestCorrect}/${att.total})</span>` : ""}
                          ${saved ? `
                            <span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/12 px-2 py-0.5 text-[11px] font-bold text-amber-200">⏸ Paused • Q${saved.currentIndex + 1}</span>
                            <button id="restartDoctorBankBtn" type="button" class="rounded-lg border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-semibold text-slate-300 hover:bg-white/10">Restart</button>
                          ` : ""}
                        </div>
                      ` : ""}
                    </div>

                    <div class="mt-3 grid grid-cols-2 gap-1.5 border-t border-white/[0.07] pt-3">
                      <button id="startDoctorBankBtn" type="button" class="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/18 px-2.5 py-1.5 text-xs font-bold text-emerald-100 hover:bg-emerald-500/28 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                        <span>${saved ? `Continue (Q${saved.currentIndex + 1})` : `MCQs (${sub.doctorBank.questions.length})`}</span>
                        <svg class="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                      
                      ${sub.doctorBank.pdfUrl ? `
                        <button type="button" data-pdf-url="${escapeHtml(sub.doctorBank.pdfUrl)}" data-pdf-title="${escapeHtml(`${sub.name} — ${sub.doctorBank.title}`)}" title="Open original Doctor Bank PDF in PDF Studio" class="view-pdf-btn inline-flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-2.5 py-1.5 text-xs font-bold text-amber-200 hover:bg-amber-400/20 transition-colors">
                          <svg width="15" height="15" class="h-4 w-4 shrink-0 pro-ic-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 3h7.5L19 8.5V19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 1-2Z" fill="currentColor" fill-opacity="0.22" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" /><path d="M13.5 3v5.5H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /><path d="M8.5 13h7M8.5 16.5h4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" /></svg>
                          <span>Original PDF</span>
                        </button>
                      ` : ""}
                      <button id="printDoctorBankPdfBtn" type="button" title="Download Doctor Bank MCQs as PDF" class="${sub.doctorBank.pdfUrl ? "" : "col-span-2 "}mnu-dl-gold-ui inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition-all active:scale-[0.97]"><svg width="17" height="17" class="shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg><span>Exam PDF</span></button>
                      ${sol ? `
                        <button type="button" data-review-key="${escapeHtml(sub.doctorBank.id)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn col-span-2 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-1.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/22 transition-colors">
                          <span class="inline-flex items-center gap-1.5">${IC.check}Review Saved MCQ Answers (${sol.pct}%)</span>
                        </button>
                      ` : ""}
                    </div>
                  </div>
                `;
              })() : ""}

              ${sub.finalExam ? (() => {
                const att = progress.attempts[sub.finalExam.id];
                const saved = getSavedQuiz(sub.finalExam.id, sub.finalExam.questions.length);
                const sol = getCompletedSolution(sub.finalExam.id);
                return `
                  <div class="group gold-rim surface-gold flex flex-col justify-between rounded-2xl p-5">
                    <div>
                      <div class="flex items-start gap-4">
                        ${renderUiIconBadge(STUDIO_ASSETS.finalExam, "md", "#d4af37")}
                        <div class="min-w-0 flex-1">
                          <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90">${escapeHtml(sub.finalExam.badge)}</p>
                          <h3 class="mt-1 text-base font-extrabold text-white sm:text-lg">${escapeHtml(sub.finalExam.title)}</h3>
                          <p class="mt-1 text-xs leading-relaxed text-slate-300/90">${escapeHtml(sub.finalExam.subtitle)}</p>
                        </div>
                      </div>

                      <div class="mt-3.5 flex flex-wrap gap-2">
                        ${att ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300">✓ Best: ${att.bestPct}% (${att.bestCorrect}/${att.total})</span>` : ""}
                        ${saved ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/12 px-2.5 py-1 text-xs font-bold text-amber-200">⏸ Paused • Q${saved.currentIndex + 1} (${saved.answeredCount}/${saved.total})</span>` : ""}
                      </div>
                    </div>

                    <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
                      ${sol ? `
                        <button type="button" data-review-key="${escapeHtml(sub.finalExam.id)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-sm">
                          <span>Review Answers</span>
                        </button>
                      ` : ""}
                      <button id="printFinalExamPdfBtn" type="button" title="Download Final Exam as PDF" class="mnu-dl-gold-ui inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all active:scale-[0.97]"><svg width="17" height="17" class="shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg><span>Exam PDF</span></button>
                      <button id="startFinalExamBtn" type="button" class="gold-btn flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                        <span>${saved ? `Continue (Q${saved.currentIndex + 1})` : sol ? "Retake" : "Start Final Exam"}</span>
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </button>
                      ${saved ? `<button id="restartFinalExamBtn" type="button" title="Start over from Q1" class="min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10 transition-colors">Restart</button>` : ""}
                    </div>
                  </div>
                `;
              })() : ""}

              ${sub.doctorBank && sub.doctorBank.giveName && sub.doctorBank.giveName.length > 0 ? `
                  <div class="group gold-rim surface-obsidian flex flex-col justify-between rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#19140c] via-[#0b0d13] to-[#120e09] p-5">
                    <div>
                      <div class="flex items-start gap-4">
                        ${renderUiIconBadge("notes", "md", "#f59e0b")}
                        <div class="min-w-0 flex-1">
                          <p class="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-300/90">Written &amp; Complete Bank</p>
                          <h3 class="mt-1 text-base font-extrabold text-white sm:text-lg">${escapeHtml(sub.doctorBank.writtenLabel || "Written & Complete")} (${sub.doctorBank.giveName.length} Qs)</h3>
                          <p class="mt-1 text-xs leading-relaxed text-slate-300/90">Dedicated complete, give-name &amp; short-answer questions separated from MCQs.</p>
                        </div>
                      </div>
                    </div>

                    <div class="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
                      <button id="printWrittenPdfBtn" type="button" title="Download Written &amp; Complete Questions as PDF" class="mnu-dl-gold-ui inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all active:scale-[0.97]"><svg width="17" height="17" class="shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg><span>Exam PDF</span></button>
                      <button id="openGiveNameBtn" type="button" class="gold-btn flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                        <span>Start Complete (${sub.doctorBank.giveName.length})</span>
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
                      </button>
                    </div>
                  </div>
                ` : ""}

              <!-- My Mistakes Card -->
              <div class="group rose-rim surface-obsidian flex flex-col justify-between rounded-2xl border border-rose-400/25 bg-gradient-to-br from-[#190f13] via-[#0b0d13] to-[#110a0e] p-4">
                <div>
                  <div class="flex items-center gap-3">
                    ${renderUiIconBadge(STUDIO_ASSETS.mistakes, "md", "#f43f5e")}
                    <div class="min-w-0 flex-1">
                      <div class="flex items-center justify-between gap-2">
                        <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-rose-300/90">Spaced Review</p>
                        <span class="tabular-nums rounded-md border ${mistakesCnt > 0 ? "border-rose-400/35 bg-rose-500/15 text-rose-200" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"} px-2 py-0.5 text-[10px] font-bold">
                          ${mistakesCnt > 0 ? (dueCnt > 0 ? `${dueCnt} Due Now` : `${mistakesCnt} Saved`) : "Clean ✓"}
                        </span>
                      </div>
                      <h3 class="mt-0.5 text-sm font-extrabold text-white sm:text-base">My Mistakes</h3>
                    </div>
                  </div>
                </div>

                <div class="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3">
                  <button id="startMistakesBtn" type="button" ${mistakesCnt === 0 ? "disabled" : ""} class="flex min-h-[38px] flex-1 items-center justify-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-200 transition-colors hover:bg-rose-500/25 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400">
                    <span>${mistakesCnt > 0 ? `Review Mistakes (${mistakesCnt})` : "No Mistakes Yet"}</span>
                    ${mistakesCnt > 0 ? '<svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>' : ""}
                  </button>
                  ${mistakesCnt > 0 ? `
                    <button id="printMistakesPdfBtn" type="button" title="Save My Mistakes as PDF" class="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:border-amber-400/40 hover:bg-white/10 transition-colors">
                      <svg width="15" height="15" class="h-4 w-4 shrink-0 pro-ic-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 8.5V4.5A1.5 1.5 0 0 1 8 3h8a1.5 1.5 0 0 1 1.5 1.5v4" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.8" /><rect x="3" y="8.5" width="18" height="8.5" rx="2.5" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.8" /><rect x="7" y="14" width="10" height="7" rx="1.5" fill="currentColor" fill-opacity="0.28" stroke="currentColor" stroke-width="1.8" /><circle cx="17.5" cy="11.5" r="0.9" fill="currentColor" /></svg>
                      <span>PDF</span>
                    </button>
                    <button id="clearMistakesBtn" type="button" title="Clear all saved mistakes" class="min-h-[38px] rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors">
                      Clear
                    </button>
                  ` : ""}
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
                <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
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

          <div id="lecturesGrid" class="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-2">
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
              return `
                <div data-lec-hay="${escapeHtml(lecHay)}" class="lec-card-item review-card-perf surface-obsidian surface-interactive flex flex-col justify-between gap-4 rounded-2xl p-5 ${lecHidden}">
                  <div class="flex items-center gap-3.5">
                    <div data-hold-lec="${escapeHtml(lec.id)}" role="button" tabindex="0" aria-pressed="${isLecDone ? "true" : "false"}" aria-label="${isLecDone ? "Completed" : "Mark completed"}: ${escapeHtml(lec.title)} (Press and hold or press Enter)" title="Hold (or press Enter / C) to toggle completed" class="exam-medallion ${isLecDone ? "is-completed" : ""} tabular-nums flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-xl select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                      <span class="relative z-10 text-[9px] font-bold uppercase tracking-wider ${isLecDone ? "text-emerald-300" : "text-amber-300/80"}">${isLecDone ? "Done" : "Exam"}</span>
                      <span class="relative z-10 text-sm font-extrabold leading-none ${isLecDone ? "text-emerald-200" : "text-amber-200"}">${isLecDone ? `<svg class="mnu-draw-icon h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 13l4 4L19 7"/></svg>` : String(lec.number).padStart(2, "0")}</span>
                    </div>
                    <div class="min-w-0 flex-1">
                      <h3 class="text-base font-bold text-white leading-snug">${escapeHtml(lec.title)}</h3>

                      ${att || saved || extraSaved ? `
                        <div class="mt-2 flex flex-wrap items-center gap-2">
                          ${att ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">✓ Best: ${att.bestPct}% (${att.bestCorrect}/${att.total})</span>` : ""}
                          ${saved ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-400/12 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">⏸ Paused • Q${saved.currentIndex + 1} (${saved.answeredCount}/${saved.total})</span>` : ""}
                          ${extraSaved ? `<span class="tabular-nums inline-flex items-center gap-1 rounded-lg border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-bold text-emerald-200">⏸ Extra • Q${extraSaved.currentIndex + 1} (${extraSaved.answeredCount}/${extraSaved.total})</span>` : ""}
                        </div>
                      ` : ""}
                    </div>
                  </div>

                  <div class="border-t border-white/[0.06] pt-3.5">
                    <!-- Tier 1: Clean 3-Action Primary Glass Dock -->
                    <div class="lec-primary-dock">
                      ${hasNotes ? `
                        <button type="button" data-study-lec="${lec.id}" class="open-study-btn lec-glass-btn lec-glass-notes focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4.72718 2.73332C5.03258 2.42535 5.46135 2.22456 6.27103 2.11478C7.10452 2.00177 8.2092 2 9.7931 2H14.2069C15.7908 2 16.8955 2.00177 17.729 2.11478C18.5387 2.22456 18.9674 2.42535 19.2728 2.73332C19.5782 3.0413 19.7773 3.47368 19.8862 4.2902C19.9982 5.13073 20 6.24474 20 7.84202L20 18H7.42598C6.34236 18 5.96352 18.0057 5.67321 18.0681C5.15982 18.1785 4.71351 18.4151 4.38811 18.7347C4.27837 18.8425 4.22351 18.8964 4.09696 19.2397C4.02435 19.4367 4 19.5687 4 19.7003V7.84202C4 6.24474 4.00176 5.13073 4.11382 4.2902C4.22268 3.47368 4.42179 3.0413 4.72718 2.73332Z" opacity=".5"/><path fill="currentColor" d="M20.0003 18C19.9985 18.4741 19.9931 18.8868 19.9759 19.25H8.00027C7.58605 19.25 7.25027 19.5858 7.25027 20C7.25027 20.4142 7.58605 20.75 8.00027 20.75H19.7385C19.625 21.0517 19.4704 21.2539 19.2708 21.4141C18.9642 21.66 18.5336 21.8205 17.721 21.9082C16.8843 21.9984 15.7755 22 14.1858 22H9.75515C8.16514 22 7.05572 21.9985 6.21902 21.9082C5.40635 21.8205 4.97576 21.6601 4.66921 21.4141C4.36282 21.1681 4.16325 20.8228 4.05398 20.1709C4.04579 20.122 4.0376 20.0717 4.03054 20.0205C3.99045 19.7292 3.9704 19.5826 4.09695 19.2393C4.22339 18.8962 4.2783 18.8421 4.38796 18.7344C4.71328 18.4149 5.15989 18.1788 5.67312 18.0684C5.96341 18.0059 6.34258 18 7.42605 18H20.0003Z"/><path fill="currentColor" d="M13.0003 9.75C13.4145 9.75 13.7503 10.0858 13.7503 10.5C13.7503 10.9142 13.4145 11.25 13.0003 11.25H8.00027C7.58605 11.25 7.25027 10.9142 7.25027 10.5C7.25027 10.0858 7.58605 9.75 8.00027 9.75H13.0003Z"/><path fill="currentColor" d="M16.0003 6.25C16.4145 6.25 16.7503 6.58579 16.7503 7C16.7503 7.41421 16.4145 7.75 16.0003 7.75H8.00027C7.58605 7.75 7.25027 7.41421 7.25027 7C7.25027 6.58579 7.58605 6.25 8.00027 6.25H16.0003Z"/></svg>
                          <span>Notes</span>
                        </button>
                      ` : ""}
                      ${lec.pdfUrl ? `
                        <div class="pdf-split-pill inline-flex min-h-[42px] items-stretch overflow-hidden rounded-xl">
                          <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-title="${escapeHtml(lec.title)}" title="Read Lecture PDF inside platform" class="view-pdf-btn flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                            <svg width="16" height="16" class="h-4 w-4 shrink-0 pro-ic-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4 10.5V2.75H20V10.5C20 13.5641 20 15.0962 18.9958 16.0481C17.9916 17 16.3753 17 13.1429 17H12.75H11.25H10.8571C7.62465 17 6.00841 17 5.00421 16.0481C4 15.0962 4 13.5641 4 10.5Z" opacity=".5"/><path fill="currentColor" d="M12.75 17V20.5361L14.3359 21.3291C14.7061 21.5144 14.8558 21.9646 14.6709 22.335C14.4857 22.7054 14.0355 22.8559 13.665 22.6709L12 21.8389L10.3359 22.6709C9.96545 22.8561 9.51434 22.7054 9.3291 22.335C9.14421 21.9646 9.29471 21.5143 9.66504 21.3291L11.25 20.5361V17H12.75Z"/><path fill="currentColor" d="M14.4697 7.96973C14.7626 7.67683 15.2374 7.67683 15.5303 7.96973C15.8232 8.26262 15.8232 8.73738 15.5303 9.03027L14.2129 10.3477C14.0679 10.4927 13.9109 10.6491 13.7607 10.7637C13.5848 10.8979 13.3335 11.043 13 11.043C12.6668 11.043 12.4152 10.8988 12.2393 10.7646C12.0891 10.6501 11.9321 10.4927 11.7871 10.3477L11.1768 9.7373C11.1068 9.66733 11.0499 9.61078 11 9.5625C10.9501 9.61078 10.8932 9.66733 10.8232 9.7373L9.53027 11.0303C9.23738 11.3232 8.76262 11.3232 8.46973 11.0303C8.17683 10.7374 8.17683 10.2626 8.46973 9.96973L9.78711 8.65234C9.93205 8.50729 10.0891 8.35088 10.2393 8.23633C10.4152 8.1021 10.6665 7.95703 11 7.95703C11.3335 7.95703 11.5848 8.1021 11.7607 8.23633C11.9109 8.35088 12.0679 8.50729 12.2129 8.65234L12.8232 9.2627C12.8932 9.33267 12.9501 9.38922 13 9.4375C13.0499 9.38922 13.1068 9.33267 13.1768 9.2627L14.4697 7.96973Z"/><path fill="currentColor" d="M22 1.25C22.4142 1.25 22.75 1.58579 22.75 2C22.75 2.41421 22.4142 2.75 22 2.75H2C1.58579 2.75 1.25 2.41421 1.25 2C1.25 1.58579 1.58579 1.25 2 1.25H22Z"/></svg>
                            <span>Slides</span>
                          </button>
                          <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-name="${escapeHtml(lec.pdfUrl.split("/").pop())}" title="Download Lecture PDF" aria-label="Download Lecture PDF" class="download-pdf-btn inline-flex items-center justify-center gap-1 px-3 py-2 text-[11px] font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                            <svg width="16" height="16" class="shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg>
                            <span>PDF</span>
                          </button>
                        </div>
                      ` : ""}
                      <button type="button" data-lec-id="${lec.id}" class="start-lec-btn lec-cta-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300">
                        <span>${saved ? `Continue Q${saved.currentIndex + 1}` : sol ? "Retake" : `Exam (${lec.questions.length})`}</span>
                        <span class="lec-cta-arrow">
                          <svg width="13" height="13" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6l6 6-6 6"/></svg>
                        </span>
                      </button>
                    </div>

                    <!-- Tier 2: Compact Utility Chips (Zero Clutter) -->
                    <div class="lec-util-strip">
                      ${extra ? `
                        <button type="button" data-extra-lec="${lec.id}" title="Newly added questions covering remaining lecture topics" class="start-extra-btn lec-extra-btn min-h-[36px] py-1.5 px-3 text-[11px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                          <span class="lec-extra-badge">NEW</span>
                          <span>${extraSaved ? `Continue +${extra.length} (Q${extraSaved.currentIndex + 1})` : extraAtt ? `✓ ${extraAtt.bestPct}% · +${extra.length} Qs` : `+${extra.length} Extra Qs`}</span>
                        </button>
                      ` : ""}
                      ${sol ? `
                        <button type="button" data-review-key="${escapeHtml(lec.id)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn lec-util-chip chip-review">
                          <span class="inline-flex items-center gap-1.5">${IC.check}Review (${sol.pct}%)</span>
                        </button>
                      ` : ""}
                      ${extraSol ? `
                        <button type="button" data-review-key="${escapeHtml(extraKey)}" data-review-sub="${escapeHtml(sub.id)}" class="review-solution-btn lec-util-chip chip-review">
                          <span>Review +${extra.length}</span>
                        </button>
                      ` : ""}
                      <button type="button" data-pdf-lec="${lec.id}" title="Save exam questions as PDF" class="print-lec-pdf-btn lec-util-chip">
                        <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M18 14.5C18 17.3284 17.9998 20.2424 17.1211 21.1211C16.2424 21.9998 14.8284 22 12 22C9.17158 22 7.75759 21.9998 6.87891 21.1211C6.00023 20.2424 6 17.3284 6 14.5H18ZM9 19C8.58579 19 8.25 19.3358 8.25 19.75C8.25 20.1642 8.58579 20.5 9 20.5H13C13.4142 20.5 13.75 20.1642 13.75 19.75C13.75 19.3358 13.4142 19 13 19H9ZM9 16C8.58579 16 8.25 16.3358 8.25 16.75C8.25 17.1642 8.58579 17.5 9 17.5H15C15.4142 17.5 15.75 17.1642 15.75 16.75C15.75 16.3358 15.4142 16 15 16H9Z" clip-rule="evenodd"/><path fill="currentColor" d="M17 9C17.5523 9 18 9.44772 18 10C18 10.5523 17.5523 11 17 11C16.4477 11 16 10.5523 16 10C16 9.44772 16.4477 9 17 9Z"/><path fill="currentColor" d="M9 9.25C9.41421 9.25 9.75 9.58579 9.75 10C9.75 10.4142 9.41421 10.75 9 10.75H6C5.58579 10.75 5.25 10.4142 5.25 10C5.25 9.58579 5.58579 9.25 6 9.25H9Z"/><path fill="currentColor" d="M12 2C14.8283 2 16.2424 2.00025 17.1211 2.87891C17.6133 3.37122 17.8296 4.03157 17.9248 5.01465C17.3658 4.99979 16.7476 4.99998 16.0703 5H7.92969C7.25208 4.99998 6.63346 4.99977 6.07422 5.01465C6.1694 4.03147 6.38657 3.37125 6.87891 2.87891C7.75759 2.00034 9.1717 2 12 2Z"/><g fill="currentColor" opacity=".5"><path d="M13 19C13.4142 19 13.75 19.3358 13.75 19.75C13.75 20.1642 13.4142 20.5 13 20.5H9C8.58579 20.5 8.25 20.1642 8.25 19.75C8.25 19.3358 8.58579 19 9 19H13Z"/><path d="M16 6C18.8284 6 20.2424 6.00023 21.1211 6.87891C21.9998 7.75759 22 9.17157 22 12C22 14.8284 21.9998 16.2424 21.1211 17.1211C20.6265 17.6156 19.9622 17.8322 18.9717 17.9268C18.9996 17.2041 19 15.3521 19 14.5C19.2761 14.5 19.5 14.2761 19.5 14C19.5 13.7239 19.2761 13.5 19 13.5H5C4.72386 13.5 4.5 13.7239 4.5 14C4.5 14.2761 4.72386 14.5 5 14.5C4.99999 15.3522 5.00035 17.204 5.02832 17.9268C4.0378 17.8322 3.37346 17.6156 2.87891 17.1211C2.00023 16.2424 2 14.8284 2 12C2 9.17157 2.00023 7.75759 2.87891 6.87891C3.75759 6.00023 5.17157 6 8 6H16Z"/><path d="M15 16C15.4142 16 15.75 16.3358 15.75 16.75C15.75 17.1642 15.4142 17.5 15 17.5H9C8.58579 17.5 8.25 17.1642 8.25 16.75C8.25 16.3358 8.58579 16 9 16H15Z"/></g></svg>
                        <span>Exam PDF</span>
                      </button>
                      ${saved ? `
                        <button type="button" data-restart-lec="${lec.id}" class="restart-lec-btn lec-util-chip">
                          Restart
                        </button>
                      ` : ""}
                      ${extraSaved ? `
                        <button type="button" data-restart-extra="${lec.id}" class="restart-extra-btn lec-util-chip">
                          Restart +${extra.length}
                        </button>
                      ` : ""}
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
              <div class="pdf-split-pill inline-flex min-h-[38px] items-stretch overflow-hidden rounded-xl">
                <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-title="${escapeHtml(lec.title)}" title="Read Lecture PDF inside platform" class="view-pdf-btn inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                  <svg width="16" height="16" class="h-4 w-4 shrink-0 pro-ic-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M4 10.5V2.75H20V10.5C20 13.5641 20 15.0962 18.9958 16.0481C17.9916 17 16.3753 17 13.1429 17H12.75H11.25H10.8571C7.62465 17 6.00841 17 5.00421 16.0481C4 15.0962 4 13.5641 4 10.5Z" opacity=".5"/><path fill="currentColor" d="M12.75 17V20.5361L14.3359 21.3291C14.7061 21.5144 14.8558 21.9646 14.6709 22.335C14.4857 22.7054 14.0355 22.8559 13.665 22.6709L12 21.8389L10.3359 22.6709C9.96545 22.8561 9.51434 22.7054 9.3291 22.335C9.14421 21.9646 9.29471 21.5143 9.66504 21.3291L11.25 20.5361V17H12.75Z"/><path fill="currentColor" d="M14.4697 7.96973C14.7626 7.67683 15.2374 7.67683 15.5303 7.96973C15.8232 8.26262 15.8232 8.73738 15.5303 9.03027L14.2129 10.3477C14.0679 10.4927 13.9109 10.6491 13.7607 10.7637C13.5848 10.8979 13.3335 11.043 13 11.043C12.6668 11.043 12.4152 10.8988 12.2393 10.7646C12.0891 10.6501 11.9321 10.4927 11.7871 10.3477L11.1768 9.7373C11.1068 9.66733 11.0499 9.61078 11 9.5625C10.9501 9.61078 10.8932 9.66733 10.8232 9.7373L9.53027 11.0303C9.23738 11.3232 8.76262 11.3232 8.46973 11.0303C8.17683 10.7374 8.17683 10.2626 8.46973 9.96973L9.78711 8.65234C9.93205 8.50729 10.0891 8.35088 10.2393 8.23633C10.4152 8.1021 10.6665 7.95703 11 7.95703C11.3335 7.95703 11.5848 8.1021 11.7607 8.23633C11.9109 8.35088 12.0679 8.50729 12.2129 8.65234L12.8232 9.2627C12.8932 9.33267 12.9501 9.38922 13 9.4375C13.0499 9.38922 13.1068 9.33267 13.1768 9.2627L14.4697 7.96973Z"/><path fill="currentColor" d="M22 1.25C22.4142 1.25 22.75 1.58579 22.75 2C22.75 2.41421 22.4142 2.75 22 2.75H2C1.58579 2.75 1.25 2.41421 1.25 2C1.25 1.58579 1.58579 1.25 2 1.25H22Z"/></svg>
                  <span>View PDF</span>
                </button>
                <button type="button" data-pdf-url="${escapeHtml(lec.pdfUrl)}" data-pdf-name="${escapeHtml(lec.pdfUrl.split("/").pop())}" title="Download Lecture PDF" aria-label="Download Lecture PDF" class="download-pdf-btn inline-flex items-center justify-center gap-1 px-3 py-2 text-[11px] font-extrabold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                  <svg width="16" height="16" class="shrink-0 pro-dl-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" opacity=".32" d="M4.5 15.25C4.5 14.56 5.06 14 5.75 14H18.25C18.94 14 19.5 14.56 19.5 15.25V17.5C19.5 19.43 17.93 21 16 21H8C6.07 21 4.5 19.43 4.5 17.5V15.25Z"/><path fill="currentColor" d="M5.75 17.75C5.75 18.44 6.31 19 7 19H17C17.69 19 18.25 18.44 18.25 17.75V16.75C18.25 16.34 18.59 16 19 16C19.41 16 19.75 16.34 19.75 16.75V17.75C19.75 19.27 18.52 20.5 17 20.5H7C5.48 20.5 4.25 19.27 4.25 17.75V16.75C4.25 16.34 4.59 16 5 16C5.41 16 5.75 16.34 5.75 16.75V17.75Z"/><g class="dl-arrow-g"><path fill="currentColor" d="M12 3C12.55 3 13 3.45 13 4V11.59L15.29 9.3C15.68 8.91 16.31 8.91 16.7 9.3C17.09 9.69 17.09 10.32 16.7 10.71L12.71 14.7C12.32 15.09 11.69 15.09 11.3 14.7L7.3 10.71C6.91 10.32 6.91 9.69 7.3 9.3C7.69 8.91 8.32 8.91 8.71 9.3L11 11.59V4C11 3.45 11.45 3 12 3Z"/></g></svg>
                  <span>Save</span>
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
                <svg class="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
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
                    <div class="mt-4 flex items-center gap-2 pt-3 border-t border-white/[0.07]">
                      <button type="button" data-sub-id="${sub.id}" class="practice-sub-mistakes-btn gold-btn flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-extrabold text-[#08090d]">
                        <span>Practice (${count})</span>
                        ${IC.right}
                      </button>
                      <button type="button" data-sub-id="${sub.id}" class="clear-sub-mistakes-btn lec-glass-btn inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs font-bold text-slate-300 hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-200" aria-label="Clear ${escapeHtml(sub.name)} mistakes" title="Clear subject mistakes">
                        <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" d="M9.42578 11.4815C9.83777 11.4383 10.2049 11.7548 10.2461 12.1885L10.7461 17.4522C10.7871 17.8858 10.4862 18.2721 10.0742 18.3154C9.66223 18.3586 9.29511 18.0421 9.25391 17.6084L8.75391 12.3457C8.71269 11.9119 9.01362 11.5248 9.42578 11.4815Z"/><path fill="currentColor" d="M14.5742 11.4815C14.9864 11.5248 15.2873 11.9119 15.2461 12.3457L14.7461 17.6084C14.7049 18.0422 14.3378 18.3586 13.9258 18.3154C13.5138 18.2721 13.2129 17.8858 13.2539 17.4522L13.7539 12.1885C13.7951 11.7548 14.1623 11.4384 14.5742 11.4815Z"/><path fill="currentColor" d="M13.7393 2.00002C13.9618 1.99986 14.1558 1.99998 14.3389 2.03322C15.0621 2.16462 15.688 2.67737 16.0264 3.41603C16.112 3.60305 16.1729 3.8126 16.2432 4.05275L16.3584 4.44435C16.3778 4.51052 16.383 4.52913 16.3877 4.54396C16.5678 5.11018 17.1279 5.49355 17.6572 5.50881H20.2285C20.6545 5.50881 20.9999 5.90141 21 6.38576C21 6.87022 20.6546 7.26271 20.2285 7.26271H3.77148C3.34544 7.26271 3 6.87022 3 6.38576C3.00011 5.90141 3.3455 5.50881 3.77148 5.50881H6.43555C6.9649 5.49355 7.43218 5.11018 7.6123 4.54396C7.61702 4.52913 7.6222 4.51055 7.6416 4.44435L7.75684 4.05275C7.82709 3.8126 7.88799 3.60305 7.97363 3.41603C8.31193 2.67739 8.93792 2.16467 9.66113 2.03322C9.84415 1.99999 10.0383 1.99986 10.2607 2.00002H13.7393Z"/><path fill="currentColor" d="M11.5956 22.0001H12.4044C15.1871 22.0001 16.5785 22.0001 17.4831 21.1142C18.3878 20.2283 18.4803 18.7751 18.6654 15.8686L18.9321 11.6807C19.0326 10.1037 19.0828 9.31524 18.6289 8.81558C18.1751 8.31592 17.4087 8.31592 15.876 8.31592H8.12405C6.59127 8.31592 5.82488 8.31592 5.37105 8.81558C4.91722 9.31524 4.96744 10.1037 5.06788 11.6807L5.33459 15.8686C5.5197 18.7751 5.61225 20.2283 6.51689 21.1142C7.42153 22.0001 8.81289 22.0001 11.5956 22.0001Z" opacity=".5"/></svg>
                        <span>Clear</span>
                      </button>
                    </div>
                  </article>
                `;
              }).join("")}
            </div>
          </div>
        ` : `
          <div class="surface-obsidian mt-6 rounded-3xl p-8 text-center">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.16"/><path d="m8.5 12.5 2.4 2.4 4.8-5.2"/></svg>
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
            <div class="mt-3 flex flex-wrap gap-2">
              ${cleanSubs.map(({ sub }) => `
                <button type="button" data-open-sub="${sub.id}" class="mistakes-open-sub-btn inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-amber-400/40 hover:text-amber-200">
                  <span class="h-2 w-2 rounded-full" style="background:${getSubjectAccent(sub.id)}"></span>
                  <span>${escapeHtml(sub.name)}</span>
                  <span class="text-[10px] font-bold text-emerald-300">${IC.check}</span>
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
          <div class="surface-obsidian flex flex-wrap items-center justify-between gap-2.5 rounded-2xl px-4 py-3">
            <div class="flex min-w-0 flex-1 items-center gap-3">
              <button id="quizExitBtn" type="button" class="shrink-0 whitespace-nowrap min-h-[36px] rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/75">
                ${IC.x}<span>${canAutoSaveKey(qz.quizKey) ? "Save & Exit" : "Exit"}</span>
              </button>
              <div class="min-w-0">
                <div class="truncate text-xs font-bold text-white sm:text-sm">${escapeHtml(qz.title)}</div>
                <div class="tabular-nums text-[11px] text-slate-400">
                  ${answeredCount} of ${total} answered • ${qz.mode === "exam" ? (qz.endsAt ? "Timed Exam" : "Untimed Exam") : (qz.endsAt ? "Timed Study" : "Study Mode")}
                </div>
              </div>
            </div>

            <div class="flex shrink-0 items-center gap-2">
              ${remSec !== null ? `
                <span id="examTimerPill" role="timer" aria-live="off" class="tabular-nums inline-flex items-center gap-1.5 rounded-xl border ${remSec <= 120 ? "border-rose-400/50 bg-rose-500/20 text-rose-200 animate-pulse" : "border-amber-400/35 bg-amber-400/12 text-amber-200"} px-2.5 py-1 text-xs font-extrabold">
                  ${formatCountdown(remSec)}
                </span>
              ` : ""}
              <div class="hidden items-center gap-0.5 rounded-xl border border-white/10 bg-white/[0.04] p-0.5 sm:inline-flex" role="group" aria-label="Text size">
                <button type="button" data-font-step="-1" title="Smaller text" aria-label="Smaller text" class="font-scale-btn flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-slate-300 hover:bg-white/10 hover:text-white">A−</button>
                <button type="button" data-font-step="1" title="Larger text" aria-label="Larger text" class="font-scale-btn flex h-7 w-7 items-center justify-center rounded-lg text-[11px] font-bold text-slate-300 hover:bg-white/10 hover:text-white">A+</button>
              </div>
              <button id="toggleNavGridBtn" type="button" aria-expanded="${state.showNavGrid ? "true" : "false"}" class="tabular-nums min-h-[36px] rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200 lg:hidden">
                Grid (${answeredCount}/${total})
              </button>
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
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex flex-wrap items-center gap-2">
                <span class="tabular-nums rounded-lg border border-amber-400/30 bg-amber-400/12 px-2.5 py-1 text-xs font-bold text-amber-200">
                  Q${qz.currentIndex + 1} / ${total}
                </span>
                <span class="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-slate-300">
                  ${escapeHtml(q.topic || "General")}
                </span>
              </div>

              <div class="flex items-center gap-1.5">
                <button id="waShareQBtn" type="button" title="Share question on WhatsApp" class="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400">
                  <svg class="h-3.5 w-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0012.05 0C5.49 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L0 24l6.33-1.66a11.85 11.85 0 005.72 1.46h.01c6.56 0 11.89-5.33 11.89-11.89 0-3.18-1.24-6.16-3.43-8.43zm-8.47 18.31h-.01a9.87 9.87 0 01-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.86 9.86 0 01-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 012.89 6.99c0 5.46-4.44 9.9-9.87 9.9zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z"/></svg>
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
                    badgeCls = "bg-emerald-500 text-black border border-emerald-400";
                    badgeInner = `<svg class="mnu-draw-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M5 13l4 4L19 7"/></svg>`;
                  } else if (oi === userAns && oi !== q.ans) {
                    tileCls += " option-wrong mnu-opt-pop-bad";
                    badgeCls = "bg-rose-500 text-white border border-rose-400";
                    badgeInner = `<svg class="mnu-draw-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M6 6l12 12"/><path pathLength="1" d="M18 6L6 18"/></svg>`;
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
                <button id="submitExamBtn" type="button" class="gold-btn min-h-[44px] rounded-xl px-6 py-2 text-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 sm:text-sm">
                  <span>Finish &amp; View Score</span>${IC.check}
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
        <div class="sheen-card gold-rim surface-gold rounded-3xl p-6 sm:p-8">
          <div class="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <div class="flex flex-col items-center gap-5 sm:flex-row">
              <div class="relative h-32 w-32 shrink-0">
                <svg class="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" stroke="rgba(255,255,255,0.08)" stroke-width="9" fill="none" />
                  <circle cx="60" cy="60" r="52" stroke="${ringColor}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}" />
                </svg>
                <div class="tabular-nums absolute inset-0 flex flex-col items-center justify-center">
                  <span class="text-2xl font-extrabold text-white">${pct}%</span>
                  <span class="text-[11px] font-semibold text-slate-400">${correct}/${total}</span>
                </div>
              </div>

              <div class="text-center sm:text-left">
                <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300/90">${verdict}</p>
                <h1 class="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">${escapeHtml(qz.title)}</h1>
                ${qz.completedAt ? `<p class="mt-1 text-[11px] font-medium text-emerald-300/85">✓ Saved on this device • ${formatSafeSessionDate(qz.completedAt)}</p>` : ""}

                <div class="tabular-nums mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                  <span class="rounded-lg border border-emerald-500/25 bg-emerald-500/12 px-3 py-1 text-xs font-semibold text-emerald-300">✓ ${correct} Correct</span>
                  <span class="rounded-lg border border-rose-500/25 bg-rose-500/12 px-3 py-1 text-xs font-semibold text-rose-300">✕ ${wrong} Wrong</span>
                  ${skipped > 0 ? `<span class="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-semibold text-slate-300">○ ${skipped} Skipped</span>` : ""}
                </div>
              </div>
            </div>

            <div class="flex w-full flex-col gap-2 sm:w-auto">
              ${wrong + skipped > 0 ? `
                <button id="retryWrongBtn" type="button" class="gold-btn min-h-[42px] rounded-xl px-5 py-2 text-xs sm:text-sm">
                  Retry Missed (${wrong + skipped})
                </button>
              ` : ""}
              <button id="printResultsPdfBtn" type="button" class="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/12 px-5 py-2 text-xs font-bold text-amber-200 hover:bg-amber-400/20 transition-colors sm:text-sm">
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M18 14.5C18 17.3284 17.9998 20.2424 17.1211 21.1211C16.2424 21.9998 14.8284 22 12 22C9.17158 22 7.75759 21.9998 6.87891 21.1211C6.00023 20.2424 6 17.3284 6 14.5H18ZM9 19C8.58579 19 8.25 19.3358 8.25 19.75C8.25 20.1642 8.58579 20.5 9 20.5H13C13.4142 20.5 13.75 20.1642 13.75 19.75C13.75 19.3358 13.4142 19 13 19H9ZM9 16C8.58579 16 8.25 16.3358 8.25 16.75C8.25 17.1642 8.58579 17.5 9 17.5H15C15.4142 17.5 15.75 17.1642 15.75 16.75C15.75 16.3358 15.4142 16 15 16H9Z" clip-rule="evenodd"/><path fill="currentColor" d="M17 9C17.5523 9 18 9.44772 18 10C18 10.5523 17.5523 11 17 11C16.4477 11 16 10.5523 16 10C16 9.44772 16.4477 9 17 9Z"/><path fill="currentColor" d="M9 9.25C9.41421 9.25 9.75 9.58579 9.75 10C9.75 10.4142 9.41421 10.75 9 10.75H6C5.58579 10.75 5.25 10.4142 5.25 10C5.25 9.58579 5.58579 9.25 6 9.25H9Z"/><path fill="currentColor" d="M12 2C14.8283 2 16.2424 2.00025 17.1211 2.87891C17.6133 3.37122 17.8296 4.03157 17.9248 5.01465C17.3658 4.99979 16.7476 4.99998 16.0703 5H7.92969C7.25208 4.99998 6.63346 4.99977 6.07422 5.01465C6.1694 4.03147 6.38657 3.37125 6.87891 2.87891C7.75759 2.00034 9.1717 2 12 2Z"/><g fill="currentColor" opacity=".5"><path d="M13 19C13.4142 19 13.75 19.3358 13.75 19.75C13.75 20.1642 13.4142 20.5 13 20.5H9C8.58579 20.5 8.25 20.1642 8.25 19.75C8.25 19.3358 8.58579 19 9 19H13Z"/><path d="M16 6C18.8284 6 20.2424 6.00023 21.1211 6.87891C21.9998 7.75759 22 9.17157 22 12C22 14.8284 21.9998 16.2424 21.1211 17.1211C20.6265 17.6156 19.9622 17.8322 18.9717 17.9268C18.9996 17.2041 19 15.3521 19 14.5C19.2761 14.5 19.5 14.2761 19.5 14C19.5 13.7239 19.2761 13.5 19 13.5H5C4.72386 13.5 4.5 13.7239 4.5 14C4.5 14.2761 4.72386 14.5 5 14.5C4.99999 15.3522 5.00035 17.204 5.02832 17.9268C4.0378 17.8322 3.37346 17.6156 2.87891 17.1211C2.00023 16.2424 2 14.8284 2 12C2 9.17157 2.00023 7.75759 2.87891 6.87891C3.75759 6.00023 5.17157 6 8 6H16Z"/><path d="M15 16C15.4142 16 15.75 16.3358 15.75 16.75C15.75 17.1642 15.4142 17.5 15 17.5H9C8.58579 17.5 8.25 17.1642 8.25 16.75C8.25 16.3358 8.58579 16 9 16H15Z"/></g></svg>
                <span>Save Questions PDF</span>
              </button>
              <button id="shareResultBtn" type="button" class="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/12 px-5 py-2 text-xs font-bold text-emerald-200 hover:bg-emerald-500/20 transition-colors sm:text-sm">
                <svg class="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                <span>Share Result</span>
              </button>
              <button id="retakeFullBtn" type="button" class="min-h-[42px] rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors sm:text-sm">
                Retake Full Exam
              </button>
              <button id="backAfterResultBtn" type="button" class="min-h-[38px] rounded-xl border border-white/10 px-5 py-1.5 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
                ${qz.returnView === "progress" ? "Back to Progress" : "Back to Subject"}
              </button>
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
                <span class="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-bold text-emerald-300">All Topics Strong ✓</span>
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
    if (!sub || !sub.doctorBank || !sub.doctorBank.giveName) return renderSubject();
    const all = sub.doctorBank.giveName;
    const topics = ["all", ...Array.from(new Set(all.map((g) => g.topic)))];
    const activeTopic = state.giveNameTopic || "all";
    const query = normalizeSearchText(state.giveNameSearch);
    const list = activeTopic === "all" ? all : all.filter((g) => g.topic === activeTopic);
    const masteredCnt = all.filter((g) => !!state.giveNameMastered[g.id]).length;

    const gnEyebrow = sub.doctorBank.writtenEyebrow || "Dr. Soha Lotfy • Give Name Bank";
    const gnHeading = sub.doctorBank.writtenTitle || "Official “Give Name” Questions";
    const gnLabel = sub.doctorBank.writtenLabel || "Give Name";

    return `
      <div class="${viewWrapCls()} mx-auto max-w-4xl">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button id="backFromGiveNameBtn" type="button" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-300 hover:bg-white/10 sm:text-sm">
            ${IC.left}<span>Back to ${escapeHtml(sub.name)}</span>
          </button>
          <button id="switchToDrMcqBtn" type="button" class="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-emerald-400/45 bg-emerald-500/18 px-4 py-1.5 text-xs font-bold text-emerald-100 hover:bg-emerald-500/28 sm:text-sm">
            <span>Switch to Official MCQs (${sub.doctorBank.questions.length})</span>${IC.right}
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
            <svg class="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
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
            ${att ? `<span class="tabular-nums rounded-lg border border-emerald-500/30 bg-emerald-500/12 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">✓ Best: ${att.bestPct}%</span>` : ""}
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
        } else if (sub.doctorBank && sub.doctorBank.id === key) {
          startQuizSession({
            title: `${sub.name} — ${sub.doctorBank.title}`,
            subtitle: sub.doctorBank.subtitle,
            quizKey: sub.doctorBank.id,
            rawQuestions: sub.doctorBank.questions,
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
        } else if (sub.doctorBank && sub.doctorBank.id === key) {
          rawQs = sub.doctorBank.questions;
          title = `${sub.name} — ${sub.doctorBank.title}`;
          subtitle = sub.doctorBank.subtitle || "";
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
      const items = (sub.lectures || []).filter((l) => !!l.pdfUrl).map((l) => ({
        url: l.pdfUrl,
        filename: l.pdfUrl.split("/").pop() || `Lecture-${l.number}.pdf`
      }));
      if (sub.doctorBank && sub.doctorBank.pdfUrl) {
        items.push({
          url: sub.doctorBank.pdfUrl,
          filename: sub.doctorBank.pdfName || sub.doctorBank.pdfUrl.split("/").pop() || "Doctor-Bank.pdf"
        });
      }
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
      btn.addEventListener("click", () => {
        const lecId = btn.getAttribute("data-pdf-lec");
        const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
        const lec = sub && (sub.lectures || []).find((l) => l.id === lecId);
        if (sub && lec) printExamQuestionsAsPdf(sub.name, lec.title, lec.subtitle, lec.questions, null, lec.extraQuestions);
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
    document.getElementById("restartFinalExamBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.finalExam) launchFeaturedBank(sub, sub.finalExam, false);
    });
    document.getElementById("startDoctorBankBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.doctorBank) launchFeaturedBank(sub, sub.doctorBank, true);
    });
    document.getElementById("restartDoctorBankBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.doctorBank) launchFeaturedBank(sub, sub.doctorBank, false);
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
      if (sub && sub.doctorBank) launchFeaturedBank(sub, sub.doctorBank, true);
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
        if (badge && sub && sub.doctorBank && sub.doctorBank.giveName) {
          const tot = sub.doctorBank.giveName.length;
          const cnt = sub.doctorBank.giveName.filter((g) => !!state.giveNameMastered[g.id]).length;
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
    document.querySelectorAll(".download-pdf-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const url = btn.getAttribute("data-pdf-url");
        const name = btn.getAttribute("data-pdf-name") || "lecture.pdf";
        if (!url) return;
        const triggerDirect = () => {
          const a = document.createElement("a");
          a.href = url;
          a.download = name;
          a.rel = "noopener";
          document.body.appendChild(a);
          a.click();
          a.remove();
        };
        ensurePdfStudioLoaded()
          .then(() => {
            if (window.__mnuDownloadPdf) window.__mnuDownloadPdf(url, name);
            else triggerDirect();
          })
          .catch(() => triggerDirect());
      });
    });

    document.getElementById("printFinalExamPdfBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.finalExam) printExamQuestionsAsPdf(sub.name, sub.finalExam.title, sub.finalExam.subtitle, sub.finalExam.questions, null);
    });
    document.getElementById("printDoctorBankPdfBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.doctorBank) {
        printExamQuestionsAsPdf(sub.name, sub.doctorBank.title, sub.doctorBank.subtitle, sub.doctorBank.questions, null);
      }
    });
    document.getElementById("printWrittenPdfBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (sub && sub.doctorBank && sub.doctorBank.giveName && sub.doctorBank.giveName.length > 0) {
        printExamQuestionsAsPdf(
          sub.name,
          sub.doctorBank.writtenLabel || "Written & Complete Bank",
          "Official Written & Complete Questions",
          [],
          null,
          null,
          sub.doctorBank.giveName,
          sub.doctorBank.writtenLabel || "Written & Complete Questions"
        );
      }
    });
    document.getElementById("printMistakesPdfBtn")?.addEventListener("click", () => {
      const sub = SUBJECTS.find((s) => s.id === state.selectedSubjectId);
      if (!sub) return;
      const qs = getSubjectMistakeQuestions(sub);
      if (qs.length) printExamQuestionsAsPdf(sub.name, "My Mistakes — Spaced Review", `${qs.length} saved questions`, qs, null);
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
    document.getElementById("submitExamBtn")?.addEventListener("click", promptSubmit);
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

      if (sub.doctorBank) {
        if (Array.isArray(sub.doctorBank.questions)) {
          items.push({
            type: "exam",
            badge: "Doctor Bank",
            title: sub.doctorBank.title,
            subtitle: `${sub.name} • ${sub.doctorBank.subtitle || ""}`,
            hay: normalizeSearchText(`${sub.name} ${sub.doctorBank.title} ${sub.doctorBank.subtitle || ""}`),
            subjectId: sub.id,
            sourceKind: "doctor"
          });
          sub.doctorBank.questions.forEach((q, qi) => {
            items.push({
              type: "mcq",
              badge: `Dr Q${qi + 1}`,
              title: q.q,
              subtitle: `${sub.doctorBank.title} • ${q.topic || sub.name}`,
              hay: normalizeSearchText(`${q.q} ${q.topic || ""} ${(q.options || []).join(" ")} ${q.exp || ""}`),
              subjectId: sub.id,
              sourceKind: "doctor",
              questionIndex: qi
            });
          });
        }
        if (Array.isArray(sub.doctorBank.giveName)) {
          const gnBadge = sub.doctorBank.writtenLabel || "Give Name";
          sub.doctorBank.giveName.forEach((g, gi) => {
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
      }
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
          } else if (item.sourceKind === "doctor" && sub.doctorBank) {
            startQuizSession({
              title: `${sub.name} — ${sub.doctorBank.title}`,
              subtitle: sub.doctorBank.subtitle,
              quizKey: sub.doctorBank.id,
              rawQuestions: sub.doctorBank.questions,
              returnView: "subject",
              returnSubjectId: sub.id
            });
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
          } else if (item.sourceKind === "doctor" && sub.doctorBank) {
            startQuizSession({
              title: `${sub.name} — ${sub.doctorBank.title}`,
              subtitle: sub.doctorBank.subtitle,
              quizKey: sub.doctorBank.id,
              rawQuestions: sub.doctorBank.questions,
              returnView: "subject",
              returnSubjectId: sub.id,
              startAtIndex: item.questionIndex
            });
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
  document.getElementById("mobSearchBtn")?.addEventListener("click", (e) => openSearchModal(e.currentTarget));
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
        const remoteBuild = data && (data.build || data.version);
        if (remoteBuild && remoteBuild !== APP_BUILD_ID) {
          notifyUpdateAvailable(remoteBuild);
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
              <button id="inAppDismissBtn" type="button" aria-label="Dismiss" class="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-xs text-slate-300 hover:bg-white/15">✕</button>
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

    document.addEventListener("touchstart", (e) => {
      if (!loading && e.touches && e.touches.length === 1 && window.scrollY <= 2 && !(!!document.querySelector("dialog[open]") || !!(window.__mnuIsPdfOpen && window.__mnuIsPdfOpen()))) {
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
      if (!tracking || loading || !e.touches || e.touches.length !== 1) return;
      if (window.scrollY > 2) { reset(); return; }
      const dy = e.touches[0].clientY - sy;
      const dx = Math.abs(e.touches[0].clientX - sx);
      if (dy <= 6 || dx > 1.1 * dy) { if (pull > 0) reset(); return; }
      pull = Math.min(96, 0.46 * dy);
      const ratio = Math.min(1, pull / 66);
      el.classList.add("ptr-active");
      el.style.opacity = String(Math.min(1, 1.15 * ratio));
      el.style.transform = `translate3d(-50%, ${Math.round(pull - 52)}px, 0) scale(${(0.92 + 0.08 * ratio).toFixed(3)})`;
      icon.style.transform = `rotate(${Math.round(270 * ratio)}deg)`;
      const nextArmed = pull >= 66;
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
        const reload = () => window.location.reload();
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
            if (sub.doctorBank && sub.doctorBank.giveName) {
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
})();

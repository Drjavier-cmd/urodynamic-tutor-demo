(function urodynamicI18n() {
  const STORAGE_KEY = "urodynamicTutorLang";
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get("lang");
  let lang = "es";

  if (urlLang === "en" || urlLang === "es") {
    lang = urlLang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      // The course still follows the URL when storage is blocked.
    }
  } else {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "es") lang = saved;
    } catch (error) {
      lang = "es";
    }
  }

  window.UroDynamicLang = lang;
  document.documentElement.lang = lang === "en" ? "en" : "es";

  window.UroT = function UroT(es, en) {
    return window.UroDynamicLang === "en" ? en : es;
  };

  window.UroDynamicSelectLocale = function selectLocale() {
    if (window.UroDynamicLang !== "en") return;
    [
      ["UroDynamicCourseContent", "UroDynamicCourseContentEN"],
      ["UroDynamicPracticeData", "UroDynamicPracticeDataEN"],
      ["UroDynamicLabData", "UroDynamicLabDataEN"],
      ["UroDynamicChallengeData", "UroDynamicChallengeDataEN"],
      ["UroDynamicCompetencyModel", "UroDynamicCompetencyModelEN"]
    ].forEach(([esName, enName]) => {
      if (window[enName]) window[esName] = window[enName];
    });
  };

  function applyKeyedCopy() {
    const dict = window.UroDynamicStaticCopy && window.UroDynamicStaticCopy.en;
    if (!dict || window.UroDynamicLang !== "en") return;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n-aria")];
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n-title")];
      if (typeof value === "string") {
        el.title = value;
        if (el.getAttribute("title") !== null) el.setAttribute("title", value);
      }
    });
    document.querySelectorAll("[data-i18n-content]").forEach((el) => {
      const value = dict[el.getAttribute("data-i18n-content")];
      if (typeof value === "string") el.setAttribute("content", value);
    });
    document.querySelectorAll("a[href]").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || /^(https?:|mailto:|#)/.test(href) || href.endsWith(".md")) return;
      if (!href.includes(".html")) return;
      const url = new URL(href, window.location.href);
      url.searchParams.set("lang", window.UroDynamicLang);
      const file = url.pathname.split("/").pop();
      link.setAttribute("href", `${file}${url.search}`);
    });
  }

  window.UroDynamicApplyStaticCopy = function applyStaticCopy() {
    applyKeyedCopy();
    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      const selected = button.getAttribute("data-lang-option") === window.UroDynamicLang;
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
  };

  window.UroDynamicSetLang = function setLang(next) {
    if (next !== "en" && next !== "es") return;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (error) {
      // The URL still carries the choice.
    }
    const url = new URL(window.location.href);
    url.searchParams.set("lang", next);
    window.location.assign(url.toString());
  };

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang-option]");
    if (!button) return;
    const next = button.getAttribute("data-lang-option");
    if (next && next !== window.UroDynamicLang) window.UroDynamicSetLang(next);
  });
})();

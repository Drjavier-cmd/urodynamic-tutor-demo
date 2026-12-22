(function loadUrodynamicLocaleBundles() {
  const revision = "20261221-ch2-fill-v1";
  const english = window.UroDynamicLang === "en";
  const files = english
    ? [
        "course-content.en.js",
        "practice-data.en.js",
        "lab-data.en.js",
        "challenge-data.en.js",
        "competency-model.en.js",
        "chrome.en.js"
      ]
    : [
        "course-content.js",
        "practice-data.js",
        "lab-data.js",
        "challenge-data.js",
        "competency-model.js"
      ];

  window.UroDynamicLocaleBundles = files.slice();

  files.forEach((file) => {
    document.write(`<script src="${file}?v=${revision}"><\/script>`);
  });
})();

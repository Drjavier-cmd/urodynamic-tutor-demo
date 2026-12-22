const BUILD_REVISION = "20261221-ch2-fill-v1";
const LEARNING_VIEWS = ["cover", "lesson", "lab", "questions", "practice", "assessment"];
const competencyModel = window.UroDynamicCompetencyModel;
const assessmentEngine = window.UroDynamicAssessmentEngine;
const assessmentUIFactory = window.UroDynamicAssessmentUI;

if (!competencyModel || !assessmentEngine || !assessmentUIFactory) {
  throw new Error("No se pudieron cargar los módulos de competencias y evaluación.");
}

const { chapters } = window.UroDynamicCourseContent || {};
const {
  chapterPracticeCases,
  practiceTraceProfiles,
  practiceCaseMap
} = window.UroDynamicPracticeData || {};
const { interactiveDemos, chapterLabDemos } = window.UroDynamicLabData || {};
const { chapterChallenges, challengeAnswerOffsets } = window.UroDynamicChallengeData || {};
const t = (...args) => window.UroT(...args);
function chromeOr(key, fallback) {
  if (window.UroDynamicLang === "en" && window.UroDynamicChromeEN && window.UroDynamicChromeEN[key]) {
    return window.UroDynamicChromeEN[key];
  }
  return fallback;
}

if (
  !chapters
  || !chapterPracticeCases
  || !practiceTraceProfiles
  || !practiceCaseMap
  || !interactiveDemos
  || !chapterLabDemos
  || !chapterChallenges
  || !challengeAnswerOffsets
) {
  throw new Error("No se pudieron cargar los módulos de contenido del curso.");
}

function orderedAnswers(answers, offset = 0) {
  const withOrigin = answers.map((answer, originalIndex) => ({ answer, originalIndex }));
  const safeOffset = ((offset % answers.length) + answers.length) % answers.length;
  return [...withOrigin.slice(safeOffset), ...withOrigin.slice(0, safeOffset)];
}

function displayedCorrectLetter(answers, offset = 0) {
  const correctIndex = orderedAnswers(answers, offset).findIndex(({ answer }) => answer[1]);
  return correctIndex >= 0 ? String.fromCharCode(65 + correctIndex) : "?";
}

const assessmentBlueprintValidation = assessmentEngine.validateBlueprint(competencyModel);

window.__urodynamicTutorDiagnostics = {
  buildRevision: BUILD_REVISION,
  features: {
    persistentTheme: true,
    traceLocalizationChallenge: true,
    syntheticChapterTraces: true,
    coordinationEmgLab: true,
    storageMapLab: true,
    neuroLesionLab: true,
    eightStepClinicalReasoning: true,
    foundationsRewriteV1: true,
    pressurePhysicsLab: true,
    courseCoverV2: true,
    pressureVocabularyIntro: true,
    competencyMastery: true,
    structuredPrePost: true,
    capstoneAssessment: true,
    reasonedReportBuilder: true,
    adaptiveFeedback: true,
    scientificGovernance: false,
    accessibleTraceTable: true,
    signalFocusMode: true,
    artifactSideBySideComparison: true,
    reasoningStepFeedback: true,
    guidedLabMissions: true,
    compactReadingRoutine: true,
    interactiveTraceInspector: true
  },
  assessmentBlueprint: assessmentBlueprintValidation,
  chapterScreenCounts: Object.fromEntries(
    Object.entries(chapters).map(([chapterId, chapter]) => [chapterId, chapter.screens.length])
  ),
  challengeCorrectLetters: Object.fromEntries(
    Object.entries(chapterChallenges).map(([chapterId, challenges]) => [
      chapterId,
      challenges.map((challenge, index) => displayedCorrectLetter(challenge.answers, challengeAnswerOffsets[chapterId]?.[index] || 0))
    ])
  ),
  practiceCorrectLetters: Object.fromEntries(
    Object.entries(chapterPracticeCases).map(([chapterId, cases]) => [
      chapterId,
      cases.map((practiceCase) => displayedCorrectLetter(practiceCase.answers, practiceCase.answerOffset || 0))
    ])
  ),
  practiceTraceProfiles: Object.fromEntries(
    Object.entries(chapterPracticeCases).map(([chapterId, cases]) => [chapterId, cases.map((practiceCase) => practiceCase.id)])
  ),
  traceProfileSignatures: Object.fromEntries(
    Object.entries(practiceTraceProfiles).map(([caseId, profile]) => [caseId, JSON.stringify(profile)])
  )
};

const readingRoutine = chromeOr("readingRoutine", [
  {
    id: "question",
    label: "Pregunta",
    text: "Recuerda qué fenómeno se intenta reproducir, explicar o descartar."
  },
  {
    id: "phase",
    label: "Fase",
    text: "Ubica almacenamiento, maniobra, transición o vaciado antes de interpretar."
  },
  {
    id: "quality",
    label: "Calidad",
    text: "Decide si el tramo es interpretable, parcial o no interpretable."
  },
  {
    id: "signal",
    label: "Señal",
    text: "Separa dato medido, canal afectado y coherencia entre presiones."
  },
  {
    id: "event",
    label: "Evento",
    text: "Relaciona tos, valsalva, posición, sensación, fuga, orden o fin de flujo."
  },
  {
    id: "inference",
    label: "Inferencia",
    text: "Propón qué representa la señal sin convertirla todavía en diagnóstico."
  },
  {
    id: "limit",
    label: "Límite",
    text: "Declara qué no se puede concluir con ese segmento o ese estudio."
  },
  {
    id: "response",
    label: "Respuesta",
    text: "Vuelve a la pregunta y formula una respuesta funcional, útil y proporcional."
  }
]);

function routineStepMeta(stepId) {
  const index = readingRoutine.findIndex((step) => step.id === stepId);
  const resolvedIndex = index >= 0 ? index : readingRoutine.findIndex((step) => step.id === "inference");
  return {
    ...readingRoutine[resolvedIndex],
    number: resolvedIndex + 1
  };
}

function reasoningStepBadgeClass(answered, correct) {
  if (!answered) return "reasoning-step-badge";
  return `reasoning-step-badge answered ${correct ? "good" : "warn"}`;
}

function reasoningStepBadgeContent(stepId) {
  const step = routineStepMeta(stepId);
  return `
    <span>${t("Paso evaluado", "Assessed step")}</span>
    <strong>${String(step.number).padStart(2, "0")} · ${escapeHtml(step.label)}</strong>
    <small>${escapeHtml(step.text)}</small>
  `;
}

function reasoningStepBadgeMarkup(stepId, answered = false, correct = false) {
  return `<div class="${reasoningStepBadgeClass(answered, correct)}">${reasoningStepBadgeContent(stepId)}</div>`;
}

const chapterFocus = {
  thinking: "question",
  physiology: "phase",
  tracing: "phase",
  pressurePhysics: "quality",
  instrument: "signal",
  artifacts: "quality",
  storageDisorders: "inference",
  voidingDisorders: "inference",
  coordinationDisorders: "event",
  neuroUrology: "inference"
};

const chapterScenarioDefaults = Object.fromEntries(
  Object.entries(chapterPracticeCases).map(([chapterId, cases]) => [chapterId, cases[0].id])
);

const STORAGE_KEY = "urodynamicTutorState:v1";

const defaultState = {
  chapter: "thinking",
  screen: 0,
  view: "cover",
  resumeView: "lesson",
  scenario: "thinkingQuestion",
  theme: "light",
  layers: {
    pves: true,
    pabd: true,
    pdet: true,
    flow: true,
    volume: true,
    emg: true,
    events: true
  },
  focusLayer: null,
  demoControls: {
    accommodationVolume: 62,
    accommodationStiffness: 28,
    accommodationStage: "progressive",
    outletDiameter: 78,
    outletCompression: 8,
    outletStiffness: 14,
    resistancePattern: "open",
    clinicalStage: "question",
    functionalProgram: "storage",
    signalChannel: "pves",
    tracePosition: 12,
    waterPressure: 24,
    transducerHeight: 0,
    zeroOffset: 0,
    transmissionPattern: "continuous",
    pressurePattern: "cough",
    artifactPattern: "flatPabd",
    storagePattern: "normal",
    voidingPattern: "efficient",
    coordinationPattern: "coordinated",
    neuroPattern: "suprapontine"
  },
  challengeIndex: {
    thinking: 0,
    physiology: 0,
    tracing: 0,
    pressurePhysics: 0,
    instrument: 0,
    artifacts: 0,
    storageDisorders: 0,
    voidingDisorders: 0,
    coordinationDisorders: 0,
    neuroUrology: 0
  },
  challengeAnswers: {
    thinking: {},
    physiology: {},
    tracing: {},
    pressurePhysics: {},
    instrument: {},
    artifacts: {},
    storageDisorders: {},
    voidingDisorders: {},
    coordinationDisorders: {},
    neuroUrology: {}
  },
  practiceAnswers: {},
  traceChallengeResults: {},
  labDemo: {
    thinking: "clinicalReasoning",
    physiology: "accommodation",
    tracing: "curveTimeline",
    pressurePhysics: "waterColumn",
    instrument: "signalMap",
    artifacts: "artifactDetective",
    storageDisorders: "storageMap",
    voidingDisorders: "pressureFlowMatrix",
    coordinationDisorders: "coordinationTimeline",
    neuroUrology: "neuroLesionMap"
  },
  traceChallenge: {
    active: false,
    scenario: null,
    position: null,
    verdict: null,
    noEvent: false
  },
  assessment: assessmentEngine.createDefaultAssessmentState(competencyModel)
};

const state = loadState();
let traceRuntime = null;
let traceInspectionPosition = 0.12;

const els = {
  mainStage: document.querySelector(".main-stage"),
  sideRail: document.querySelector(".side-rail"),
  openCover: document.getElementById("openCover"),
  courseCover: document.getElementById("courseCover"),
  startCourse: document.getElementById("startCourse"),
  coverStartLabel: document.getElementById("coverStartLabel"),
  coverResume: document.getElementById("coverResume"),
  browseChapters: document.getElementById("browseChapters"),
  stageHeader: document.getElementById("stageHeader"),
  workspaceTabs: document.getElementById("workspaceTabs"),
  courseNavToggle: document.getElementById("courseNavToggle"),
  themeToggle: document.getElementById("themeToggle"),
  themeIcon: document.getElementById("themeIcon"),
  themeLabel: document.getElementById("themeLabel"),
  courseMap: document.getElementById("courseMap"),
  chapterTitle: document.getElementById("chapterTitle"),
  stageBlock: document.getElementById("stageBlock"),
  progressLabel: document.getElementById("progressLabel"),
  progressDetail: document.getElementById("progressDetail"),
  progressFill: document.getElementById("progressFill"),
  screenKicker: document.getElementById("screenKicker"),
  screenTitle: document.getElementById("screenTitle"),
  lessonView: document.getElementById("lessonView"),
  lessonPanel: document.getElementById("lessonPanel"),
  chapterOpeningMarker: document.getElementById("chapterOpeningMarker"),
  chapterNumberLarge: document.getElementById("chapterNumberLarge"),
  screenText: document.getElementById("screenText"),
  lessonPrompt: document.getElementById("lessonPrompt"),
  visualDemo: document.getElementById("visualDemo"),
  challengeLab: document.getElementById("challengeLab"),
  labChapterTitle: document.getElementById("labChapterTitle"),
  labChapterDescription: document.getElementById("labChapterDescription"),
  openLab: document.getElementById("openLab"),
  openQuestions: document.getElementById("openQuestions"),
  openPractice: document.getElementById("openPractice"),
  continueChapter: document.getElementById("continueChapter"),
  keyIdeaLabel: document.getElementById("keyIdeaLabel"),
  keyIdea: document.getElementById("keyIdea"),
  screenDots: document.getElementById("screenDots"),
  prevScreen: document.getElementById("prevScreen"),
  nextScreen: document.getElementById("nextScreen"),
  mentalModelTitle: document.getElementById("mentalModelTitle"),
  contextPanel: document.getElementById("contextPanel"),
  mentalModelText: document.getElementById("mentalModelText"),
  notThis: document.getElementById("notThis"),
  isThis: document.getElementById("isThis"),
  practiceChapterLabel: document.getElementById("practiceChapterLabel"),
  scenarioTabs: document.getElementById("scenarioTabs"),
  traceTitle: document.getElementById("traceTitle"),
  traceEventCard: document.getElementById("traceEventCard"),
  traceSvg: document.getElementById("traceSvg"),
  traceScrubber: document.getElementById("traceScrubber"),
  traceInspector: document.getElementById("traceInspector"),
  traceTextSummary: document.getElementById("traceTextSummary"),
  traceDataTable: document.getElementById("traceDataTable"),
  emgLayerControl: document.getElementById("emgLayerControl"),
  volumeLayerControl: document.getElementById("volumeLayerControl"),
  traceEventCaption: document.getElementById("traceEventCaption"),
  traceYLabels: document.getElementById("traceYLabels"),
  traceFocusControls: document.getElementById("traceFocusControls"),
  traceChallenge: document.getElementById("traceChallenge"),
  traceChallengePrompt: document.getElementById("traceChallengePrompt"),
  traceChallengeInstructions: document.getElementById("traceChallengeInstructions"),
  traceChallengeFeedback: document.getElementById("traceChallengeFeedback"),
  startTraceChallenge: document.getElementById("startTraceChallenge"),
  noFocalEvent: document.getElementById("noFocalEvent"),
  resetTraceChallenge: document.getElementById("resetTraceChallenge"),
  coachQuestion: document.getElementById("coachQuestion"),
  coachStep: document.getElementById("coachStep"),
  answerGrid: document.getElementById("answerGrid"),
  coachFeedback: document.getElementById("coachFeedback"),
  routineSteps: document.getElementById("routineSteps"),
  routineFocus: document.getElementById("routineFocus"),
  resetProgress: document.getElementById("resetProgress"),
  assessmentView: document.getElementById("assessmentView"),
  masterySummary: document.getElementById("masterySummary"),
  competencyGrid: document.getElementById("competencyGrid"),
  assessmentContent: document.getElementById("assessmentContent"),
  assessmentTabs: document.querySelectorAll("[data-assessment-section]")
};

function cloneDefaultState() {
  return JSON.parse(JSON.stringify(defaultState));
}

function normalizeDemoControls(savedControls = {}) {
  const controls = {
    ...defaultState.demoControls,
    ...savedControls
  };

  if (!savedControls.resistancePattern && ["outletDiameter", "outletCompression", "outletStiffness"].some((key) => key in savedControls)) {
    controls.resistancePattern = "manual";
  }

  return controls;
}

function normalizeChallengeState(savedIndexes = {}, savedAnswers = {}) {
  const challengeIndex = {};
  const challengeAnswers = {};

  Object.entries(chapterChallenges).forEach(([chapterId, challenges]) => {
    const savedIndex = Number.isInteger(savedIndexes[chapterId]) ? savedIndexes[chapterId] : 0;
    challengeIndex[chapterId] = clamp(savedIndex, 0, challenges.length - 1);
    challengeAnswers[chapterId] =
      savedAnswers[chapterId] && typeof savedAnswers[chapterId] === "object" && !Array.isArray(savedAnswers[chapterId])
        ? { ...savedAnswers[chapterId] }
        : {};
  });

  return { challengeIndex, challengeAnswers };
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || !chapters[saved.chapter]) {
      return applyUrlState(cloneDefaultState());
    }

    const normalizedChallenges = normalizeChallengeState(saved.challengeIndex, saved.challengeAnswers);
    const savedScenario = chapterPracticeCases[saved.chapter].some((practiceCase) => practiceCase.id === saved.scenario)
      ? saved.scenario
      : chapterScenarioDefaults[saved.chapter];

    return applyUrlState({
      chapter: saved.chapter,
      screen: Number.isInteger(saved.screen) ? Math.max(0, Math.min(saved.screen, chapters[saved.chapter].screens.length - 1)) : 0,
      view: LEARNING_VIEWS.includes(saved.view) ? saved.view : "cover",
      resumeView: LEARNING_VIEWS.filter((view) => view !== "cover").includes(saved.resumeView)
        ? saved.resumeView
        : (LEARNING_VIEWS.filter((view) => view !== "cover").includes(saved.view) ? saved.view : "lesson"),
      scenario: savedScenario,
      theme: saved.theme === "dark" ? "dark" : "light",
      layers: {
        ...defaultState.layers,
        ...(saved.layers || {})
      },
      focusLayer: ["pves", "pabd", "pdet", "flow", "volume", "emg"].includes(saved.focusLayer)
        ? saved.focusLayer
        : null,
      demoControls: normalizeDemoControls(saved.demoControls),
      labDemo: {
        ...defaultState.labDemo,
        ...(saved.labDemo || {})
      },
      practiceAnswers:
        saved.practiceAnswers && typeof saved.practiceAnswers === "object" && !Array.isArray(saved.practiceAnswers)
          ? { ...saved.practiceAnswers }
          : {},
      traceChallengeResults:
        saved.traceChallengeResults && typeof saved.traceChallengeResults === "object" && !Array.isArray(saved.traceChallengeResults)
          ? { ...saved.traceChallengeResults }
          : {},
      traceChallenge: {
        ...defaultState.traceChallenge,
        ...(saved.traceChallenge || {}),
        active: false,
        scenario: null,
        position: null,
        verdict: null,
        noEvent: false
      },
      assessment: assessmentEngine.normalizeAssessmentState(saved.assessment, competencyModel),
      ...normalizedChallenges
    });
  } catch {
    return applyUrlState(cloneDefaultState());
  }
}

function screenParamFromUrl(params) {
  if (!params.has("screen")) return null;
  const raw = params.get("screen");
  if (raw === null || String(raw).trim() === "") return null;
  const screen = Number(raw);
  // Number(null) is 0, so a missing param must never reach this check.
  return Number.isInteger(screen) ? screen : null;
}

function applyUrlState(baseState) {
  const params = new URLSearchParams(window.location.search);
  const chapter = params.get("chapter");
  const scenario = params.get("scenario");
  const view = params.get("view");
  const screen = screenParamFromUrl(params);
  const hasChapter = Boolean(chapter && chapters[chapter]);
  const hasView = LEARNING_VIEWS.includes(view);
  const hasScenario = Boolean(scenario);

  if (!hasChapter && !hasScenario && screen === null && !hasView) {
    return baseState;
  }

  if (hasChapter) {
    baseState.chapter = chapter;
    baseState.screen = 0;
    baseState.scenario = chapterScenarioDefaults[chapter];
    baseState.view = "lesson";
    baseState.resumeView = "lesson";
  }

  if (screen !== null) {
    baseState.screen = clamp(screen - 1, 0, chapters[baseState.chapter].screens.length - 1);
  }

  if (scenario && chapterPracticeCases[baseState.chapter].some((practiceCase) => practiceCase.id === scenario)) {
    baseState.scenario = scenario;
  }

  if (hasView) {
    baseState.view = view;
    if (view !== "cover") baseState.resumeView = view;
  }

  return baseState;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // The app remains fully usable if a browser blocks local persistence.
  }
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function resetState() {
  const theme = state.theme;
  Object.assign(state, cloneDefaultState());
  state.theme = theme;
  traceInspectionPosition = 0.12;
}

function applyTheme() {
  const dark = state.theme === "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  els.themeToggle.setAttribute("aria-pressed", String(dark));
  els.themeToggle.title = dark ? t("Activar modo claro", "Switch to light mode") : t("Activar modo oscuro", "Switch to dark mode");
  els.themeIcon.textContent = dark ? "☀" : "☾";
  els.themeLabel.textContent = dark ? t("Activar modo claro", "Switch to light mode") : t("Activar modo oscuro", "Switch to dark mode");
}

function resetTraceChallengeState(active = false) {
  state.traceChallenge = {
    active,
    scenario: active ? state.scenario : null,
    position: null,
    verdict: null,
    noEvent: false
  };
}

function traceChallengeIsCurrent() {
  return state.traceChallenge.active && state.traceChallenge.scenario === state.scenario;
}

function pressureLabel(value) {
  if (value < 36) return t("baja", "low");
  if (value < 66) return t("intermedia", "intermediate");
  return t("alta", "high");
}

function controlMarkup(id, label) {
  const value = state.demoControls[id];
  const qualitativeValue = id === "outletDiameter"
    ? (value < 34 ? t("estrecho", "narrow") : value < 67 ? t("intermedio", "intermediate") : t("amplio", "wide"))
    : id === "outletCompression"
      ? (value < 34 ? t("mínima", "minimal") : value < 67 ? t("moderada", "moderate") : t("marcada", "marked"))
      : id === "outletStiffness"
        ? (value < 34 ? t("flexible", "flexible") : value < 67 ? t("intermedia", "intermediate") : t("rígida", "rigid"))
        : String(value);
  return `
    <label class="demo-control">
      <span>${label}<output>${qualitativeValue}</output></span>
      <input type="range" min="0" max="100" value="${value}" aria-label="${label}" aria-valuetext="${qualitativeValue}" data-demo-control="${id}" />
    </label>
  `;
}

const demoControlKeys = {
  clinicalReasoning: ["clinicalStage"],
  programSwitch: ["functionalProgram"],
  accommodation: ["accommodationStage"],
  flowResistance: ["outletDiameter", "outletCompression", "outletStiffness", "resistancePattern"],
  curveTimeline: ["tracePosition"],
  waterColumn: ["waterPressure"],
  zeroAndLevel: ["transducerHeight", "zeroOffset"],
  pressureTransmission: ["transmissionPattern"],
  pressureEquation: ["pressurePattern"],
  signalMap: ["signalChannel"],
  artifactDetective: ["artifactPattern"],
  storageMap: ["storagePattern"],
  pressureFlowMatrix: ["voidingPattern"],
  coordinationTimeline: ["coordinationPattern"],
  neuroLesionMap: ["neuroPattern"]
};

function resetDemoControls(demoId) {
  (demoControlKeys[demoId] || []).forEach((key) => {
    state.demoControls[key] = defaultState.demoControls[key];
  });
}

function demoMissionMarkup(demo, demoId) {
  if (!demo.question || !demo.action || !demo.observe) return "";
  const canReset = Boolean(demoControlKeys[demoId]?.length);
  return `
    <section class="demo-mission" aria-label="${t("Misión del laboratorio", "Lab mission")}">
      <div class="demo-mission-question">
        <span>${t("Pregunta de trabajo", "Working question")}</span>
        <strong>${escapeHtml(demo.question)}</strong>
      </div>
      <ol class="demo-mission-steps">
        <li><span>1</span><div><b>${t("Manipula", "Manipulate")}</b><p>${escapeHtml(demo.action)}</p></div></li>
        <li><span>2</span><div><b>${t("Observa", "Observe")}</b><p>${escapeHtml(demo.observe)}</p></div></li>
        <li><span>3</span><div><b>${t("Explica", "Explain")}</b><p>${t("Formula una conclusión proporcional y declara su límite.", "Formulate a proportionate conclusion and state its limit.")}</p></div></li>
      </ol>
      ${canReset ? `<button type="button" class="demo-reset" data-reset-demo="${demoId}" title="${t("Restablecer este laboratorio", "Reset this lab")}"><span aria-hidden="true">↺</span> ${t("Reiniciar", "Reset")}</button>` : ""}
    </section>
  `;
}

const resistancePresets = chromeOr("resistancePresets", {
  open: {
    label: "Salida abierta",
    values: { outletDiameter: 78, outletCompression: 8, outletStiffness: 14 },
    title: "La salida acompaña a la bomba.",
    text: "Diámetro amplio, poca compresión y baja resistencia propia permiten que la energía de la bomba se traduzca en flujo."
  },
  extrinsic: {
    label: "Extrínseca",
    values: { outletDiameter: 72, outletCompression: 78, outletStiffness: 18 },
    title: "La salida se estrecha desde fuera.",
    text: "La resistencia aparece porque algo externo comprime, angula o deforma el trayecto. La salida podría ser competente, pero está siendo apretada."
  },
  intrinsic: {
    label: "Intrínseca",
    values: { outletDiameter: 30, outletCompression: 8, outletStiffness: 78 },
    title: "La salida limita por su propia estructura.",
    text: "El problema está en el conducto: menor calibre, rigidez o baja deformabilidad. No necesitas una fuerza externa para que el flujo caiga."
  },
  mixed: {
    label: "Mixta",
    values: { outletDiameter: 38, outletCompression: 58, outletStiffness: 62 },
    title: "Dos mecanismos pueden sumarse.",
    text: "Una salida ya resistente puede empeorar si además recibe compresión externa. El trazado orienta, pero no adjudica causa anatómica por sí solo."
  },
  manual: {
    label: "Manual",
    values: {},
    title: "Patrón manual.",
    text: "Moviste los controles libremente. Interpreta el resultado como tendencia docente, no como medición clínica."
  }
});

const pressureFlowPatterns = chromeOr("pressureFlowPatterns", {
  efficient: {
    label: "Eficiente",
    headline: "Pdet baja o moderada + flujo adecuado",
    pump: "Suficiente",
    outlet: "Baja resistencia posible",
    emptying: "Eficiente",
    context: "El flujo es adecuado y el vaciamiento se completa.",
    reading: "Una presión detrusoriana baja puede ser normal si vence la resistencia existente y logra vaciar.",
    boundary: "No diagnosticar hipoactividad por la presión aislada, especialmente en mujeres.",
    pdet: "M90 52 L190 52 C220 52 235 31 275 31 L420 31 C458 31 470 52 505 52 L610 52",
    pabd: "M90 112 L610 112",
    flow: "M90 178 L205 178 C225 178 242 142 295 132 C355 120 432 142 462 178 L610 178"
  },
  resistance: {
    label: "Resistencia",
    headline: "Pdet alta + flujo bajo",
    pump: "Trabaja más",
    outlet: "Resistencia aumentada",
    emptying: "Limitado",
    context: "La presión aumenta de forma sostenida, pero se obtiene poco flujo.",
    reading: "El patrón sugiere aumento de resistencia de salida.",
    boundary: "No localiza automáticamente una causa anatómica ni reemplaza la integración clínica.",
    pdet: "M90 52 L190 52 C218 52 230 16 270 16 L455 16 C480 16 492 52 520 52 L610 52",
    pabd: "M90 112 L610 112",
    flow: "M90 178 L215 178 C238 178 250 161 290 158 L430 158 C468 160 480 178 510 178 L610 178"
  },
  underactive: {
    label: "Fuerza insuficiente",
    headline: "Pdet baja o breve + flujo bajo",
    pump: "Débil o breve",
    outlet: "No definida por este dato",
    emptying: "Prolongado o incompleto",
    context: "La contracción no logra producir o sostener un flujo eficiente.",
    reading: "El patrón sugiere fuerza o duración detrusoriana insuficiente para la resistencia presente.",
    boundary: "La presión máxima sola no resume la contractilidad.",
    pdet: "M90 52 L205 52 C225 52 232 39 260 39 L335 39 C360 39 372 52 395 52 L610 52",
    pabd: "M90 112 L610 112",
    flow: "M90 178 L222 178 C250 178 265 162 300 160 L390 160 C430 161 452 178 485 178 L610 178"
  },
  abdominal: {
    label: "Prensa abdominal",
    headline: "Pabd y Pves suben + poco cambio de Pdet",
    pump: "Participación detrusoriana incierta",
    outlet: "Debe evaluarse",
    emptying: "Impulsado por esfuerzo",
    context: "El flujo aparece mientras aumenta de forma sostenida la presión abdominal.",
    reading: "La observación defendible es participación relevante de la prensa abdominal.",
    boundary: "No convertirla automáticamente en hipoactividad, obstrucción o disinergia.",
    pdet: "M90 52 L210 52 C240 52 250 47 285 47 L440 47 C470 47 480 52 510 52 L610 52",
    pabd: "M90 112 L205 112 C230 112 242 78 275 78 L455 78 C478 78 490 112 518 112 L610 112",
    flow: "M90 178 L220 178 C238 178 247 151 270 157 C292 163 305 143 328 153 C352 164 366 145 389 154 C414 163 435 178 470 178 L610 178"
  },
  inhibited: {
    label: "No representativa",
    headline: "Sin contracción ni flujo durante el examen",
    pump: "No demostrada",
    outlet: "No evaluable",
    emptying: "No ocurrió",
    context: "El paciente refiere y demuestra una micción habitual tras retirar los catéteres.",
    reading: "La fase instrumentada no permite distinguir acontractilidad de inhibición.",
    boundary: "Declarar el límite y comparar con flujo libre, contexto y micción posterior.",
    pdet: "M90 52 L610 52",
    pabd: "M90 112 L610 112",
    flow: "M90 178 L610 178"
  }
});

const storagePatterns = chromeOr("storagePatterns", {
  normal: {
    label: "Coordinado",
    headline: "Volumen progresivo con Pdet baja, sin fuga",
    dimension: "Objetivos conservados",
    observed: "El volumen aumenta, Pdet permanece baja y las sensaciones progresan sin urgencia ni pérdida.",
    allowed: "Patrón sintético compatible con almacenamiento coordinado en estas condiciones.",
    boundary: "La normalidad del registro no invalida síntomas que el estudio no reprodujo.",
    markers: [
      { x: 350, label: "deseo", tone: "calm" },
      { x: 515, label: "deseo intenso", tone: "calm" }
    ],
    pves: "M105 58 L680 52",
    pabd: "M105 116 L680 116",
    pdet: "M105 174 L680 174",
    volume: "M105 252 L680 214"
  },
  oversensitivity: {
    label: "Sensibilidad precoz",
    headline: "Sensaciones tempranas con Pdet estable",
    dimension: "Sensibilidad",
    observed: "Conciencia, deseo y urgencia aparecen temprano mientras Pdet no muestra una contracción ni una elevación progresiva.",
    allowed: "El patrón orienta primero a sobresensibilidad durante este llenado.",
    boundary: "Urgencia no equivale a hiperactividad detrusoriana; debe compararse con la experiencia habitual.",
    markers: [
      { x: 205, label: "conciencia", tone: "early" },
      { x: 285, label: "deseo", tone: "early" },
      { x: 380, label: "urgencia", tone: "warn" }
    ],
    pves: "M105 58 L680 52",
    pabd: "M105 116 L680 116",
    pdet: "M105 174 L680 174",
    volume: "M105 252 L680 214"
  },
  detrusorActivity: {
    label: "Contracción",
    headline: "Pdet aumenta durante el llenado",
    dimension: "Estabilidad detrusoriana",
    observed: "Pves y Pdet forman una contracción mientras Pabd permanece estable; el evento coincide con urgencia.",
    allowed: "Si la calidad es adecuada, el patrón demuestra actividad detrusoriana durante el llenado.",
    boundary: "La contracción puede aparecer con o sin sensación y no define por sí sola un síndrome clínico.",
    markers: [{ x: 435, label: "urgencia", tone: "warn" }],
    pves: "M105 58 L350 55 C375 55 390 22 425 22 L470 22 C500 22 512 54 540 54 L680 52",
    pabd: "M105 116 L680 116",
    pdet: "M105 174 L350 174 C375 174 390 137 425 137 L470 137 C500 137 512 174 540 174 L680 174",
    volume: "M105 252 L680 214"
  },
  lowCompliance: {
    label: "Presión progresiva",
    headline: "El volumen comienza a costar Pdet",
    dimension: "Complacencia",
    observed: "Pdet asciende de manera progresiva con el volumen, sin depender de un pico fásico aislado.",
    allowed: "El patrón obliga a evaluar complacencia y validez de los puntos presión-volumen.",
    boundary: "Velocidad de llenado, deriva y Pabd inestable pueden fabricar una falsa pendiente.",
    markers: [{ x: 500, label: "presión creciente", tone: "warn" }],
    pves: "M105 58 L215 58 C300 57 410 42 535 22 L680 18",
    pabd: "M105 116 L680 116",
    pdet: "M105 174 L215 174 C300 173 410 157 535 137 L680 132",
    volume: "M105 252 L680 214"
  },
  stressLeak: {
    label: "Fuga con esfuerzo",
    headline: "Pabd y Pves suben; Pdet permanece estable",
    dimension: "Competencia de salida",
    observed: "Una maniobra abdominal bien transmitida coincide con una fuga observada sin contracción detrusoriana.",
    allowed: "La secuencia es compatible con incontinencia urodinámica de esfuerzo en esas condiciones.",
    boundary: "La presión de fuga depende de volumen, posición, maniobra y técnica; no gradúa por sí sola la severidad.",
    markers: [{ x: 430, label: "tos + fuga", tone: "leak" }],
    leakX: 448,
    pves: "M105 58 L390 55 L420 20 L450 55 L680 52",
    pabd: "M105 116 L390 116 L420 80 L450 116 L680 116",
    pdet: "M105 174 L680 174",
    volume: "M105 252 L680 214"
  },
  pressureLeak: {
    label: "Fuga a presión basal",
    headline: "Pdet progresa con el volumen y luego aparece fuga",
    dimension: "Seguridad + salida",
    observed: "La presión basal aumenta gradualmente hasta que aparece pérdida, sin un esfuerzo abdominal ni una contracción fásica que la explique.",
    allowed: "El patrón orienta a almacenamiento de alta presión con fuga y exige valorar seguridad del reservorio.",
    boundary: "No debe confundirse con presión abdominal de fuga ni con una contracción detrusoriana aislada.",
    markers: [{ x: 545, label: "fuga", tone: "leak" }],
    leakX: 560,
    pves: "M105 58 L220 58 C315 58 425 42 540 20 L680 19",
    pabd: "M105 116 L680 116",
    pdet: "M105 174 L220 174 C315 174 425 157 540 136 L680 135",
    volume: "M105 252 L680 214"
  }
});

const coordinationPatterns = chromeOr("coordinationPatterns", {
  coordinated: {
    label: "Coordinado",
    headline: "Pdet útil + salida relajada + flujo continuo",
    context: "Micción representativa sin enfermedad neurológica relevante.",
    outlet: "Se relaja antes del flujo y permanece abierta",
    outletClass: "open",
    observed: "La contracción detrusoriana se transforma en flujo sin reactivación perineal relevante.",
    allowed: "Vaciado coordinado en este registro sintético.",
    missing: "La eficiencia final todavía debe relacionarse con volumen y residuo.",
    pdet: "M100 58 L205 58 C225 58 238 32 270 32 L490 32 C520 32 530 58 560 58 L665 58",
    pabd: "M100 120 L665 120",
    flow: "M100 184 L220 184 C245 184 260 148 305 143 C365 136 450 146 485 184 L665 184",
    emg: "M100 246 L205 246 C220 246 230 253 250 253 L510 253 C530 253 540 246 560 246 L665 246"
  },
  delayed: {
    label: "Apertura tardía",
    headline: "Pdet comienza y la salida cede después",
    context: "La demora es mayor que un simple desfase técnico en este ejemplo docente.",
    outlet: "Permanece activa al inicio y luego se relaja",
    outletClass: "delayed",
    observed: "Pdet aumenta antes del flujo; el EMG desciende cuando finalmente aparece el flujo.",
    allowed: "Demora de apertura compatible con relajación tardía si las señales se corroboran.",
    missing: "Un retraso breve puede ser fisiológico; se necesita magnitud, calidad y apoyo de EMG o imagen.",
    pdet: "M100 58 L195 58 C218 58 230 29 265 29 L500 29 C525 29 535 58 565 58 L665 58",
    pabd: "M100 120 L665 120",
    flow: "M100 184 L305 184 C330 184 345 154 382 148 C430 142 475 156 500 184 L665 184",
    emg: "M100 246 L195 246 C210 246 220 215 245 215 L295 215 C315 215 325 250 350 250 L665 250"
  },
  dysfunctional: {
    label: "Relajación variable",
    headline: "Pdet sostenida + flujo y salida intermitentes",
    context: "No existe una enfermedad neurológica demostrada.",
    outlet: "Se abre y vuelve a activarse durante el vaciado",
    outletClass: "variable",
    observed: "Los cortes del flujo coinciden con reaparición de actividad perineal mientras Pdet continúa.",
    allowed: "Posible vaciado disfuncional si se excluyen prensa, artefacto y resistencia anatómica.",
    missing: "La curva intermitente sola no demuestra el mecanismo; primero debe describirse la relación.",
    pdet: "M100 58 L195 58 C220 58 230 31 265 31 L505 31 C530 31 540 58 565 58 L665 58",
    pabd: "M100 120 L665 120",
    flow: "M100 184 L225 184 Q245 143 270 184 Q292 143 317 184 Q339 143 364 184 Q386 143 411 184 Q433 147 458 184 L665 184",
    emg: "M100 246 L215 246 Q238 210 260 246 Q282 210 304 246 Q326 210 348 246 Q370 210 392 246 Q414 210 436 246 L665 246"
  },
  dyssynergia: {
    label: "Contexto neurológico",
    headline: "Pdet y salida activas de manera simultánea",
    context: "Existe una alteración neurológica relevante para el vaciado.",
    outlet: "Permanece activa mientras el detrusor intenta vaciar",
    outletClass: "closed",
    observed: "Pdet elevada coincide con actividad perineal persistente y flujo limitado o intermitente.",
    allowed: "Hallazgos compatibles con disinergia detrusor-esfínter en este contexto.",
    missing: "El EMG y la curva aislados no bastan; la imagen puede ayudar a localizar el cierre.",
    pdet: "M100 58 L190 58 C215 58 225 18 260 18 L510 18 C535 18 545 58 570 58 L665 58",
    pabd: "M100 120 L665 120",
    flow: "M100 184 L230 184 Q252 164 275 184 Q297 164 320 184 Q342 164 365 184 Q387 164 410 184 Q432 167 455 184 L665 184",
    emg: "M100 246 L205 246 Q225 203 245 230 Q265 203 285 230 Q305 203 325 230 Q345 203 365 230 Q385 203 405 230 Q425 203 445 230 L505 225 C530 225 545 246 570 246 L665 246"
  },
  abdominalMimic: {
    label: "Prensa imitadora",
    headline: "Pabd y flujo por pulsos + Pdet no sostenida",
    context: "El paciente realiza pujos repetidos durante el intento de vaciado.",
    outlet: "No puede inferirse solo por la forma del flujo",
    outletClass: "uncertain",
    observed: "Cada pulso de flujo coincide con Pabd; el EMG también cambia con esfuerzo o movimiento.",
    allowed: "Micción con participación abdominal que imita una alteración de coordinación.",
    missing: "Debe determinarse si la salida ofrece resistencia y si existe una contracción detrusoriana útil.",
    pdet: "M100 58 L225 58 Q248 51 270 58 Q292 51 314 58 Q336 51 358 58 Q380 51 402 58 Q424 51 446 58 L665 58",
    pabd: "M100 120 L220 120 Q243 83 266 120 Q289 83 312 120 Q335 83 358 120 Q381 83 404 120 Q427 83 450 120 L665 120",
    flow: "M100 184 L225 184 Q248 151 271 184 Q294 151 317 184 Q340 151 363 184 Q386 151 409 184 Q432 151 455 184 L665 184",
    emg: "M100 246 L220 246 Q243 222 266 246 Q289 222 312 246 Q335 222 358 246 Q381 222 404 246 Q427 222 450 246 L665 246"
  }
});

const neuroLesionPatterns = chromeOr("neuroLesionPatterns", {
  suprapontine: {
    label: "Suprapontina",
    active: ["brain"],
    hypothesis: "Pérdida de inhibición con coordinación habitualmente conservada",
    storage: "Hiperactividad detrusoriana neurogénica, urgencia o incontinencia pueden aparecer.",
    voiding: "La salida suele acompañar la contracción, salvo causas concomitantes.",
    priority: "No atribuir residuo, retención o incontinencia funcional únicamente a la lesión cerebral.",
    caveat: "Patrón clásico, no regla individual. Cognición, movilidad, fármacos y obstrucción pueden modificarlo."
  },
  suprasacral: {
    label: "Pontina / suprasacra",
    active: ["pons", "cord"],
    hypothesis: "Contracción refleja conservada con posible pérdida de coordinación",
    storage: "Hiperactividad, baja complacencia y presión elevada son posibles.",
    voiding: "Puede existir disinergia, flujo limitado, presión alta y residuo.",
    priority: "Evaluar seguridad de almacenamiento y relación entre detrusor y salida.",
    caveat: "La disinergia debe demostrarse; no se deduce solo del nivel medular."
  },
  spinalShock: {
    label: "Shock medular",
    active: ["cord"],
    hypothesis: "Pérdida refleja transitoria después de una lesión aguda",
    storage: "Sensibilidad reducida o ausente y retención indolora son esperables en esta fase.",
    voiding: "Puede no observarse contracción ni flujo; el patrón puede cambiar al reaparecer reflejos.",
    priority: "Registrar el tiempo desde la lesión y planificar reevaluación.",
    caveat: "Una fase aguda no establece el comportamiento definitivo de la vejiga."
  },
  sacralPeripheral: {
    label: "Sacra / periférica",
    active: ["sacral", "nerves"],
    hypothesis: "Falla aferente o eferente con compromiso variable de bomba y cierre",
    storage: "Sensibilidad reducida, gran capacidad o incompetencia esfinteriana pueden coexistir.",
    voiding: "Hipoactividad, acontractilidad, micción abdominal, residuo o retención son posibles.",
    priority: "Evaluar sensibilidad, contractilidad y competencia de salida por separado.",
    caveat: "Retención e incontinencia no son contradictorias cuando fallan bomba y esfínter."
  },
  mixed: {
    label: "Mixta / multifocal",
    active: ["brain", "pons", "cord", "sacral", "nerves"],
    hypothesis: "Más de un circuito puede estar comprometido",
    storage: "Actividad detrusoriana, sensibilidad y complacencia pueden combinar alteraciones.",
    voiding: "Coordinación, contractilidad y resistencia pueden producir un patrón mixto.",
    priority: "Describir cada fase sin forzar una etiqueta única.",
    caveat: "Esclerosis múltiple, cono medular, diabetes y otras enfermedades pueden variar con el tiempo."
  }
});

const clinicalReasoningStages = chromeOr("clinicalReasoningStages", {
  question: {
    label: "Pregunta",
    title: "¿Qué queremos observar?",
    text: "La paciente refiere pérdida de orina al toser. El relato debe convertirse en una relación que el examen pueda intentar reproducir.",
    evidence: ["Relato: pérdida al toser", "Situación que se intentará reproducir: la tos"],
    result: "Pregunta funcional: ¿se reproduce la pérdida referida al toser durante el estudio y bajo qué condiciones?",
    boundary: "La pregunta no presupone el mecanismo ni establece un diagnóstico."
  },
  phase: {
    label: "Fase",
    title: "¿Cuándo y bajo qué condiciones se buscó?",
    text: "Por ahora basta con registrar el momento, la posición y la maniobra. Las fases formales del estudio se enseñarán más adelante.",
    evidence: ["Momento documentado", "Posición registrada", "Tos realizada como maniobra"],
    result: "El fenómeno fue buscado en condiciones conocidas y comparables con el relato.",
    boundary: "Una condición de prueba puede no reproducir la situación cotidiana."
  },
  quality: {
    label: "Calidad",
    title: "¿El intento permite responder la pregunta?",
    text: "Antes de interpretar medidas, comprueba que la maniobra realmente ocurrió, que fue documentada y que la observación buscada pudo realizarse.",
    evidence: ["Tos efectivamente realizada", "Condiciones registradas", "Presencia o ausencia de pérdida observada"],
    result: "El intento quedó suficientemente documentado para describir qué ocurrió.",
    boundary: "La calidad técnica de las señales se aprenderá en los capítulos 4 a 6."
  },
  signal: {
    label: "Señal",
    title: "¿Qué quedó registrado u observado?",
    text: "En este primer capítulo se separa el dato de su explicación: se registró la maniobra y se observó si apareció o no la pérdida referida.",
    evidence: ["Marcador de tos", "Observación de la pérdida", "Relación temporal entre ambos"],
    result: "La tos y la pérdida pueden describirse antes de explicar su mecanismo.",
    boundary: "El significado de cada canal se enseñará después; aquí no debe adivinarse."
  },
  event: {
    label: "Evento",
    title: "¿Qué ocurrió al mismo tiempo?",
    text: "La pérdida debe ser observada y relacionarse temporalmente con la tos. Registrar una maniobra sin documentar qué ocurrió no responde la pregunta.",
    evidence: ["Tos documentada", "Pérdida observada", "Coincidencia temporal"],
    result: "La pérdida ocurrió durante la maniobra que se intentaba reproducir.",
    boundary: "La coincidencia temporal todavía no demuestra por sí sola el mecanismo."
  },
  inference: {
    label: "Inferencia",
    title: "¿Qué relación funcional explica mejor los datos?",
    text: "La coincidencia entre tos y pérdida permite afirmar que el síntoma se reprodujo. Definir el mecanismo exigirá comprender después las fases, las señales y su calidad.",
    evidence: ["Relato previo", "Maniobra reproducida", "Pérdida observada durante la maniobra"],
    result: "El fenómeno referido fue reproducido bajo las condiciones registradas.",
    boundary: "Reproducir el síntoma no equivale todavía a explicar su mecanismo."
  },
  limit: {
    label: "Límite",
    title: "¿Qué no permite afirmar este segmento?",
    text: "El estudio no resume la frecuencia cotidiana, la repercusión, la anatomía ni todos los escenarios en que la paciente pierde.",
    evidence: ["Una condición de prueba", "Una maniobra reproducida", "Contexto clínico aún necesario"],
    result: "La conclusión queda limitada a lo demostrado bajo las condiciones registradas.",
    boundary: "No debe extrapolarse automáticamente a toda la historia ni al tratamiento."
  },
  response: {
    label: "Respuesta",
    title: "¿Cómo se responde la pregunta original?",
    text: "La conclusión responde primero si el fenómeno se reprodujo, bajo qué condiciones y qué permanece todavía sin resolver.",
    evidence: ["Pregunta respondida", "Condiciones documentadas", "Límite explícito"],
    result: "Durante el estudio se reprodujo la pérdida referida al toser, bajo las condiciones registradas.",
    boundary: "El mecanismo y la integración clínica requieren los pasos que se enseñarán después."
  }
});

const functionalPrograms = chromeOr("functionalPrograms", {
  storage: {
    label: "Almacenamiento",
    system: "Reservorio",
    detrusor: "relajado",
    outlet: "cerrada",
    goal: "Ganar volumen a baja presión y sin fuga.",
    prompt: "¿El sistema conserva el programa de almacenamiento?"
  },
  voiding: {
    label: "Vaciado",
    system: "Bomba",
    detrusor: "contráctil",
    outlet: "abierta",
    goal: "Generar flujo mediante contracción y apertura coordinadas.",
    prompt: "¿La bomba y la salida trabajan a favor del flujo?"
  }
});

const accommodationStages = chromeOr("accommodationStages", {
  initial: {
    label: "Llenado inicial",
    normalScale: 0.78,
    alteredScale: 0.72,
    normalPressure: "baja",
    alteredPressure: "baja",
    upperTract: "sin cambio visible",
    ureterWidth: 4,
    pelvisScale: 1
  },
  progressive: {
    label: "Llenado progresivo",
    normalScale: 0.98,
    alteredScale: 0.8,
    normalPressure: "se mantiene baja",
    alteredPressure: "aumenta",
    upperTract: "entra en zona de riesgo",
    ureterWidth: 6,
    pelvisScale: 1.16
  },
  high: {
    label: "Llenado avanzado",
    normalScale: 1.12,
    alteredScale: 0.86,
    normalPressure: "permanece contenida",
    alteredPressure: "elevada",
    upperTract: "dilatación representada como riesgo",
    ureterWidth: 10,
    pelvisScale: 1.34
  }
});

const signalChannels = chromeOr("signalChannels", {
  pves: {
    label: "Pves",
    kind: "Medida",
    source: "Presión registrada dentro de la vejiga.",
    reading: "Incluye la contribución vesical, la presión abdominal transmitida y posibles problemas técnicos.",
    limit: "Aislada no equivale automáticamente a actividad detrusoriana."
  },
  pabd: {
    label: "Pabd",
    kind: "Medida",
    source: "Estimación de la presión abdominal mediante el canal correspondiente.",
    reading: "Permite reconocer cuánto de un cambio vesical puede explicarse por transmisión abdominal.",
    limit: "Si el canal no transmite bien, la Pdet derivada también pierde confiabilidad."
  },
  pdet: {
    label: "Pdet",
    kind: "Derivada",
    source: "Resultado de restar Pabd a Pves.",
    reading: "Ayuda a separar la contribución abdominal de la presión vesical registrada.",
    limit: "No es una tercera presión medida ni corrige canales técnicamente inválidos."
  },
  flow: {
    label: "Flujo",
    kind: "Medida",
    source: "Salida de orina registrada en el tiempo.",
    reading: "Muestra una consecuencia funcional que debe relacionarse con presión y fase.",
    limit: "Flujo aislado no explica por sí solo cómo trabajaron bomba y salida."
  },
  volume: {
    label: "Volumen",
    kind: "Contexto",
    source: "Cantidad acumulada durante llenado o evacuada durante vaciado.",
    reading: "Ubica presiones, sensaciones y eventos dentro de la historia temporal.",
    limit: "El volumen contextualiza una señal; no la interpreta por sí mismo."
  }
});

const traceMoments = chromeOr("traceMoments", [
  {
    position: 12,
    until: 22,
    phase: "Almacenamiento",
    title: "Llenado inicial",
    event: "Sin maniobra",
    reading: "La presión se interpreta dentro de una fase de llenado y junto al volumen acumulado."
  },
  {
    position: 30,
    until: 38,
    phase: "Almacenamiento",
    title: "Tos",
    event: "Evento abdominal breve",
    reading: "Compara Pves y Pabd antes de atribuir el pico al detrusor."
  },
  {
    position: 52,
    until: 62,
    phase: "Almacenamiento",
    title: "Deseo miccional",
    event: "Sensación registrada",
    reading: "La sensación aporta contexto temporal, pero no reemplaza la lectura de presión y volumen."
  },
  {
    position: 70,
    until: 78,
    phase: "Transición",
    title: "Orden de orinar",
    event: "Cambio de programa",
    reading: "Distingue la instrucción de la respuesta fisiológica que realmente aparece después."
  },
  {
    position: 90,
    until: 100,
    phase: "Vaciado",
    title: "Presión y flujo",
    event: "Flujo presente",
    reading: "Durante vaciado, presión y flujo se leen como una relación, no como canales aislados."
  }
]);

const pressurePatterns = chromeOr("pressurePatterns", {
  baseline: {
    label: "Basal",
    pves: 12,
    pabd: 10,
    title: "Dos mediciones cercanas producen una Pdet baja.",
    reading: "La cifra derivada refleja la diferencia entre ambos canales, no una tercera medición independiente."
  },
  cough: {
    label: "Tos",
    pves: 42,
    pabd: 40,
    title: "Pves y Pabd suben casi juntas.",
    reading: "La presión transmitida se cancela en gran parte al calcular Pdet. Esto es coherente con un evento abdominal bien transmitido."
  },
  vesicalRise: {
    label: "Pves asciende",
    pves: 35,
    pabd: 10,
    title: "Pves aumenta sin un cambio equivalente de Pabd.",
    reading: "Pdet aumenta por la resta. La fase, el evento y la calidad todavía deben confirmarse antes de nombrar el fenómeno."
  },
  isolatedPabd: {
    label: "Pabd aislada",
    pves: 12,
    pabd: 32,
    title: "Pabd cambia sin acompañamiento de Pves.",
    reading: "El cálculo genera una Pdet negativa. Eso obliga a revisar coherencia técnica o actividad rectal; no demuestra una presión vesical negativa."
  }
});

const artifactPatterns = chromeOr("artifactPatterns", {
  cough: {
    label: "Tos transmitida",
    status: "Control coherente",
    pves: "M90 48 L225 48 L242 48 L252 19 L263 48 L590 48",
    pabd: "M90 103 L225 103 L242 103 L252 75 L263 103 L590 103",
    pdet: "M90 158 L590 158",
    clue: "Pves y Pabd muestran picos semejantes; Pdet permanece cerca de su línea de base.",
    check: "Confirmar que la tos quedó registrada y que la transmisión es comparable en ambos canales.",
    limit: "Este control no diagnostica por sí solo continencia ni actividad detrusoriana."
  },
  rectal: {
    label: "Contracción rectal",
    status: "Evento abdominal localizado",
    pves: "M90 48 L590 48",
    pabd: "M90 103 L270 103 C286 103 292 72 315 72 C338 72 344 103 360 103 L590 103",
    pdet: "M90 158 L270 158 C286 158 292 188 315 188 C338 188 344 158 360 158 L590 158",
    clue: "Pabd asciende sin un cambio equivalente de Pves y Pdet se desvía hacia valores negativos.",
    check: "Relacionar el evento con actividad rectal y verificar la calidad y posición del canal abdominal.",
    limit: "No interpretar la deflexión negativa de Pdet como un fenómeno propio de la vejiga."
  },
  pvesShift: {
    label: "Salto de Pves",
    status: "Cambio de línea base",
    pves: "M90 48 L290 48 L300 29 L590 29",
    pabd: "M90 103 L590 103",
    pdet: "M90 158 L290 158 L300 139 L590 139",
    clue: "Pves cambia abruptamente de nivel; Pabd permanece estable y Pdet reproduce el salto.",
    check: "Revisar línea vesical, catéter, cero y transmisión antes de continuar interpretando.",
    limit: "El segmento posterior puede no ser comparable con la línea de base previa hasta corregir la causa."
  },
  flatPabd: {
    label: "Pabd plana",
    status: "Canal no confiable",
    pves: "M90 48 L225 48 L242 48 L252 19 L263 48 L590 48",
    pabd: "M90 103 L590 103",
    pdet: "M90 158 L225 158 L242 158 L252 129 L263 158 L590 158",
    clue: "Pabd no responde durante una tos mientras Pves sí cambia; Pdet hereda artificialmente el pico.",
    check: "Verificar conexión, posición, columna de líquido y transmisión del canal abdominal.",
    limit: "Pdet derivada desde una Pabd inválida no permite interpretar fisiología con seguridad."
  }
});

const transmissionPatterns = chromeOr("transmissionPatterns", {
  continuous: {
    label: "Continua",
    status: "Transmisión fiel",
    response: "rápida y completa",
    issue: "Columna líquida continua y línea permeable.",
    reading: "El transductor reproduce el evento breve con una forma y amplitud coherentes.",
    path: "M8 72 L76 72 L88 20 L100 72 L272 72"
  },
  bubble: {
    label: "Burbuja",
    status: "Señal amortiguada",
    response: "menor y más lenta",
    issue: "El aire añade compresibilidad a la línea.",
    reading: "El mismo evento llega deformado; la diferencia entre canales puede fabricar una Pdet falsa.",
    path: "M8 72 L92 72 C104 72 110 46 128 45 C147 45 154 72 170 72 L272 72"
  },
  kink: {
    label: "Acodamiento",
    status: "Transmisión limitada",
    response: "pequeña y retrasada",
    issue: "Un estrechamiento aumenta la resistencia de la línea.",
    reading: "La respuesta puede retrasarse o casi desaparecer aunque la presión del paciente sí haya cambiado.",
    path: "M8 72 L124 72 C136 72 142 58 155 58 C168 58 176 72 190 72 L272 72"
  },
  disconnected: {
    label: "Desconectada",
    status: "Sin transmisión útil",
    response: "ausente",
    issue: "La continuidad hidráulica se perdió.",
    reading: "Una línea plana no demuestra estabilidad fisiológica si el canal está desconectado.",
    path: "M8 72 L272 72"
  }
});

function activeResistancePreset() {
  return resistancePresets[state.demoControls.resistancePattern]
    ? state.demoControls.resistancePattern
    : "manual";
}

function renderClinicalReasoningDemo(demo) {
  const stageKey = clinicalReasoningStages[state.demoControls.clinicalStage]
    ? state.demoControls.clinicalStage
    : "question";
  const stage = clinicalReasoningStages[stageKey];
  const stageEntries = Object.entries(clinicalReasoningStages);
  const activeIndex = stageEntries.findIndex(([key]) => key === stageKey);

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de razonamiento", "Reasoning lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="reasoning-case-banner">
      <span>${t("Caso sintético", "Synthetic case")}</span>
      <strong>${t("La paciente refiere pérdida de orina al toser.", "The patient reports urine loss on coughing.")}</strong>
      <p>${t("El objetivo no es adivinar un diagnóstico, sino construir una respuesta desde una pregunta verificable.", "The goal is not to guess a diagnosis but to build an answer from a verifiable question.")}</p>
    </div>
    <div class="reasoning-path" aria-label="${t("Etapas del razonamiento clínico", "Clinical reasoning stages")}">
      ${stageEntries
        .map(
          ([key, item], index) => `
            <button type="button" class="${key === stageKey ? "active" : ""}" aria-pressed="${key === stageKey}" data-clinical-stage="${key}">
              <span>${index + 1}</span>
              <strong>${item.label}</strong>
            </button>
          `
        )
        .join("")}
    </div>
    <div class="reasoning-progress" aria-hidden="true">
      <span style="width:${((activeIndex + 1) / stageEntries.length) * 100}%"></span>
    </div>
    <div class="reasoning-focus" aria-live="polite">
      <div class="reasoning-index">${activeIndex + 1}</div>
      <div class="reasoning-case-detail">
        <span>${stage.label}</span>
        <h5>${stage.title}</h5>
        <p>${stage.text}</p>
        <div class="reasoning-evidence">
          ${stage.evidence.map((item) => `<span>${item}</span>`).join("")}
        </div>
        <div class="reasoning-result">
          <span>${t("Resultado de esta etapa", "Result of this stage")}</span>
          <strong>${stage.result}</strong>
        </div>
      </div>
      <aside>
        <span>${t("Límite que debemos conservar", "Limit we must keep")}</span>
        <strong>${stage.boundary}</strong>
      </aside>
    </div>
  `;
}

function renderProgramSwitchDemo(demo) {
  const programKey = functionalPrograms[state.demoControls.functionalProgram]
    ? state.demoControls.functionalProgram
    : "storage";
  const program = functionalPrograms[programKey];

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de fisiología", "Physiology lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs program-tabs" aria-label="${t("Programa funcional", "Functional program")}">
      ${Object.entries(functionalPrograms)
        .map(
          ([key, item]) => `<button type="button" class="${key === programKey ? "active" : ""}" aria-pressed="${key === programKey}" data-functional-program="${key}">${item.label}</button>`
        )
        .join("")}
    </div>
    <div class="program-diagram ${programKey}" aria-live="polite">
      <div class="control-center">
        <span>${t("Control neurológico", "Neurological control")}</span>
        <strong>${programKey === "storage" ? t("Mantiene almacenamiento", "Maintains storage") : t("Autoriza vaciado", "Authorizes voiding")}</strong>
      </div>
      <div class="program-arrow"><span></span></div>
      <div class="urinary-program">
        <div class="program-detrusor"><span>Detrusor</span><strong>${program.detrusor}</strong></div>
        <figure class="program-bladder-figure">
          <img src="images/labs/${programKey === "storage" ? "bladder-storage" : "bladder-voiding"}.jpg?v=${BUILD_REVISION}" alt="${programKey === "storage"
            ? t("Vejiga en almacenamiento: pared relajada, salida cerrada y baja presión", "Bladder during storage: relaxed wall, closed outlet, and low pressure")
            : t("Vejiga en vaciado: pared contraída, salida abierta y flujo", "Bladder during voiding: contracted wall, open outlet, and flow")}">
          <figcaption>${program.system}</figcaption>
        </figure>
        <div class="program-outlet"><span>${t("Salida", "Outlet")} ${program.outlet}</span></div>
      </div>
    </div>
    <div class="demo-reading program-reading">
      <strong>${program.goal}</strong>
      <p>${program.prompt}</p>
    </div>
  `;
}

function renderSignalMapDemo(demo) {
  const channelKey = signalChannels[state.demoControls.signalChannel]
    ? state.demoControls.signalChannel
    : "pves";
  const channel = signalChannels[channelKey];

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Mapa del instrumento", "Instrument map")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs signal-tabs" aria-label="${t("Canales del estudio", "Study channels")}">
      ${Object.entries(signalChannels)
        .map(
          ([key, item]) => `<button type="button" class="${key === channelKey ? "active" : ""}" aria-pressed="${key === channelKey}" data-signal-channel="${key}">${item.label}</button>`
        )
        .join("")}
    </div>
    <div class="signal-map-demo" aria-live="polite">
      <div class="signal-source">
        <span>${t("Origen del dato", "Data source")}</span>
        <strong>${channel.source}</strong>
      </div>
      <div class="signal-transfer" aria-hidden="true"><span></span></div>
      <div class="signal-monitor ${channelKey}">
        <span>${channel.kind}</span>
        <strong>${channel.label}</strong>
        <i></i>
      </div>
      <div class="signal-interpretation">
        <span>${t("Lectura", "Reading")}</span>
        <p>${channel.reading}</p>
      </div>
    </div>
    <div class="demo-reading">
      <strong>${t("Límite interpretativo", "Interpretive limit")}</strong>
      <p>${channel.limit}</p>
    </div>
  `;
}

function renderAccommodationDemo(demo) {
  const stageKey = accommodationStages[state.demoControls.accommodationStage]
    ? state.demoControls.accommodationStage
    : "progressive";
  const stage = accommodationStages[stageKey];
  const physiologyOnly = state.chapter === "physiology";

  const fillImages = {
    initial: "bladder-fill-initial",
    progressive: "bladder-fill-progressive",
    high: "bladder-fill-advanced"
  };
  const fillProgress = { initial: 0.28, progressive: 0.62, high: 0.92 }[stageKey] || 0.62;

  const accommodationTrace = (mode) => {
    const altered = mode === "altered";
    const volumeEnd = altered ? 112 - fillProgress * 36 : 112 - fillProgress * 78;
    const pressureEnd = altered ? 78 - fillProgress * 48 : 78 - fillProgress * 12;
    const volumePath = `M28 112 L${(28 + fillProgress * 250).toFixed(1)} ${volumeEnd.toFixed(1)}`;
    const pressurePath = `M28 78 L${(28 + fillProgress * 250).toFixed(1)} ${pressureEnd.toFixed(1)}`;
    return `
      <svg class="accommodation-trace ${mode}" viewBox="0 0 300 150" role="img" aria-label="${altered
        ? t("Trazado cualitativo: el volumen aumenta poco y la presión detrusoriana sube", "Qualitative tracing: volume rises little and detrusor pressure increases")
        : t("Trazado cualitativo: el volumen aumenta y la presión detrusoriana permanece baja", "Qualitative tracing: volume rises and detrusor pressure stays low")}">
        <line class="trace-axis" x1="28" y1="18" x2="28" y2="122" />
        <line class="trace-axis" x1="28" y1="122" x2="286" y2="122" />
        <path class="trace-volume" d="${volumePath}" />
        <path class="trace-pressure" d="${pressurePath}" />
        <text class="trace-volume-label" x="36" y="16">${t("Volumen", "Volume")}</text>
        <text class="trace-pressure-label" x="108" y="16">${t("Pdet", "Pdet")}</text>
        <text x="214" y="140">${t("Llenado", "Filling")}</text>
      </svg>
    `;
  };

  const tractFigure = (mode) => {
    const altered = mode === "altered";
    const pressure = altered ? stage.alteredPressure : stage.normalPressure;
    const upperTract = altered ? stage.upperTract : t("preservada en el esquema", "preserved in the diagram");
    const imageName = fillImages[stageKey] || fillImages.progressive;

    return `
      <div class="tract-visual-shell ${mode}" data-stage="${stageKey}">
        <figure class="bladder-fill-figure ${mode}">
          <img src="images/labs/${imageName}.jpg?v=${BUILD_REVISION}" alt="${altered
            ? t("Vejiga durante el llenado, con acomodación alterada", "Bladder during filling, with impaired accommodation")
            : t("Vejiga que se distiende mientras recibe volumen", "Bladder distending as it receives volume")}">
        </figure>
        <div class="accommodation-trace-panel">
          ${accommodationTrace(mode)}
          <p>${t("Presión", "Pressure")}: <strong>${pressure}</strong></p>
        </div>
      </div>
      <div class="tract-readout">
        <span>${t("Vía urinaria superior", "Upper urinary tract")}</span>
        <strong>${upperTract}</strong>
      </div>
    `;
  };

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio visual", "Visual lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs accommodation-stages" aria-label="${t("Etapa de llenado", "Filling stage")}">
      ${Object.entries(accommodationStages)
        .map(([key, item]) => `<button type="button" class="${key === stageKey ? "active" : ""}" aria-pressed="${key === stageKey}" data-accommodation-stage="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="accommodation-comparison ${physiologyOnly ? "single" : ""}" aria-live="polite">
      <article class="urinary-tract-card normal">
        <header><span>${t("Acomodación conservada", "Preserved accommodation")}</span><strong>${t("Vejiga distensible", "Distensible bladder")}</strong></header>
        ${tractFigure("normal")}
        <p>${t("El reservorio aumenta su volumen manteniendo una presión contenida. La vía urinaria superior se representa preservada.", "The reservoir increases its volume while keeping pressure contained. The upper urinary tract is shown as preserved.")}</p>
      </article>
      ${physiologyOnly ? "" : `
        <article class="urinary-tract-card altered">
          <header><span>${t("Acomodación alterada", "Impaired accommodation")}</span><strong>${t("El volumen cuesta presión", "Volume costs pressure")}</strong></header>
          ${tractFigure("altered")}
          <p>${t("La vejiga gana menos volumen y la presión aumenta. Vía superior:", "The bladder gains less volume and pressure rises. Upper tract:")} ${stage.upperTract}.</p>
        </article>
      `}
    </div>
    <div class="accommodation-caution">
      <strong>${physiologyOnly ? t("Idea fisiológica", "Physiological idea") : t("Lectura correcta del esquema", "Correct reading of the diagram")}</strong>
      <p>${physiologyOnly
        ? t("Durante el llenado normal, la vejiga se distiende y gana volumen sin un aumento proporcional de la presión.", "During normal filling, the bladder distends and gains volume without a proportional rise in pressure.")
        : t("La dilatación no es una consecuencia obligatoria. Representa el riesgo que debe considerarse cuando el almacenamiento deja de mantenerse a baja presión.", "Dilation is not an inevitable consequence. It represents the risk to consider when storage is no longer maintained at low pressure.")}</p>
    </div>
  `;
}

function renderFlowResistanceDemo(demo) {
  const diameter = state.demoControls.outletDiameter;
  const compression = state.demoControls.outletCompression;
  const stiffness = state.demoControls.outletStiffness;
  const presetKey = activeResistancePreset();
  const preset = resistancePresets[presetKey];
  const effectiveOutlet = clamp(diameter - compression * 0.58 - stiffness * 0.16, 8, 92);
  const stream = clamp(effectiveOutlet * 0.92, 8, 86);
  const upstreamPressure = clamp(92 - effectiveOutlet + compression * 0.28 + stiffness * 0.22, 12, 96);
  const hoseHeight = clamp(16 + effectiveOutlet * 0.32, 18, 46);
  const pinch = clamp(100 - compression, 18, 100);
  const outletQuality = effectiveOutlet > 60 ? t("amplia", "wide") : effectiveOutlet > 32 ? t("limitada", "limited") : t("muy limitada", "very limited");
  const pressureQuality = pressureLabel(upstreamPressure);
  const flowQuality = stream > 60 ? t("amplio", "strong") : stream > 32 ? t("limitado", "limited") : t("pobre", "poor");
  const cutawayLumen = clamp(34 + effectiveOutlet * 1.08, 40, 132);
  const cutawayLumenHeight = clamp(cutawayLumen * 0.42, 18, 58);
  const cutawayWall = clamp(8 + stiffness * 0.12, 8, 20);
  const jawShift = clamp(compression * 0.42, 0, 42);

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio visual", "Visual lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="flow-demo">
      <div class="pump" style="--pressure: ${upstreamPressure}%;">
        <span></span>
        <strong>${t("Bomba", "Pump")}</strong>
        <p>${t("Presión proximal", "Proximal pressure:")} ${pressureLabel(upstreamPressure)}</p>
      </div>
      <div class="hose-stage" style="--hose-height: ${hoseHeight}px; --pinch: ${pinch}%; --stream: ${stream}%;">
        <div class="hose">
          <span class="pinch"></span>
        </div>
        <div class="water-stream"></div>
      </div>
      <div class="flow-readout">
        <strong>${t("Flujo", "Flow:")} ${flowQuality}</strong>
        <p>${t("El flujo no depende solo de la bomba: la salida también decide.", "Flow does not depend on the pump alone: the outlet also decides.")}</p>
      </div>
    </div>
    <section class="resistance-cutaway" aria-label="${t("Corte cualitativo de la salida", "Qualitative cross-section of the outlet")}">
      <div
        class="resistance-cutaway-figure"
        style="--lumen:${cutawayLumen}px; --lumen-height:${cutawayLumenHeight}px; --wall:${cutawayWall}px; --jaw-shift:${jawShift}px;"
        aria-label="${t("Representación cualitativa de compresión extrínseca y resistencia intrínseca", "Qualitative depiction of extrinsic compression and intrinsic resistance")}"
      >
        <span class="cutaway-label external">${t("fuerza externa", "external force")}</span>
        <i class="compression-jaw upper" aria-hidden="true"></i>
        <div class="outlet-cross-section" aria-hidden="true">
          <div class="outlet-lumen"><span></span></div>
        </div>
        <i class="compression-jaw lower" aria-hidden="true"></i>
        <span class="cutaway-label internal">${t("pared / lumen", "wall / lumen")}</span>
      </div>
      <div class="resistance-metrics" aria-live="polite">
        <div><span>${t("Salida efectiva", "Effective outlet")}</span><strong>${outletQuality}</strong></div>
        <div><span>${t("Presión proximal", "Proximal pressure")}</span><strong>${pressureQuality}</strong></div>
        <div><span>${t("Flujo resultante", "Resulting flow")}</span><strong>${flowQuality}</strong></div>
      </div>
      <p class="cutaway-note">${t("Es una analogía cualitativa: muestra relaciones, no reproduce una uretra ni calcula valores clínicos.", "This is a qualitative analogy: it shows relationships; it does not reproduce a urethra or calculate clinical values.")}</p>
    </section>
    <div class="resistance-concepts" aria-label="${t("Conceptos de resistencia del tracto de salida", "Outlet resistance concepts")}">
      <article>
        <span>${t("Extrínseca", "Extrinsic")}</span>
        <strong>${t("Algo aprieta desde fuera.", "Something squeezes from outside.")}</strong>
        <p>${t("En la analogía, una pinza comprime la manguera. En clínica, piensa en fuerzas externas al lumen que estrechan o angulan la salida.", "In the analogy, a clamp compresses the hose. Clinically, think of forces outside the lumen that narrow or angle the outlet.")}</p>
      </article>
      <article>
        <span>${t("Intrínseca", "Intrinsic")}</span>
        <strong>${t("La salida ofrece resistencia por sí misma.", "The outlet itself offers resistance.")}</strong>
        <p>${t("En la analogía, el conducto es más estrecho, rígido o poco deformable. No requiere una fuerza externa para limitar el flujo.", "In the analogy, the conduit is narrower, stiffer, or less deformable. It needs no external force to limit flow.")}</p>
      </article>
    </div>
    <div class="resistance-presets" aria-label="${t("Patrones docentes de resistencia", "Teaching resistance patterns")}">
      <div>
        <p class="overline">${t("Ejercicio rápido", "Quick exercise")}</p>
        <strong>${t("¿Qué mecanismo está dominando?", "Which mechanism is dominating?")}</strong>
      </div>
      <div class="preset-buttons">
        ${Object.entries(resistancePresets)
          .filter(([key]) => key !== "manual")
          .map(([key, item]) => `<button type="button" class="${key === presetKey ? "active" : ""}" data-resistance-preset="${key}">${item.label}</button>`)
          .join("")}
      </div>
      <p><b>${preset.title}</b> ${preset.text}</p>
    </div>
    <div class="demo-controls">
      ${demo.controls.map(([id, label]) => controlMarkup(id, label)).join("")}
    </div>
  `;
}

function renderStorageMapDemo(demo) {
  const patternKey = storagePatterns[state.demoControls.storagePattern]
    ? state.demoControls.storagePattern
    : "normal";
  const pattern = storagePatterns[patternKey];
  const markerMarkup = pattern.markers
    .map(
      (marker) => `
        <line class="storage-event-line ${marker.tone}" x1="${marker.x}" y1="28" x2="${marker.x}" y2="263" />
        <text class="storage-event-label ${marker.tone}" x="${marker.x + 5}" y="20">${marker.label}</text>
      `
    )
    .join("");
  const leakMarkup = pattern.leakX
    ? `<path class="storage-leak-drop" d="M${pattern.leakX} 185 C${pattern.leakX - 9} 197 ${pattern.leakX - 13} 205 ${pattern.leakX - 13} 213 C${pattern.leakX - 13} 225 ${pattern.leakX - 2} 232 ${pattern.leakX + 8} 225 C${pattern.leakX + 19} 216 ${pattern.leakX + 15} 201 ${pattern.leakX} 185 Z" />`
    : "";

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de almacenamiento", "Storage lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs storage-map-tabs" aria-label="${t("Patrones funcionales de almacenamiento", "Functional storage patterns")}">
      ${Object.entries(storagePatterns)
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-storage-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="storage-map" aria-live="polite">
      <div class="storage-map-figure">
        <svg viewBox="0 0 720 282" role="img" aria-labelledby="storageMapTitle storageMapDesc">
          <title id="storageMapTitle">${pattern.headline}</title>
          <desc id="storageMapDesc">${t("Trazado sintético cualitativo de Pves, Pabd, Pdet, volumen, sensaciones y fuga durante el llenado.", "Qualitative synthetic tracing of Pves, Pabd, Pdet, volume, sensations, and leakage during filling.")}</desc>
          <rect class="storage-map-window" x="175" y="30" width="485" height="234" rx="8" />
          ${markerMarkup}
          <line class="storage-map-grid" x1="96" y1="58" x2="688" y2="58" />
          <line class="storage-map-grid" x1="96" y1="116" x2="688" y2="116" />
          <line class="storage-map-grid" x1="96" y1="174" x2="688" y2="174" />
          <line class="storage-map-grid" x1="96" y1="242" x2="688" y2="242" />
          <text class="storage-map-label pves" x="16" y="63">Pves</text>
          <text class="storage-map-label pabd" x="16" y="121">Pabd</text>
          <text class="storage-map-label pdet" x="16" y="179">Pdet</text>
          <text class="storage-map-label volume" x="16" y="247">${t("Volumen", "Volume")}</text>
          <path class="storage-map-path pves" d="${pattern.pves}" />
          <path class="storage-map-path pabd" d="${pattern.pabd}" />
          <path class="storage-map-path pdet" d="${pattern.pdet}" />
          <path class="storage-map-path volume" d="${pattern.volume}" />
          ${leakMarkup}
          <text class="storage-map-phase" x="108" y="277">${t("llenado progresivo", "progressive filling")}</text>
        </svg>
      </div>
      <div class="storage-map-summary">
        <p class="overline">${t("Dimensión principal", "Main dimension")}</p>
        <span>${pattern.dimension}</span>
        <h5>${pattern.headline}</h5>
        <div><strong>${t("Qué se observa", "What is observed")}</strong><p>${pattern.observed}</p></div>
        <div><strong>${t("Qué permite decir", "What it allows us to say")}</strong><p>${pattern.allowed}</p></div>
        <div><strong>${t("Límite", "Limit")}</strong><p>${pattern.boundary}</p></div>
      </div>
    </div>
    <div class="storage-map-rule">
      <span>${t("Rutina de cuatro preguntas", "Four-question routine")}</span>
      <strong>${t("¿Presión baja? · ¿Detrusor estable? · ¿Salida competente? · ¿Sensibilidad coherente?", "Low pressure? · Stable detrusor? · Competent outlet? · Consistent sensation?")}</strong>
      <p>${t("La capacidad es el resultado de esta interacción; no la explicación automática del trastorno.", "Capacity is the result of this interaction, not the automatic explanation of the disorder.")}</p>
    </div>
  `;
}

function renderPressureFlowMatrixDemo(demo) {
  const patternKey = pressureFlowPatterns[state.demoControls.voidingPattern]
    ? state.demoControls.voidingPattern
    : "efficient";
  const pattern = pressureFlowPatterns[patternKey];

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de vaciado", "Voiding lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs pressure-flow-tabs" aria-label="${t("Patrones cualitativos de presión y flujo", "Qualitative pressure-flow patterns")}">
      ${Object.entries(pressureFlowPatterns)
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-voiding-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="pressure-flow-matrix" aria-live="polite">
      <div class="pressure-flow-figure">
        <svg viewBox="0 0 640 222" role="img" aria-labelledby="pressureFlowTitle pressureFlowDesc">
          <title id="pressureFlowTitle">${pattern.headline}</title>
          <desc id="pressureFlowDesc">${t("Comparación sintética de presión detrusoriana, presión abdominal y flujo.", "Synthetic comparison of detrusor pressure, abdominal pressure, and flow.")}</desc>
          <line class="pressure-flow-grid" x1="80" y1="52" x2="620" y2="52" />
          <line class="pressure-flow-grid" x1="80" y1="112" x2="620" y2="112" />
          <line class="pressure-flow-grid" x1="80" y1="178" x2="620" y2="178" />
          <rect class="pressure-flow-window" x="195" y="8" width="325" height="190" rx="8" />
          <text class="pressure-flow-label pdet" x="14" y="57">Pdet</text>
          <text class="pressure-flow-label pabd" x="14" y="117">Pabd</text>
          <text class="pressure-flow-label flow" x="14" y="183">${t("Flujo", "Flow")}</text>
          <path class="pressure-flow-path pdet" d="${pattern.pdet}" />
          <path class="pressure-flow-path pabd" d="${pattern.pabd}" />
          <path class="pressure-flow-path flow" d="${pattern.flow}" />
          <text class="pressure-flow-phase" x="206" y="216">${t("intento de vaciado", "voiding attempt")}</text>
        </svg>
      </div>
      <div class="pressure-flow-summary">
        <p class="overline">${t("Relación seleccionada", "Selected relationship")}</p>
        <h5>${pattern.headline}</h5>
        <dl>
          <div><dt>${t("Bomba", "Pump")}</dt><dd>${pattern.pump}</dd></div>
          <div><dt>${t("Salida", "Outlet")}</dt><dd>${pattern.outlet}</dd></div>
          <div><dt>${t("Eficiencia", "Efficiency")}</dt><dd>${pattern.emptying}</dd></div>
        </dl>
      </div>
    </div>
    <div class="demo-reading pressure-flow-reading">
      <div><span>${t("Contexto", "Context")}</span><strong>${pattern.context}</strong></div>
      <p>${pattern.reading}</p>
      <small>${pattern.boundary}</small>
    </div>
    <div class="male-index-note">
      <span>${t("Índices convencionales en varones", "Conventional indices in men")}</span>
      <strong>BOOI = PdetQmax − 2 × Qmax · BCI = PdetQmax + 5 × Qmax</strong>
      <p>${t("Son apoyos contextuales. No sustituyen la curva completa ni deben trasladarse automáticamente a mujeres.", "They are contextual aids. They do not replace the full curve and should not be applied automatically to women.")}</p>
    </div>
  `;
}

function renderCoordinationTimelineDemo(demo) {
  const patternKey = coordinationPatterns[state.demoControls.coordinationPattern]
    ? state.demoControls.coordinationPattern
    : "coordinated";
  const pattern = coordinationPatterns[patternKey];

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de coordinación", "Coordination lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs coordination-tabs" aria-label="${t("Relaciones temporales entre detrusor y salida", "Timing relationships between detrusor and outlet")}">
      ${Object.entries(coordinationPatterns)
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-coordination-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="coordination-lab" aria-live="polite">
      <div class="coordination-figure">
        <div class="outlet-state ${pattern.outletClass}">
          <span>${t("Mecanismo de salida", "Outlet mechanism")}</span>
          <strong>${pattern.outlet}</strong>
        </div>
        <svg viewBox="0 0 700 286" role="img" aria-labelledby="coordinationTitle coordinationDesc">
          <title id="coordinationTitle">${pattern.headline}</title>
          <desc id="coordinationDesc">${t("Trazado sintético cualitativo de presión detrusoriana, presión abdominal, flujo y actividad electromiográfica perineal.", "Qualitative synthetic tracing of detrusor pressure, abdominal pressure, flow, and perineal electromyographic activity.")}</desc>
          <rect class="coordination-window" x="195" y="8" width="375" height="256" rx="8" />
          <line class="coordination-grid" x1="92" y1="58" x2="675" y2="58" />
          <line class="coordination-grid" x1="92" y1="120" x2="675" y2="120" />
          <line class="coordination-grid" x1="92" y1="184" x2="675" y2="184" />
          <line class="coordination-grid" x1="92" y1="246" x2="675" y2="246" />
          <text class="coordination-label pdet" x="14" y="63">Pdet</text>
          <text class="coordination-label pabd" x="14" y="125">Pabd</text>
          <text class="coordination-label flow" x="14" y="189">${t("Flujo", "Flow")}</text>
          <text class="coordination-label emg" x="14" y="251">EMG</text>
          <path class="coordination-path pdet" d="${pattern.pdet}" />
          <path class="coordination-path pabd" d="${pattern.pabd}" />
          <path class="coordination-path flow" d="${pattern.flow}" />
          <path class="coordination-path emg" d="${pattern.emg}" />
        </svg>
        <p class="coordination-context"><span>${t("Contexto", "Context")}</span>${pattern.context}</p>
      </div>
      <div class="coordination-reasoning">
        <p class="overline">${t("Relación seleccionada", "Selected relationship")}</p>
        <h5>${pattern.headline}</h5>
        <div><span>${t("Qué se observa", "What is observed")}</span><p>${pattern.observed}</p></div>
        <div><span>${t("Qué permite decir", "What it allows us to say")}</span><p>${pattern.allowed}</p></div>
        <div><span>${t("Qué todavía falta", "What is still missing")}</span><p>${pattern.missing}</p></div>
      </div>
    </div>
    <div class="coordination-rule">
      <strong>${t("Regla terminológica", "Terminology rule")}</strong>
      <p>${t(
        "<b>Disinergia detrusor-esfínter:</b> alteración neurológica relevante. <b>Vaciado disfuncional:</b> relajación inadecuada sin enfermedad neurológica demostrada.",
        "<b>Detrusor-sphincter dyssynergia:</b> relevant neurological disorder. <b>Dysfunctional voiding:</b> inadequate relaxation without demonstrated neurological disease."
      )}</p>
      <small>${t("El EMG registra actividad eléctrica cercana; no mide directamente el cierre uretral.", "EMG records nearby electrical activity; it does not directly measure urethral closure.")}</small>
    </div>
  `;
}

function renderNeuroLesionMapDemo(demo) {
  const patternKey = neuroLesionPatterns[state.demoControls.neuroPattern]
    ? state.demoControls.neuroPattern
    : "suprapontine";
  const pattern = neuroLesionPatterns[patternKey];
  const activeClass = (zone) => pattern.active.includes(zone) ? "active" : "";

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Mapa neuro-urológico", "Neuro-urology map")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs neuro-map-tabs" aria-label="${t("Nivel neurológico orientador", "Guiding neurological level")}">
      ${Object.entries(neuroLesionPatterns)
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-neuro-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="neuro-map" aria-live="polite">
      <div class="neuro-map-figure">
        <svg viewBox="0 0 360 470" role="img" aria-labelledby="neuroMapTitle neuroMapDesc">
          <title id="neuroMapTitle">${pattern.label}: ${pattern.hypothesis}</title>
          <desc id="neuroMapDesc">${t("Esquema docente de cerebro, puente, médula, segmentos sacros y nervios periféricos. Las zonas resaltadas corresponden a la localización seleccionada.", "Teaching diagram of the brain, pons, spinal cord, sacral segments, and peripheral nerves. Highlighted zones correspond to the selected location.")}</desc>
          <path class="neuro-body-outline" d="M180 24 C128 24 96 58 98 104 C99 135 115 153 127 169 L127 345 C127 375 143 401 164 414 L164 449 M180 24 C232 24 264 58 262 104 C261 135 245 153 233 169 L233 345 C233 375 217 401 196 414 L196 449" />
          <g class="neuro-zone brain ${activeClass("brain")}">
            <path d="M132 71 C138 46 171 39 187 53 C205 40 233 54 232 78 C249 90 241 119 219 123 C210 143 178 143 166 128 C143 135 120 116 128 96 C117 87 121 75 132 71 Z" />
            <text x="274" y="88">${t("Cerebro", "Brain")}</text>
            <line x1="230" y1="84" x2="266" y2="84" />
          </g>
          <g class="neuro-zone pons ${activeClass("pons")}">
            <rect x="166" y="141" width="29" height="24" rx="10" />
            <text x="274" y="158">${t("Puente", "Pons")}</text>
            <line x1="195" y1="153" x2="266" y2="153" />
          </g>
          <g class="neuro-zone cord ${activeClass("cord")}">
            <path d="M172 166 C169 213 170 274 173 332 L188 332 C191 274 191 213 188 166 Z" />
            <line class="t6-marker" x1="153" y1="222" x2="205" y2="222" />
            <text class="t6-label" x="213" y="226">T6</text>
            <text x="274" y="266">${t("Médula", "Spinal cord")}</text>
            <line x1="190" y1="261" x2="266" y2="261" />
          </g>
          <g class="neuro-zone sacral ${activeClass("sacral")}">
            <path d="M158 332 Q180 350 202 332 L196 378 Q180 394 164 378 Z" />
            <text x="274" y="360">${t("Sacro", "Sacrum")}</text>
            <line x1="202" y1="356" x2="266" y2="356" />
          </g>
          <g class="neuro-zone nerves ${activeClass("nerves")}">
            <path d="M172 378 C155 399 142 416 128 446 M180 382 L180 451 M189 378 C205 399 219 416 233 446" />
            <text x="274" y="428">${t("Nervios", "Nerves")}</text>
            <line x1="232" y1="424" x2="266" y2="424" />
          </g>
        </svg>
        <div class="neuro-map-legend">
          <span><i></i> ${t("Zona orientadora", "Guiding zone")}</span>
          <small>${t("Esquema funcional, no neuroanatomía a escala.", "Functional diagram, not neuroanatomy to scale.")}</small>
        </div>
      </div>
      <div class="neuro-map-reasoning">
        <p class="overline">${t("Hipótesis seleccionada", "Selected hypothesis")}</p>
        <h5>${pattern.hypothesis}</h5>
        <div><span>${t("Almacenamiento", "Storage")}</span><p>${pattern.storage}</p></div>
        <div><span>${t("Vaciado", "Voiding")}</span><p>${pattern.voiding}</p></div>
        <div class="priority"><span>${t("Qué no olvidar", "What not to forget")}</span><p>${pattern.priority}</p></div>
        <small>${pattern.caveat}</small>
      </div>
    </div>
    <div class="neuro-safety-strip">
      <div><span>${t("Lesión T6 o superior", "Lesion at T6 or above")}</span><strong>${t("Riesgo de disreflexia autonómica", "Risk of autonomic dysreflexia")}</strong></div>
      <p>${t("En pacientes en riesgo, presión arterial y frecuencia cardíaca deben monitorizarse durante urodinamia y otros procedimientos invasivos.", "In at-risk patients, blood pressure and heart rate should be monitored during urodynamics and other invasive procedures.")}</p>
    </div>
    <div class="neuro-map-rule">
      <strong>${t("Regla docente", "Teaching rule")}</strong>
      <p>${t("Primero predice con el nivel. Después compara almacenamiento, vaciado, presión y coordinación con el registro real.", "First predict from the level. Then compare storage, voiding, pressure, and coordination with the actual recording.")}</p>
    </div>
  `;
}

function renderCurveTimelineDemo(demo) {
  const position = clamp(state.demoControls.tracePosition, 0, 100);
  const moment = traceMoments.find((item) => position <= item.until) || traceMoments[traceMoments.length - 1];
  const cursorX = 58 + position * 6.04;

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de lectura", "Reading lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="curve-timeline-demo">
      <svg viewBox="0 0 720 190" role="img" aria-labelledby="timelineTitle timelineDesc">
        <title id="timelineTitle">${t("Trazado sintético recorrido por un cursor temporal", "Synthetic tracing traversed by a time cursor")}</title>
        <desc id="timelineDesc">${t("Tres canales docentes muestran un evento de tos durante llenado, una transición y presión con flujo durante vaciado.", "Three teaching channels show a cough during filling, a transition, and pressure with flow during voiding.")}</desc>
        <rect class="timeline-phase storage" x="48" y="12" width="430" height="162" />
        <rect class="timeline-phase transition" x="478" y="12" width="82" height="162" />
        <rect class="timeline-phase voiding" x="560" y="12" width="120" height="162" />
        <text class="timeline-channel-label p-abd" x="8" y="51">Pabd</text>
        <text class="timeline-channel-label p-det" x="8" y="106">Pdet</text>
        <text class="timeline-channel-label flow" x="8" y="161">${t("Flujo", "Flow")}</text>
        <path class="timeline-path pabd" d="M55 48 L198 48 L210 48 L220 19 L231 48 L680 48" />
        <path class="timeline-path pdet" d="M55 103 L500 103 C520 103 535 58 565 55 C600 57 615 103 650 103 L680 103" />
        <path class="timeline-path flow" d="M55 158 L555 158 C572 158 582 124 612 121 C642 123 654 158 680 158" />
        <line class="timeline-event" x1="220" y1="12" x2="220" y2="174" />
        <line class="timeline-event" x1="430" y1="12" x2="430" y2="174" />
        <line class="timeline-event" x1="520" y1="12" x2="520" y2="174" />
        <text class="timeline-event-label" x="204" y="185">${t("tos", "cough")}</text>
        <text class="timeline-event-label" x="397" y="185">${t("deseo", "desire")}</text>
        <text class="timeline-event-label" x="486" y="185">${t("orden", "permission")}</text>
        <line class="timeline-cursor" x1="${cursorX}" y1="8" x2="${cursorX}" y2="174" />
        <circle class="timeline-cursor-dot" cx="${cursorX}" cy="8" r="5" />
      </svg>
    </div>
    <div class="timeline-moments" aria-label="${t("Momentos del estudio", "Study moments")}">
      ${traceMoments
        .map(
          (item) => `<button type="button" class="${item === moment ? "active" : ""}" aria-pressed="${item === moment}" data-trace-position="${item.position}">${item.title}</button>`
        )
        .join("")}
    </div>
    <label class="timeline-control">
      <span>${t("Recorre el estudio", "Move through the study")} <b>${position}%</b></span>
      <input type="range" min="0" max="100" value="${position}" data-demo-control="tracePosition" />
    </label>
    <div class="demo-reading" aria-live="polite">
      <div><span>${moment.phase}</span><strong>${moment.title}</strong></div>
      <p><b>${moment.event}.</b> ${moment.reading}</p>
    </div>
  `;
}

function renderWaterColumnDemo(demo) {
  const pressure = clamp(state.demoControls.waterPressure, 0, 50);
  const columnHeight = 8 + pressure * 1.62;
  const ticks = [50, 40, 30, 20, 10, 0]
    .map((tick) => `<span style="--tick-y:${100 - tick * 2}%"><b>${tick}</b><i></i></span>`)
    .join("");

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de física", "Physics lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="water-column-lab" aria-live="polite">
      <div class="pressure-vessel">
        <span>${t("Presión aplicada", "Applied pressure")}</span>
        <div class="vessel-shape" style="--vessel-pressure:${pressure / 50}">
          <i></i>
        </div>
        <strong>${pressure} cmH2O</strong>
      </div>
      <div class="hydraulic-link" aria-hidden="true">
        <span></span>
        <i></i>
        <small>${t("columna líquida continua", "continuous fluid column")}</small>
      </div>
      <div class="manometer-assembly">
        <div class="manometer-scale">${ticks}</div>
        <div class="manometer-tube">
          <i style="height:${columnHeight}%"></i>
        </div>
        <div class="manometer-reading">
          <span>${t("Altura equivalente", "Equivalent height")}</span>
          <strong>${pressure} cm</strong>
        </div>
      </div>
    </div>
    <label class="physics-range">
      <span>${t("Presión aplicada", "Applied pressure")} <b>${pressure} cmH2O</b></span>
      <input type="range" min="0" max="50" value="${pressure}" data-demo-control="waterPressure" />
    </label>
    <div class="physics-principle">
      <strong>${t("Relación docente", "Teaching relationship")}</strong>
      <p>${t(
        `Una presión de ${pressure} cmH2O puede sostener una columna de agua de ${pressure} cm. El transductor moderno convierte esa presión en señal eléctrica, pero conserva la misma unidad.`,
        `A pressure of ${pressure} cmH2O can support a water column of ${pressure} cm. A modern transducer converts that pressure into an electrical signal but keeps the same unit.`
      )}</p>
    </div>
  `;
}

function renderZeroAndLevelDemo(demo) {
  const height = clamp(state.demoControls.transducerHeight, -30, 30);
  const zeroOffset = clamp(state.demoControls.zeroOffset, -15, 15);
  const hydrostaticOffset = -height;
  const measuredOffset = hydrostaticOffset + zeroOffset;
  const sensorTop = clamp(50 - height * 1.15, 12, 88);
  const heightDescription = height === 0
    ? t("al nivel de la referencia", "at the reference level")
    : `${Math.abs(height)} cm ${height > 0 ? t("por encima", "above") : t("por debajo", "below")}`;
  const status = Math.abs(height) <= 1 && zeroOffset === 0
    ? t("Referencia correcta", "Correct reference")
    : measuredOffset > 0
      ? `${t("Lectura artificial", "Artificial reading")} +${measuredOffset} cmH2O`
      : measuredOffset < 0
        ? `${t("Lectura artificial", "Artificial reading")} ${measuredOffset} cmH2O`
        : t("Los errores se cancelan por azar", "The errors cancel out by chance");

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de referencia", "Reference lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="leveling-lab" aria-live="polite">
      <div class="leveling-stage" style="--sensor-top:${sensorTop}%">
        <div class="body-reference" aria-hidden="true">
          <div class="bladder-symbol"><i></i></div>
          <span class="pubic-reference">${t("borde superior de la sínfisis del pubis", "upper border of the pubic symphysis")}</span>
          <span class="reference-line"></span>
        </div>
        <div class="transducer-symbol">
          <i></i>
          <strong>${t("Transductor", "Transducer")}</strong>
          <span>${heightDescription}</span>
        </div>
        <span class="level-connector" aria-hidden="true"></span>
      </div>
      <div class="leveling-readout">
        <span>${t("Desplazamiento por altura", "Height offset")}</span>
        <strong>${hydrostaticOffset > 0 ? "+" : ""}${hydrostaticOffset} cmH2O</strong>
        <span>${t("Error añadido al hacer cero", "Error added when zeroing")}</span>
        <strong>${zeroOffset > 0 ? "+" : ""}${zeroOffset} cmH2O</strong>
        <div><span>${t("Resultado cualitativo", "Qualitative result")}</span><b>${status}</b></div>
      </div>
    </div>
    <div class="physics-controls">
      <label class="physics-range">
        <span>${t("Altura del transductor", "Transducer height")} <b>${heightDescription}</b></span>
        <input type="range" min="-30" max="30" value="${height}" data-demo-control="transducerHeight" />
      </label>
      <label class="physics-range">
        <span>${t("Error de cero", "Zero error")} <b>${zeroOffset > 0 ? "+" : ""}${zeroOffset} cmH2O</b></span>
        <input type="range" min="-15" max="15" value="${zeroOffset}" data-demo-control="zeroOffset" />
      </label>
    </div>
    <div class="physics-principle warning">
      <strong>${t("Cero y nivel no son lo mismo", "Zero and reference height are not the same")}</strong>
      <p>${t("El cero define la referencia atmosférica. La nivelación controla la presión hidrostática añadida por la altura. Deben verificarse por separado.", "Zeroing sets the atmospheric reference. The reference height controls the hydrostatic pressure added by height. Each must be checked separately.")}</p>
    </div>
  `;
}

function renderPressureTransmissionDemo(demo) {
  const patternKey = transmissionPatterns[state.demoControls.transmissionPattern]
    ? state.demoControls.transmissionPattern
    : "continuous";
  const pattern = transmissionPatterns[patternKey];

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de transmisión", "Transmission lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs" aria-label="${t("Condición de la línea", "Line condition")}">
      ${Object.entries(transmissionPatterns)
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-transmission-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="transmission-lab ${patternKey}" aria-live="polite">
      <div class="transmission-source">
        <span>${t("Evento en el paciente", "Event in the patient")}</span>
        <strong>${t("Tos breve", "Brief cough")}</strong>
        <i></i>
      </div>
      <div class="transmission-line">
        <span></span>
        <i class="bubble"></i>
        <i class="kink"></i>
        <b class="break"></b>
        <small>${pattern.issue}</small>
      </div>
      <div class="transducer-box">
        <span>${t("Transductor", "Transducer")}</span>
        <i></i>
      </div>
      <div class="transmission-monitor">
        <span>${t("Señal recibida", "Received signal")}</span>
        <svg viewBox="0 0 280 92" role="img" aria-label="${pattern.status}">
          <line x1="8" y1="72" x2="272" y2="72"></line>
          <path d="${pattern.path}"></path>
        </svg>
      </div>
    </div>
    <div class="transmission-reading">
      <div><span>${t("Estado", "Status")}</span><strong>${pattern.status}</strong></div>
      <div><span>${t("Respuesta", "Response")}</span><strong>${pattern.response}</strong></div>
      <p>${pattern.reading}</p>
    </div>
    <div class="physics-principle">
      <strong>${t("Regla de control", "Control rule")}</strong>
      <p>${t("Una señal plana, pequeña o lenta solo puede interpretarse después de demostrar que el canal transmite correctamente.", "A flat, small, or slow signal can be interpreted only after showing that the channel transmits correctly.")}</p>
    </div>
  `;
}

function renderPressureEquationDemo(demo) {
  const patternKey = pressurePatterns[state.demoControls.pressurePattern] ? state.demoControls.pressurePattern : "cough";
  const pattern = pressurePatterns[patternKey];
  const pdet = pattern.pves - pattern.pabd;
  const widthFor = (value) => clamp(Math.abs(value) * 2.2, 5, 100);

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio de señales", "Signals lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs" aria-label="${t("Escenarios sintéticos de presión", "Synthetic pressure scenarios")}">
      ${Object.entries(pressurePatterns)
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-pressure-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="pressure-equation-demo" aria-label="${t("Cálculo de Pdet", "Pdet calculation")}">
      <div class="pressure-channel pves">
        <span>Pves · ${t("medida", "measured")}</span>
        <strong>${pattern.pves} <small>cmH2O</small></strong>
        <i style="--bar:${widthFor(pattern.pves)}%"></i>
      </div>
      <b class="equation-operator">−</b>
      <div class="pressure-channel pabd">
        <span>Pabd · ${t("medida", "measured")}</span>
        <strong>${pattern.pabd} <small>cmH2O</small></strong>
        <i style="--bar:${widthFor(pattern.pabd)}%"></i>
      </div>
      <b class="equation-operator">=</b>
      <div class="pressure-channel pdet ${pdet < 0 ? "negative" : ""}">
        <span>Pdet · ${t("derivada", "derived")}</span>
        <strong>${pdet} <small>cmH2O</small></strong>
        <i style="--bar:${widthFor(pdet)}%"></i>
      </div>
    </div>
    <div class="measurement-legend" aria-label="${t("Tipo de señal", "Signal type")}">
      <span><i class="measured"></i>${t("<b>Pves y Pabd</b> son señales medidas", "<b>Pves and Pabd</b> are measured signals")}</span>
      <span><i class="derived"></i>${t("<b>Pdet</b> se calcula a partir de ambas", "<b>Pdet</b> is calculated from both")}</span>
    </div>
    <div class="demo-reading" aria-live="polite">
      <strong>${pattern.title}</strong>
      <p>${pattern.reading}</p>
    </div>
  `;
}

function renderArtifactDetectiveDemo(demo) {
  const comparisonPatterns = Object.entries(artifactPatterns).filter(([key]) => key !== "cough");
  const patternKey = comparisonPatterns.some(([key]) => key === state.demoControls.artifactPattern)
    ? state.demoControls.artifactPattern
    : "flatPabd";
  const pattern = artifactPatterns[patternKey];
  const reference = artifactPatterns.cough;

  const artifactTraceMarkup = (item, idSuffix) => `
    <svg viewBox="0 0 620 202" role="img" aria-labelledby="artifactTitle-${idSuffix} artifactDesc-${idSuffix}">
      <title id="artifactTitle-${idSuffix}">${escapeHtml(item.label)}</title>
      <desc id="artifactDesc-${idSuffix}">${escapeHtml(item.clue)}</desc>
      <line class="artifact-grid" x1="82" y1="48" x2="598" y2="48" />
      <line class="artifact-grid" x1="82" y1="103" x2="598" y2="103" />
      <line class="artifact-grid" x1="82" y1="158" x2="598" y2="158" />
      <text class="artifact-channel-label pves" x="12" y="53">Pves</text>
      <text class="artifact-channel-label pabd" x="12" y="108">Pabd</text>
      <text class="artifact-channel-label pdet" x="12" y="163">Pdet</text>
      <path class="artifact-path pves" d="${item.pves}" />
      <path class="artifact-path pabd" d="${item.pabd}" />
      <path class="artifact-path pdet" d="${item.pdet}" />
    </svg>
  `;

  return `
    <div class="visual-demo-head">
      <div>
        <p class="overline">${t("Laboratorio técnico", "Technical lab")}</p>
        <h4>${demo.title}</h4>
      </div>
      <span>${demo.subtitle}</span>
    </div>
    <div class="demo-tabs" aria-label="${t("Patrones para comparar con la referencia confiable", "Patterns to compare with the reliable reference")}">
      ${comparisonPatterns
        .map(([key, item]) => `<button type="button" class="${key === patternKey ? "active" : ""}" aria-pressed="${key === patternKey}" data-artifact-pattern="${key}">${item.label}</button>`)
        .join("")}
    </div>
    <div class="artifact-comparison" aria-label="${t("Comparación simultánea de señales", "Side-by-side signal comparison")}">
      <article class="artifact-compare-card reference">
        <header><span>${t("Referencia confiable", "Reliable reference")}</span><strong>${reference.label}</strong></header>
        <div class="artifact-detective-demo">${artifactTraceMarkup(reference, "reference")}</div>
        <p>${reference.clue}</p>
      </article>
      <article class="artifact-compare-card comparison">
        <header><span>${t("Patrón a revisar", "Pattern to review")}</span><strong>${pattern.label}</strong></header>
        <div class="artifact-detective-demo">${artifactTraceMarkup(pattern, patternKey)}</div>
        <p>${pattern.clue}</p>
      </article>
    </div>
    <div class="artifact-route" aria-label="${t("Secuencia de control técnico", "Technical check sequence")}">
      <span><b>1</b> ${t("Comparar canales", "Compare channels")}</span>
      <span><b>2</b> ${t("Relacionar el evento", "Relate the event")}</span>
      <span><b>3</b> ${t("Verificar antes de concluir", "Verify before concluding")}</span>
    </div>
    <div class="artifact-analysis" aria-live="polite">
      <div><span>${t("Lectura de señal", "Signal reading")}</span><strong class="artifact-status">${pattern.status}</strong><p>${pattern.clue}</p></div>
      <div><span>${t("Primero verificar", "Verify first")}</span><p>${pattern.check}</p></div>
      <div><span>${t("Límite", "Limit")}</span><p>${pattern.limit}</p></div>
    </div>
  `;
}

function bindDemoControls() {
  els.visualDemo.querySelectorAll("[data-lab-demo]").forEach((button) => {
    button.addEventListener("click", () => {
      const demoId = button.dataset.labDemo;
      if (!chapterLabDemos[state.chapter].some((demo) => demo.id === demoId)) return;
      state.labDemo[state.chapter] = demoId;
      renderVisualDemo(demoId);
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-demo-control]").forEach((input) => {
    input.addEventListener("input", () => {
      state.demoControls[input.dataset.demoControl] = Number(input.value);
      if (input.dataset.demoControl.startsWith("outlet")) {
        state.demoControls.resistancePattern = "manual";
      }
      renderVisualDemo();
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-accommodation-stage]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!accommodationStages[button.dataset.accommodationStage]) return;
      state.demoControls.accommodationStage = button.dataset.accommodationStage;
      renderVisualDemo("accommodation");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-resistance-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const presetKey = button.dataset.resistancePreset;
      const preset = resistancePresets[presetKey];
      if (!preset) return;
      Object.assign(state.demoControls, preset.values, { resistancePattern: presetKey });
      renderVisualDemo("flowResistance");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-pressure-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!pressurePatterns[button.dataset.pressurePattern]) return;
      state.demoControls.pressurePattern = button.dataset.pressurePattern;
      renderVisualDemo("pressureEquation");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-artifact-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!artifactPatterns[button.dataset.artifactPattern]) return;
      state.demoControls.artifactPattern = button.dataset.artifactPattern;
      renderVisualDemo("artifactDetective");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-reset-demo]").forEach((button) => {
    button.addEventListener("click", () => {
      const demoId = button.dataset.resetDemo;
      if (!interactiveDemos[demoId]) return;
      resetDemoControls(demoId);
      renderVisualDemo(demoId);
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-transmission-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!transmissionPatterns[button.dataset.transmissionPattern]) return;
      state.demoControls.transmissionPattern = button.dataset.transmissionPattern;
      renderVisualDemo("pressureTransmission");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-storage-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!storagePatterns[button.dataset.storagePattern]) return;
      state.demoControls.storagePattern = button.dataset.storagePattern;
      renderVisualDemo("storageMap");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-voiding-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!pressureFlowPatterns[button.dataset.voidingPattern]) return;
      state.demoControls.voidingPattern = button.dataset.voidingPattern;
      renderVisualDemo("pressureFlowMatrix");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-coordination-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!coordinationPatterns[button.dataset.coordinationPattern]) return;
      state.demoControls.coordinationPattern = button.dataset.coordinationPattern;
      renderVisualDemo("coordinationTimeline");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-neuro-pattern]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!neuroLesionPatterns[button.dataset.neuroPattern]) return;
      state.demoControls.neuroPattern = button.dataset.neuroPattern;
      renderVisualDemo("neuroLesionMap");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-clinical-stage]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!clinicalReasoningStages[button.dataset.clinicalStage]) return;
      state.demoControls.clinicalStage = button.dataset.clinicalStage;
      renderVisualDemo("clinicalReasoning");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-functional-program]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!functionalPrograms[button.dataset.functionalProgram]) return;
      state.demoControls.functionalProgram = button.dataset.functionalProgram;
      renderVisualDemo("programSwitch");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-signal-channel]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!signalChannels[button.dataset.signalChannel]) return;
      state.demoControls.signalChannel = button.dataset.signalChannel;
      renderVisualDemo("signalMap");
      saveState();
    });
  });

  els.visualDemo.querySelectorAll("[data-trace-position]").forEach((button) => {
    button.addEventListener("click", () => {
      state.demoControls.tracePosition = Number(button.dataset.tracePosition);
      renderVisualDemo("curveTimeline");
      saveState();
    });
  });
}

function activeLabDemoId() {
  const options = chapterLabDemos[state.chapter] || [{ id: chapters[state.chapter].labId, label: t("Laboratorio", "Lab") }];
  const selected = state.labDemo[state.chapter];
  return options.some((option) => option.id === selected) ? selected : options[0].id;
}

function insertDemoMission(markup, mission) {
  if (!mission) return markup;
  const headStart = markup.indexOf('class="visual-demo-head"');
  if (headStart < 0) return `${mission}${markup}`;
  const innerClose = markup.indexOf("</div>", headStart);
  const headClose = markup.indexOf("</div>", innerClose + 6);
  if (innerClose < 0 || headClose < 0) return `${mission}${markup}`;
  return `${markup.slice(0, headClose + 6)}${mission}${markup.slice(headClose + 6)}`;
}

function renderVisualDemo(demoId = activeLabDemoId()) {
  const demo = interactiveDemos[demoId];
  if (!demo) {
    els.visualDemo.hidden = true;
    els.visualDemo.innerHTML = "";
    return;
  }

  els.visualDemo.hidden = false;
  const renderers = {
    clinicalReasoning: renderClinicalReasoningDemo,
    programSwitch: renderProgramSwitchDemo,
    accommodation: renderAccommodationDemo,
    flowResistance: renderFlowResistanceDemo,
    curveTimeline: renderCurveTimelineDemo,
    waterColumn: renderWaterColumnDemo,
    zeroAndLevel: renderZeroAndLevelDemo,
    pressureTransmission: renderPressureTransmissionDemo,
    pressureEquation: renderPressureEquationDemo,
    signalMap: renderSignalMapDemo,
    artifactDetective: renderArtifactDetectiveDemo,
    storageMap: renderStorageMapDemo,
    pressureFlowMatrix: renderPressureFlowMatrixDemo,
    coordinationTimeline: renderCoordinationTimelineDemo,
    neuroLesionMap: renderNeuroLesionMapDemo
  };
  const labOptions = chapterLabDemos[state.chapter] || [];
  state.labDemo[state.chapter] = demoId;
  const labSelector = labOptions.length > 1
    ? `<div class="lab-concept-tabs" role="tablist" aria-label="${t("Conceptos interactivos del capítulo", "Interactive chapter concepts")}">
        ${labOptions
          .map((option) => `<button type="button" class="${option.id === demoId ? "active" : ""}" aria-selected="${option.id === demoId}" data-lab-demo="${option.id}">${option.label}</button>`)
          .join("")}
      </div>`
    : "";
  const renderedDemo = renderers[demoId](demo);
  const guidedDemo = insertDemoMission(renderedDemo, demoMissionMarkup(demo, demoId));
  els.visualDemo.innerHTML = `${labSelector}${guidedDemo}`;
  bindDemoControls();
}

function renderChallenge() {
  const challenges = chapterChallenges[state.chapter];
  if (!challenges) {
    els.challengeLab.hidden = true;
    els.challengeLab.innerHTML = "";
    return;
  }

  els.challengeLab.hidden = false;
  const chapterId = state.chapter;
  const index = clamp(state.challengeIndex[chapterId] || 0, 0, challenges.length - 1);
  const challenge = challenges[index];
  const savedAnswers = state.challengeAnswers[chapterId] || {};
  const selectedIndex = Number(savedAnswers[index]);
  const hasSelection = Number.isInteger(selectedIndex) && Boolean(challenge.answers[selectedIndex]);
  const selectedAnswer = hasSelection ? challenge.answers[selectedIndex] : null;
  const challengeStepId = competencyModel.challengeCompetencyMap?.[chapterId]?.[index]
    || chapterFocus[chapterId]
    || "inference";
  const answeredCount = Object.entries(savedAnswers).filter(([answerIndex, answer]) => {
    const challengeIndex = Number(answerIndex);
    return challenges[challengeIndex] && challenges[challengeIndex].answers[Number(answer)];
  }).length;

  state.challengeIndex[chapterId] = index;

  const evidenceMarkup = challenge.evidence
    .map((item) => `<span>${escapeHtml(item)}</span>`)
    .join("");
  const answerOffset = challengeAnswerOffsets[chapterId]?.[index] || 0;
  const presentedAnswers = orderedAnswers(challenge.answers, answerOffset);
  const answersMarkup = presentedAnswers
    .map(({ answer: [label, correct], originalIndex }, displayIndex) => {
      const isSelected = hasSelection && originalIndex === selectedIndex;
      const classes = [
        isSelected ? "selected" : "",
        isSelected ? (correct ? "good" : "warn") : ""
      ]
        .filter(Boolean)
        .join(" ");

      return `<button type="button" class="${classes}" data-challenge-answer="${originalIndex}" aria-pressed="${isSelected}"><span>${String.fromCharCode(65 + displayIndex)}</span>${escapeHtml(label)}</button>`;
    })
    .join("");
  const dotsMarkup = challenges
    .map((_, challengeIndex) => {
      const answered = savedAnswers[challengeIndex] !== undefined;
      return `<button type="button" class="${challengeIndex === index ? "active" : ""} ${answered ? "answered" : ""}" data-challenge-index="${challengeIndex}" aria-label="${t("Abrir ejemplo", "Open example")} ${challengeIndex + 1}" aria-current="${challengeIndex === index ? "step" : "false"}">${challengeIndex + 1}</button>`;
    })
    .join("");

  els.challengeLab.innerHTML = `
    <header class="challenge-head">
      <div>
        <p class="overline">${t("Ejemplo interactivo", "Interactive example")} · ${escapeHtml(challenge.tag)}</p>
        <h4>${escapeHtml(challenge.title)}</h4>
      </div>
      <span>${t(`${answeredCount} de ${challenges.length} resueltos`, `${answeredCount} of ${challenges.length} solved`)}</span>
    </header>
    <div class="challenge-evidence" aria-label="${t("Datos del ejemplo", "Example data")}">${evidenceMarkup}</div>
    <p class="challenge-prompt">${escapeHtml(challenge.prompt)}</p>
    <div class="challenge-answers">${answersMarkup}</div>
    ${reasoningStepBadgeMarkup(challengeStepId, hasSelection, Boolean(selectedAnswer?.[1]))}
    <div class="challenge-feedback-row">
      <div class="challenge-feedback ${hasSelection ? (selectedAnswer[1] ? "good" : "warn") : ""}" aria-live="polite">
        ${hasSelection ? escapeHtml(selectedAnswer[2]) : t("Elige la lectura más prudente. Recibirás retroalimentación inmediata.", "Choose the most prudent reading. You will get immediate feedback.")}
      </div>
      ${hasSelection ? `<button type="button" class="secondary-action challenge-reset" data-challenge-reset>${t("Reiniciar respuesta", "Reset answer")}</button>` : ""}
    </div>
    <footer class="challenge-nav">
      <button type="button" class="challenge-arrow" data-challenge-nav="previous" aria-label="${t("Ejemplo anterior", "Previous example")}" title="${t("Ejemplo anterior", "Previous example")}">‹</button>
      <div class="challenge-dots" aria-label="${t("Navegación de ejemplos", "Example navigation")}">${dotsMarkup}</div>
      <span>${t(`Ejemplo ${index + 1} de ${challenges.length}`, `Example ${index + 1} of ${challenges.length}`)}</span>
      <button type="button" class="challenge-arrow" data-challenge-nav="next" aria-label="${t("Ejemplo siguiente", "Next example")}" title="${t("Ejemplo siguiente", "Next example")}">›</button>
    </footer>
  `;

  els.challengeLab.querySelectorAll("[data-challenge-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      state.challengeAnswers[chapterId][index] = Number(button.dataset.challengeAnswer);
      renderChallenge();
      assessmentUI.renderMastery();
      saveState();
    });
  });

  const resetChallenge = els.challengeLab.querySelector("[data-challenge-reset]");
  if (resetChallenge) {
    resetChallenge.addEventListener("click", () => {
      delete state.challengeAnswers[chapterId][index];
      renderChallenge();
      assessmentUI.renderMastery();
      saveState();
    });
  }

  els.challengeLab.querySelectorAll("[data-challenge-index]").forEach((button) => {
    button.addEventListener("click", () => {
      state.challengeIndex[chapterId] = Number(button.dataset.challengeIndex);
      renderChallenge();
      saveState();
    });
  });

  els.challengeLab.querySelectorAll("[data-challenge-nav]").forEach((button) => {
    button.addEventListener("click", () => {
      const direction = button.dataset.challengeNav === "next" ? 1 : -1;
      state.challengeIndex[chapterId] = (index + direction + challenges.length) % challenges.length;
      renderChallenge();
      saveState();
    });
  });
}

function eventFigure(type) {
  const figures = {
    storage: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <path class="event-organ" d="M46 23 C29 31 25 55 37 70 C48 85 74 85 84 69 C96 50 87 30 69 23 C62 19 54 19 46 23 Z" />
        <path class="event-line" d="M40 55 C52 48 68 48 82 55" />
        <path class="event-arrow" d="M23 25 H42" />
        <path class="event-arrow" d="M78 25 H97" />
      </svg>`,
    cough: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <circle class="event-head" cx="37" cy="25" r="11" />
        <path class="event-body" d="M36 38 C31 50 29 62 27 78" />
        <path class="event-burst" d="M55 25 H86 M58 37 L93 50 M57 14 L88 4" />
      </svg>`,
    valsalva: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <circle class="event-head" cx="40" cy="20" r="10" />
        <path class="event-body" d="M42 33 C47 48 48 61 42 78" />
        <path class="event-line" d="M62 32 C76 45 78 62 66 76" />
        <path class="event-arrow" d="M86 20 V70" />
      </svg>`,
    voiding: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <path class="event-organ" d="M33 22 C55 8 82 18 82 43 C82 63 65 76 48 70 C33 65 23 45 33 22 Z" />
        <path class="event-arrow" d="M72 58 C88 62 98 68 105 78" />
        <path class="event-line" d="M42 42 H76" />
      </svg>`,
    signal: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <path class="event-line" d="M16 55 C30 25 44 78 58 45 C70 17 83 72 102 32" />
        <path class="event-burst" d="M80 21 L102 43 M102 21 L80 43" />
      </svg>`,
    detrusor: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <path class="event-organ" d="M35 20 C55 8 84 19 83 45 C82 68 60 80 42 68 C29 59 25 36 35 20 Z" />
        <path class="event-burst" d="M42 42 C50 31 62 31 72 43 M42 55 C52 66 65 66 75 53" />
      </svg>`,
    compliance: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <rect class="event-box" x="35" y="20" width="42" height="54" rx="8" />
        <path class="event-arrow" d="M88 70 V20" />
        <path class="event-line" d="M43 62 H69 M43 48 H69 M43 34 H69" />
      </svg>`,
    leak: `
      <svg viewBox="0 0 120 92" aria-hidden="true">
        <path class="event-organ" d="M35 18 C55 8 82 18 82 43 C82 62 66 74 48 69 C34 65 25 41 35 18 Z" />
        <path class="event-arrow" d="M78 56 C91 60 98 66 103 76" />
        <path class="event-drop" d="M100 72 C94 79 91 84 91 88 C91 94 97 98 102 94 C108 90 107 83 100 72 Z" />
      </svg>`
  };

  return figures[type] || figures.storage;
}

function activePracticeCase() {
  const cases = chapterPracticeCases[state.chapter] || [];
  const active = practiceCaseMap[state.scenario];
  if (active && cases.some((practiceCase) => practiceCase.id === active.id)) return active;
  state.scenario = cases[0].id;
  return cases[0];
}

function renderTraceEventCard() {
  const scenario = activePracticeCase();
  const event = scenario.event;
  const difficultyLabel = scenario.difficulty === "basic" ? t("Nivel básico", "Basic level") : t("Nivel intermedio", "Intermediate level");
  els.traceEventCard.innerHTML = `
    <div class="trace-event-figure ${event.type}">
      ${eventFigure(event.type)}
    </div>
    <div class="trace-event-copy">
      <div class="trace-case-meta">
        <span>${scenario.synthetic ? t("Caso sintético", "Synthetic case") : t("Caso clínico gobernado", "Governed clinical case")}</span>
        <span>${difficultyLabel}</span>
      </div>
      <p class="overline">${event.label}</p>
      <h4>${event.title}</h4>
      <p>${event.reading}</p>
      <small>${event.timing}. ${event.caution}</small>
    </div>
  `;
}

const TRACE_LANE_SOURCE = { pves: 214, pabd: 270, pdet: 330, flow: 398, volume: 426, emg: 430 };
const TRACE_LANE_TARGET = { pves: 112, pabd: 192, pdet: 272, flow: 352, volume: 432, emg: 432 };
const TRACE_SCALE = 1;

function pathFromPoints(points, channel) {
  return points.map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${mapChannelY(channel, point.y).toFixed(1)}`).join(" ");
}

function isCompactTrace() {
  return window.matchMedia("(max-width: 720px)").matches;
}

function mapChannelY(channel, y) {
  if (!isCompactTrace()) return y;
  const source = TRACE_LANE_SOURCE[channel];
  const target = TRACE_LANE_TARGET[channel];
  if (source == null || target == null) return y;
  return target + (y - source) * TRACE_SCALE;
}

function activeTraceProfile() {
  const scenario = activePracticeCase();
  return practiceTraceProfiles[scenario.id] || {
    start: 0.4,
    end: 0.6,
    fillSlope: 13,
    pressureAmplitude: 46,
    flowAmplitude: 64
  };
}

function eventPulse(t, start, end, amplitude) {
  if (t <= start || t >= end || end <= start) return 0;
  return Math.sin(((t - start) / (end - start)) * Math.PI) * amplitude;
}

function eventRamp(t, start, amplitude) {
  if (t <= start) return 0;
  return ((t - start) / (1 - start)) * amplitude;
}

function eventPlateau(t, start, end, amplitude) {
  if (t <= start || t >= end || end <= start) return 0;
  const edge = Math.min(0.045, (end - start) / 4);
  if (t < start + edge) return Math.sin(((t - start) / edge) * (Math.PI / 2)) * amplitude;
  if (t > end - edge) return Math.sin(((end - t) / edge) * (Math.PI / 2)) * amplitude;
  return amplitude;
}

function eventTrain(t, start, end, amplitude, cycles = 4) {
  if (t <= start || t >= end || end <= start) return 0;
  const progress = (t - start) / (end - start);
  return Math.pow(Math.sin(progress * Math.PI * cycles), 2) * amplitude;
}

function isCoordinationPattern(pattern) {
  return ["delayedOutlet", "variableOutlet", "neuroDyssynergia", "abdominalMimic", "fixedResistance"].includes(pattern);
}

function isVoidingPattern(pattern) {
  return ["voiding", "outletResistance", "weakDetrusor", "abdominalVoiding", "inhibitedVoiding"].includes(pattern)
    || isCoordinationPattern(pattern);
}

function scenarioHasFocalEvent(scenario = activePracticeCase()) {
  return !["storage", "inhibitedVoiding"].includes(scenario.pattern);
}

function isReportedSensationCase(scenario = activePracticeCase()) {
  return scenario?.traceChallenge === false && Boolean(scenario?.sensationReport);
}

function practiceCaseShowsTrace(scenario = activePracticeCase()) {
  return scenario?.showTrace !== false;
}

function makeData() {
  const scenario = activePracticeCase();
  const pattern = scenario.pattern;
  const profile = activeTraceProfile();
  const points = [];
  for (let i = 0; i <= 150; i += 1) {
    const t = i / 150;
    const x = 78 + t * 900;
    const pressureAmplitude = profile.pressureAmplitude || 0;
    const flowAmplitude = profile.flowAmplitude || 0;
    const event = eventPulse(t, profile.start, profile.end, pressureAmplitude);
    const cough = pattern === "cough" ? event : 0;
    const flatPabdCough = pattern === "flatPabd" ? event : 0;
    const abdominal = pattern === "abdominal" ? event : 0;
    const voiding = pattern === "voiding" ? event : 0;
    const outletResistance = pattern === "outletResistance" ? event : 0;
    const weakDetrusor = pattern === "weakDetrusor" ? event : 0;
    const abdominalVoiding = pattern === "abdominalVoiding" ? event : 0;
    const flowStart = profile.flowStart ?? Math.min(profile.start + 0.035, profile.end - 0.02);
    const flowRise = isVoidingPattern(pattern) && !isCoordinationPattern(pattern) && pattern !== "inhibitedVoiding"
      ? eventPulse(t, flowStart, profile.end, flowAmplitude)
      : 0;
    const coordinationWindow = isCoordinationPattern(pattern)
      ? eventPlateau(t, profile.start, profile.end, 1)
      : 0;
    const coordinationTrain = isCoordinationPattern(pattern)
      ? eventTrain(t, flowStart, profile.end, 1, profile.cycles || 4)
      : 0;
    const coordinationDetrusor = ["delayedOutlet", "variableOutlet", "neuroDyssynergia", "fixedResistance"].includes(pattern)
      ? eventPlateau(t, profile.start, profile.end, pressureAmplitude)
      : 0;
    const coordinationAbdominal = pattern === "abdominalMimic"
      ? eventTrain(t, profile.start, profile.end, pressureAmplitude, profile.cycles || 4)
      : 0;
    const coordinationFlow = pattern === "delayedOutlet"
      ? eventPulse(t, flowStart, profile.end, flowAmplitude)
      : pattern === "variableOutlet"
        ? coordinationWindow * flowAmplitude * (0.12 + 0.88 * (1 - coordinationTrain))
        : pattern === "neuroDyssynergia"
          ? coordinationWindow * flowAmplitude * (0.2 + 0.45 * (1 - coordinationTrain))
          : pattern === "abdominalMimic"
            ? coordinationTrain * flowAmplitude
            : pattern === "fixedResistance"
              ? eventPulse(t, flowStart, profile.end, flowAmplitude)
              : 0;
    const coordinationEmg = pattern === "delayedOutlet"
      ? eventPlateau(t, profile.start, flowStart, profile.emgAmplitude || 30)
      : pattern === "variableOutlet"
        ? coordinationTrain * (profile.emgAmplitude || 30)
        : pattern === "neuroDyssynergia"
          ? coordinationWindow * (profile.emgAmplitude || 38) * 0.65
            + coordinationTrain * (profile.emgAmplitude || 38) * 0.35
          : pattern === "abdominalMimic"
            ? coordinationTrain * (profile.emgAmplitude || 24)
            : 0;
    const signalDrift = pattern === "signal" ? eventRamp(t, profile.start, profile.driftAmplitude || 70) : 0;
    const signalDrop = pattern === "signal" ? eventPulse(t, Math.max(profile.start, profile.end - 0.2), profile.end, 46) : 0;
    const baselineShift = pattern === "baselineShift" && t > profile.start ? profile.baselineAmplitude || 42 : 0;
    const hydrostaticShift = pattern === "hydrostaticShift" && t > profile.start
      ? profile.baselineAmplitude || 0
      : 0;
    const zeroError = pattern === "zeroError" ? profile.zeroAmplitude || 32 : 0;
    const bubbleSource = pattern === "bubbleDamping"
      ? eventPulse(t, profile.start, profile.end, pressureAmplitude)
      : 0;
    const bubbleDelay = profile.dampingDelay || 0;
    const bubbleDamped = pattern === "bubbleDamping"
      ? eventPulse(t, profile.start + bubbleDelay, profile.end + bubbleDelay, pressureAmplitude * (profile.dampingRatio || 0.3))
      : 0;
    const detrusorStorage = ["detrusorStorage", "detrusorLeak"].includes(pattern)
      ? eventPulse(t, profile.start, profile.end, profile.detrusorAmplitude || 58)
      : 0;
    const lowCompliance = ["lowCompliance", "pressureLeak"].includes(pattern)
      ? eventRamp(t, profile.start, profile.complianceAmplitude || 82)
      : 0;
    const detrusorLeakFlow = pattern === "detrusorLeak"
      ? eventPulse(t, profile.start + (profile.leakDelay || 0.07), profile.end, flowAmplitude)
      : 0;
    const pressureLeakFlow = pattern === "pressureLeak"
      ? eventPulse(t, profile.leakStart || 0.78, Math.min((profile.leakStart || 0.78) + 0.11, 0.96), flowAmplitude)
      : 0;
    const leakFlow = pattern === "leak" ? eventPulse(t, profile.start, profile.end, flowAmplitude) : detrusorLeakFlow + pressureLeakFlow;
    const leakAbdominal = pattern === "leak"
      ? eventPulse(t, Math.max(0, profile.start - 0.035), Math.max(profile.start + 0.01, profile.end - 0.025), pressureAmplitude)
      : 0;
    const volumeDrop = profile.volumeDrop ?? (pattern === "voiding" ? 150 : 0);
    const voidingVolumeChange = isVoidingPattern(pattern) && pattern !== "inhibitedVoiding" && t > flowStart
      ? (t - flowStart) * volumeDrop
      : 0;
    // Normal filling: large volume gain, small concordant rise of Pves and Pdet, Pabd stable.
    const fillingPressure = t * Math.max(3, Math.round((profile.fillSlope || 12) * 0.35));

    points.push({
      x,
      pves: 214 - fillingPressure - cough - flatPabdCough - abdominal - voiding - outletResistance - weakDetrusor - abdominalVoiding - coordinationDetrusor - coordinationAbdominal - signalDrift + signalDrop - baselineShift - hydrostaticShift - zeroError - bubbleSource - detrusorStorage - lowCompliance - leakAbdominal,
      pabd: 270 - cough - abdominal - abdominalVoiding - coordinationAbdominal - hydrostaticShift - bubbleDamped - leakAbdominal,
      pdet: 330 - fillingPressure - flatPabdCough - voiding - outletResistance - weakDetrusor - coordinationDetrusor - baselineShift - zeroError - (bubbleSource - bubbleDamped) - detrusorStorage - lowCompliance - (pattern === "signal" ? signalDrift * 0.55 - signalDrop : 0),
      flow: 398 - flowRise - coordinationFlow - leakFlow,
      volume: 426 - t * 78 + voidingVolumeChange,
      emg: 430 - coordinationEmg
    });
  }

  return {
    pves: points.map((p) => ({ x: p.x, y: p.pves })),
    pabd: points.map((p) => ({ x: p.x, y: p.pabd })),
    pdet: points.map((p) => ({ x: p.x, y: p.pdet })),
    flow: points.map((p) => ({ x: p.x, y: p.flow })),
    volume: points.map((p) => ({ x: p.x, y: p.volume })),
    emg: points.map((p) => ({ x: p.x, y: p.emg }))
  };
}

function traceCursorMarkup() {
  return `
    <g class="trace-cursor" id="traceCursorGroup" aria-hidden="true">
      <line class="trace-cursor-line" x1="0" y1="${(isCompactTrace() ? 28 : 74).toFixed(1)}" x2="0" y2="${(isCompactTrace() ? 452 : 432).toFixed(1)}" />
      <circle class="trace-cursor-dot pves" data-cursor-layer="pves" r="6" />
      <circle class="trace-cursor-dot pabd" data-cursor-layer="pabd" r="6" />
      <circle class="trace-cursor-dot pdet" data-cursor-layer="pdet" r="6" />
      <circle class="trace-cursor-dot flow" data-cursor-layer="flow" r="6" />
      <circle class="trace-cursor-dot context" data-cursor-layer="context" r="5" />
    </g>
  `;
}

function signedRelative(value) {
  const rounded = Math.round(value);
  return rounded > 0 ? `+${rounded}` : String(rounded);
}

function updateTraceInspector(position = traceInspectionPosition) {
  if (!traceRuntime || !els.traceInspector || !els.traceScrubber) return;
  traceInspectionPosition = clamp(Number(position) || 0, 0, 1);
  const challengePending = traceChallengeIsCurrent() && state.traceChallenge.verdict === null;
  els.traceScrubber.value = String(Math.round(traceInspectionPosition * 100));
  els.traceScrubber.disabled = challengePending;

  const cursorGroup = els.traceSvg.querySelector("#traceCursorGroup");
  if (cursorGroup) cursorGroup.style.opacity = challengePending ? "0" : "1";

  if (challengePending) {
    els.traceScrubber.setAttribute("aria-valuetext", t("Inspector pausado durante el reto", "Inspector paused during the challenge"));
    els.traceInspector.className = "trace-inspector locked";
    els.traceInspector.innerHTML = `
      <span>${t("Reto activo", "Active challenge")}</span>
      <strong>${t("Inspector pausado", "Inspector paused")}</strong>
      <p>${t("Marca primero el evento. Después podrás recorrer las señales sin ocultar la guía.", "Mark the event first. Then you can move through the signals without hiding the guide.")}</p>
    `;
    return;
  }

  const { data, scenario, profile, showEmg } = traceRuntime;
  const index = clamp(Math.round(traceInspectionPosition * 150), 0, 150);
  const x = data.pves[index].x;
  const focal = scenarioHasFocalEvent(scenario);
  const eventMoment = scenario.sensationReport
    ? (traceInspectionPosition >= profile.start && traceInspectionPosition <= profile.end
      ? t("urgencia referida, sin ascenso de Pdet", "reported urgency, without a Pdet rise")
      : t("fuera de la marca de urgencia referida", "outside the reported-urgency mark"))
    : !focal
    ? t("sin evento focal definido", "no defined focal event")
    : traceInspectionPosition < profile.start
      ? t("antes del evento", "before the event")
      : traceInspectionPosition <= profile.end
        ? t("durante el evento", "during the event")
        : t("después del evento", "after the event");
  const phase = isVoidingPattern(scenario.pattern)
    ? (traceInspectionPosition < profile.start ? t("almacenamiento", "storage") : t("vaciado", "voiding"))
    : t("almacenamiento / registro", "storage / recording");
  const values = {
    pves: 214 - data.pves[index].y,
    pabd: 270 - data.pabd[index].y,
    pdet: 330 - data.pdet[index].y,
    flow: 398 - data.flow[index].y
  };
  const cursorLayers = ["pves", "pabd", "pdet", "flow", "context"];
  cursorLayers.forEach((layer) => {
    const dot = els.traceSvg.querySelector(`[data-cursor-layer="${layer}"]`);
    if (!dot) return;
    const sourceLayer = layer === "context" ? (showEmg ? "emg" : "volume") : layer;
    dot.setAttribute("cx", String(x));
    dot.setAttribute("cy", String(mapChannelY(sourceLayer, data[sourceLayer][index].y)));
    if (layer === "context") {
      dot.style.fill = showEmg ? "var(--trace-emg)" : "var(--trace-vinf)";
    }
    const layerVisible = Boolean(state.layers[sourceLayer]);
    dot.style.opacity = layerVisible ? "1" : "0";
  });
  const cursorLine = els.traceSvg.querySelector(".trace-cursor-line");
  if (cursorLine) {
    cursorLine.setAttribute("x1", String(x));
    cursorLine.setAttribute("x2", String(x));
  }

  const percent = Math.round(traceInspectionPosition * 100);
  els.traceScrubber.setAttribute("aria-valuetext", t(`${percent}% del registro, ${eventMoment}`, `${percent}% of the recording, ${eventMoment}`));
  els.traceInspector.className = "trace-inspector";
  els.traceInspector.innerHTML = `
    <div class="trace-inspector-context">
      <span>${t(`${percent}% del registro`, `${percent}% of the recording`)}</span>
      <strong>${phase}</strong>
      <small>${eventMoment}</small>
    </div>
    <dl>
      <div class="pves"><dt>Pves</dt><dd>${signedRelative(values.pves)}</dd></div>
      <div class="pabd"><dt>Pabd</dt><dd>${signedRelative(values.pabd)}</dd></div>
      <div class="pdet"><dt>Pdet</dt><dd>${signedRelative(values.pdet)}</dd></div>
      <div class="flow"><dt>${t("Flujo", "Flow")}</dt><dd>${signedRelative(values.flow)}</dd></div>
    </dl>
    <p>${t("Desviaciones visuales relativas; no son valores clínicos.", "Relative visual deviations; not clinical values.")}</p>
  `;
}

function renderTraceAccessibility(data, scenario, profile) {
  if (!els.traceTextSummary || !els.traceDataTable) return;
  const startPercent = Math.round(profile.start * 100);
  const endPercent = Math.round(profile.end * 100);
  const eventDescription = scenario.sensationReport
    ? t(
      `Hay una marca visible: “${scenario.sensationReport}”. En ese punto Pdet permanece estable; la urgencia es una sensación referida y el trazado no muestra un ascenso detrusoriano concurrente.`,
      `There is a visible mark: “${scenario.sensationReport}”. At that point Pdet stays stable; urgency is a reported sensation and the tracing does not show a concurrent detrusor rise.`
    )
    : scenarioHasFocalEvent(scenario)
    ? t(
      `El evento docente “${scenario.eventLabel}” ocupa aproximadamente del ${startPercent}% al ${endPercent}% del registro.`,
      `The teaching event “${scenario.eventLabel}” spans roughly ${startPercent}% to ${endPercent}% of the recording.`
    )
    : t(
      "Este caso presenta un comportamiento global y no exige inventar un evento focal.",
      "This case shows a global behavior and does not require inventing a focal event."
    );
  els.traceTextSummary.textContent =
    `${t("Trazado sintético, no perteneciente a un paciente.", "Synthetic tracing, not from a patient.")} ${scenario.event.reading} ${eventDescription} `
    + t(
      "Pves es línea continua, Pabd discontinua, Pdet continua y más gruesa, flujo punto y raya, volumen punteado y EMG continua fina. Cada canal conserva su nombre. ",
      "Pves is a solid line, Pabd dashed, Pdet solid and thicker, flow dash-dot, volume dotted, and EMG thin solid. Each channel keeps its name. "
    )
    + t(
      "La tabla expresa desviaciones visuales relativas respecto de la línea de base; no son valores clínicos.",
      "The table shows relative visual deviations from baseline; they are not clinical values."
    );

  const sampleIndexes = [0, 30, 60, 90, 120, 150];
  els.traceDataTable.innerHTML = sampleIndexes
    .map((index) => {
      const t = index / 150;
      const inSensation = scenario.sensationReport && t >= profile.start && t <= profile.end;
      const inEvent = !inSensation && scenarioHasFocalEvent(scenario) && t >= profile.start && t <= profile.end;
      const relative = {
        pves: Math.round(214 - data.pves[index].y),
        pabd: Math.round(270 - data.pabd[index].y),
        pdet: Math.round(330 - data.pdet[index].y),
        flow: Math.round(398 - data.flow[index].y)
      };
      return `
        <tr>
          <th scope="row">${Math.round(t * 100)}%</th>
          <td>${relative.pves}</td>
          <td>${relative.pabd}</td>
          <td>${relative.pdet}</td>
          <td>${relative.flow}</td>
          <td>${inSensation ? escapeHtml(scenario.sensationReport) : inEvent ? escapeHtml(scenario.eventLabel) : "—"}</td>
        </tr>
      `;
    })
    .join("");
}

function eventBandMarkup(startX, width, tone) {
  const top = isCompactTrace() ? 28 : 74;
  const bottom = isCompactTrace() ? 452 : 414;
  const klass = tone === "warn" ? "event-band warn" : "event-band";
  return `<rect class="${klass}" x="${startX}" y="${top.toFixed(1)}" width="${width}" height="${Math.max(8, bottom - top).toFixed(1)}" rx="8" />`;
}

function eventLabelMarkup(label, anchorX) {
  const text = escapeHtml(label);
  const estimated = Math.max(48, String(label).length * 9.4);
  const x = Math.max(78, Math.min(Number(anchorX) || 78, 1004 - estimated));
  return `<text class="event-label" x="${Math.round(x)}" y="63">${text}</text>`;
}

function renderTraceChrome(scenario, showEmg) {
  const lanes = [
    ["Pves", "pves", 218],
    ["Pabd", "pabd", 272],
    ["Pdet", "pdet", 331],
    [t("Flujo", "Flow"), "flow", 402],
    [showEmg ? "EMG" : "Vol", showEmg ? "emg" : "volume", 434]
  ];
  if (els.traceYLabels) {
    els.traceYLabels.innerHTML = lanes
      .map(
        ([text, layer, y]) =>
          `<span class="trace-y-label ${layer}" style="top:${((mapChannelY(layer, TRACE_LANE_SOURCE[layer]) / 488) * 100).toFixed(2)}%">${text}</span>`
      )
      .join("");
  }
  if (els.traceEventCaption) {
    const leak = ["leak", "detrusorLeak", "pressureLeak"].includes(scenario.pattern);
    els.traceEventCaption.textContent = scenario.sensationReport
      ? scenario.sensationReport
      : leak ? `${scenario.eventLabel}. ${t("Fuga observada.", "Observed leakage.")}` : scenario.eventLabel;
  }
  els.traceSvg.closest(".trace-canvas")?.classList.toggle("has-sensation-note", Boolean(scenario.sensationReport));
}

function sensationAnnotationMarkup() {
  const scenario = activePracticeCase();
  if (!scenario?.sensationReport) return "";
  const profile = activeTraceProfile();
  const x = Math.round(78 + profile.start * 900);
  const top = isCompactTrace() ? 28 : 74;
  const bottom = isCompactTrace() ? 440 : 432;
  const estimated = Math.ceil(String(scenario.sensationReport).length * 7.6);
  const labelX = Math.max(86, Math.min(x + 8, 1036 - estimated));
  const labelY = isCompactTrace() ? 22 : 56;
  return `
    <line class="sensation-tick" x1="${x}" y1="${top}" x2="${x}" y2="${bottom}" />
    <circle class="sensation-tick-head" cx="${x}" cy="${top}" r="4.5" />
    <text class="sensation-label" x="${labelX}" y="${labelY}">${escapeHtml(scenario.sensationReport)}</text>
  `;
}

function eventMarkup() {
  const challengePending = traceChallengeIsCurrent() && state.traceChallenge.verdict === null;
  if (!state.layers.events || challengePending) return "";
  const scenario = activePracticeCase();
  if (scenario.sensationReport) return "";
  const pattern = scenario.pattern;
  const profile = activeTraceProfile();
  const startX = Math.round(78 + profile.start * 900);
  const endX = Math.round(78 + profile.end * 900);
  const width = Math.max(56, endX - startX);
  const labelX = startX + 6;
  if (pattern === "inhibitedVoiding") {
    return eventLabelMarkup(scenario.eventLabel, labelX);
  }

  if (pattern === "cough" || pattern === "flatPabd") {
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (isVoidingPattern(pattern)) {
    return `
      ${eventBandMarkup(startX, width)}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (pattern === "abdominal") {
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (["signal", "hydrostaticShift", "bubbleDamping", "zeroError"].includes(pattern)) {
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (pattern === "baselineShift") {
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (pattern === "detrusorStorage") {
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (pattern === "lowCompliance") {
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
    `;
  }

  if (["leak", "detrusorLeak", "pressureLeak"].includes(pattern)) {
    const dropX = pattern === "pressureLeak"
      ? Math.round(78 + (profile.leakStart || 0.78) * 900)
      : pattern === "detrusorLeak"
        ? Math.round(78 + (profile.start + (profile.leakDelay || 0.07)) * 900)
        : Math.round(startX + width * 0.62);
    return `
      ${eventBandMarkup(startX, width, "warn")}
      ${eventLabelMarkup(scenario.eventLabel, labelX)}
      <path class="leak-drop" d="M${dropX} ${mapChannelY("flow", 355).toFixed(1)} C${dropX - 12} ${mapChannelY("flow", 369).toFixed(1)} ${dropX - 18} ${mapChannelY("flow", 380).toFixed(1)} ${dropX - 18} ${mapChannelY("flow", 391).toFixed(1)} C${dropX - 18} ${mapChannelY("flow", 409).toFixed(1)} ${dropX - 3} ${mapChannelY("flow", 420).toFixed(1)} ${dropX + 12} ${mapChannelY("flow", 410).toFixed(1)} C${dropX + 29} ${mapChannelY("flow", 398).toFixed(1)} ${dropX + 23} ${mapChannelY("flow", 377).toFixed(1)} ${dropX} ${mapChannelY("flow", 355).toFixed(1)} Z" />
      <text class="event-label leak-text" x="${dropX + 25}" y="${mapChannelY("flow", 390).toFixed(1)}">${t("fuga observada", "observed leakage")}</text>
    `;
  }

  return `
    ${eventBandMarkup(startX, width)}
    ${eventLabelMarkup(scenario.eventLabel, labelX)}
  `;
}

function traceChallengeMarkerMarkup() {
  if (!traceChallengeIsCurrent() || !Number.isFinite(state.traceChallenge.position)) return "";
  const markerX = Math.round(78 + state.traceChallenge.position * 900);
  const verdict = state.traceChallenge.verdict === null
    ? "pending"
    : (state.traceChallenge.verdict === "good" ? "good" : "warn");
  return `
    <line class="user-event-marker ${verdict}" x1="${markerX}" y1="${(isCompactTrace() ? 28 : 72).toFixed(1)}" x2="${markerX}" y2="${(isCompactTrace() ? 452 : 432).toFixed(1)}" />
    <circle class="user-event-point ${verdict}" cx="${markerX}" cy="${(isCompactTrace() ? 28 : 72).toFixed(1)}" r="8" />
    <text class="user-event-label ${verdict}" x="${Math.min(markerX + 10, 914)}" y="${(isCompactTrace() ? 48 : 92).toFixed(1)}">${t("tu marca", "your mark")}</text>
  `;
}

function renderTrace() {
  const scenario = activePracticeCase();
  const profile = activeTraceProfile();
  const data = makeData();
  const showEmg = ["coordinationDisorders", "neuroUrology"].includes(state.chapter);
  traceRuntime = { data, scenario, profile, showEmg };
  const grids = (isCompactTrace() ? [112, 192, 272, 352, 432] : [92, 156, 220, 284, 348, 412])
    .map((y) => `<line class="grid-line" x1="72" y1="${y}" x2="982" y2="${y}" />`)
    .join("");
  const labels = [
    ["Pves", "pves", 26, 218],
    ["Pabd", "pabd", 23, 272],
    ["Pdet", "pdet", 24, 331],
    [t("Flujo", "Flow"), "flow", 21, 402],
    [showEmg ? "EMG" : "Vol", showEmg ? "emg" : "volume", showEmg ? 23 : 34, 434]
  ]
    .map(([text, layer, x, y]) => `<text class="axis-label ${layer}" x="${x}" y="${(isCompactTrace() ? mapChannelY(layer, TRACE_LANE_SOURCE[layer]) : y).toFixed(1)}">${text}</text>`)
    .join("");
  const traceLayers = showEmg
    ? ["pves", "pabd", "pdet", "flow", "emg"]
    : ["pves", "pabd", "pdet", "flow", "volume"];
  renderTraceChrome(scenario, showEmg);
  const layerPaths = traceLayers
    .filter((layer) => state.layers[layer])
    .map((layer) => `<path class="trace-path ${layer}" d="${pathFromPoints(data[layer], layer)}" />`)
    .join("");

  const transitionX = isVoidingPattern(scenario.pattern) ? Math.round(78 + profile.start * 900) : 678;
  els.traceSvg.dataset.traceProfile = scenario.id;
  els.traceSvg.dataset.focusLayer = activeTraceFocusLayer() || "all";
  els.traceSvg.setAttribute("aria-label", `${t("Trazado sintético", "Synthetic tracing")}: ${scenario.title}`);
  els.traceSvg.classList.toggle("challenge-active", traceChallengeIsCurrent() && state.traceChallenge.verdict === null);
  els.traceSvg.innerHTML = `
    <title>${escapeHtml(scenario.title)}</title>
    <desc>${escapeHtml(scenario.event.reading)} ${t("Trazado sintético docente; no corresponde a un paciente.", "Synthetic teaching tracing; it does not correspond to a patient.")}</desc>
    <rect x="0" y="0" width="1060" height="488" fill="transparent" />
    ${eventMarkup()}
    ${sensationAnnotationMarkup()}
    ${grids}
    ${labels}
    ${layerPaths}
    ${traceCursorMarkup()}
    ${traceChallengeMarkerMarkup()}
    <line class="time-marker" x1="${transitionX}" y1="${isCompactTrace() ? 28 : 74}" x2="${transitionX}" y2="${isCompactTrace() ? 452 : 432}" />
    <text class="phase-label" x="120" y="${isCompactTrace() ? 468 : 472}">${t("llenado", "filling")}</text>
    <text class="phase-label" x="486" y="${isCompactTrace() ? 468 : 472}">${t("decisión / cambio de programa", "decision / change")}</text>
    <text class="phase-label" x="842" y="${isCompactTrace() ? 468 : 472}">${t("vaciado", "voiding")}</text>
  `;
  renderTraceAccessibility(data, scenario, profile);
  updateTraceInspector(traceInspectionPosition);
}

function renderTraceChallenge() {
  const scenario = activePracticeCase();
  const challengeEnabled = practiceCaseShowsTrace(scenario) && scenario.traceChallenge !== false && state.chapter !== "physiology" && !isReportedSensationCase(scenario);
  els.traceChallenge.hidden = !challengeEnabled;
  if (!challengeEnabled) {
    if (traceChallengeIsCurrent()) resetTraceChallengeState();
    return;
  }

  const active = traceChallengeIsCurrent();
  const answered = active && state.traceChallenge.verdict !== null;
  const hasFocalEvent = scenarioHasFocalEvent(scenario);

  els.traceChallenge.classList.toggle("active", active);
  els.traceChallenge.classList.toggle("answered", answered);
  els.startTraceChallenge.textContent = active ? t("Salir del reto", "Exit challenge") : t("Iniciar reto", "Start challenge");
  els.noFocalEvent.hidden = !active || answered;
  els.resetTraceChallenge.hidden = !answered;

  if (!active) {
    els.traceChallengePrompt.textContent = t("Encuentra el evento antes de ver la guía.", "Find the event before seeing the guide.");
    els.traceChallengeInstructions.textContent = t("Activa el reto y marca directamente sobre el trazado.", "Start the challenge and mark directly on the tracing.");
    els.traceChallengeFeedback.className = "trace-challenge-feedback";
    els.traceChallengeFeedback.textContent = t("La guía permanece visible hasta que inicies el reto.", "The guide stays visible until you start the challenge.");
    return;
  }

  els.traceChallengePrompt.textContent = hasFocalEvent
    ? t(`Marca el inicio de “${scenario.eventLabel}”.`, `Mark the onset of “${scenario.eventLabel}”.`)
    : t("Decide si este registro contiene un evento focal que debas marcar.", "Decide whether this recording contains a focal event you should mark.");
  els.traceChallengeInstructions.textContent = hasFocalEvent
    ? t("Pulsa sobre la curva donde consideres que comienza el evento. La guía aparecerá después de responder.", "Click the curve where you think the event begins. The guide will appear after you answer.")
    : t("Observa el trazado completo. Puedes marcar una zona o declarar que no existe un evento focal.", "Look at the whole tracing. You can mark a zone or state that there is no focal event.");

  if (!answered) {
    els.traceChallengeFeedback.className = "trace-challenge-feedback active";
    els.traceChallengeFeedback.textContent = t("Guía oculta. Razona primero desde la forma y la relación entre canales.", "Guide hidden. Reason first from the shape and the relationship between channels.");
    return;
  }

  const correct = state.traceChallenge.verdict === "good";
  els.traceChallengeFeedback.className = `trace-challenge-feedback ${correct ? "good" : "warn"}`;
  if (state.traceChallenge.noEvent) {
    els.traceChallengeFeedback.textContent = correct
      ? t("Correcto. Este escenario exige reconocer un comportamiento global, no inventar un evento focal.", "Correct. This scenario requires recognizing a global behavior, not inventing a focal event.")
      : t("Aquí sí existe un evento focal. Compara la banda revelada con los cambios simultáneos entre canales.", "There is a focal event here. Compare the revealed band with the simultaneous changes across channels.");
    return;
  }

  els.traceChallengeFeedback.textContent = correct
    ? t("Ubicación coherente. La banda revelada permite comparar tu marca con el inicio esperado del evento sintético.", "Consistent location. The revealed band lets you compare your mark with the expected onset of the synthetic event.")
    : t("La marca no coincide con el inicio esperado. Revisa dónde comienza el primer cambio concordante entre los canales relevantes.", "The mark does not match the expected onset. Check where the first concordant change across the relevant channels begins.");
}

function answerTraceChallengeAtPosition(position) {
  if (!traceChallengeIsCurrent() || state.traceChallenge.verdict !== null) return;
  const scenario = activePracticeCase();
  if (isReportedSensationCase(scenario)) return;
  const profile = activeTraceProfile();
  const correct = scenarioHasFocalEvent(scenario) && Math.abs(position - profile.start) <= 0.08;
  state.traceChallenge.position = position;
  state.traceChallenge.noEvent = false;
  state.traceChallenge.verdict = correct ? "good" : "warn";
  state.traceChallengeResults[scenario.id] = {
    correct,
    noEvent: false
  };
  renderTrace();
  renderTraceChallenge();
  assessmentUI?.renderMastery();
  saveState();
}

function answerTraceChallengeAt(clientX) {
  if (!traceChallengeIsCurrent() || state.traceChallenge.verdict !== null) return;
  const position = tracePositionFromClientX(clientX);
  if (position === null) return;
  answerTraceChallengeAtPosition(position);
}

function tracePositionFromClientX(clientX) {
  const rect = els.traceSvg.getBoundingClientRect();
  if (!rect.width) return null;
  const svgX = ((clientX - rect.left) / rect.width) * 1060;
  return clamp((svgX - 78) / 900, 0, 1);
}

function renderChapter() {
  const chapter = chapters[state.chapter];
  const screen = chapter.screens[state.screen];
  const total = chapter.screens.length;
  const conceptFirst = ["thinking", "physiology"].includes(state.chapter);

  els.chapterTitle.textContent = chapter.title;
  els.stageBlock.textContent = chapter.block;
  const chapterOpening = state.screen === 0;
  const chapterNumber = chapter.number.match(/\d+/)?.[0] || "1";

  els.lessonView.classList.toggle("chapter-opening", chapterOpening);
  els.lessonPanel.classList.toggle("chapter-opening-panel", chapterOpening);
  els.chapterOpeningMarker.hidden = !chapterOpening;
  els.chapterNumberLarge.textContent = chapterNumber.padStart(2, "0");
  els.screenKicker.textContent = chapterOpening
    ? `${chapter.number} · ${t("Principio de entrada", "Entry principle")}`
    : `${chapter.number} · ${t("Lección", "Lesson")} ${state.screen + 1}`;
  els.screenTitle.textContent = screen.title;
  els.screenText.textContent = screen.text;
  els.lessonPrompt.textContent = screen.prompt || "";
  els.lessonPrompt.hidden = !screen.prompt;
  els.keyIdea.textContent = screen.key;
  els.keyIdeaLabel.textContent = chapterOpening ? t("Principio rector", "Guiding principle") : t("Idea clave", "Key idea");
  els.mentalModelTitle.textContent = chapter.mentalModelTitle;
  els.mentalModelText.textContent = chapter.mentalModelText;
  els.notThis.textContent = chapter.notThis;
  els.isThis.textContent = chapter.isThis;
  els.labChapterTitle.textContent = `${chapter.number} · ${chapter.title}`;
  els.labChapterDescription.textContent = chapter.labDescription;
  els.progressDetail.textContent = t(`Lección ${state.screen + 1} de ${total}`, `Lesson ${state.screen + 1} of ${total}`);
  els.prevScreen.disabled = state.screen === 0;
  els.nextScreen.disabled = state.screen === total - 1;
  els.openLab.hidden = state.screen !== total - 1;
  document.querySelector(".practice-view")?.classList.remove("concept-first");
  document.querySelector(".practice-view")?.classList.toggle("case-without-trace", !practiceCaseShowsTrace());
  const practiceTabSummary = document.querySelector('[data-view="practice"] small');
  if (practiceTabSummary) practiceTabSummary.textContent = conceptFirst ? t("Aplicarlo a un caso", "Apply it to a case") : t("Aplicarlo al trazado", "Apply it to the tracing");
  els.openPractice.innerHTML = conceptFirst
    ? `${t("Aplicar a un caso", "Apply to a case")} <span aria-hidden="true">→</span>`
    : `${t("Aplicar en un trazado", "Apply on a tracing")} <span aria-hidden="true">→</span>`;
  const chapterIds = Object.keys(chapters);
  const finalChapter = chapterIds.indexOf(state.chapter) === chapterIds.length - 1;
  els.continueChapter.innerHTML = finalChapter
    ? `${t("Ir a la evaluación", "Go to the assessment")} <span aria-hidden="true">→</span>`
    : `${t("Continuar al capítulo siguiente", "Continue to the next chapter")} <span aria-hidden="true">→</span>`;

  const contextKey = `${state.chapter}:${state.screen}`;
  if (els.contextPanel.dataset.screenKey !== contextKey) {
    els.contextPanel.open = false;
    els.contextPanel.dataset.screenKey = contextKey;
  }

  els.screenDots.innerHTML = chapter.screens
    .map(
      (item, index) => `<button type="button" class="${index === state.screen ? "active" : ""}" aria-label="${t("Lección", "Lesson")} ${index + 1}: ${item.title}" aria-current="${index === state.screen ? "step" : "false"}" data-screen="${index}">${index + 1}</button>`
    )
    .join("");

  els.screenDots.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.screen = Number(button.dataset.screen);
      render();
    });
  });

  document.querySelectorAll(".course-item[data-chapter]").forEach((button) => {
    const active = button.dataset.chapter === state.chapter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-current", active ? "page" : "false");
  });

  renderVisualDemo();
}

function renderCover() {
  const chapter = chapters[state.chapter];
  const atBeginning = state.chapter === "thinking" && state.screen === 0;
  els.coverStartLabel.textContent = atBeginning ? t("Comenzar el curso", "Start the course") : `${t("Continuar", "Continue")} · ${chapter.number}`;
  els.coverResume.textContent = atBeginning
    ? t("10 capítulos · 47 casos · 3 modos de aprendizaje", "10 chapters · 47 cases · 3 learning modes")
    : `${chapter.title} · ${t(`lección ${state.screen + 1} de ${chapter.screens.length}`, `lesson ${state.screen + 1} of ${chapter.screens.length}`)}`;
}

function renderView() {
  const view = LEARNING_VIEWS.includes(state.view) ? state.view : "cover";
  state.view = view;
  const coverActive = view === "cover";
  const chapterActive = ["lesson", "lab", "questions", "practice"].includes(view);
  const globalAssessmentActive = view === "assessment";

  els.mainStage.classList.toggle("cover-mode", coverActive);
  els.stageHeader.hidden = coverActive || globalAssessmentActive;
  els.workspaceTabs.hidden = coverActive || globalAssessmentActive;
  els.openCover.classList.toggle("active", coverActive);

  document.querySelectorAll("[data-view]").forEach((button) => {
    const active = button.dataset.view === view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  document.querySelectorAll("[data-view-panel]").forEach((panel) => {
    panel.hidden = panel.dataset.viewPanel !== view;
  });

  document.querySelectorAll(".course-item[data-chapter]").forEach((button) => {
    button.classList.toggle("active", chapterActive && button.dataset.chapter === state.chapter);
  });
}

function setView(view) {
  if (!LEARNING_VIEWS.includes(view)) return;
  state.view = view;
  if (view !== "cover") state.resumeView = view;
  if (view === "assessment") closeCourseNav();
  renderView();
  if (view === "assessment") assessmentUI.render();
  saveState();
}

function closeCourseNav() {
  els.sideRail.classList.remove("nav-open");
  els.courseNavToggle.setAttribute("aria-expanded", "false");
  els.courseNavToggle.title = t("Mostrar capítulos", "Show chapters");
}

function renderRoutine() {
  const activeStep = activePracticeCase().focus || chapterFocus[state.chapter] || "phase";
  const activeMeta = routineStepMeta(activeStep);
  els.routineSteps.innerHTML = readingRoutine
    .map(
      (step, index) => `
        <li class="${step.id === activeStep ? "active" : ""}" title="${escapeHtml(step.text)}" aria-current="${step.id === activeStep ? "step" : "false"}">
          <span>${index + 1}</span>
          <strong>${step.label}</strong>
        </li>
      `
    )
    .join("");
  els.routineFocus.innerHTML = `
    <span>${t("Paso activo", "Active step")} ${String(activeMeta.number).padStart(2, "0")}</span>
    <strong>${escapeHtml(activeMeta.label)}</strong>
    <p>${escapeHtml(activeMeta.text)}</p>
  `;
}

function renderLayerControls() {
  document.querySelectorAll("[data-layer]").forEach((input) => {
    input.checked = Boolean(state.layers[input.dataset.layer]);
  });
  const showEmg = ["coordinationDisorders", "neuroUrology"].includes(state.chapter);
  els.emgLayerControl.hidden = !showEmg;
  if (els.volumeLayerControl) els.volumeLayerControl.hidden = showEmg;
}

function traceFocusOptions() {
  const showEmg = ["coordinationDisorders", "neuroUrology"].includes(state.chapter);
  return [
    { id: null, label: t("Todas", "All"), title: t("Mostrar todas las señales con el mismo énfasis", "Show all signals with equal emphasis") },
    { id: "pves", label: "Pves", title: t("Enfocar la presión vesical", "Focus on vesical pressure") },
    { id: "pabd", label: "Pabd", title: t("Enfocar la presión abdominal", "Focus on abdominal pressure") },
    { id: "pdet", label: "Pdet", title: t("Enfocar la presión detrusoriana derivada", "Focus on the derived detrusor pressure") },
    { id: "flow", label: t("Flujo", "Flow"), title: t("Enfocar el flujo", "Focus on flow") },
    showEmg
      ? { id: "emg", label: "EMG", title: t("Enfocar la actividad electromiográfica", "Focus on electromyographic activity") }
      : { id: "volume", label: t("Volumen", "Volume"), title: t("Enfocar el volumen", "Focus on volume") }
  ];
}

function activeTraceFocusLayer() {
  return traceFocusOptions().some((option) => option.id === state.focusLayer)
    ? state.focusLayer
    : null;
}

function renderFocusControls() {
  const activeLayer = activeTraceFocusLayer();
  els.traceFocusControls.innerHTML = `
    <span class="trace-focus-label">${t("Enfocar señal", "Focus signal")}</span>
    ${traceFocusOptions()
      .map((option) => {
        const active = option.id === activeLayer;
        const id = option.id || "all";
        return `<button type="button" class="signal-focus-chip ${id} ${active ? "active" : ""}" data-focus-layer="${id}" aria-pressed="${active}" title="${escapeHtml(option.title)}${option.id ? t(". Pulsa de nuevo para volver a todas.", ". Click again to return to all.") : ""}"><i aria-hidden="true"></i>${escapeHtml(option.label)}</button>`;
      })
      .join("")}
  `;
}

function renderCoach() {
  const scenario = activePracticeCase();
  const chapterCases = chapterPracticeCases[state.chapter];
  const conceptPractice = ["thinking", "physiology"].includes(state.chapter);
  els.practiceChapterLabel.textContent = state.chapter === "thinking"
    ? `${chapters[state.chapter].number} · ${t("casos para formular la pregunta", "cases for framing the question")}`
    : state.chapter === "physiology"
      ? `${chapters[state.chapter].number} · ${t("casos de fisiología normal", "normal physiology cases")}`
      : `${chapters[state.chapter].number} · ${t("trazados propios del capítulo", "tracings for this chapter")}`;
  els.scenarioTabs.setAttribute("aria-label", conceptPractice ? t("Casos de este capítulo", "Cases in this chapter") : t("Trazados de este capítulo", "Tracings in this chapter"));
  els.scenarioTabs.innerHTML = chapterCases
    .map((practiceCase) => `<button type="button" class="scenario-tab ${practiceCase.id === scenario.id ? "active" : ""}" data-scenario="${practiceCase.id}" role="tab" aria-selected="${practiceCase.id === scenario.id}">${practiceCase.tabLabel}</button>`)
    .join("");
  els.traceTitle.textContent = scenario.title;
  renderTraceEventCard();
  els.coachQuestion.textContent = scenario.question;
  const selectedIndex = Number(state.practiceAnswers[scenario.id]);
  const hasSelection = Number.isInteger(selectedIndex) && Boolean(scenario.answers[selectedIndex]);
  const selectedAnswer = hasSelection ? scenario.answers[selectedIndex] : null;
  els.coachStep.className = reasoningStepBadgeClass(hasSelection, Boolean(selectedAnswer?.[1]));
  els.coachStep.innerHTML = reasoningStepBadgeContent(scenario.focus || chapterFocus[state.chapter] || "inference");
  els.coachFeedback.className = `coach-feedback ${selectedAnswer ? (selectedAnswer[1] ? "good" : "warn") : ""}`;
  els.coachFeedback.textContent = selectedAnswer
    ? selectedAnswer[2]
    : t("Elige una respuesta. Puedes pulsarla nuevamente para dejar el ejercicio sin marcar.", "Choose an answer. Click it again to leave the exercise unmarked.");
  const presentedAnswers = orderedAnswers(scenario.answers, scenario.answerOffset || 0);
  els.answerGrid.innerHTML = presentedAnswers
    .map(
      ({ answer: [label], originalIndex }, displayIndex) =>
        `<button type="button" class="${selectedIndex === originalIndex ? `selected ${scenario.answers[originalIndex][1] ? "good" : "warn"}` : ""}" data-answer="${originalIndex}"><span class="answer-letter">${String.fromCharCode(65 + displayIndex)}</span><span>${label}</span></button>`
    )
    .join("");

  els.answerGrid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const answerIndex = Number(button.dataset.answer);
      if (Number(state.practiceAnswers[scenario.id]) === answerIndex) {
        delete state.practiceAnswers[scenario.id];
      } else {
        state.practiceAnswers[scenario.id] = answerIndex;
      }
      saveState();
      renderCoach();
      assessmentUI.renderMastery();
    });
  });

  els.scenarioTabs.querySelectorAll("[data-scenario]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!chapterCases.some((practiceCase) => practiceCase.id === button.dataset.scenario)) return;
      state.scenario = button.dataset.scenario;
      resetTraceChallengeState();
      render();
    });
  });
}

function courseAssessmentContext() {
  return {
    challengeAnswers: state.challengeAnswers,
    practiceAnswers: state.practiceAnswers,
    traceChallengeResults: state.traceChallengeResults,
    chapterChallenges,
    chapterPracticeCases,
    practiceCaseMap,
    chapterFocus,
    chapters
  };
}

function navigateToRemediation(chapterId, scenarioId) {
  if (!chapters[chapterId]) return;
  state.chapter = chapterId;
  state.screen = 0;
  state.scenario = practiceCaseMap[scenarioId] ? scenarioId : chapterScenarioDefaults[chapterId];
  state.view = "practice";
  state.resumeView = "practice";
  resetTraceChallengeState();
  closeCourseNav();
  render();
}

const assessmentUI = assessmentUIFactory.createAssessmentUI({
  model: competencyModel,
  engine: assessmentEngine,
  state,
  revision: BUILD_REVISION,
  elements: {
    masterySummary: els.masterySummary,
    competencyGrid: els.competencyGrid,
    content: els.assessmentContent,
    tabs: els.assessmentTabs
  },
  courseContext: courseAssessmentContext,
  save: saveState,
  navigateToRemediation,
  onMasteryChange(current) {
    els.progressLabel.hidden = !current.attempted;
    els.progressLabel.textContent = current.attempted
      ? `${t("Dominio con cobertura", "Mastery with coverage")} ${current.percent}% · ${current.level.label}`
      : "";
    els.progressFill.style.width = `${current.percent}%`;
  }
});

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  els.openLab.addEventListener("click", () => setView("lab"));
  els.openQuestions.addEventListener("click", () => setView("questions"));
  els.openPractice.addEventListener("click", () => setView("practice"));
  els.continueChapter.addEventListener("click", () => {
    const chapterIds = Object.keys(chapters);
    const currentIndex = chapterIds.indexOf(state.chapter);
    if (currentIndex >= chapterIds.length - 1) {
      setView("assessment");
      return;
    }
    state.chapter = chapterIds[currentIndex + 1];
    state.screen = 0;
    state.scenario = chapterScenarioDefaults[state.chapter] || state.scenario;
    state.view = "lesson";
    state.resumeView = "lesson";
    resetTraceChallengeState();
    closeCourseNav();
    render();
  });
  els.openCover.addEventListener("click", () => {
    closeCourseNav();
    setView("cover");
  });
  els.startCourse.addEventListener("click", () => {
    setView(state.resumeView || "lesson");
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  });
  els.browseChapters.addEventListener("click", () => {
    els.sideRail.classList.add("nav-open");
    els.courseNavToggle.setAttribute("aria-expanded", "true");
    els.courseNavToggle.title = t("Ocultar capítulos", "Hide chapters");
  });

  els.themeToggle.addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  });

  els.courseNavToggle.addEventListener("click", () => {
    const open = !els.sideRail.classList.contains("nav-open");
    els.sideRail.classList.toggle("nav-open", open);
    els.courseNavToggle.setAttribute("aria-expanded", String(open));
    els.courseNavToggle.title = open ? t("Ocultar capítulos", "Hide chapters") : t("Mostrar capítulos", "Show chapters");
  });

  document.querySelectorAll(".course-item[data-chapter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.chapter = button.dataset.chapter;
      state.screen = 0;
      state.view = "lesson";
      state.resumeView = "lesson";
      state.scenario = chapterScenarioDefaults[state.chapter] || state.scenario;
      resetTraceChallengeState();
      closeCourseNav();
      render();
    });
  });

  els.prevScreen.addEventListener("click", () => {
    if (state.screen === 0) return;
    state.screen -= 1;
    render();
  });

  els.nextScreen.addEventListener("click", () => {
    const total = chapters[state.chapter].screens.length;
    if (state.screen >= total - 1) return;
    state.screen += 1;
    render();
  });

  document.querySelectorAll("[data-layer]").forEach((input) => {
    input.addEventListener("change", () => {
      state.layers[input.dataset.layer] = input.checked;
      if (!input.checked && state.focusLayer === input.dataset.layer) {
        state.focusLayer = null;
      }
      renderFocusControls();
      renderTrace();
      saveState();
    });
  });

  els.traceFocusControls.addEventListener("click", (event) => {
    const button = event.target.closest("[data-focus-layer]");
    if (!button) return;
    const requestedLayer = button.dataset.focusLayer === "all" ? null : button.dataset.focusLayer;
    state.focusLayer = state.focusLayer === requestedLayer ? null : requestedLayer;
    if (state.focusLayer && state.focusLayer !== "volume") {
      state.layers[state.focusLayer] = true;
    }
    renderLayerControls();
    renderFocusControls();
    renderTrace();
    saveState();
  });

  els.startTraceChallenge.addEventListener("click", () => {
    if (traceChallengeIsCurrent()) {
      resetTraceChallengeState();
    } else {
      resetTraceChallengeState(true);
      state.layers.events = true;
    }
    renderLayerControls();
    renderTrace();
    renderTraceChallenge();
    saveState();
  });

  els.noFocalEvent.addEventListener("click", () => {
    if (!traceChallengeIsCurrent() || state.traceChallenge.verdict !== null) return;
    const scenario = activePracticeCase();
    if (isReportedSensationCase(scenario)) return;
    const correct = !scenarioHasFocalEvent(scenario);
    state.traceChallenge.position = null;
    state.traceChallenge.noEvent = true;
    state.traceChallenge.verdict = correct ? "good" : "warn";
    state.traceChallengeResults[scenario.id] = {
      correct,
      noEvent: true
    };
    renderTrace();
    renderTraceChallenge();
    assessmentUI.renderMastery();
    saveState();
  });

  els.resetTraceChallenge.addEventListener("click", () => {
    resetTraceChallengeState(true);
    renderTrace();
    renderTraceChallenge();
    saveState();
  });

  els.traceScrubber.addEventListener("input", () => {
    updateTraceInspector(Number(els.traceScrubber.value) / 100);
  });

  els.traceSvg.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const position = tracePositionFromClientX(event.clientX);
    if (position !== null) updateTraceInspector(position);
  });

  els.traceSvg.addEventListener("click", (event) => {
    const position = tracePositionFromClientX(event.clientX);
    if (position !== null) updateTraceInspector(position);
    answerTraceChallengeAt(event.clientX);
  });
  els.traceSvg.addEventListener("keydown", (event) => {
    if (!traceChallengeIsCurrent() || state.traceChallenge.verdict !== null) return;
    if (!["ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    const currentPosition = Number.isFinite(state.traceChallenge.position)
      ? state.traceChallenge.position
      : 0.5;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      state.traceChallenge.position = clamp(
        currentPosition + (event.key === "ArrowLeft" ? -0.02 : 0.02),
        0,
        1
      );
      renderTrace();
      renderTraceChallenge();
      els.traceChallengeInstructions.textContent =
        t(
          `Cursor en ${Math.round(state.traceChallenge.position * 100)}% del trazado. Presiona Enter para marcar.`,
          `Cursor at ${Math.round(state.traceChallenge.position * 100)}% of the tracing. Press Enter to mark.`
        );
      return;
    }
    answerTraceChallengeAtPosition(currentPosition);
  });

  els.resetProgress.addEventListener("click", () => {
    resetState();
    render();
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(event.target.tagName)) return;
    if (event.key === "ArrowLeft") {
      els.prevScreen.click();
    }
    if (event.key === "ArrowRight") {
      els.nextScreen.click();
    }
  });
}

function render() {
  applyTheme();
  renderChapter();
  renderCover();
  renderChallenge();
  renderView();
  renderRoutine();
  renderLayerControls();
  renderFocusControls();
  renderCoach();
  renderTrace();
  renderTraceChallenge();
  if (state.view === "assessment") {
    assessmentUI.render();
  } else {
    assessmentUI.renderMastery();
  }
  saveState();
}

bindEvents();
render();
window.matchMedia("(max-width: 720px)").addEventListener("change", () => {
  renderTrace();
});

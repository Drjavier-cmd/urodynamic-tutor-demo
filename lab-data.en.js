(function registerUrodynamicLabData() {
const interactiveDemos = {
  clinicalReasoning: {
    title: "From the patient's account to a question the study can answer",
    subtitle: "Synthetic case: a patient reports leakage on coughing",
    question: "How can the problem be studied without anticipating the diagnosis?",
    action: "Move from the account to a prudent answer.",
    observe: "Separate what is reported, what is observed, and what remains open."
  },
  programSwitch: {
    title: "The bladder switches programs",
    subtitle: "Storage and voiding require opposite coordinated behaviors",
    question: "What must change when the system switches from storing to voiding?",
    action: "Toggle between the two programs.",
    observe: "Compare detrusor, outlet, and functional goal."
  },
  accommodation: {
    title: "Accommodation: gaining volume while keeping pressure low",
    subtitle: "Qualitative representation; it does not express clinical thresholds",
    question: "How does the reservoir change as it receives volume?",
    action: "Step through the stages of filling.",
    observe: "Relate distension, volume, and qualitative pressure."
  },
  flowResistance: {
    title: "Flow: pump, outlet, and resistance",
    subtitle: "Teaching analogy: pump + hose to separate extrinsic and intrinsic resistance",
    question: "Does the limitation arise outside the conduit, in its own structure, or both?",
    action: "Try the patterns and move each control.",
    observe: "Relate effective outlet, proximal pressure, and flow.",
    controls: [
      ["outletDiameter", "Outlet diameter"],
      ["outletCompression", "Extrinsic compression"],
      ["outletStiffness", "Intrinsic resistance"]
    ]
  },
  curveTimeline: {
    title: "Step through the tracing before interpreting it",
    subtitle: "The same change acquires meaning from its phase, event, and sequence",
    question: "At what point in the cycle does the change occur?",
    action: "Move along the timeline.",
    observe: "Locate phase, event, and the relationship between channels."
  },
  waterColumn: {
    title: "From pressure to water height",
    subtitle: "Qualitative manometer: 1 cmH2O corresponds to 1 cm of water column",
    question: "How does a pressure translate into a difference in height?",
    action: "Change the applied pressure.",
    observe: "Follow the displacement of the water column."
  },
  zeroAndLevel: {
    title: "Atmospheric zero and reference height",
    subtitle: "Fluid-filled external system; anatomical reference at the upper border of the pubic symphysis",
    question: "Does the technical reference match the anatomical level?",
    action: "Change height and zero separately.",
    observe: "Distinguish hydrostatic displacement from reference error."
  },
  pressureTransmission: {
    title: "Fidelity of pressure transmission",
    subtitle: "Compare a continuous line with air, kinking, or disconnection",
    question: "Does the signal preserve the shape of the original event?",
    action: "Select a line condition.",
    observe: "Compare amplitude, shape, delay, and continuity."
  },
  pressureEquation: {
    title: "Two measured signals, one derived pressure",
    subtitle: "Synthetic values for understanding the relationship; they are not clinical thresholds",
    question: "Does the change in Pdet arise from the detrusor or from the relationship between channels?",
    action: "Compare the synthetic patterns.",
    observe: "Follow Pves, Pabd, and the derived subtraction."
  },
  signalMap: {
    title: "What the equipment sees and what the operator must infer",
    subtitle: "Select a channel to follow its origin and its limit",
    question: "What does this channel actually measure?",
    action: "Focus on one signal at a time.",
    observe: "Distinguish origin, possible reading, and limit."
  },
  artifactDetective: {
    title: "Technical coherence detector",
    subtitle: "First describe which channel changed; then decide what to check",
    question: "Is the difference between channels physiological, or does it require a technical check?",
    action: "Compare the reference with the altered pattern.",
    observe: "Look for temporal coherence and shared pressure transmission."
  },
  storageMap: {
    title: "Functional map of storage",
    subtitle: "Qualitative synthetic patterns: bladder sensation, stability, pressure-volume, and leakage mechanism",
    question: "Which storage goal is no longer met?",
    action: "Switch between functional patterns.",
    observe: "Review sensation, stability, pressure-volume, and continence."
  },
  pressureFlowMatrix: {
    title: "Pressure and flow: one relationship, five readings",
    subtitle: "Qualitative synthetic patterns; they do not represent thresholds or produce diagnoses",
    question: "How do the driving force and outlet resistance relate?",
    action: "Contrast the five patterns.",
    observe: "Do not interpret pressure or flow in isolation."
  },
  coordinationTimeline: {
    title: "Coordination: who acts and when",
    subtitle: "Synthetic temporal relationships; the same appearance may require different conclusions depending on context",
    question: "Does the outlet give way when the detrusor tries to generate flow?",
    action: "Compare the temporal sequences.",
    observe: "Relate detrusor, outlet, abdomen, flow, and neurological context."
  },
  neuroLesionMap: {
    title: "From the lesion site to a functional hypothesis",
    subtitle: "Qualitative teaching map: select a level and compare it with urodynamics",
    question: "What pattern would be expected, and what must the study demonstrate?",
    action: "Select a neurological level.",
    observe: "Use the lesion as a hypothesis, not as an automatic conclusion."
  }
};

const chapterLabDemos = {
  thinking: [{ id: "clinicalReasoning", label: "Reasoning" }],
  physiology: [
    { id: "accommodation", label: "Accommodation" },
    { id: "programSwitch", label: "Programs" }
  ],
  tracing: [{ id: "curveTimeline", label: "Temporal sequence" }],
  pressurePhysics: [
    { id: "waterColumn", label: "Water column" },
    { id: "zeroAndLevel", label: "Zero and reference height" },
    { id: "pressureTransmission", label: "Pressure transmission" }
  ],
  instrument: [
    { id: "signalMap", label: "Signal map" },
    { id: "pressureEquation", label: "Derived Pdet" },
    { id: "artifactDetective", label: "Faulty Pabd" }
  ],
  artifacts: [{ id: "artifactDetective", label: "Technical detector" }],
  storageDisorders: [
    { id: "storageMap", label: "Storage map" },
    { id: "accommodation", label: "Accommodation" }
  ],
  voidingDisorders: [
    { id: "pressureFlowMatrix", label: "Pressure and flow" },
    { id: "flowResistance", label: "Pump and outlet" }
  ],
  coordinationDisorders: [{ id: "coordinationTimeline", label: "Timing and outlet" }],
  neuroUrology: [
    { id: "neuroLesionMap", label: "Neurological map" },
    { id: "coordinationTimeline", label: "Coordination" },
    { id: "storageMap", label: "Storage safety" }
  ]
};

  window.UroDynamicLabDataEN = Object.freeze({ interactiveDemos, chapterLabDemos });
})();

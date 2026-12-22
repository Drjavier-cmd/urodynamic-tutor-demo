(function registerUrodynamicCompetencyModel() {
  const competencies = [
    {
      id: "question",
      label: "Question",
      prompt: "What is the study trying to answer?",
      description: "Turns the symptom and the clinical decision into a verifiable functional question."
    },
    {
      id: "phase",
      label: "Phase",
      prompt: "At what point in the cycle does it occur?",
      description: "Distinguishes storage, maneuver, transition, and voiding before interpreting."
    },
    {
      id: "quality",
      label: "Quality",
      prompt: "Is the segment interpretable?",
      description: "Checks pressure transmission, baseline, coherence, and artifacts before assigning meaning."
    },
    {
      id: "signal",
      label: "Signal",
      prompt: "Which channel actually changed?",
      description: "Separates measured pressures, derived pressure, flow, and recorded activity."
    },
    {
      id: "event",
      label: "Event",
      prompt: "What happened at that moment?",
      description: "Relates the signal to cough, Valsalva, position, sensation, leakage, or permission to void."
    },
    {
      id: "inference",
      label: "Inference",
      prompt: "What functional explanation does the evidence support?",
      description: "Proposes a proportionate mechanism without jumping straight to a clinical diagnosis."
    },
    {
      id: "limit",
      label: "Limit",
      prompt: "What cannot be concluded?",
      description: "States the technical, contextual, and representativeness limits of the study."
    },
    {
      id: "response",
      label: "Response",
      prompt: "How does the study translate into a useful answer?",
      description: "Integrates finding, clinical question, and limits into a brief functional conclusion."
    }
  ];

  const domains = [
    { id: "technicalQuality", label: "Technical quality" },
    { id: "storage", label: "Storage" },
    { id: "voiding", label: "Voiding" },
    { id: "coordination", label: "Coordination" },
    { id: "representativeness", label: "Representativeness" },
    { id: "limits", label: "Limits of interpretation" }
  ];

  const errorTaxonomy = {
    wrongPhase: {
      label: "Phase confusion",
      microLesson: "First locate storage, maneuver, transition, or voiding. The same signal changes meaning depending on the moment."
    },
    invalidSignal: {
      label: "Accepted an invalid signal",
      microLesson: "Before interpreting, check pressure transmission, baselines, cough response, and coherence between channels."
    },
    isolatedPdet: {
      label: "Interpreted Pdet in isolation",
      microLesson: "Pdet is a subtraction. First check what happened to Pves and Pabd before attributing the change to the detrusor."
    },
    ignoredContext: {
      label: "Ignored the context",
      microLesson: "Relate the curve to the maneuver, position, sensation, leakage, and conditions under which it was obtained."
    },
    ignoredRepresentativeness: {
      label: "Ignored representativeness",
      microLesson: "A recorded void may not reproduce daily life. The patient's contemporaneous opinion conditions the conclusion."
    },
    overinterpretation: {
      label: "Overinterpreted the finding",
      microLesson: "Describe what was observed first. A measurement or a functional pattern does not by itself demonstrate etiology, anatomy, or treatment."
    }
  };

  const pretest = [
    {
      id: "pre-quality-cough",
      domain: "technicalQuality",
      competency: "quality",
      prompt: "During a cough, Pves rises and Pabd stays flat. What should be done first?",
      options: [
        "Report a detrusor contraction",
        "Check pressure transmission in the abdominal channel",
        "Use only Pves",
        "Calculate a leak point pressure"
      ],
      correctIndex: 1,
      explanation: "The cough must be transmitted to both measured channels. If Pabd does not respond, Pdet loses reliability.",
      errorType: "invalidSignal",
      remediation: { chapter: "artifacts", scenario: "artifactFlatPabd" }
    },
    {
      id: "pre-quality-drift",
      domain: "technicalQuality",
      competency: "signal",
      prompt: "Pabd slowly changes baseline without a clinical event. Which reading is most prudent?",
      options: [
        "The bladder lost accommodation",
        "Physiological rectal activity was demonstrated",
        "Baseline drift, position, and pressure transmission must be checked before interpreting Pdet",
        "The finding confirms bladder outlet obstruction"
      ],
      correctIndex: 2,
      explanation: "A sustained change in a measured channel can create changes in the derived signal.",
      errorType: "isolatedPdet",
      remediation: { chapter: "pressurePhysics", scenario: "physicsWrongZero" }
    },
    {
      id: "pre-storage-sensation",
      domain: "storage",
      competency: "phase",
      prompt: "During filling, urgency appears with stable Pdet. What can be stated?",
      options: [
        "There is a sensory experience without a demonstrated detrusor contraction",
        "Detrusor overactivity was confirmed",
        "The urgency is not real",
        "The study demonstrates a psychological cause"
      ],
      correctIndex: 0,
      explanation: "Sensation and pressure are different data. Urgency can exist without a demonstrated rise in Pdet.",
      errorType: "overinterpretation",
      remediation: { chapter: "storageDisorders", scenario: "storageSensitivity" }
    },
    {
      id: "pre-storage-pressure",
      domain: "storage",
      competency: "inference",
      prompt: "Which pattern points to an accommodation problem rather than an isolated peak?",
      options: [
        "A brief cough",
        "A change in position",
        "A transient contraction",
        "A progressive, sustained rise in Pdet as volume increases"
      ],
      correctIndex: 3,
      explanation: "Accommodation is interpreted as a progressive relationship between volume and pressure, excluding peaks and artifacts.",
      errorType: "wrongPhase",
      remediation: { chapter: "storageDisorders", scenario: "storageCompliance" }
    },
    {
      id: "pre-voiding-flow",
      domain: "voiding",
      competency: "inference",
      prompt: "Uroflowmetry shows low flow. What is the correct initial conclusion?",
      options: [
        "There is bladder outlet obstruction",
        "Low flow opens the question, but it does not by itself identify the mechanism",
        "There is detrusor underactivity",
        "Voiding is necessarily non-representative"
      ],
      correctIndex: 1,
      explanation: "Flow must be related to detrusor pressure, abdominal pressure, outlet, and post-void residual.",
      errorType: "overinterpretation",
      remediation: { chapter: "voidingDisorders", scenario: "voidingResistance" }
    },
    {
      id: "pre-voiding-abdominal",
      domain: "voiding",
      competency: "signal",
      prompt: "Each flow pulse coincides with a rise in Pabd, with little true change in Pdet. What best describes the recording?",
      options: [
        "Sustained detrusor contraction",
        "Dyssynergia demonstrated",
        "Predominant abdominal straining",
        "Normal voiding demonstrated"
      ],
      correctIndex: 2,
      explanation: "The temporal relationship indicates that flow is generated mainly by abdominal pressure.",
      errorType: "isolatedPdet",
      remediation: { chapter: "voidingDisorders", scenario: "voidingAbdominal" }
    },
    {
      id: "pre-coordination-neuro",
      domain: "coordination",
      competency: "event",
      prompt: "In a patient with a relevant neurological lesion, the detrusor contracts while outlet activity increases. Which hypothesis should be evaluated?",
      options: [
        "Possible detrusor-sphincter dyssynergia",
        "Urodynamic stress incontinence",
        "Isolated increased bladder sensation",
        "Normal accommodation"
      ],
      correctIndex: 0,
      explanation: "The neurological context and the simultaneity between detrusor and outlet make dyssynergia plausible; it must still be supported by reliable signals.",
      errorType: "ignoredContext",
      remediation: { chapter: "coordinationDisorders", scenario: "coordinationDyssynergia" }
    },
    {
      id: "pre-coordination-nonneuro",
      domain: "coordination",
      competency: "limit",
      prompt: "A person without neurological disease has intermittent flow and variable pelvic floor activity. Which term should be avoided as an automatic conclusion?",
      options: [
        "Inadequate outlet relaxation",
        "Possible dysfunctional voiding",
        "Pattern that requires integrating Pabd and EMG",
        "Detrusor-sphincter dyssynergia"
      ],
      correctIndex: 3,
      explanation: "Detrusor-sphincter dyssynergia requires a relevant neurological abnormality.",
      errorType: "overinterpretation",
      remediation: { chapter: "coordinationDisorders", scenario: "coordinationDysfunctional" }
    },
    {
      id: "pre-representative-voiding",
      domain: "representativeness",
      competency: "limit",
      prompt: "The patient states, “I never void like this,” although a curve was recorded. How should this be incorporated?",
      options: [
        "It should be ignored because the equipment recorded flow",
        "As a limit of voiding representativeness",
        "As proof of functional disease",
        "As evidence of malingering"
      ],
      correctIndex: 1,
      explanation: "Representativeness is part of the study and conditions the scope of the interpretation.",
      errorType: "ignoredRepresentativeness",
      remediation: { chapter: "thinking", scenario: "thinkingRepresentativeness" }
    },
    {
      id: "pre-representative-negative",
      domain: "representativeness",
      competency: "question",
      prompt: "The leakage reported by the patient is not reproduced. Which conclusion best preserves the original question?",
      options: [
        "The patient does not have incontinence",
        "A different pathophysiology was demonstrated",
        "Leakage was not demonstrated under the conditions of the study",
        "The clinical history should be discarded"
      ],
      correctIndex: 2,
      explanation: "A negative answer delimits what was observed, but it does not automatically invalidate the everyday symptom.",
      errorType: "ignoredRepresentativeness",
      remediation: { chapter: "thinking", scenario: "thinkingLimit" }
    },
    {
      id: "pre-limit-obstruction",
      domain: "limits",
      competency: "inference",
      prompt: "High detrusor pressure and low flow initially point to:",
      options: [
        "Increased outlet resistance, without yet locating its cause",
        "A demonstrated urethral stricture",
        "Demonstrated prostatic enlargement",
        "Demonstrated dyssynergia"
      ],
      correctIndex: 0,
      explanation: "The pressure-flow pattern points to the resistance mechanism, but it does not by itself demonstrate anatomy or etiology.",
      errorType: "overinterpretation",
      remediation: { chapter: "voidingDisorders", scenario: "voidingResistance" }
    },
    {
      id: "pre-limit-oab",
      domain: "limits",
      competency: "response",
      prompt: "A study shows no detrusor overactivity in a patient with usual urgency. How should this be answered?",
      options: [
        "Overactive bladder is ruled out",
        "The urgency is necessarily sensory",
        "The urgency has no clinical relevance",
        "No detrusor overactivity was observed during this study; the clinical syndrome is not ruled out"
      ],
      correctIndex: 3,
      explanation: "Overactive bladder is a clinical syndrome; detrusor overactivity is a urodynamic finding.",
      errorType: "overinterpretation",
      remediation: { chapter: "storageDisorders", scenario: "storageSensitivity" }
    }
  ];

  const posttest = [
    {
      id: "post-quality-derived",
      domain: "technicalQuality",
      competency: "signal",
      prompt: "Pves stays stable and Pabd drops abruptly after a movement. Pdet rises. What best explains the change?",
      options: [
        "Terminal detrusor contraction",
        "Loss of accommodation",
        "Artifactual change in the derived pressure due to a Pabd problem",
        "Increased urethral resistance"
      ],
      correctIndex: 2,
      explanation: "Pdet rises mathematically when Pabd falls, even if Pves does not change.",
      errorType: "isolatedPdet",
      remediation: { chapter: "artifacts", scenario: "artifactDrift" }
    },
    {
      id: "post-quality-cough",
      domain: "technicalQuality",
      competency: "quality",
      prompt: "Which observation supports that both pressure channels transmit a cough?",
      options: [
        "Pves and Pabd show concordant changes during the event",
        "Only Pdet shows a peak",
        "Flow increases",
        "The patient reports urgency"
      ],
      correctIndex: 0,
      explanation: "Concordance between the two measured pressures makes it possible to evaluate the reliability of the derived signal.",
      errorType: "invalidSignal",
      remediation: { chapter: "instrument", scenario: "instrumentTransmission" }
    },
    {
      id: "post-storage-leak",
      domain: "storage",
      competency: "event",
      prompt: "Leakage appears during a cough, Pabd and Pves rise together, and there is no true rise in Pdet. What relationship was observed?",
      options: [
        "Leakage associated with a detrusor contraction",
        "Leakage due to progressive filling pressure",
        "Leakage without an identifiable event",
        "Leakage associated with an abdominal pressure rise without a detrusor contraction"
      ],
      correctIndex: 3,
      explanation: "The sequence of abdominal event, pressure transmission, and leakage defines the observed relationship.",
      errorType: "wrongPhase",
      remediation: { chapter: "storageDisorders", scenario: "storageLeak" }
    },
    {
      id: "post-storage-stable",
      domain: "storage",
      competency: "inference",
      prompt: "The bladder shows no involuntary contractions, but Pdet rises progressively with volume. Which principle avoids a false “normal”?",
      options: [
        "The absence of leakage demonstrates safety",
        "A stable bladder can store at inadequate pressure",
        "Capacity alone explains the mechanism",
        "The final pressure should be ignored"
      ],
      correctIndex: 1,
      explanation: "Stability and accommodation are different dimensions of storage.",
      errorType: "overinterpretation",
      remediation: { chapter: "storageDisorders", scenario: "storageCompliance" }
    },
    {
      id: "post-voiding-low-pressure",
      domain: "voiding",
      competency: "inference",
      prompt: "A person voids with good flow, low post-void residual, and little rise in Pdet. Which interpretation is most prudent?",
      options: [
        "Detrusor underactivity demonstrated",
        "Acontractile detrusor",
        "The pressure may be sufficient for a low outlet resistance",
        "Functional obstruction"
      ],
      correctIndex: 2,
      explanation: "Whether the pressure is sufficient depends on the resistance to be overcome and on the efficiency of voiding.",
      errorType: "overinterpretation",
      remediation: { chapter: "physiology", scenario: "physiologyVoiding" }
    },
    {
      id: "post-voiding-failed",
      domain: "voiding",
      competency: "limit",
      prompt: "The patient cannot initiate voiding with catheters in place, but later voids as usual. What should be considered first?",
      options: [
        "Inhibition and lack of representativeness during the study",
        "Definitive acontractile detrusor",
        "Anatomical obstruction",
        "Dyssynergia"
      ],
      correctIndex: 0,
      explanation: "A failed void under artificial conditions does not by itself demonstrate an everyday inability to contract.",
      errorType: "ignoredRepresentativeness",
      remediation: { chapter: "voidingDisorders", scenario: "voidingInhibited" }
    },
    {
      id: "post-coordination-emg",
      domain: "coordination",
      competency: "signal",
      prompt: "Pelvic floor EMG increases without concordant changes in flow, Pdet, or imaging. What conclusion is appropriate?",
      options: [
        "Functional obstruction demonstrated",
        "Dyssynergia demonstrated",
        "Dysfunctional voiding demonstrated",
        "Electrical activity or artifact that requires correlation before attributing an obstructive effect"
      ],
      correctIndex: 3,
      explanation: "EMG records electrical activity from several structures and does not by itself demonstrate urethral closure.",
      errorType: "invalidSignal",
      remediation: { chapter: "coordinationDisorders", scenario: "coordinationAbdominalMimic" }
    },
    {
      id: "post-coordination-delay",
      domain: "coordination",
      competency: "event",
      prompt: "There is a brief interval between the onset of the pressure rise and the arrival of urine at the flowmeter. How should it be interpreted?",
      options: [
        "Record the onset of flow",
        "Read the pressure rise and the arrival of flow as simultaneous, without a physiological delay",
        "Relate it to urethral opening",
        "Review the temporal context"
      ],
      correctIndex: 2,
      explanation: "The interval is related to urethral opening: it is the physiological flow delay to the flowmeter and does not by itself identify outlet closure. Reading pressure and flow as simultaneous ignores that delay and overinterprets the finding.",
      errorType: "overinterpretation",
      remediation: { chapter: "coordinationDisorders", scenario: "coordinationDelayed" }
    },
    {
      id: "post-representative-position",
      domain: "representativeness",
      competency: "question",
      prompt: "A patient reports leakage only when standing, but the test is performed only supine and is negative. What is missing?",
      options: [
        "An alternative diagnosis",
        "A higher pressure value",
        "Evaluating the phenomenon under conditions that reproduce the clinical question",
        "Ignoring the history"
      ],
      correctIndex: 2,
      explanation: "The technique must be adapted to the question and to the usual circumstances of the symptom.",
      errorType: "ignoredContext",
      remediation: { chapter: "storageDisorders", scenario: "storageLeak" }
    },
    {
      id: "post-representative-volume",
      domain: "representativeness",
      competency: "limit",
      prompt: "Filling ends early because of unusual pain caused by the procedure. How does this affect the capacity obtained?",
      options: [
        "It equals the patient's usual capacity, regardless of pain caused by the procedure",
        "It is conditioned by a non-representative contextual limitation",
        "It demonstrates increased bladder sensation",
        "It demonstrates low accommodation"
      ],
      correctIndex: 1,
      explanation: "Filling ended because of unusual pain from the procedure, so the capacity is conditioned by a non-representative contextual limitation. It does not equal usual capacity and does not demonstrate increased bladder sensation or low accommodation.",
      errorType: "ignoredRepresentativeness",
      remediation: { chapter: "storageDisorders", scenario: "storageNotReproduced" }
    },
    {
      id: "post-limit-neuro",
      domain: "limits",
      competency: "inference",
      prompt: "A spinal cord lesion makes a classic pattern plausible, but the tracing does not match. What is the correct approach?",
      options: [
        "Force the tracing into the expected pattern",
        "Rule out the lesion",
        "Report the classic pattern even if it is not observed",
        "Review extent, time course, mixed pathology, technique, and representativeness"
      ],
      correctIndex: 3,
      explanation: "The lesion guides a hypothesis; urodynamics shows the patient's current behavior.",
      errorType: "ignoredContext",
      remediation: { chapter: "neuroUrology", scenario: "neuroMultipleSclerosis" }
    },
    {
      id: "post-limit-report",
      domain: "limits",
      competency: "response",
      prompt: "Which structure produces a clinically useful conclusion?",
      options: [
        "A list of all the numbers without hierarchy",
        "A diagnostic label without limits",
        "Observed finding, functional inference, answer to the question, and limits",
        "A description of the equipment used"
      ],
      correctIndex: 2,
      explanation: "The conclusion must translate the recording into a proportionate answer and state what remains open.",
      errorType: "overinterpretation",
      remediation: { chapter: "thinking", scenario: "thinkingQuestion" }
    }
  ];

  const challengeCompetencyMap = {
    thinking: ["question", "limit", "question", "response", "limit"],
    physiology: ["phase", "phase", "inference"],
    tracing: ["phase", "event", "signal"],
    pressurePhysics: ["quality", "quality", "quality", "signal"],
    instrument: ["signal", "quality", "signal"],
    artifacts: ["quality", "quality", "event"],
    storageDisorders: ["inference", "signal", "limit", "event", "response"],
    voidingDisorders: ["inference", "signal", "limit"],
    coordinationDisorders: ["event", "signal", "limit", "inference"],
    neuroUrology: ["inference", "phase", "limit", "quality", "response"]
  };

  const chapterCompetencies = {
    thinking: ["question", "limit", "response"],
    physiology: ["phase", "event", "inference"],
    tracing: ["phase", "signal", "event", "inference"],
    pressurePhysics: ["quality", "signal"],
    instrument: ["quality", "signal"],
    artifacts: ["quality", "signal", "event", "limit"],
    storageDisorders: ["phase", "signal", "event", "inference", "limit", "response"],
    voidingDisorders: ["phase", "signal", "inference", "limit", "response"],
    coordinationDisorders: ["phase", "signal", "event", "inference", "limit"],
    neuroUrology: ["question", "phase", "inference", "limit", "response"]
  };

  const capstoneCase = {
    id: "capstone-derived-pressure",
    difficulty: "capstone",
    synthetic: true,
    title: "Synthetic final case: when the derived signal seems to change",
    question: "Does the apparent rise in Pdet during filling allow detrusor activity to be asserted?",
    context:
      "The study aims to reproduce urgency. Initial pressure transmission is concordant. After a change in position, Pabd drops abruptly and remains at a new baseline, while Pves changes little. The derived Pdet rises and the patient reports urgency.",
    eventWindow: { start: 0.52, end: 0.61 },
    structuredQuestions: [
      {
        id: "segment",
        competency: "quality",
        prompt: "Which segment best preserves immediate interpretability?",
        options: [
          "The section before the abrupt change in Pabd",
          "The entire recording without restrictions",
          "Only the subsequent Pdet",
          "No segment of the study"
        ],
        correctIndex: 0
      },
      {
        id: "phase",
        competency: "phase",
        prompt: "In which phase does the main event occur?",
        options: ["Voiding", "Storage", "After the study", "Cannot be located"],
        correctIndex: 1
      },
      {
        id: "relationship",
        competency: "signal",
        prompt: "Which relationship between channels explains the apparent rise in Pdet?",
        options: [
          "Pves and Pabd rise together",
          "Pves drops and Pabd stays stable",
          "Pabd drops while Pves changes little",
          "Flow increases before pressure"
        ],
        correctIndex: 2
      }
    ],
    expertReport: {
      question: "Determine whether the urgency is accompanied by an interpretable detrusor pressure rise during filling.",
      phase: "The event occurs during storage, after a change in position.",
      quality: "The new Pabd baseline requires checking pressure transmission and position before interpreting the subsequent Pdet.",
      signal: "Pabd drops sharply, Pves changes little, and the subtraction produces an apparent rise in Pdet.",
      event: "Postural change followed by a sustained change in the abdominal channel and reported urgency.",
      inference: "The subsequent rise in Pdet is not reliable as a demonstration of detrusor activity until Pabd is corrected or validated.",
      limit: "That segment does not allow the mechanism of the usual urgency to be confirmed or excluded.",
      response: "Urgency reproduced, but without reliable demonstration of a detrusor contraction in the segment affected by loss of abdominal channel quality."
    }
  };

  const reportFields = competencies.map((competency) => ({
    id: competency.id,
    label: competency.label,
    prompt: competency.prompt,
    helper: competency.description
  }));

  const scientificGovernance = {
    productStatus: "Teaching material",
    productVersion: "0.3.0",
    contentBaseline: "v0.1.0-content-baseline",
    updatedAt: "2026-12-21",
    author: "Dr. Javier Alejandro Muñoz Quintana",
    reviewSummary:
      "Educational material. It does not constitute a clinical indication.",
    contentPolicy:
      "No physiological or interpretive change is considered approved without an entry in the scientific changelog and clinical validation by the author.",
    chapters: {
      thinking: { status: "Current", source: "Pedagogical restructuring approved by the author", reviewedAt: "2026-12-21" },
      physiology: { status: "Current", source: "Physiological reformulation dictated by the author", reviewedAt: "2026-12-21" },
      tracing: { status: "Current", source: "Master document and synthetic tracings", reviewedAt: "2026-07-21" },
      pressurePhysics: { status: "Current", source: "Teaching principles of pressure-system physics", reviewedAt: "2026-07-21" },
      instrument: { status: "Current", source: "Functional description of the instrument", reviewedAt: "2026-07-21" },
      artifacts: { status: "Current", source: "Good practice and synthetic tracings", reviewedAt: "2026-07-21" },
      storageDisorders: { status: "Current", source: "Author's clinical text", reviewedAt: "2026-12-21" },
      voidingDisorders: { status: "Current", source: "Author's clinical text", reviewedAt: "2026-12-21" },
      coordinationDisorders: { status: "Current", source: "Author's clinical text", reviewedAt: "2026-12-21" },
      neuroUrology: { status: "Current", source: "Author's clinical text", reviewedAt: "2026-12-21" }
    }
  };

  const instructorMode = {
    audience: "Urology residents and urologists beginning functional interpretation",
    suggestedDuration: "6 to 8 hours, plus instructor review of the final case",
    prerequisites: [
      "Basic functional anatomy of the lower urinary tract",
      "Initial clinical reading of storage and voiding symptoms",
      "Individual access to a modern browser"
    ],
    objectives: [
      "Separate question, phase, quality, signal, event, inference, limit, and answer",
      "Recognize when a signal does not allow a reliable interpretation",
      "Translate a synthetic tracing into a prudent functional answer",
      "Compare pretest, post-test, and final case with a common rubric"
    ],
    cohortPolicy:
      "Progress is stored only in this browser. The anonymous export generates a local file and does not send data to any server."
  };

  window.UroDynamicCompetencyModelEN = Object.freeze({
    competencies,
    domains,
    errorTaxonomy,
    pretest,
    posttest,
    challengeCompetencyMap,
    chapterCompetencies,
    capstoneCase,
    reportFields,
    scientificGovernance,
    instructorMode
  });
})();

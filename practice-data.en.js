(function registerUrodynamicPracticeData() {
const { scenarios } = window.UroDynamicCourseContentEN || {};
if (!scenarios) throw new Error("Could not load the base scenario catalog.");

const chapterPracticeCases = {
  thinking: [
    {
      ...scenarios.leak,
      id: "thinkingQuestion",
      tabLabel: "Formulate the question",
      pattern: "leak",
      focus: "question",
      answerOffset: 1,
      title: "The history before the tracing",
      eventLabel: "reported leakage on coughing",
      event: {
        ...scenarios.leak.event,
        title: "Synthetic case: reported leakage on coughing",
        label: "question before the study",
        reading: "The patient reports leakage on coughing. Before looking at the curves, that account must be turned into a question the study can attempt to answer.",
        caution: "Do not anticipate the mechanism or the diagnosis."
      },
      question: "What is the most useful initial question?",
      answers: [
        ["Is the leakage on coughing reproduced during the study, and under what conditions?", true, "Correct. The question preserves the patient's account and allows a verifiable answer without presupposing the mechanism."],
        ["Which diagnosis will urodynamics confirm?", false, "This wording takes for granted a conclusion that has not yet been demonstrated."],
        ["Which curve will look most abnormal?", false, "The appearance of the curves does not replace the clinical uncertainty that prompted the study."]
      ]
    },
    {
      ...scenarios.storage,
      id: "thinkingLimit",
      showTrace: false,
      traceChallenge: false,
      tabLabel: "Not reproduced",
      pattern: "storage",
      focus: "limit",
      answerOffset: 2,
      title: "The symptom did not appear during the study",
      eventLabel: "recording without reproduction of the symptom",
      event: {
        ...scenarios.storage.event,
        title: "Synthetic case: study without the phenomenon in question",
        label: "limit of the study",
        reading: "The recording shows what happened under these conditions, not everything that happens outside the laboratory.",
        caution: "Not demonstrating a symptom is not the same as denying it."
      },
      question: "What is the most rigorous conclusion?",
      answers: [
        ["The phenomenon was not demonstrated under the conditions of the study", true, "Correct. This describes the actual scope of the study without invalidating the history."],
        ["The patient does not have the problem", false, "The controlled setting may not reproduce an everyday phenomenon."],
        ["The absence of a finding demonstrates another cause", false, "Not observing a phenomenon does not automatically prove an alternative explanation."]
      ]
    },
    {
      ...scenarios.inhibitedVoiding,
      id: "thinkingRepresentativeness",
      showTrace: false,
      traceChallenge: false,
      tabLabel: "Unusual void",
      pattern: "inhibitedVoiding",
      focus: "limit",
      answerOffset: 0,
      title: "The patient does not recognize this void",
      eventLabel: "void the patient does not recognize as usual",
      event: {
        ...scenarios.inhibitedVoiding.event,
        title: "Synthetic case: inhibited void during the study",
        label: "representativeness",
        reading: "During the study the patient cannot void in her usual way, but after the catheters are removed she has a void that she does recognize as her own.",
        caution: "What is recorded under instrumentation may not represent everyday function."
      },
      question: "Which conclusion best respects the full evidence?",
      answers: [
        ["The void during the study was not representative and the mechanism remains open", true, "Correct. The patient's experience limits the scope of what was recorded."],
        ["The study alone demonstrates the cause of the problem", false, "An unusual void does not allow a mechanism to be assigned automatically."],
        ["The later experience does not change the interpretation", false, "What the patient recognizes as usual is part of the representativeness of the study."]
      ]
    },
    {
      ...scenarios.signal,
      id: "thinkingQuality",
      showTrace: false,
      traceChallenge: false,
      tabLabel: "Clinical usefulness",
      pattern: "storage",
      focus: "question",
      answerOffset: 1,
      title: "A result that does not answer the referral question",
      eventLabel: "finding unrelated to the initial question",
      event: {
        ...scenarios.signal.event,
        title: "Synthetic case: a striking finding outside the question",
        label: "clinical relevance",
        reading: "The recording contains a striking finding, but the request does not explain what uncertainty was to be resolved or which decision depends on that result.",
        caution: "A finding can be real and still not answer the main referral question."
      },
      question: "What must be recovered before assigning it clinical importance?",
      answers: [
        ["The original question and the clinical decision it was meant to inform", true, "Correct. The relevance of the finding depends on the question and context that prompted the study."],
        ["A diagnostic label based only on the striking finding", false, "Naming the finding first does not settle whether it was relevant to the referral question."],
        ["The curve with the largest amplitude, to turn it into a conclusion", false, "Visual magnitude does not replace integration with the clinical question."]
      ]
    }
  ],
  physiology: [
    {
      ...scenarios.storage,
      id: "physiologyStorage",
      tabLabel: "Storage",
      pattern: "storage",
      focus: "phase",
      answerOffset: 2,
      title: "Low-pressure reservoir",
      eventLabel: "progressive filling with continence",
      event: {
        ...scenarios.storage.event,
        title: "Synthetic case: the system is storing",
        label: "storage program",
        reading: "The bladder receives volume and stays relaxed, the outlet maintains continence, and sensation progresses without voiding having started yet.",
        caution: "First describe the coordinated goal of this phase."
      },
      question: "Which functional relationship corresponds to this program?",
      answers: [
        ["Relaxed bladder, resistant outlet, progressive sensation, and the ability to postpone", true, "Correct. Storage combines low pressure, continence, sensory information, and voluntary control."],
        ["Contracting bladder and open outlet to generate flow", false, "That coordination belongs to the voiding program."],
        ["Complete absence of nerve and muscle activity", false, "Storage looks quiet, but it requires active coordination of the system."]
      ]
    },
    {
      ...scenarios.voiding,
      id: "physiologyVoiding",
      tabLabel: "Voiding",
      pattern: "voiding",
      focus: "phase",
      answerOffset: 1,
      title: "Coordinated switch to voiding",
      eventLabel: "decision to void and onset of flow",
      event: {
        ...scenarios.voiding.event,
        title: "Synthetic case: the system switches program",
        label: "voiding program",
        reading: "The person allows the void, the outlet lowers its resistance, and the bladder begins a sustained contraction that produces flow.",
        caution: "Pump and outlet must switch program in a coordinated way."
      },
      question: "Which sequence allows flow to appear?",
      answers: [
        ["Decision to void, reduced outlet resistance, and sustained bladder contraction", true, "Correct. The coordinated transition turns the reservoir into a pump with an available outlet."],
        ["Increased urethral resistance while the bladder stays relaxed", false, "That relationship maintains storage and does not produce coordinated voiding."],
        ["Sensation of filling without any change in bladder or outlet", false, "Sensation can trigger the decision, but flow requires coordinated motor changes."]
      ]
    },
    {
      ...scenarios.storage,
      id: "physiologyAccommodation",
      tabLabel: "Accommodation",
      pattern: "storage",
      focus: "inference",
      answerOffset: 2,
      title: "Gaining volume while keeping pressure low",
      eventLabel: "progressive increase in bladder volume",
      event: {
        ...scenarios.storage.event,
        title: "Synthetic case: accommodation during filling",
        label: "reservoir property",
        reading: "As it receives urine, the bladder wall distends and volume increases without a proportional rise in pressure.",
        caution: "The formula comes later; what matters here is understanding the physiological property."
      },
      question: "Which normal property allows this behavior?",
      answers: [
        ["The ability to increase volume with a small change in pressure", true, "Correct. That is the central physiological idea of bladder accommodation."],
        ["Sustained detrusor contraction throughout filling", false, "During storage the bladder must stay relaxed while it receives volume."],
        ["Progressive increase in outlet resistance to raise bladder pressure", false, "The outlet maintains continence, but low pressure depends on the accommodation of the reservoir."]
      ]
    }
  ],
  tracing: [
    {
      ...scenarios.cough,
      id: "tracingCough",
      tabLabel: "Brief event",
      pattern: "cough",
      focus: "event",
      answerOffset: 1,
      title: "Place the cough within the story of the tracing",
      question: "What should you do before interpreting the spike?"
    },
    {
      ...scenarios.abdominal,
      id: "tracingSustained",
      tabLabel: "Sustained event",
      pattern: "abdominal",
      focus: "event",
      answerOffset: 2,
      title: "A sustained effort is not a cough",
      question: "Which temporal feature best distinguishes this event?",
      answers: [
        ["The pressure is held for several seconds instead of forming a brief spike", true, "Correct. Duration and temporal shape help distinguish a sustained effort from a cough."],
        ["Only the color used to draw the curve", false, "Color identifies channels; it does not define the temporal nature of the event."],
        ["The mandatory presence of flow", false, "An abdominal effort can occur without starting voiding or generating flow."]
      ]
    },
    {
      ...scenarios.voiding,
      id: "tracingVoiding",
      tabLabel: "Voiding sequence",
      pattern: "voiding",
      focus: "phase",
      answerOffset: 1,
      title: "Pressure, permission to void, and flow in sequence",
      question: "Which set best tells the story of the voiding phase?"
    },
    {
      ...scenarios.storageOversensitivity,
      id: "tracingUrgencyStable",
      tabLabel: "Urgency",
      pattern: "storageOversensitivity",
      focus: "event",
      answerOffset: 0,
      title: "Urgency with stable Pdet",
      question: "What does this segment demonstrate, and what does it not demonstrate?",
      answers: [
        ["Urgency was reproduced without demonstrating an associated detrusor contraction", true, "Correct. The symptom occurred, but Pdet remained stable."],
        ["The patient did not have urgency", false, "Urgency was reported and must be recorded even if there is no contraction."],
        ["Detrusor overactivity was confirmed", false, "That finding requires a real and reliable rise in Pdet during filling."]
      ]
    },
    {
      ...scenarios.detrusorStorage,
      id: "tracingDetrusor",
      tabLabel: "Bladder origin",
      pattern: "detrusorStorage",
      focus: "signal",
      answerOffset: 2,
      title: "Pves rises without an equivalent Pabd",
      question: "What is the next step before naming the phenomenon?",
      answers: [
        ["Confirm the quality, phase, and context of the real rise in Pdet", true, "Correct. The relationship suggests a bladder origin, but first the signals must be shown to be reliable."],
        ["Diagnose overactivity from the shape of Pves", false, "Pves alone is not enough, and naming it requires reviewing Pabd, Pdet, and context."],
        ["Ignore the patient's experience", false, "Sensation, urgency, and leakage help characterize the event without replacing the signal."]
      ]
    },
    {
      ...scenarios.abdominalVoiding,
      id: "tracingAbdominalVoiding",
      tabLabel: "Abdominal straining",
      pattern: "abdominalVoiding",
      focus: "event",
      answerOffset: 1,
      title: "Flow in pulses after Pabd",
      question: "Which temporal relationship is observed?",
      answers: [
        ["Each flow pulse coincides with abdominal effort, without a sustained Pdet contraction", true, "Correct. This describes abdominal participation without yet assigning its cause."],
        ["Intermittent flow demonstrates bladder outlet obstruction", false, "The shape of the flow alone does not distinguish resistance, strength, or voiding strategy."],
        ["An acontractile detrusor is confirmed", false, "Abdominal participation is not enough to demonstrate detrusor incapacity."]
      ]
    }
  ],
  pressurePhysics: [
    {
      ...scenarios.signal,
      id: "physicsLevelLow",
      tabLabel: "Low transducer",
      pattern: "hydrostaticShift",
      focus: "quality",
      answerOffset: 1,
      title: "Both channels change when the transducer is lowered",
      eventLabel: "transducers below the reference height",
      event: {
        ...scenarios.signal.event,
        title: "Common baseline shift due to height",
        label: "added hydrostatic pressure",
        timing: "after the height of the external system is changed",
        reading: "Pves and Pabd rise similarly while Pdet changes little, because both transducers received a common hydrostatic offset.",
        caution: "A preserved Pdet does not make the measured pressures correct, nor does it replace setting the reference height."
      },
      question: "What best explains this common change?",
      answers: [
        ["The transducer was too low and added a hydrostatic column", true, "Correct. An external transducer lower than the reference height records additional pressure."],
        ["A detrusor contraction occurred", false, "A contraction would not raise Pabd in the same way."],
        ["The atmosphere stopped exerting pressure", false, "Atmospheric pressure does not disappear; it is used as the reference when zeroing."]
      ]
    },
    {
      ...scenarios.signal,
      id: "physicsLevelHigh",
      tabLabel: "High transducer",
      pattern: "hydrostaticShift",
      focus: "quality",
      answerOffset: 2,
      title: "Height artificially lowers the measured pressures",
      eventLabel: "transducers above the reference height",
      event: {
        ...scenarios.signal.event,
        title: "Common shift toward a lower reading",
        label: "anatomical reference lost",
        timing: "after a change in position",
        reading: "Pves and Pabd fall together without a clinical event to explain it, while the subtraction stays nearly stable.",
        caution: "Before interpreting a low baseline pressure, the height of the external transducers must be checked."
      },
      question: "What is the first check?",
      answers: [
        ["Check and correct the reference height relative to the upper border of the pubic symphysis", true, "Correct. The change in position requires the physical reference to be reset."],
        ["Report a drop in abdominal activity", false, "A common, abrupt change without a clinical event points first to the system reference."],
        ["Redo the diagnosis using Pdet alone", false, "Pdet can hide an error common to both channels; the measured signals are still wrongly referenced."]
      ]
    },
    {
      ...scenarios.signal,
      id: "physicsBubbleDamping",
      tabLabel: "Air bubble",
      pattern: "bubbleDamping",
      focus: "quality",
      answerOffset: 1,
      title: "The cough reaches Pabd damped",
      eventLabel: "cough with damped abdominal transmission",
      event: {
        ...scenarios.signal.event,
        title: "A line with air distorts the event",
        label: "slow, lower-amplitude response",
        timing: "during a test cough",
        reading: "Pves shows a brief spike, but Pabd responds later and with lower amplitude; Pdet inherits a false difference.",
        caution: "An air bubble or a compliant line alters the dynamic response and must be corrected before interpreting."
      },
      question: "Which action preserves the validity of the study?",
      answers: [
        ["Flush and check the abdominal line, then repeat the test cough", true, "Correct. Pressure transmission is restored first, and the derived signal is evaluated afterward."],
        ["Accept Pdet because the subtraction was calculated", false, "The mathematical subtraction inherits the artificial difference between the inputs."],
        ["Diagnose a bladder contraction provoked by the cough", false, "The technical discrepancy must be resolved before a physiological inference."]
      ]
    },
    {
      ...scenarios.signal,
      id: "physicsWrongZero",
      tabLabel: "Incorrect zero",
      pattern: "zeroError",
      focus: "quality",
      answerOffset: 2,
      title: "Pves was zeroed with pressure applied",
      eventLabel: "incorrect bladder reference from the start",
      event: {
        ...scenarios.signal.event,
        title: "One input starts with an artificial offset",
        label: "channel-specific zero error",
        timing: "before filling begins",
        reading: "Pves keeps an offset relative to Pabd and Pdet reproduces that difference, even though there is no equivalent physiological phenomenon.",
        caution: "Zeroing must be done open to atmosphere and closed to the patient."
      },
      question: "What does atmospheric zero accurately establish?",
      answers: [
        ["It defines atmosphere as the 0 cmH2O reference for each channel", true, "Correct. It does not remove atmospheric pressure; it sets the point from which differences are expressed."],
        ["It removes all pressure inside the bladder", false, "Zeroing changes the instrument's reference, not the patient's physical pressure."],
        ["It automatically compensates for any later height error", false, "Zeroing and reference height solve different problems, and both must be correct."]
      ]
    }
  ],
  instrument: [
    {
      ...scenarios.cough,
      id: "instrumentTransmission",
      tabLabel: "Pressure transmission",
      pattern: "cough",
      focus: "signal",
      answerOffset: 2,
      title: "Pves and Pabd transmit the same cough",
      question: "If both signals rise together, what does Pdet contribute?",
      answers: [
        ["It shows that the abdominal contribution is subtracted and can leave Pdet relatively stable", true, "Correct. Pdet helps avoid mistaking transmitted pressure for detrusor activity."],
        ["It turns the cough into a detrusor contraction", false, "The subtraction is meant precisely to separate out the abdominal contribution."],
        ["It makes reviewing Pves and Pabd unnecessary", false, "Pdet can only be interpreted if both measured signals are reliable."]
      ]
    },
    {
      ...scenarios.signal,
      id: "instrumentFlatPabd",
      tabLabel: "Invalid Pabd",
      pattern: "flatPabd",
      focus: "quality",
      answerOffset: 1,
      title: "An exact subtraction with a faulty signal",
      eventLabel: "cough: Pves responds and Pabd stays flat",
      event: {
        ...scenarios.signal.event,
        title: "Pabd does not transmit the event",
        label: "invalid input for Pdet",
        timing: "during a recorded cough",
        reading: "The system can calculate Pdet, but the subtraction inherits the failure of the abdominal channel.",
        caution: "A correct mathematical calculation does not mean a reliable physiological interpretation."
      },
      question: "Which conclusion about Pdet is correct?",
      answers: [
        ["It can be calculated, but not interpreted with confidence until Pabd is corrected", true, "Correct. Pdet depends on the quality of both measured signals."],
        ["It automatically corrects the Pabd failure", false, "Pdet inherits the error; it does not repair the input channel."],
        ["It demonstrates detrusor activity", false, "The technical discrepancy must be resolved before a physiological inference."]
      ]
    },
    {
      ...scenarios.voiding,
      id: "instrumentFlow",
      tabLabel: "Pressure and flow",
      pattern: "voiding",
      focus: "signal",
      answerOffset: 2,
      title: "Two measurements that must be read together",
      question: "Why is flow alone insufficient?",
      answers: [
        ["Because on its own it does not show what pressure or event accompanied the passage of urine", true, "Correct. Flow, pressure, phase, and event form a functional relationship."],
        ["Because flow never provides information", false, "It does provide information, but it needs context to explain voiding."],
        ["Because Pves alone replaces all the other channels", false, "Pves alone does not separate abdomen, detrusor, and context either."]
      ]
    },
    {
      ...scenarios.detrusorStorage,
      id: "instrumentDetrusor",
      tabLabel: "Pdet rises",
      pattern: "detrusorStorage",
      focus: "signal",
      answerOffset: 0,
      title: "Pves changes and Pabd stays stable",
      question: "What does the subtraction show in this event?",
      answers: [
        ["Pdet rises and can support a bladder origin if both signals are reliable", true, "Correct. The subtraction localizes the difference, but phase and context are still needed."],
        ["Pves alone confirms a contraction", false, "Pves contains abdominal and bladder components; it must be compared with Pabd."],
        ["Pdet directly measures the contraction", false, "Pdet is a calculated signal, not a contraction sensor."]
      ]
    },
    {
      ...scenarios.abdominalVoiding,
      id: "instrumentAbdominalVoiding",
      tabLabel: "Straining and flow",
      pattern: "abdominalVoiding",
      focus: "signal",
      answerOffset: 1,
      title: "Pves and Pabd rise as flow appears",
      question: "What can be stated directly?",
      answers: [
        ["The recorded void shows participation of abdominal straining", true, "Correct. The Pabd-Pves-flow relationship describes what was observed without settling the etiology."],
        ["Straining demonstrates detrusor underactivity", false, "It may be compensation, a habitual strategy, or a response to the setting; integration is still missing."],
        ["Pdet is high because Pves rose", false, "If Pabd accompanies Pves, the subtraction may change little."]
      ]
    }
  ],
  artifacts: [
    {
      ...scenarios.signal,
      id: "artifactDrift",
      tabLabel: "Baseline drift",
      pattern: "signal",
      focus: "quality",
      answerOffset: 1,
      title: "Signal baseline drift during filling"
    },
    {
      ...scenarios.signal,
      id: "artifactFlatPabd",
      tabLabel: "Flat channel",
      pattern: "flatPabd",
      focus: "quality",
      answerOffset: 2,
      title: "The cough reveals an unreliable abdominal channel",
      eventLabel: "discordant test cough",
      event: {
        ...scenarios.signal.event,
        title: "Pabd stays flat during the cough",
        label: "failed pressure transmission test",
        timing: "brief technical check",
        reading: "Pves responds to the event, but Pabd does not record it; multichannel consistency is broken.",
        caution: "Correct the signal first, then interpret."
      },
      question: "What is the first step?",
      answers: [
        ["Check the position, connection, and pressure transmission of Pabd", true, "Correct. The cough test identifies the channel that must be corrected."],
        ["Name a detrusor contraction", false, "The technical discrepancy rules out that inference."],
        ["Ignore Pabd and keep Pdet", false, "Pdet depends on Pabd and is compromised as well."]
      ]
    },
    {
      ...scenarios.signal,
      id: "artifactBaseline",
      tabLabel: "Baseline jump",
      pattern: "baselineShift",
      focus: "quality",
      answerOffset: 1,
      title: "Abrupt change without a clinical event",
      eventLabel: "baseline jump in Pves",
      event: {
        ...scenarios.signal.event,
        title: "The baseline changes abruptly",
        label: "signal without an accompanying event",
        timing: "midway through the recording",
        reading: "A step change without an annotated maneuver requires the measurement system to be checked.",
        caution: "A striking shape does not turn an artifact into physiology."
      },
      question: "What must be checked before interpreting?",
      answers: [
        ["Catheter, zero, connection, and pressure transmission of the channel", true, "Correct. Technical stability comes before interpretation."],
        ["The rarest diagnosis", false, "The technical explanation takes priority when there is an abrupt discontinuity."],
        ["Only the shape of Pdet", false, "Pdet can inherit the same artificial change from Pves."]
      ]
    }
  ],
  storageDisorders: [
    {
      ...scenarios.storageOversensitivity,
      id: "storageSensitivity",
      tabLabel: "Early sensation",
      pattern: "storageOversensitivity",
      focus: "inference",
      answerOffset: 1
    },
    {
      ...scenarios.detrusorStorage,
      id: "storageDetrusor",
      tabLabel: "Detrusor activity",
      pattern: "detrusorStorage",
      focus: "inference",
      answerOffset: 2
    },
    {
      ...scenarios.lowCompliance,
      id: "storageCompliance",
      tabLabel: "Accommodation",
      pattern: "lowCompliance",
      focus: "signal",
      answerOffset: 1
    },
    {
      ...scenarios.leak,
      id: "storageLeak",
      tabLabel: "Outlet competence",
      pattern: "leak",
      focus: "event",
      answerOffset: 2
    },
    {
      ...scenarios.detrusorLeak,
      id: "storageDetrusorLeak",
      tabLabel: "Contraction + leakage",
      pattern: "detrusorLeak",
      focus: "event",
      answerOffset: 3
    },
    {
      ...scenarios.storagePressureLeak,
      id: "storagePressureLeak",
      tabLabel: "Pressure + leakage",
      pattern: "pressureLeak",
      focus: "inference",
      answerOffset: 1
    },
    {
      ...scenarios.storage,
      id: "storageNotReproduced",
      tabLabel: "Not reproduced",
      pattern: "storage",
      focus: "limit",
      answerOffset: 2,
      title: "Usual symptoms without a finding during the study",
      eventLabel: "filling without reproduction of the symptom",
      event: {
        ...scenarios.storage.event,
        title: "Cystometry does not reproduce the usual urgency",
        label: "representativeness limit",
        timing: "during this filling",
        reading: "Pdet remains stable and the reported symptom does not appear under the conditions of the study.",
        caution: "Failing to demonstrate a contraction or urgency does not rule out the clinical syndrome."
      },
      question: "What is the most rigorous conclusion?",
      answers: [
        ["The phenomenon was not reproduced under the conditions of this study", true, "Correct. This describes the scope of the study without denying the clinical history."],
        ["Overactive bladder is ruled out", false, "It is a clinical syndrome, and the artificial setting may not reproduce it."],
        ["The patient does not have urgency", false, "Its absence during the recording does not invalidate the usual symptom."],
        ["The normal tracing explains all the symptoms", false, "A recording without findings is not a complete explanation."]
      ]
    }
  ],
  voidingDisorders: [
    {
      ...scenarios.outletResistance,
      id: "voidingResistance",
      tabLabel: "Resistance",
      pattern: "outletResistance",
      focus: "inference",
      answerOffset: 1
    },
    {
      ...scenarios.detrusorUnderactivity,
      id: "voidingUnderactive",
      tabLabel: "Insufficient strength",
      pattern: "weakDetrusor",
      focus: "inference",
      answerOffset: 2
    },
    {
      ...scenarios.abdominalVoiding,
      id: "voidingAbdominal",
      tabLabel: "Abdominal straining",
      pattern: "abdominalVoiding",
      focus: "signal",
      answerOffset: 3
    },
    {
      ...scenarios.inhibitedVoiding,
      id: "voidingInhibited",
      tabLabel: "Not representative",
      pattern: "inhibitedVoiding",
      focus: "limit",
      answerOffset: 1
    }
  ],
  coordinationDisorders: [
    {
      ...scenarios.delayedOutlet,
      id: "coordinationDelayed",
      tabLabel: "Delayed opening",
      pattern: "delayedOutlet",
      focus: "event",
      answerOffset: 1
    },
    {
      ...scenarios.dysfunctionalOutlet,
      id: "coordinationDysfunctional",
      tabLabel: "No neurological lesion",
      pattern: "variableOutlet",
      focus: "inference",
      answerOffset: 2
    },
    {
      ...scenarios.neurogenicDyssynergia,
      id: "coordinationDyssynergia",
      tabLabel: "With neurological lesion",
      pattern: "neuroDyssynergia",
      focus: "inference",
      answerOffset: 3
    },
    {
      ...scenarios.abdominalCoordinationMimic,
      id: "coordinationAbdominalMimic",
      tabLabel: "Straining mimic",
      pattern: "abdominalMimic",
      focus: "signal",
      answerOffset: 1
    },
    {
      ...scenarios.fixedOutletResistance,
      id: "coordinationFixedResistance",
      tabLabel: "Fixed resistance",
      pattern: "fixedResistance",
      focus: "limit",
      answerOffset: 2
    }
  ],
  neuroUrology: [
    {
      ...scenarios.detrusorStorage,
      id: "neuroStroke",
      tabLabel: "Suprapontine",
      pattern: "detrusorStorage",
      focus: "inference",
      answerOffset: 1,
      title: "Stroke: contraction during filling",
      eventLabel: "involuntary contraction during storage",
      event: {
        ...scenarios.detrusorStorage.event,
        title: "Suprapontine lesion with early activation",
        label: "synthetic case: stroke",
        timing: "storage phase",
        reading: "Pdet rises during filling; the lesion site makes loss of inhibition plausible, but it does not replace demonstration of the mechanism.",
        caution: "Voiding and concomitant urological causes still need to be evaluated."
      },
      question: "What is the most rigorous initial reading?",
      answers: [
        ["Detrusor contraction during storage, consistent with the suprapontine context", true, "Correct. The tracing demonstrates the phenomenon and the context points to its origin."],
        ["Any future post-void residual would be explained by the stroke", false, "No. Bladder outlet obstruction, underactivity, medications, and representativeness all remain open."],
        ["The brain lesion site alone demonstrates the pattern", false, "The lesion generates the hypothesis; the study must demonstrate the function."],
        ["The finding confirms dyssynergia", false, "A contraction during filling does not demonstrate poor coordination during voiding."]
      ]
    },
    {
      ...scenarios.neurogenicDyssynergia,
      id: "neuroT4",
      tabLabel: "T4 spinal cord",
      pattern: "neuroDyssynergia",
      focus: "event",
      answerOffset: 2,
      title: "T4 spinal cord injury: pressure and an active outlet",
      eventLabel: "contraction with outlet activity",
      event: {
        ...scenarios.neurogenicDyssynergia.event,
        title: "Detrusor contraction against an active outlet",
        label: "synthetic case: chronic T4 injury",
        timing: "attempt to void",
        reading: "Pdet is sustained, flow is limited, and pelvic floor activity persists in a suprasacral neurological context.",
        caution: "Safety also requires reviewing storage pressure and the upper urinary tract."
      },
      question: "Which conclusion best integrates tracing and context?",
      answers: [
        ["Pattern consistent with detrusor-sphincter dyssynergia", true, "Correct. There is a contraction, concurrent outlet activity, and a relevant neurological lesion."],
        ["Isolated low flow with no demonstrable mechanism", false, "Here the relationship among Pdet, flow, EMG, and context provides a plausible mechanism."],
        ["Non-neurogenic dysfunctional voiding", false, "The relevant spinal cord injury changes the terminology and the pathophysiology."],
        ["Continence guaranteed and a safe system", false, "The absence of leakage does not by itself establish storage or voiding safety."]
      ]
    },
    {
      ...scenarios.inhibitedVoiding,
      id: "neuroSpinalShock",
      tabLabel: "Spinal shock",
      pattern: "inhibitedVoiding",
      focus: "limit",
      answerOffset: 3,
      title: "Acute injury: absence of contraction",
      eventLabel: "no focal voiding event",
      event: {
        ...scenarios.inhibitedVoiding.event,
        title: "Retention during the acute phase",
        label: "synthetic case: spinal shock",
        timing: "early stage of evolution",
        reading: "No detrusor contraction appears and no flow is generated during this recording.",
        caution: "The pattern may be transient and should not be presented as a definitive neurological outcome."
      },
      question: "Which limit must the conclusion keep?",
      answers: [
        ["It describes a potentially transient phase that requires reassessment over time", true, "Correct. Time since injury is part of the functional diagnosis."],
        ["It demonstrates a permanently acontractile detrusor", false, "An evaluation during spinal shock does not by itself establish the definitive pattern."],
        ["It rules out recovery of reflexes", false, "Reflexes can reappear and change bladder behavior."],
        ["It allows urodynamic follow-up to be skipped", false, "Functional evolution requires follow-up."
        ]
      ]
    },
    {
      ...scenarios.detrusorUnderactivity,
      id: "neuroCauda",
      tabLabel: "Cauda equina",
      pattern: "weakDetrusor",
      focus: "inference",
      answerOffset: 1,
      title: "Cauda equina: insufficient contraction",
      eventLabel: "low-strength attempt to void",
      event: {
        ...scenarios.detrusorUnderactivity.event,
        title: "Compromised afferent signal and efferent response",
        label: "synthetic case: cauda equina",
        timing: "voiding phase",
        reading: "Pdet rises little, flow is low, and emptying is limited in a context consistent with an infrasacral lesion.",
        caution: "Sensation and sphincter competence must also be evaluated."
      },
      question: "Which pattern is most plausible without going beyond the evidence?",
      answers: [
        ["Detrusor underactivity in an infrasacral context", true, "Correct. The pressure-flow relationship supports an insufficient contraction."],
        ["Bladder outlet obstruction demonstrated by low flow", false, "Low flow alone does not identify increased outlet resistance."],
        ["Dyssynergia must be present", false, "Infrasacral lesions do not require that pattern, and the tracing does not demonstrate it."],
        ["Normal sensation is guaranteed", false, "Sensation must be asked about and recorded separately."]
      ]
    },
    {
      ...scenarios.neurogenicDyssynergia,
      id: "neuroMultipleSclerosis",
      tabLabel: "Multiple sclerosis",
      pattern: "variableOutlet",
      focus: "limit",
      answerOffset: 2,
      title: "Multifocal disease: variable pattern",
      eventLabel: "intermittent flow and variable outlet",
      event: {
        ...scenarios.neurogenicDyssynergia.event,
        title: "A multifocal lesion does not fit a single rule",
        label: "synthetic case: multiple sclerosis",
        timing: "attempt to void",
        reading: "The contraction is associated with intermittent flow and variable pelvic floor activity in a multifocal neurological context.",
        caution: "Storage, contractility, and disease course must be integrated before summarizing the case."
      },
      question: "What is the best way to reason about this pattern?",
      answers: [
        ["Describe the observed relationship and assess whether mechanisms coexist", true, "Correct. A multifocal disease can combine storage, coordination, and voiding problems."],
        ["Force it into the classic suprapontine pattern", false, "Multifocality rules out that simplification."],
        ["Choose a single label per neurological diagnosis", false, "The diagnosis guides reasoning, but the tracing can be mixed."],
        ["Ignore the storage phase", false, "Neuro-urological safety requires reviewing the full cycle."]
      ]
    },
    {
      ...scenarios.lowCompliance,
      id: "neuroAutonomicDysreflexia",
      tabLabel: "T6+ safety",
      pattern: "lowCompliance",
      focus: "event",
      answerOffset: 3,
      title: "High lesion: cardiovascular change during filling",
      eventLabel: "progressive rise in bladder pressure",
      event: {
        ...scenarios.lowCompliance.event,
        title: "The bladder tracing does not show the whole emergency",
        label: "synthetic case: T6 or higher lesion",
        timing: "filling with monitoring",
        reading: "Storage pressure rises; at the same time there is a systolic rise of more than 20 mmHg above baseline.",
        caution: "Blood pressure and heart rate are safety signals outside these curves."
      },
      question: "What is the immediate priority?",
      answers: [
        ["Recognize possible autonomic dysreflexia and apply the safety protocol", true, "Correct. The cardiovascular response takes priority over completing the teaching tracing."],
        ["Continue to capacity to obtain a more complete curve", false, "Patient safety comes before completing the study."],
        ["Interpret only Pdet because it is the urodynamic signal", false, "Cardiovascular monitoring is a mandatory part of the study in at-risk patients."],
        ["Conclude low risk because there was no leakage", false, "Continence does not exclude unfavorable pressure or dysreflexia."]
      ]
    }
  ]
};

const practiceTraceProfiles = {
  thinkingQuestion: { start: 0.43, end: 0.56, fillSlope: 10, pressureAmplitude: 40, flowAmplitude: 48 },
  thinkingLimit: { start: 0.1, end: 0.9, fillSlope: 7, pressureAmplitude: 0, flowAmplitude: 0 },
  thinkingRepresentativeness: { start: 0.61, end: 0.88, fillSlope: 10, pressureAmplitude: 0, flowAmplitude: 0, volumeDrop: 0 },
  thinkingQuality: { start: 0.47, end: 0.54, fillSlope: 9, pressureAmplitude: 52 },
  physiologyStorage: { start: 0.08, end: 0.92, fillSlope: 12, pressureAmplitude: 0, flowAmplitude: 0 },
  physiologyVoiding: { start: 0.62, end: 0.91, fillSlope: 11, pressureAmplitude: 58, flowAmplitude: 72 },
  physiologyAccommodation: { start: 0.14, end: 0.9, fillSlope: 16, pressureAmplitude: 0, flowAmplitude: 0 },
  tracingCough: { start: 0.32, end: 0.39, fillSlope: 13, pressureAmplitude: 52 },
  tracingSustained: { start: 0.45, end: 0.76, fillSlope: 13, pressureAmplitude: 43 },
  tracingVoiding: { start: 0.68, end: 0.94, fillSlope: 14, pressureAmplitude: 54, flowAmplitude: 65 },
  tracingUrgencyStable: { start: 0.23, end: 0.37, fillSlope: 10, pressureAmplitude: 0, flowAmplitude: 0, sensationOnly: true },
  tracingDetrusor: { start: 0.41, end: 0.59, fillSlope: 12, detrusorAmplitude: 57 },
  tracingAbdominalVoiding: { start: 0.55, end: 0.9, fillSlope: 11, pressureAmplitude: 49, flowAmplitude: 29, volumeDrop: 37 },
  physicsLevelLow: { start: 0.28, end: 0.78, fillSlope: 7, baselineAmplitude: 44, levelDirection: "low" },
  physicsLevelHigh: { start: 0.36, end: 0.82, fillSlope: 8, baselineAmplitude: -36, levelDirection: "high" },
  physicsBubbleDamping: { start: 0.46, end: 0.54, fillSlope: 9, pressureAmplitude: 58, dampingRatio: 0.28, dampingDelay: 0.018 },
  physicsWrongZero: { start: 0.08, end: 0.18, fillSlope: 6, zeroAmplitude: 32, zeroChannel: "pves" },
  instrumentTransmission: { start: 0.24, end: 0.31, fillSlope: 9, pressureAmplitude: 44 },
  instrumentFlatPabd: { start: 0.46, end: 0.53, fillSlope: 9, pressureAmplitude: 48 },
  instrumentFlow: { start: 0.58, end: 0.88, fillSlope: 12, pressureAmplitude: 46, flowAmplitude: 60 },
  instrumentDetrusor: { start: 0.36, end: 0.51, fillSlope: 11, detrusorAmplitude: 51 },
  instrumentAbdominalVoiding: { start: 0.6, end: 0.92, fillSlope: 10, pressureAmplitude: 43, flowAmplitude: 27, volumeDrop: 33 },
  artifactDrift: { start: 0.25, end: 0.79, fillSlope: 8, driftAmplitude: 70 },
  artifactFlatPabd: { start: 0.6, end: 0.67, fillSlope: 10, pressureAmplitude: 56 },
  artifactBaseline: { start: 0.52, end: 0.58, fillSlope: 10, baselineAmplitude: 45 },
  storageSensitivity: { start: 0.22, end: 0.34, fillSlope: 11, pressureAmplitude: 0, flowAmplitude: 0, sensationOnly: true },
  storageDetrusor: { start: 0.39, end: 0.56, fillSlope: 12, detrusorAmplitude: 60 },
  storageCompliance: { start: 0.31, end: 0.91, fillSlope: 9, complianceAmplitude: 94 },
  storageLeak: { start: 0.58, end: 0.69, fillSlope: 14, pressureAmplitude: 45, flowAmplitude: 52 },
  storageDetrusorLeak: { start: 0.46, end: 0.64, fillSlope: 12, detrusorAmplitude: 64, flowAmplitude: 46, leakDelay: 0.09 },
  storagePressureLeak: { start: 0.28, end: 0.91, fillSlope: 9, complianceAmplitude: 90, flowAmplitude: 38, leakStart: 0.78 },
  storageNotReproduced: { start: 0.14, end: 0.87, fillSlope: 8, pressureAmplitude: 0, flowAmplitude: 0, noReproduction: true },
  voidingResistance: { start: 0.57, end: 0.92, fillSlope: 10, pressureAmplitude: 78, flowAmplitude: 18, volumeDrop: 44 },
  voidingUnderactive: { start: 0.61, end: 0.86, fillSlope: 10, pressureAmplitude: 20, flowAmplitude: 17, volumeDrop: 24 },
  voidingAbdominal: { start: 0.56, end: 0.91, fillSlope: 10, pressureAmplitude: 50, flowAmplitude: 25, volumeDrop: 38 },
  voidingInhibited: { start: 0.62, end: 0.88, fillSlope: 10, pressureAmplitude: 0, flowAmplitude: 0, volumeDrop: 0 },
  coordinationDelayed: { start: 0.48, end: 0.9, flowStart: 0.64, fillSlope: 9, pressureAmplitude: 54, flowAmplitude: 48, emgAmplitude: 34, volumeDrop: 88 },
  coordinationDysfunctional: { start: 0.5, end: 0.92, flowStart: 0.56, fillSlope: 9, pressureAmplitude: 61, flowAmplitude: 47, emgAmplitude: 32, cycles: 4, volumeDrop: 72 },
  coordinationDyssynergia: { start: 0.46, end: 0.91, flowStart: 0.53, fillSlope: 9, pressureAmplitude: 76, flowAmplitude: 29, emgAmplitude: 43, cycles: 5, volumeDrop: 48 },
  coordinationAbdominalMimic: { start: 0.52, end: 0.9, flowStart: 0.54, fillSlope: 9, pressureAmplitude: 45, flowAmplitude: 38, emgAmplitude: 26, cycles: 4, volumeDrop: 58 },
  coordinationFixedResistance: { start: 0.55, end: 0.93, flowStart: 0.59, fillSlope: 9, pressureAmplitude: 80, flowAmplitude: 20, emgAmplitude: 4, volumeDrop: 44 },
  neuroStroke: { start: 0.33, end: 0.51, fillSlope: 11, detrusorAmplitude: 58, neuroLevel: 1 },
  neuroT4: { start: 0.45, end: 0.92, flowStart: 0.52, fillSlope: 8, pressureAmplitude: 82, flowAmplitude: 25, emgAmplitude: 46, cycles: 6, volumeDrop: 42, neuroLevel: 2 },
  neuroSpinalShock: { start: 0.59, end: 0.89, fillSlope: 7, pressureAmplitude: 0, flowAmplitude: 0, volumeDrop: 0, acuteStage: true },
  neuroCauda: { start: 0.63, end: 0.9, fillSlope: 12, pressureAmplitude: 16, flowAmplitude: 13, volumeDrop: 18, neuroLevel: 4 },
  neuroMultipleSclerosis: { start: 0.49, end: 0.94, flowStart: 0.55, fillSlope: 10, pressureAmplitude: 57, flowAmplitude: 41, emgAmplitude: 29, cycles: 5, volumeDrop: 55, multifocal: true },
  neuroAutonomicDysreflexia: { start: 0.27, end: 0.93, fillSlope: 8, complianceAmplitude: 88, systolicRise: 24, neuroLevel: 6 }
};

const practiceDifficultyByChapter = {
  thinking: "basic",
  physiology: "basic",
  tracing: "basic",
  pressurePhysics: "basic",
  instrument: "basic",
  artifacts: "intermediate",
  storageDisorders: "intermediate",
  voidingDisorders: "intermediate",
  coordinationDisorders: "intermediate",
  neuroUrology: "intermediate"
};

Object.entries(chapterPracticeCases).forEach(([chapterId, cases]) => {
  cases.forEach((practiceCase) => {
    practiceCase.difficulty = practiceDifficultyByChapter[chapterId] || "intermediate";
    practiceCase.synthetic = true;
  });
});

const practiceCaseMap = Object.fromEntries(
  Object.values(chapterPracticeCases)
    .flat()
    .map((practiceCase) => [practiceCase.id, practiceCase])
);

  window.UroDynamicPracticeDataEN = Object.freeze({
    chapterPracticeCases,
    practiceTraceProfiles,
    practiceCaseMap,
    practiceDifficultyByChapter
  });
})();

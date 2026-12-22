(function registerUrodynamicChromeEn() {
  window.UroDynamicChromeEN = {
    readingRoutine: [
      {
        id: "question",
        label: "Question",
        text: "Recall which phenomenon the study is trying to reproduce, explain, or rule out."
      },
      {
        id: "phase",
        label: "Phase",
        text: "Locate storage, maneuver, transition, or voiding before interpreting."
      },
      {
        id: "quality",
        label: "Quality",
        text: "Decide whether the segment is interpretable, partially interpretable, or not interpretable."
      },
      {
        id: "signal",
        label: "Signal",
        text: "Separate the measured data, the affected channel, and the consistency between pressures."
      },
      {
        id: "event",
        label: "Event",
        text: "Relate cough, Valsalva, position, sensation, leakage, permission to void, or end of flow."
      },
      {
        id: "inference",
        label: "Inference",
        text: "Propose what the signal represents without turning it into a diagnosis yet."
      },
      {
        id: "limit",
        label: "Limit",
        text: "State what cannot be concluded from that segment or that study."
      },
      {
        id: "response",
        label: "Response",
        text: "Return to the question and formulate a functional, useful, and proportionate answer."
      }
    ],

    resistancePresets: {
      open: {
        label: "Open outlet",
        values: { outletDiameter: 78, outletCompression: 8, outletStiffness: 14 },
        title: "The outlet works with the pump.",
        text: "A wide diameter, little compression, and low intrinsic resistance allow the pump's energy to translate into flow."
      },
      extrinsic: {
        label: "Extrinsic",
        values: { outletDiameter: 72, outletCompression: 78, outletStiffness: 18 },
        title: "The outlet is narrowed from outside.",
        text: "Resistance appears because something external compresses, angulates, or deforms the pathway. The outlet could be competent, but it is being squeezed."
      },
      intrinsic: {
        label: "Intrinsic",
        values: { outletDiameter: 30, outletCompression: 8, outletStiffness: 78 },
        title: "The outlet limits flow through its own structure.",
        text: "The problem lies in the conduit itself: smaller caliber, stiffness, or low deformability. No external force is needed for flow to fall."
      },
      mixed: {
        label: "Mixed",
        values: { outletDiameter: 38, outletCompression: 58, outletStiffness: 62 },
        title: "Two mechanisms can add up.",
        text: "An outlet that is already resistant can worsen if it is also compressed from outside. The tracing points the way, but it does not assign an anatomical cause on its own."
      },
      manual: {
        label: "Manual",
        values: {},
        title: "Manual pattern.",
        text: "You moved the controls freely. Interpret the result as a teaching trend, not as a clinical measurement."
      }
    },

    pressureFlowPatterns: {
      efficient: {
        label: "Efficient",
        headline: "Low or moderate Pdet + adequate flow",
        pump: "Sufficient",
        outlet: "Low resistance possible",
        emptying: "Efficient",
        context: "Flow is adequate and emptying is complete.",
        reading: "A low detrusor pressure can be normal if it overcomes the existing resistance and achieves emptying.",
        boundary: "Do not diagnose underactivity from pressure alone, especially in women.",
        pdet: "M90 52 L190 52 C220 52 235 31 275 31 L420 31 C458 31 470 52 505 52 L610 52",
        pabd: "M90 112 L610 112",
        flow: "M90 178 L205 178 C225 178 242 142 295 132 C355 120 432 142 462 178 L610 178"
      },
      resistance: {
        label: "Resistance",
        headline: "High Pdet + low flow",
        pump: "Works harder",
        outlet: "Increased resistance",
        emptying: "Limited",
        context: "Pressure rises in a sustained way, but little flow is obtained.",
        reading: "The pattern suggests increased outlet resistance.",
        boundary: "It does not automatically localize an anatomical cause or replace clinical integration.",
        pdet: "M90 52 L190 52 C218 52 230 16 270 16 L455 16 C480 16 492 52 520 52 L610 52",
        pabd: "M90 112 L610 112",
        flow: "M90 178 L215 178 C238 178 250 161 290 158 L430 158 C468 160 480 178 510 178 L610 178"
      },
      underactive: {
        label: "Insufficient strength",
        headline: "Low or brief Pdet + low flow",
        pump: "Weak or brief",
        outlet: "Not defined by this finding",
        emptying: "Prolonged or incomplete",
        context: "The contraction fails to produce or sustain efficient flow.",
        reading: "The pattern suggests insufficient detrusor strength or duration for the resistance present.",
        boundary: "Maximum pressure alone does not summarize contractility.",
        pdet: "M90 52 L205 52 C225 52 232 39 260 39 L335 39 C360 39 372 52 395 52 L610 52",
        pabd: "M90 112 L610 112",
        flow: "M90 178 L222 178 C250 178 265 162 300 160 L390 160 C430 161 452 178 485 178 L610 178"
      },
      abdominal: {
        label: "Abdominal straining",
        headline: "Pabd and Pves rise + little change in Pdet",
        pump: "Uncertain detrusor contribution",
        outlet: "Must be evaluated",
        emptying: "Driven by straining",
        context: "Flow appears while abdominal pressure rises in a sustained way.",
        reading: "The defensible observation is a relevant contribution from abdominal straining.",
        boundary: "Do not automatically turn it into underactivity, obstruction, or dyssynergia.",
        pdet: "M90 52 L210 52 C240 52 250 47 285 47 L440 47 C470 47 480 52 510 52 L610 52",
        pabd: "M90 112 L205 112 C230 112 242 78 275 78 L455 78 C478 78 490 112 518 112 L610 112",
        flow: "M90 178 L220 178 C238 178 247 151 270 157 C292 163 305 143 328 153 C352 164 366 145 389 154 C414 163 435 178 470 178 L610 178"
      },
      inhibited: {
        label: "Not representative",
        headline: "No contraction or flow during the study",
        pump: "Not demonstrated",
        outlet: "Not assessable",
        emptying: "Did not occur",
        context: "The patient reports and demonstrates a usual void after the catheters are removed.",
        reading: "The instrumented phase cannot distinguish an acontractile detrusor from inhibition.",
        boundary: "State the limit and compare with free uroflow, context, and the subsequent void.",
        pdet: "M90 52 L610 52",
        pabd: "M90 112 L610 112",
        flow: "M90 178 L610 178"
      }
    },

    storagePatterns: {
      normal: {
        label: "Coordinated",
        headline: "Progressive volume with low Pdet, no leakage",
        dimension: "Goals preserved",
        observed: "Volume increases, Pdet stays low, and sensations progress without urgency or urine loss.",
        allowed: "Synthetic pattern compatible with coordinated storage under these conditions.",
        boundary: "A normal recording does not invalidate symptoms that the study did not reproduce.",
        markers: [
          { x: 350, label: "desire", tone: "calm" },
          { x: 515, label: "strong desire", tone: "calm" }
        ],
        pves: "M105 58 L680 52",
        pabd: "M105 116 L680 116",
        pdet: "M105 174 L680 174",
        volume: "M105 252 L680 214"
      },
      oversensitivity: {
        label: "Early sensation",
        headline: "Early sensations with stable Pdet",
        dimension: "Sensation",
        observed: "First sensation, desire, and urgency appear early while Pdet shows neither a contraction nor a progressive rise.",
        allowed: "The pattern points first to increased bladder sensation during this filling.",
        boundary: "Urgency does not equal detrusor overactivity; it must be compared with what the patient usually experiences.",
        markers: [
          { x: 205, label: "first sensation", tone: "early" },
          { x: 285, label: "desire", tone: "early" },
          { x: 380, label: "urgency", tone: "warn" }
        ],
        pves: "M105 58 L680 52",
        pabd: "M105 116 L680 116",
        pdet: "M105 174 L680 174",
        volume: "M105 252 L680 214"
      },
      detrusorActivity: {
        label: "Contraction",
        headline: "Pdet rises during filling",
        dimension: "Detrusor stability",
        observed: "Pves and Pdet form a contraction while Pabd stays stable; the event coincides with urgency.",
        allowed: "If quality is adequate, the pattern demonstrates detrusor activity during filling.",
        boundary: "The contraction can appear with or without sensation and does not by itself define a clinical syndrome.",
        markers: [{ x: 435, label: "urgency", tone: "warn" }],
        pves: "M105 58 L350 55 C375 55 390 22 425 22 L470 22 C500 22 512 54 540 54 L680 52",
        pabd: "M105 116 L680 116",
        pdet: "M105 174 L350 174 C375 174 390 137 425 137 L470 137 C500 137 512 174 540 174 L680 174",
        volume: "M105 252 L680 214"
      },
      lowCompliance: {
        label: "Progressive pressure",
        headline: "Volume begins to cost Pdet",
        dimension: "Compliance",
        observed: "Pdet rises progressively with volume, without depending on an isolated phasic peak.",
        allowed: "The pattern requires evaluating compliance and the validity of the pressure-volume points.",
        boundary: "Filling rate, baseline drift, and unstable Pabd can create a false slope.",
        markers: [{ x: 500, label: "rising pressure", tone: "warn" }],
        pves: "M105 58 L215 58 C300 57 410 42 535 22 L680 18",
        pabd: "M105 116 L680 116",
        pdet: "M105 174 L215 174 C300 173 410 157 535 137 L680 132",
        volume: "M105 252 L680 214"
      },
      stressLeak: {
        label: "Leakage on effort",
        headline: "Pabd and Pves rise; Pdet stays stable",
        dimension: "Outlet competence",
        observed: "A well-transmitted abdominal maneuver coincides with observed leakage without a detrusor contraction.",
        allowed: "The sequence is compatible with urodynamic stress incontinence under those conditions.",
        boundary: "Leak point pressure depends on volume, position, maneuver, and technique; it does not grade severity on its own.",
        markers: [{ x: 430, label: "cough + leakage", tone: "leak" }],
        leakX: 448,
        pves: "M105 58 L390 55 L420 20 L450 55 L680 52",
        pabd: "M105 116 L390 116 L420 80 L450 116 L680 116",
        pdet: "M105 174 L680 174",
        volume: "M105 252 L680 214"
      },
      pressureLeak: {
        label: "Leakage at baseline pressure",
        headline: "Pdet progresses with volume and then leakage appears",
        dimension: "Safety + outlet",
        observed: "Baseline pressure rises gradually until urine loss appears, with no abdominal effort or phasic contraction to explain it.",
        allowed: "The pattern points to high-pressure storage with leakage and requires assessing storage safety.",
        boundary: "It should not be confused with abdominal leak point pressure or with an isolated detrusor contraction.",
        markers: [{ x: 545, label: "leakage", tone: "leak" }],
        leakX: 560,
        pves: "M105 58 L220 58 C315 58 425 42 540 20 L680 19",
        pabd: "M105 116 L680 116",
        pdet: "M105 174 L220 174 C315 174 425 157 540 136 L680 135",
        volume: "M105 252 L680 214"
      }
    },

    coordinationPatterns: {
      coordinated: {
        label: "Coordinated",
        headline: "Useful Pdet + relaxed outlet + continuous flow",
        context: "Representative void without relevant neurological disease.",
        outlet: "Relaxes before flow and stays open",
        outletClass: "open",
        observed: "The detrusor contraction is converted into flow without relevant perineal reactivation.",
        allowed: "Coordinated voiding in this synthetic recording.",
        missing: "Final efficiency must still be related to volume and post-void residual.",
        pdet: "M100 58 L205 58 C225 58 238 32 270 32 L490 32 C520 32 530 58 560 58 L665 58",
        pabd: "M100 120 L665 120",
        flow: "M100 184 L220 184 C245 184 260 148 305 143 C365 136 450 146 485 184 L665 184",
        emg: "M100 246 L205 246 C220 246 230 253 250 253 L510 253 C530 253 540 246 560 246 L665 246"
      },
      delayed: {
        label: "Delayed opening",
        headline: "Pdet starts and the outlet yields afterward",
        context: "In this teaching example, the delay is greater than a simple technical lag.",
        outlet: "Stays active at first and then relaxes",
        outletClass: "delayed",
        observed: "Pdet rises before flow; EMG falls when flow finally appears.",
        allowed: "Delayed opening compatible with delayed relaxation if the signals are corroborated.",
        missing: "A brief delay can be physiological; magnitude, quality, and support from EMG or imaging are needed.",
        pdet: "M100 58 L195 58 C218 58 230 29 265 29 L500 29 C525 29 535 58 565 58 L665 58",
        pabd: "M100 120 L665 120",
        flow: "M100 184 L305 184 C330 184 345 154 382 148 C430 142 475 156 500 184 L665 184",
        emg: "M100 246 L195 246 C210 246 220 215 245 215 L295 215 C315 215 325 250 350 250 L665 250"
      },
      dysfunctional: {
        label: "Variable relaxation",
        headline: "Sustained Pdet + intermittent flow and outlet",
        context: "There is no demonstrated neurological disease.",
        outlet: "Opens and becomes active again during voiding",
        outletClass: "variable",
        observed: "Interruptions in flow coincide with the return of perineal activity while Pdet continues.",
        allowed: "Possible dysfunctional voiding if straining, artifact, and anatomical resistance are excluded.",
        missing: "The intermittent curve alone does not demonstrate the mechanism; the relationship must be described first.",
        pdet: "M100 58 L195 58 C220 58 230 31 265 31 L505 31 C530 31 540 58 565 58 L665 58",
        pabd: "M100 120 L665 120",
        flow: "M100 184 L225 184 Q245 143 270 184 Q292 143 317 184 Q339 143 364 184 Q386 143 411 184 Q433 147 458 184 L665 184",
        emg: "M100 246 L215 246 Q238 210 260 246 Q282 210 304 246 Q326 210 348 246 Q370 210 392 246 Q414 210 436 246 L665 246"
      },
      dyssynergia: {
        label: "Neurological context",
        headline: "Pdet and outlet active simultaneously",
        context: "There is a neurological disorder relevant to voiding.",
        outlet: "Stays active while the detrusor tries to empty",
        outletClass: "closed",
        observed: "Elevated Pdet coincides with persistent perineal activity and limited or intermittent flow.",
        allowed: "Findings compatible with detrusor-sphincter dyssynergia in this context.",
        missing: "EMG and the curve alone are not enough; imaging can help localize the closure.",
        pdet: "M100 58 L190 58 C215 58 225 18 260 18 L510 18 C535 18 545 58 570 58 L665 58",
        pabd: "M100 120 L665 120",
        flow: "M100 184 L230 184 Q252 164 275 184 Q297 164 320 184 Q342 164 365 184 Q387 164 410 184 Q432 167 455 184 L665 184",
        emg: "M100 246 L205 246 Q225 203 245 230 Q265 203 285 230 Q305 203 325 230 Q345 203 365 230 Q385 203 405 230 Q425 203 445 230 L505 225 C530 225 545 246 570 246 L665 246"
      },
      abdominalMimic: {
        label: "Mimicking straining",
        headline: "Pulsatile Pabd and flow + unsustained Pdet",
        context: "The patient strains repeatedly while attempting to void.",
        outlet: "Cannot be inferred from the flow shape alone",
        outletClass: "uncertain",
        observed: "Each flow pulse coincides with Pabd; EMG also changes with effort or movement.",
        allowed: "Void with abdominal contribution that mimics a coordination disorder.",
        missing: "It must be determined whether the outlet offers resistance and whether there is a useful detrusor contraction.",
        pdet: "M100 58 L225 58 Q248 51 270 58 Q292 51 314 58 Q336 51 358 58 Q380 51 402 58 Q424 51 446 58 L665 58",
        pabd: "M100 120 L220 120 Q243 83 266 120 Q289 83 312 120 Q335 83 358 120 Q381 83 404 120 Q427 83 450 120 L665 120",
        flow: "M100 184 L225 184 Q248 151 271 184 Q294 151 317 184 Q340 151 363 184 Q386 151 409 184 Q432 151 455 184 L665 184",
        emg: "M100 246 L220 246 Q243 222 266 246 Q289 222 312 246 Q335 222 358 246 Q381 222 404 246 Q427 222 450 246 L665 246"
      }
    },

    neuroLesionPatterns: {
      suprapontine: {
        label: "Suprapontine",
        active: ["brain"],
        hypothesis: "Loss of inhibition with coordination usually preserved",
        storage: "Neurogenic detrusor overactivity, urgency, or incontinence may appear.",
        voiding: "The outlet usually follows the contraction, unless there are concomitant causes.",
        priority: "Do not attribute post-void residual, retention, or functional incontinence solely to the brain lesion.",
        caveat: "Classic pattern, not an individual rule. Cognition, mobility, medications, and obstruction can modify it."
      },
      suprasacral: {
        label: "Pontine / suprasacral",
        active: ["pons", "cord"],
        hypothesis: "Reflex contraction preserved with possible loss of coordination",
        storage: "Overactivity, low compliance, and elevated pressure are possible.",
        voiding: "Dyssynergia, limited flow, high pressure, and post-void residual may be present.",
        priority: "Assess storage safety and the relationship between detrusor and outlet.",
        caveat: "Dyssynergia must be demonstrated; it cannot be deduced from the spinal level alone."
      },
      spinalShock: {
        label: "Spinal shock",
        active: ["cord"],
        hypothesis: "Transient loss of reflexes after an acute injury",
        storage: "Reduced or absent sensation and painless retention are expected in this phase.",
        voiding: "Contraction and flow may not be observed; the pattern can change as reflexes return.",
        priority: "Record the time since injury and plan reassessment.",
        caveat: "An acute phase does not establish the definitive behavior of the bladder."
      },
      sacralPeripheral: {
        label: "Sacral / peripheral",
        active: ["sacral", "nerves"],
        hypothesis: "Afferent or efferent failure with variable involvement of pump and closure",
        storage: "Reduced sensation, large capacity, or sphincter incompetence can coexist.",
        voiding: "Underactivity, acontractile detrusor, abdominal voiding, post-void residual, or retention are possible.",
        priority: "Assess sensation, contractility, and outlet competence separately.",
        caveat: "Retention and incontinence are not contradictory when both pump and sphincter fail."
      },
      mixed: {
        label: "Mixed / multifocal",
        active: ["brain", "pons", "cord", "sacral", "nerves"],
        hypothesis: "More than one circuit may be involved",
        storage: "Detrusor activity, sensation, and compliance can show combined alterations.",
        voiding: "Coordination, contractility, and resistance can produce a mixed pattern.",
        priority: "Describe each phase without forcing a single label.",
        caveat: "Multiple sclerosis, conus medullaris lesions, diabetes, and other diseases can vary over time."
      }
    },

    clinicalReasoningStages: {
      question: {
        label: "Question",
        title: "What do we want to observe?",
        text: "The patient reports urine loss on coughing. Her account must be turned into a relationship that the study can try to reproduce.",
        evidence: ["Account: leakage on coughing", "Situation to be reproduced: the cough"],
        result: "Functional question: is the reported leakage on coughing reproduced during the study, and under what conditions?",
        boundary: "The question does not presuppose the mechanism or establish a diagnosis."
      },
      phase: {
        label: "Phase",
        title: "When and under what conditions was it sought?",
        text: "For now, it is enough to record the timing, the position, and the maneuver. The formal phases of the study will be taught later.",
        evidence: ["Timing documented", "Position recorded", "Cough performed as the maneuver"],
        result: "The phenomenon was sought under known conditions comparable to the patient's account.",
        boundary: "A test condition may not reproduce the everyday situation."
      },
      quality: {
        label: "Quality",
        title: "Does the attempt allow us to answer the question?",
        text: "Before interpreting measurements, check that the maneuver actually occurred, that it was documented, and that the intended observation could be made.",
        evidence: ["Cough actually performed", "Conditions recorded", "Presence or absence of leakage observed"],
        result: "The attempt was documented well enough to describe what happened.",
        boundary: "The technical quality of the signals will be covered in chapters 4 to 6."
      },
      signal: {
        label: "Signal",
        title: "What was recorded or observed?",
        text: "This first chapter separates the data from their explanation: the maneuver was recorded, and it was observed whether or not the reported leakage appeared.",
        evidence: ["Cough marker", "Observation of leakage", "Temporal relationship between the two"],
        result: "The cough and the leakage can be described before their mechanism is explained.",
        boundary: "The meaning of each channel will be taught later; it should not be guessed here."
      },
      event: {
        label: "Event",
        title: "What happened at the same time?",
        text: "The leakage must be observed and related in time to the cough. Recording a maneuver without documenting what happened does not answer the question.",
        evidence: ["Cough documented", "Leakage observed", "Temporal coincidence"],
        result: "The leakage occurred during the maneuver that the study was trying to reproduce.",
        boundary: "Temporal coincidence does not yet demonstrate the mechanism on its own."
      },
      inference: {
        label: "Inference",
        title: "Which functional relationship best explains the data?",
        text: "The coincidence between cough and leakage allows us to state that the symptom was reproduced. Defining the mechanism will later require understanding the phases, the signals, and their quality.",
        evidence: ["Prior account", "Maneuver reproduced", "Leakage observed during the maneuver"],
        result: "The reported phenomenon was reproduced under the recorded conditions.",
        boundary: "Reproducing the symptom is not yet the same as explaining its mechanism."
      },
      limit: {
        label: "Limit",
        title: "What does this segment not allow us to state?",
        text: "The study does not capture everyday frequency, impact, anatomy, or every scenario in which the patient leaks.",
        evidence: ["One test condition", "One maneuver reproduced", "Clinical context still needed"],
        result: "The conclusion is limited to what was demonstrated under the recorded conditions.",
        boundary: "It should not be automatically extrapolated to the whole history or to treatment."
      },
      response: {
        label: "Response",
        title: "How is the original question answered?",
        text: "The conclusion first answers whether the phenomenon was reproduced, under what conditions, and what still remains unresolved.",
        evidence: ["Question answered", "Conditions documented", "Explicit limit"],
        result: "During the study, the reported leakage on coughing was reproduced under the recorded conditions.",
        boundary: "The mechanism and clinical integration require the steps that will be taught later."
      }
    },

    functionalPrograms: {
      storage: {
        label: "Storage",
        system: "Reservoir",
        detrusor: "relaxed",
        outlet: "closed",
        goal: "Gain volume at low pressure and without leakage.",
        prompt: "Does the system maintain the storage program?"
      },
      voiding: {
        label: "Voiding",
        system: "Pump",
        detrusor: "contractile",
        outlet: "open",
        goal: "Generate flow through coordinated contraction and opening.",
        prompt: "Are the pump and the outlet working in favor of flow?"
      }
    },

    accommodationStages: {
      initial: {
        label: "Initial filling",
        normalScale: 0.78,
        alteredScale: 0.72,
        normalPressure: "low",
        alteredPressure: "low",
        upperTract: "no visible change",
        ureterWidth: 4,
        pelvisScale: 1
      },
      progressive: {
        label: "Progressive filling",
        normalScale: 0.98,
        alteredScale: 0.8,
        normalPressure: "stays low",
        alteredPressure: "rises",
        upperTract: "enters the risk zone",
        ureterWidth: 6,
        pelvisScale: 1.16
      },
      high: {
        label: "Advanced filling",
        normalScale: 1.12,
        alteredScale: 0.86,
        normalPressure: "remains contained",
        alteredPressure: "elevated",
        upperTract: "dilation shown as a risk",
        ureterWidth: 10,
        pelvisScale: 1.34
      }
    },

    signalChannels: {
      pves: {
        label: "Pves",
        kind: "Measured",
        source: "Pressure recorded inside the bladder.",
        reading: "It includes the vesical contribution, transmitted abdominal pressure, and possible technical problems.",
        limit: "On its own, it does not automatically equal detrusor activity."
      },
      pabd: {
        label: "Pabd",
        kind: "Measured",
        source: "Estimate of abdominal pressure through the corresponding channel.",
        reading: "It shows how much of a vesical change can be explained by abdominal transmission.",
        limit: "If the channel does not transmit well, the derived Pdet also loses reliability."
      },
      pdet: {
        label: "Pdet",
        kind: "Derived",
        source: "Result of subtracting Pabd from Pves.",
        reading: "It helps separate the abdominal contribution from the recorded vesical pressure.",
        limit: "It is not a third measured pressure, and it does not correct technically invalid channels."
      },
      flow: {
        label: "Flow",
        kind: "Measured",
        source: "Urine output recorded over time.",
        reading: "It shows a functional consequence that must be related to pressure and phase.",
        limit: "Flow alone does not explain how the pump and the outlet worked."
      },
      volume: {
        label: "Volume",
        kind: "Context",
        source: "Amount accumulated during filling or voided during voiding.",
        reading: "It places pressures, sensations, and events within the timeline.",
        limit: "Volume puts a signal in context; it does not interpret it by itself."
      }
    },

    traceMoments: [
      {
        position: 12,
        until: 22,
        phase: "Storage",
        title: "Initial filling",
        event: "No maneuver",
        reading: "Pressure is interpreted within a filling phase and alongside the accumulated volume."
      },
      {
        position: 30,
        until: 38,
        phase: "Storage",
        title: "Cough",
        event: "Brief abdominal event",
        reading: "Compare Pves and Pabd before attributing the peak to the detrusor."
      },
      {
        position: 52,
        until: 62,
        phase: "Storage",
        title: "Desire to void",
        event: "Sensation recorded",
        reading: "Sensation provides temporal context, but it does not replace the reading of pressure and volume."
      },
      {
        position: 70,
        until: 78,
        phase: "Transition",
        title: "Permission to void",
        event: "Change of program",
        reading: "Distinguish the instruction from the physiological response that actually appears afterward."
      },
      {
        position: 90,
        until: 100,
        phase: "Voiding",
        title: "Pressure and flow",
        event: "Flow present",
        reading: "During voiding, pressure and flow are read as a relationship, not as isolated channels."
      }
    ],

    pressurePatterns: {
      baseline: {
        label: "Baseline",
        pves: 12,
        pabd: 10,
        title: "Two close measurements produce a low Pdet.",
        reading: "The derived value reflects the difference between the two channels, not a third independent measurement."
      },
      cough: {
        label: "Cough",
        pves: 42,
        pabd: 40,
        title: "Pves and Pabd rise almost together.",
        reading: "The transmitted pressure largely cancels out when Pdet is calculated. This is consistent with a well-transmitted abdominal event."
      },
      vesicalRise: {
        label: "Pves rises",
        pves: 35,
        pabd: 10,
        title: "Pves increases without an equivalent change in Pabd.",
        reading: "Pdet increases because of the subtraction. The phase, the event, and the quality must still be confirmed before naming the phenomenon."
      },
      isolatedPabd: {
        label: "Isolated Pabd",
        pves: 12,
        pabd: 32,
        title: "Pabd changes without a matching change in Pves.",
        reading: "The calculation produces a negative Pdet. This calls for checking technical consistency or rectal activity; it does not demonstrate a negative vesical pressure."
      }
    },

    artifactPatterns: {
      cough: {
        label: "Transmitted cough",
        status: "Consistent check",
        pves: "M90 48 L225 48 L242 48 L252 19 L263 48 L590 48",
        pabd: "M90 103 L225 103 L242 103 L252 75 L263 103 L590 103",
        pdet: "M90 158 L590 158",
        clue: "Pves and Pabd show similar peaks; Pdet stays close to its baseline.",
        check: "Confirm that the cough was recorded and that transmission is comparable in both channels.",
        limit: "This check does not by itself diagnose continence or detrusor activity."
      },
      rectal: {
        label: "Rectal contraction",
        status: "Localized abdominal event",
        pves: "M90 48 L590 48",
        pabd: "M90 103 L270 103 C286 103 292 72 315 72 C338 72 344 103 360 103 L590 103",
        pdet: "M90 158 L270 158 C286 158 292 188 315 188 C338 188 344 158 360 158 L590 158",
        clue: "Pabd rises without an equivalent change in Pves, and Pdet deviates toward negative values.",
        check: "Relate the event to rectal activity and verify the quality and position of the abdominal channel.",
        limit: "Do not interpret the negative Pdet deflection as a phenomenon arising from the bladder."
      },
      pvesShift: {
        label: "Pves shift",
        status: "Baseline change",
        pves: "M90 48 L290 48 L300 29 L590 29",
        pabd: "M90 103 L590 103",
        pdet: "M90 158 L290 158 L300 139 L590 139",
        clue: "Pves changes level abruptly; Pabd stays stable and Pdet reproduces the shift.",
        check: "Check the vesical line, catheter, zero, and transmission before continuing to interpret.",
        limit: "The later segment may not be comparable with the previous baseline until the cause is corrected."
      },
      flatPabd: {
        label: "Flat Pabd",
        status: "Unreliable channel",
        pves: "M90 48 L225 48 L242 48 L252 19 L263 48 L590 48",
        pabd: "M90 103 L590 103",
        pdet: "M90 158 L225 158 L242 158 L252 129 L263 158 L590 158",
        clue: "Pabd does not respond during a cough while Pves does change; Pdet artificially inherits the peak.",
        check: "Verify the connection, position, fluid column, and transmission of the abdominal channel.",
        limit: "A Pdet derived from an invalid Pabd does not allow physiology to be interpreted with confidence."
      }
    },

    transmissionPatterns: {
      continuous: {
        label: "Continuous",
        status: "Faithful transmission",
        response: "fast and complete",
        issue: "Continuous fluid column and patent line.",
        reading: "The transducer reproduces the brief event with a consistent shape and amplitude.",
        path: "M8 72 L76 72 L88 20 L100 72 L272 72"
      },
      bubble: {
        label: "Bubble",
        status: "Damped signal",
        response: "smaller and slower",
        issue: "Air adds compressibility to the line.",
        reading: "The same event arrives distorted; the difference between channels can create a false Pdet.",
        path: "M8 72 L92 72 C104 72 110 46 128 45 C147 45 154 72 170 72 L272 72"
      },
      kink: {
        label: "Kink",
        status: "Limited transmission",
        response: "small and delayed",
        issue: "A narrowing increases the resistance of the line.",
        reading: "The response may be delayed or almost disappear even though the patient's pressure did change.",
        path: "M8 72 L124 72 C136 72 142 58 155 58 C168 58 176 72 190 72 L272 72"
      },
      disconnected: {
        label: "Disconnected",
        status: "No useful transmission",
        response: "absent",
        issue: "Hydraulic continuity was lost.",
        reading: "A flat line does not demonstrate physiological stability if the channel is disconnected.",
        path: "M8 72 L272 72"
      }
    }
  };
})();

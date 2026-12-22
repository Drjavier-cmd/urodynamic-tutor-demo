(function registerUrodynamicChallengeData() {
const chapterChallenges = {
  thinking: [
    {
      tag: "Clinical question",
      title: "The patient reports leakage on coughing",
      prompt: "What is the best question to ask before starting the study?",
      evidence: ["Patient account: leakage on coughing", "Mechanism not yet demonstrated", "Clinical decision pending"],
      answers: [
        ["Is leakage on coughing reproduced during the study, and under what conditions?", true, "Correct. It turns the account into a verifiable question without anticipating the mechanism."],
        ["Which diagnosis will the test inevitably confirm?", false, "The question should not contain a diagnostic conclusion in advance."],
        ["What abnormality will appear if we record enough curves?", false, "Searching for any abnormality does not answer a defined clinical uncertainty."]
      ]
    },
    {
      tag: "Study limit",
      title: "The symptom did not appear during the test",
      prompt: "Which conclusion best preserves interpretive honesty?",
      evidence: ["Defined clinical question", "Acceptable technique", "Symptom not reproduced"],
      answers: [
        ["The phenomenon was not demonstrated under the conditions of the study", true, "Correct. It delimits what was observed without invalidating the symptom or inventing an alternative explanation."],
        ["The patient does not have the problem", false, "Failing to reproduce a phenomenon in a controlled setting does not demonstrate its absence in daily life."],
        ["The test demonstrates a different pathophysiology", false, "The absence of a finding does not automatically prove a different hypothesis."]
      ]
    },
    {
      tag: "Usefulness of the test",
      title: "The request does not contain a question",
      prompt: "What must be clarified before interpreting any result?",
      evidence: ["Symptoms described in general terms", "No priority phenomenon", "No associated decision"],
      answers: [
        ["What clinical uncertainty the study must resolve and what would change with the answer", true, "Correct. The usefulness of the study begins with a question linked to a decision."],
        ["Which curve will have the greatest amplitude", false, "The appearance of a curve does not define the clinical usefulness of the test."],
        ["Which diagnosis is most frequent at that age", false, "Prior frequency does not replace the specific question for this person."]
      ]
    },
    {
      tag: "Levels of information",
      title: "From account to observation",
      prompt: "Which option describes only what was observed during the study?",
      evidence: ["Prior account: leakage on coughing", "The patient was asked to cough during the test", "No leakage was observed"],
      answers: [
        ["No leakage was observed during the cough performed under those conditions", true, "Correct. It describes the episode without denying the account or inventing a mechanism."],
        ["The patient never leaks when coughing", false, "A negative observation during the study does not automatically invalidate everyday experience."],
        ["The continence mechanism is necessarily normal", false, "That explanation goes beyond what the observation shown allows one to state."]
      ]
    },
    {
      tag: "Representativeness",
      title: "“I never void like this”",
      prompt: "How should this observation be incorporated into the report?",
      evidence: ["Void recorded", "Catheters in place", "Patient does not recognize it as usual"],
      answers: [
        ["As a limit of representativeness that conditions the interpretation of voiding", true, "Correct. A recorded void may not reproduce everyday function."],
        ["It should be ignored because there is a curve", false, "The curve does not replace the patient's contemporaneous assessment."],
        ["It demonstrates a functional disease on its own", false, "Lack of representativeness limits conclusions; it does not create an alternative diagnosis."]
      ]
    }
  ],
  physiology: [
    {
      tag: "Functional program",
      title: "The system is storing",
      prompt: "Which functional relationship corresponds to this phase?",
      evidence: ["Volume increases", "No permission to void", "Competent outlet"],
      answers: [
        ["Relaxed detrusor and closed outlet", true, "Correct. The system works as a low-pressure reservoir with the outlet closed."],
        ["Contracting detrusor and open outlet", false, "That relationship corresponds to the voiding program."],
        ["Contracting detrusor and closed outlet", false, "That combination does not represent the coordinated storage program."]
      ]
    },
    {
      tag: "Program switch",
      title: "The decision to void appears",
      prompt: "Which coordinated change allows flow to appear?",
      evidence: ["Permission to void", "Voiding begins", "Flow is expected"],
      answers: [
        ["The detrusor contracts and the outlet opens", true, "Correct. Pump and outlet must switch programs in a coordinated way."],
        ["The detrusor relaxes and the outlet closes", false, "That maintains the storage program."],
        ["Only abdominal pressure increases", false, "An isolated abdominal increase does not define the coordinated physiological voiding program."]
      ]
    },
    {
      tag: "Force and resistance",
      title: "The bladder begins a contraction and the outlet relaxes",
      prompt: "How does this coordination turn into flow?",
      evidence: ["Contracting detrusor", "Reduced outlet resistance", "Pathway available for urine to pass"],
      answers: [
        ["The contraction generates a pressure gradient that produces flow through a low-resistance outlet", true, "Correct. Flow results from the driving force and an outlet that allows passage."],
        ["Bladder sensation turns directly into flow", false, "Sensation informs and takes part in the decision, but it does not replace the contraction or the opening of the outlet."],
        ["The outlet increases its resistance to speed up the urine", false, "During coordinated voiding the outlet reduces its resistance to facilitate flow."]
      ]
    }
  ],
  tracing: [
    {
      tag: "Event and curve",
      title: "A peak coincides with a cough",
      prompt: "Which reading should be made first?",
      evidence: ["Phase: filling", "Marker: cough", "Pressure peak"],
      answers: [
        ["Compare Pves and Pabd and relate them to the marker", true, "Correct. The event and the coherence between channels come before any physiological label."],
        ["Label the peak as a detrusor contraction", false, "The isolated shape is not enough, especially when a recorded abdominal event exists."],
        ["Jump straight to the clinical diagnosis", false, "Quality, channels, event, and integration with the clinical question are still missing."]
      ]
    },
    {
      tag: "Temporal sequence",
      title: "A pressure changes without an annotation",
      prompt: "What information must you reconstruct before interpreting it?",
      evidence: ["Pressure change", "No annotated event", "Uncertain timing"],
      answers: [
        ["Phase, quality, channels, and the immediately preceding context", true, "Correct. A tracing is a temporal story; an isolated change is not interpreted on its own."],
        ["Only the maximum height of the peak", false, "Amplitude without phase, channels, and context offers an incomplete reading."],
        ["The most frequent diagnosis", false, "Clinical frequency does not replace the orderly reading of the specific recording."]
      ]
    },
    {
      tag: "Pressure and flow",
      title: "Flow begins after permission to void",
      prompt: "Which combination allows voiding to be read as a functional phenomenon?",
      evidence: ["Permission to void", "Pressure change", "Flow appears"],
      answers: [
        ["Pressures and flow read together during the phase", true, "Correct. The relationship between contraction, outlet, and flow is more informative than each channel in isolation."],
        ["Only the maximum flow rate", false, "Flow in isolation does not explain what pressure or mechanism accompanied it."],
        ["Only Pves, because it contains all the information", false, "Pves includes distinct components and must be read with Pabd, Pdet, flow, and events."]
      ]
    }
  ],
  pressurePhysics: [
    {
      tag: "Pressure",
      title: "The catheter is surrounded by fluid",
      prompt: "What does the system measure directly?",
      evidence: ["Catheter tip in the bladder", "Fluid in contact", "Pressure signal"],
      answers: [
        ["The fluid pressure at the catheter tip", true, "Correct. Muscle force is inferred from its consequences; it is not measured directly with this catheter."],
        ["Detrusor force, directly", false, "The catheter is not a muscle dynamometer; it responds to pressure within the fluid."],
        ["The anatomical opening of the urethra", false, "Opening requires other signals or imaging; it is not directly contained in a pressure."]
      ]
    },
    {
      tag: "Atmospheric zero",
      title: "The transducer is open to atmosphere",
      prompt: "What does assigning 0 cmH2O mean at this moment?",
      evidence: ["Open to atmosphere", "Closed to the patient", "Zero command"],
      answers: [
        ["Using atmospheric pressure as the reference", true, "Correct. Atmospheric pressure still exists; the equipment expresses differences relative to it."],
        ["Physically removing all pressure from the system", false, "The procedure changes the electronic reference; it does not remove physical pressure."],
        ["Automatically correcting any height error", false, "Zero and reference height solve different problems."]
      ]
    },
    {
      tag: "Reference height",
      title: "The transducer sits below the reference",
      prompt: "What physical effect should be expected first?",
      evidence: ["Fluid-filled system", "External transducer", "Taller vertical column"],
      answers: [
        ["An artificially higher reading due to hydrostatic pressure", true, "Correct. The height of the column adds pressure even though the patient has not changed."],
        ["A mandatory detrusor contraction", false, "The error arises in the physical reference of the system, not necessarily in the patient."],
        ["Disappearance of Pabd", false, "Height can shift the baseline; it does not by definition erase the channel."]
      ]
    },
    {
      tag: "Pressure transmission",
      title: "The cough reaches Pabd smaller and slower",
      prompt: "What is the priority technical explanation?",
      evidence: ["Brief cough", "Pves responds quickly", "Damped Pabd"],
      answers: [
        ["Air, kinking, or another problem in the abdominal line", true, "Correct. Unequal dynamic transmission can create a false difference in Pdet."],
        ["Confirmed detrusor overactivity", false, "The technical discrepancy revealed by the cough must be corrected first."],
        ["A normal property of Pdet", false, "Pdet inherits the differences between Pves and Pabd; it does not validate its inputs."]
      ]
    }
  ],
  instrument: [
    {
      tag: "Synthetic calculation",
      title: "Pves and Pabd rise almost together",
      prompt: "If Pves = 42 and Pabd = 40, what is the derived Pdet?",
      evidence: ["Pves: 42", "Pabd: 40", "Pdet = Pves - Pabd"],
      answers: [
        ["2 pressure units", true, "Correct. 42 - 40 = 2. These are synthetic values for understanding the relationship, not clinical thresholds."],
        ["40 pressure units", false, "That is the Pabd value, not the result of the subtraction."],
        ["82 pressure units", false, "Pdet is derived by subtraction, not by adding both channels."]
      ]
    },
    {
      tag: "Synthetic calculation",
      title: "Pves rises more than Pabd",
      prompt: "If Pves = 35 and Pabd = 10, what is the derived Pdet?",
      evidence: ["Pves: 35", "Pabd: 10", "Pdet = Pves - Pabd"],
      answers: [
        ["25 pressure units", true, "Correct. 35 - 10 = 25. After the calculation, quality, phase, and event still need to be evaluated."],
        ["45 pressure units", false, "That adds the signals; Pdet is obtained by subtracting Pabd from Pves."],
        ["10 pressure units", false, "That value corresponds to Pabd, not to the derived pressure."]
      ]
    },
    {
      tag: "Derived signal",
      title: "Pabd stays flat during a cough",
      prompt: "What happens to confidence in Pdet, even though the equipment can calculate it?",
      evidence: ["Cough recorded", "Pves responds", "Pabd does not respond"],
      answers: [
        ["The number can be calculated, but its physiological interpretation is not reliable", true, "Correct. An exact subtraction does not correct an input signal that transmits poorly."],
        ["Pdet automatically becomes diagnostic", false, "The calculation does not turn a doubtful measurement into clinical evidence."],
        ["Pabd is no longer necessary", false, "Without a reliable abdominal estimate you cannot adequately separate the components of Pves."]
      ]
    }
  ],
  artifacts: [
    {
      tag: "Pressure transmission check",
      title: "The cough appears only in Pves",
      prompt: "Which check takes priority?",
      evidence: ["Event: cough", "Pves: peak", "Pabd: no response"],
      answers: [
        ["Check the position, pressure transmission, and function of the Pabd channel", true, "Correct. The technical discrepancy is explained first; physiology is interpreted afterward."],
        ["Diagnose a detrusor contraction", false, "A cough with a poor abdominal response requires a technical check before that inference."],
        ["Delete the event from the recording", false, "The cough marker is precisely the reference that reveals the inconsistency."]
      ]
    },
    {
      tag: "Coherence between channels",
      title: "Pabd rises on its own and Pdet becomes negative",
      prompt: "What is the most prudent interpretive approach?",
      evidence: ["Stable Pves", "Pabd increases", "Pdet decreases"],
      answers: [
        ["Check for a localized event or a transmission problem in Pabd", true, "Correct. The discrepancy points first to reviewing what happened in the abdominal channel."],
        ["Conclude a true negative bladder pressure", false, "Pdet is a subtraction. A localized change in Pabd can create that derived drop."],
        ["Use only Pdet, because it already corrects the other channels", false, "Pdet inherits any error in Pves or Pabd; it does not correct them automatically."]
      ]
    },
    {
      tag: "Baseline",
      title: "Pves changes abruptly without a clinical event",
      prompt: "What must be checked before attributing the change to the patient?",
      evidence: ["Baseline jump", "No cough or movement annotated", "Abrupt change"],
      answers: [
        ["Catheter, zero, connection, and pressure transmission of the channel", true, "Correct. An abrupt jump without context requires checking the measurement system."],
        ["A rare disease", false, "A rare cause should not be the first explanation for a technically suspicious signal."],
        ["The final conclusion of the report", false, "There is not yet a sufficient basis for a physiological or clinical conclusion."]
      ]
    }
  ],
  storageDisorders: [
    {
      tag: "Symptom and finding",
      title: "Usual urgency without a contraction during the study",
      prompt: "Which conclusion keeps the clinical syndrome and the urodynamic finding separate?",
      evidence: ["Urgency in daily life", "Stable Pdet during this filling", "Symptom not reproduced"],
      answers: [
        ["No detrusor overactivity was observed; the study does not rule out overactive bladder", true, "Correct. What was not reproduced is reported without invalidating a clinically defined syndrome."],
        ["Overactive bladder is ruled out", false, "The absence of contractions during an artificial test does not rule out the clinical syndrome."],
        ["Urgency demonstrates detrusor overactivity", false, "The symptom alone does not demonstrate a Pdet contraction during filling."]
      ]
    },
    {
      tag: "Bladder sensation",
      title: "Early strong desire to void with stable Pdet",
      prompt: "Which dimension of storage is altered first?",
      evidence: ["Early sensation", "Capacity reduced by desire to void", "No abnormal rise in Pdet"],
      answers: [
        ["Sensation; the pattern points to increased bladder sensation", true, "Correct. Perception appears early without a demonstrated detrusor contraction."],
        ["Stability; there is detrusor overactivity", false, "Without a rise in Pdet, a detrusor contraction has not been demonstrated."],
        ["Outlet competence; there is stress urinary incontinence", false, "No leakage or associated abdominal maneuver has been described."]
      ]
    },
    {
      tag: "Pressure-volume",
      title: "Baseline Pdet rises progressively with volume",
      prompt: "Which reading distinguishes this pattern from an isolated detrusor peak?",
      evidence: ["Sustained rise", "Relationship with volume", "No isolated phasic contraction"],
      answers: [
        ["Pattern compatible with reduced compliance, if the channels and filling rate are reliable", true, "Correct. Interpretation depends on a progressive pressure-volume relationship and on technically valid signals."],
        ["Detrusor overactivity confirmed by any rise in Pdet", false, "A phasic contraction and a progressive baseline rise do not represent the same phenomenon."],
        ["Low bladder capacity as a definitive diagnosis", false, "Capacity is an outcome; what limited filling must be explained first."]
      ]
    },
    {
      tag: "Leakage mechanism",
      title: "Leakage observed during a cough",
      prompt: "Which sequence supports urodynamic stress incontinence?",
      evidence: ["Pabd and Pves increase", "Pdet shows no contraction", "Temporally associated leakage"],
      answers: [
        ["Abdominal pressure rise with leakage and without a detrusor contraction", true, "Correct. The relationship between maneuver, pressures, and leakage defines the finding during the study."],
        ["Any signal in the flow channel after coughing", false, "Urine loss must be observed or confirmed and coherently related to the maneuver."],
        ["An involuntary rise in Pdet that precedes the leakage", false, "That sequence would point to leakage associated with detrusor activity, not to stress."]
      ]
    },
    {
      tag: "Capacity",
      title: "Filling ends at low volume",
      prompt: "What question must be answered before turning capacity into a label?",
      evidence: ["Reduced final volume", "End of filling", "Mechanism not yet defined"],
      answers: [
        ["Why it ended: urgency, pain, pressure, leakage, technique, or operator decision", true, "Correct. Capacity indicates where filling ended; it does not by itself explain the cause."],
        ["Which diagnosis automatically corresponds to that volume", false, "There is no single interpretation without knowing why filling ended and how representative it was."],
        ["Which leak point pressure best grades severity", false, "Leak point pressure depends on technique and does not by itself explain a reduced capacity."]
      ]
    }
  ],
  voidingDisorders: [
    {
      tag: "Pressure-flow relationship",
      title: "High Pdet and low flow",
      prompt: "Which initial conclusion best keeps the claim proportional to the evidence?",
      evidence: ["Representative void", "Sustained Pdet", "Reduced flow"],
      answers: [
        ["Pattern suggestive of increased outlet resistance", true, "Correct. The relationship points to resistance; locating and explaining its cause requires more information."],
        ["Anatomical obstruction already located", false, "The pressure-flow study does not always identify the anatomical site on its own."],
        ["Isolated detrusor underactivity demonstrated", false, "A sustained, high pressure does not support an isolated failure of force as the first reading."]
      ]
    },
    {
      tag: "Low pressure is not failure",
      title: "Woman with low Pdet, good flow, and complete emptying",
      prompt: "What is the most prudent functional reading?",
      evidence: ["Adequate flow", "Low Pdet", "Non-significant post-void residual"],
      answers: [
        ["It may be efficient voiding against a low-resistance outlet", true, "Correct. Physiology requires enough pressure for the existing resistance, not a high pressure by definition."],
        ["Detrusor underactivity, necessarily", false, "Low pressure alone is not pathological if flow and efficiency are adequate."],
        ["Female bladder outlet obstruction confirmed", false, "Adequate flow and complete emptying do not support that automatic conclusion."]
      ]
    },
    {
      tag: "Representativeness",
      title: "Does not void with catheters, but does after they are removed",
      prompt: "What should the learner report?",
      evidence: ["No flow during the instrumented study", "No contraction recorded", "Usual void afterward"],
      answers: [
        ["The instrumented void was not representative; an acontractile detrusor was not demonstrated", true, "Correct. The contradiction requires considering inhibition and stating the limit of the study."],
        ["Acontractile detrusor confirmed by the absence of Pdet", false, "A single failed, non-representative void does not demonstrate permanent physiological inability."],
        ["Bladder outlet obstruction confirmed by the absence of flow", false, "Without an interpretable pressure-flow relationship, the absence of flow does not distinguish the mechanism."]
      ]
    }
  ],
  coordinationDisorders: [
    {
      tag: "Terminology",
      title: "Intermittent flow and pelvic floor activity, without neurological disease",
      prompt: "If variable outlet relaxation is confirmed, which wording is appropriate?",
      evidence: ["Sustained Pdet", "Intermittent flow", "No neurological abnormality demonstrated"],
      answers: [
        ["Compatible with dysfunctional voiding; first describe the inadequate relaxation", true, "Correct. The pattern must be described, and the context does not allow it to be called dyssynergia."],
        ["Detrusor-sphincter dyssynergia confirmed", false, "Dyssynergia requires a relevant neurological abnormality."],
        ["Urethral stricture demonstrated", false, "The pattern alone does not localize an anatomical resistance."]
      ]
    },
    {
      tag: "Neurological context",
      title: "Active detrusor contraction and outlet in a suprasacral lesion",
      prompt: "Which reading best integrates signal and context?",
      evidence: ["Relevant neurological lesion", "Active Pdet", "Simultaneous pelvic floor activity + limited flow"],
      answers: [
        ["Findings compatible with detrusor-sphincter dyssynergia", true, "Correct. The conclusion integrates simultaneity and neurological context; it does not depend only on the shape of the flow curve."],
        ["Dysfunctional voiding by definition", false, "That term is used when there is no demonstrated neurological disease."],
        ["Isolated EMG confirms urethral closure", false, "EMG provides electrical activity, not a direct measurement of closure."]
      ]
    },
    {
      tag: "Timing",
      title: "Pdet starts shortly before flow reaches the flowmeter",
      prompt: "What precaution avoids overdiagnosing delayed opening?",
      evidence: ["Brief interval", "Technically adequate channels", "No additional evidence of closure"],
      answers: [
        ["Consider the physiological and system delay before attributing outlet closure", true, "Correct. A brief interval between pressure and flow is part of the opening and transit sequence."],
        ["Call it dyssynergia because of the temporal order", false, "The sequence alone does not demonstrate sphincter activation or provide neurological context."],
        ["Ignore the temporal relationship entirely", false, "Timing does matter, but it must be interpreted with magnitude, signals, and context."]
      ]
    },
    {
      tag: "Mimic",
      title: "Each flow pulse coincides with Pabd; Pdet is not sustained",
      prompt: "What is the most defensible initial description?",
      evidence: ["Repeated abdominal straining", "Pves and Pabd rise together", "EMG varies with movement"],
      answers: [
        ["Voiding with abdominal participation that can mimic poor coordination", true, "Correct. First identify what generates the flow; then evaluate the outlet."],
        ["Dyssynergia demonstrated by intermittent flow and EMG", false, "Pabd and movement offer an alternative explanation that must be resolved."],
        ["Localized anatomical obstruction", false, "There is not enough information to localize an anatomical cause."]
      ]
    }
  ],
  neuroUrology: [
    {
      tag: "Hypothesis",
      title: "Suprapontine lesion with urgency and contractions during filling",
      prompt: "What role does lesion location play in the conclusion?",
      evidence: ["Known brain lesion", "Pdet rises during filling", "Voiding not yet evaluated"],
      answers: [
        ["It makes loss of inhibition plausible, but the tracing demonstrates the functional phenomenon", true, "Correct. Anatomy guides; urodynamics specifies."],
        ["It determines the entire storage and voiding pattern", false, "The individual pattern may differ and may coexist with urological disease."],
        ["It confirms dyssynergia without studying the outlet", false, "Coordination must be evaluated during voiding."]
      ]
    },
    {
      tag: "Safety",
      title: "Patient with a T4 lesion remains continent at rising pressure",
      prompt: "What is the interpretive priority?",
      evidence: ["No leakage", "Storage Pdet rises", "Suprasacral spinal cord lesion"],
      answers: [
        ["Evaluate high-pressure storage and risk to the upper urinary tract", true, "Correct. Continence does not neutralize unfavorable pressure."],
        ["Consider the reservoir safe because it stays dry", false, "A resistant outlet can hide dangerous storage."],
        ["Evaluate only the post-void residual", false, "The risk can arise during filling, before voiding."]
      ]
    },
    {
      tag: "Time course",
      title: "Painless retention a few days after a spinal cord injury",
      prompt: "What error must be avoided?",
      evidence: ["Acute injury", "No contraction", "Early phase"],
      answers: [
        ["Presenting the pattern as a definitive acontractile detrusor", false, "During spinal shock, function can change as reflexes return."],
        ["Describe the stage and plan reassessment", true, "Correct. Time since injury is part of the interpretation."],
        ["Assuming dyssynergia from the level of the lesion", false, "Dyssynergia must be demonstrated when there is a contraction and an evaluable void."]
      ]
    },
    {
      tag: "Sensation",
      title: "The patient reports no desire to void but notices spasticity with filling",
      prompt: "How should this information be recorded?",
      evidence: ["No conventional desire to void", "Reproducible spasticity", "Coincides with filling"],
      answers: [
        ["As complete absence of afferent input", false, "There is a reproducible signal associated with filling, even if it is not a typical desire to void."],
        ["As an artifact without value", false, "In neuro-urology these manifestations may be the usual way of recognizing bladder fullness."],
        ["As nonspecific bladder sensation", true, "Correct. The manifestation that the patient recognizes as filling should be described."]
      ]
    },
    {
      tag: "Dysreflexia",
      title: "Systolic pressure rises 24 mmHg during filling",
      prompt: "What conceptual approach applies in a T6 lesion?",
      evidence: ["T6 lesion", "Systolic rise >20 mmHg", "Bladder stimulus ongoing"],
      answers: [
        ["Prioritize recognition and management of possible autonomic dysreflexia", true, "Correct. Cardiovascular safety comes before completing the recording."],
        ["Wait for a severe headache before acting", false, "The response can be dangerous and does not require all the classic symptoms."],
        ["Ignore blood pressure because it is not a urodynamic channel", false, "In at-risk patients, monitoring blood pressure and heart rate is part of the procedure."]
      ]
    }
  ]
};

const challengeAnswerOffsets = {
  thinking: [1, 2, 0, 2, 1],
  physiology: [2, 1, 2],
  tracing: [1, 2, 1],
  pressurePhysics: [1, 2, 1, 2],
  instrument: [2, 1, 0],
  artifacts: [1, 2, 1],
  storageDisorders: [2, 1, 2, 1, 2],
  voidingDisorders: [2, 1, 2],
  coordinationDisorders: [1, 2, 1, 2],
  neuroUrology: [2, 1, 0, 1, 2]
};

  window.UroDynamicChallengeDataEN = Object.freeze({ chapterChallenges, challengeAnswerOffsets });
})();

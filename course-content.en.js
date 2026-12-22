(function registerUrodynamicCourseContentEN() {
const chapters = {
  thinking: {
    block: "Block I · Foundations before interpreting curves",
    number: "Chapter 1",
    title: "The question before the tracing",
    mentalModelTitle: "A clinical question before a curve",
    mentalModelText:
      "Urodynamics is useful when it seeks to answer a specific functional question. Before learning phases, pressures, or artifacts, you need to know what problem you are trying to understand and what would change with the answer.",
    notThis: "A test ordered to see what turns up",
    isThis: "A functional assessment guided by a clinical question",
    labId: "clinicalReasoning",
    labDescription:
      "Turn a clinical narrative into a verifiable question and a prudent answer. Phases, signals, and technical checks will be taught in the following chapters.",
    screens: [
      {
        title: "The story begins before the test",
        text:
          "The symptom, or set of symptoms, does not occur in isolation: it is embedded in the patient's history, previous experiences, daily life, and environment. Urodynamics observes function under controlled conditions, but it cannot fully recreate the context in which those symptoms appear.",
        key: "The first step is to understand what affects the patient; then, to ask whether urodynamics can provide useful information.",
        prompt: "What symptom or set of symptoms prompted this assessment?"
      },
      {
        title: "A good urodynamic study starts with a question",
        text:
          "It is not ordered to look for any abnormality. The question should state which phenomenon we are trying to reproduce, clarify, or rule out, and why that answer would be clinically useful.",
        key: "The question must exist before the study begins.",
        prompt: "What clinical uncertainty should the test help resolve?"
      },
      {
        title: "From symptom to a verifiable question",
        text:
          "“I leak when I cough” can become: “Is leakage on coughing reproduced during the study, and under what conditions?” The wording preserves the patient's account without yet presuming the mechanism or the diagnosis.",
        key: "A verifiable question does not contain its answer in advance.",
        prompt: "How would you phrase the question without taking the mechanism as known?"
      },
      {
        title: "The answer must have a consequence",
        text:
          "A useful question clarifies which decision, explanation, or course of action could change with the result. If we do not know why we need the information, even a technically correct recording may be of little clinical use.",
        key: "The value of the test depends on the decision it seeks to inform.",
        prompt: "What would change if the answer were positive, negative, or uncertain?"
      },
      {
        title: "Controlled does not mean completely natural",
        text:
          "Catheters, artificial filling, instructions, position, the presence of staff, and anxiety can modify sensation, continence, or voiding. The test approximates an everyday function, but it does not reproduce it perfectly.",
        key: "Urodynamics observes a function under test conditions.",
        prompt: "Which test condition may have modified what was observed?"
      },
      {
        title: "Representativeness is also a result",
        text:
          "The fact that the patient filled or voided during the study does not guarantee that they reproduced their usual experience. What is observed must be compared with what the patient recognizes as happening in daily life.",
        key: "Recording an episode does not guarantee that the episode is representative.",
        prompt: "Did the patient recognize this experience as usual?"
      },
      {
        title: "Reporting, observing, measuring, and interpreting are not the same",
        text:
          "The patient reports a symptom; an event may be observed during the test; the instrument records measurements; and the clinician integrates those data. Jumping straight from the account or a curve to a diagnosis produces conclusions stronger than the evidence.",
        key: "Each level provides different information and requires a proportionate interpretation.",
        prompt: "Was this reported, observed, measured, or interpreted?"
      },
      {
        title: "The equipment does not know the clinical question",
        text:
          "The machine does not know the patient's experience, the relevance of an episode, embarrassment, inhibition, or the effect an answer will have on a decision. It records data; it does not understand the clinical problem by itself.",
        key: "The instrument records; the clinician asks, contextualizes, and interprets.",
        prompt: "What essential information is not contained in the curve?"
      },
      {
        title: "The question guides the study conditions",
        text:
          "If the problem occurs on coughing, on standing up, with urgency, or during voiding, the study should try to observe that situation safely and in a documented way. A vague question produces a test that is hard to interpret.",
        key: "The conditions must address the problem that prompted the study.",
        prompt: "What everyday situation do we need to try to reproduce?"
      },
      {
        title: "Context is part of the answer",
        text:
          "Position, volume, maneuver, sensations, and recognition of the episode help in understanding what happened. Technical details will be learned later; what matters here is recognizing that no data point is separate from the conditions under which it was obtained.",
        key: "An answer without conditions can seem more general than it really is.",
        prompt: "Under what conditions was this answer obtained?"
      },
      {
        title: "A positive answer still needs limits",
        text:
          "Reproducing the symptom helps answer the question, but it does not automatically explain its full frequency, severity, anatomical cause, or treatment. The observation must stay within the scope of the condition tested.",
        key: "Observing a phenomenon does not justify explaining the whole problem.",
        prompt: "What did the episode answer, and what does it not allow you to state?"
      },
      {
        title: "A negative answer also has limited scope",
        text:
          "The absence of the phenomenon can be relevant, but the conclusion must refer to the study conditions. On its own, it neither refutes the history nor proves a different explanation.",
        key: "A negative answer sets boundaries; it does not erase the clinical problem.",
        prompt: "What can be stated with confidence when the phenomenon did not appear?"
      },
      {
        title: "The question may also lead to not ordering the test",
        text:
          "Not every symptom needs urodynamics. If the clinical assessment already answers what is needed, or if the result will not change a decision, adding a functional study may not provide enough value.",
        key: "Formulating the question includes deciding whether urodynamics is the right tool.",
        prompt: "What uncertainty justifies performing this functional study?"
      },
      {
        title: "An uncertain answer must also be acknowledged",
        text:
          "Sometimes the study does not provide a sufficient answer: the episode was not representative, the conditions were not adequate, or the information does not allow a choice between alternatives. Declaring that uncertainty is more useful than forcing a conclusion.",
        key: "Uncertain does not mean useless; it means the evidence has a limit.",
        prompt: "What prevents a confident answer, and what question remains open?"
      },
      {
        title: "It is not a crystal ball",
        text:
          "Urodynamics complements the history, physical examination, bladder diary, uroflowmetry, post-void residual, imaging, endoscopy, and neurological assessment. It provides a functional piece, not the whole clinical explanation.",
        key: "Urodynamics does not replace clinical assessment; it can make it functionally more precise.",
        prompt: "What external information do you need to interpret this finding?"
      },
      {
        title: "Five questions before looking at a curve",
        text:
          "What does the patient report? What do we want to clarify? Why can urodynamics help? What situation should we try to reproduce? What decision could change with the answer? These questions prepare the study before signals are interpreted.",
        key: "A curve is useful only when we know which question it must answer.",
        prompt: "Can you formulate these five answers before continuing?"
      },
      {
        title: "The routine is a map, not a prerequisite",
        text:
          "Throughout the course you will learn to work through eight steps: question, phase, quality, signal, event, inference, limit, and answer. In this chapter it is enough to understand the beginning and the end: what we want to know and what we can honestly answer.",
        key: "The full route will be learned progressively, not all at once.",
        prompt: "What is the initial question, and what should a useful answer contain?"
      },
      {
        title: "The useful conclusion",
        text:
          "A good conclusion answers the original question, states whether the phenomenon was reproduced, incorporates the relevant conditions, and acknowledges what the test could not resolve. The following chapters will teach how to support it with reliable phases and signals.",
        key: "Technology records signals. Clinical judgment decides what they mean.",
        prompt: "What was answered, and what remains open?"
      }
    ]
  },
  physiology: {
    block: "Block I · Foundations before interpreting curves",
    number: "Chapter 2",
    title: "Normal physiology of the lower urinary tract",
    mentalModelTitle: "One system, two programs",
    mentalModelText:
      "Normal function depends on the bladder, outlet, pelvic floor, sensation, and neurological control alternating between storage and voiding at the appropriate time.",
    notThis: "An isolated bladder that fills and contracts",
    isThis: "A system that adopts two reciprocal behaviors",
    labId: "accommodation",
    labDescription:
      "Explore the two functional programs and the bladder's ability to receive volume at low pressure and then switch to coordinated voiding.",
    screens: [
      {
        title: "Physiology comes before the test",
        text:
          "Before turning to curves, physics, or mathematics, you need to understand function. Storing and voiding require structural integrity and coordination among the bladder, urethra, sphincters, pelvic floor, sensory pathways, autonomic and somatic control, and higher centers. However ordinary the act of voiding may seem, its organization is complex.",
        key: "Interpretation begins with understanding how the lower urinary tract normally works.",
        prompt: "Which structures must coordinate to store and void?"
      },
      {
        title: "One system, two programs",
        text:
          "During storage, the detrusor remains relaxed and the outlet maintains continence. During voiding, outlet resistance decreases and the detrusor generates the necessary contraction.",
        key: "The same structures perform different functions depending on the active program.",
        prompt: "Is the system storing or voiding?",
        visualDemoId: "programSwitch"
      },
      {
        title: "Timing changes the meaning",
        text:
          "A contracted sphincter is appropriate during storage and may be inappropriate during voiding. A detrusor contraction is necessary when voiding, but not involuntarily during filling.",
        key: "Function depends on what each structure does and when it does it.",
        prompt: "Is this behavior appropriate for the current phase?"
      },
      {
        title: "Storing is much more than holding urine",
        text:
          "During storage, the bladder increases its volume with minimal change in pressure; it remains relaxed, the outlet maintains continence, and sensation progresses without forcing an immediate void. The system allows the person to recognize the desire to void and consciously postpone voiding until an appropriate time.",
        key: "The goal is to store a useful volume, at low pressure, with continence, progressive sensation, and voluntary control.",
        prompt: "What must the system maintain while volume increases?"
      },
      {
        title: "Accommodation: gaining volume without paying in pressure",
        text:
          "The bladder wall has the property of distending and receiving urine without pressure rising in the same proportion. This ability allows the reservoir to gain volume while maintaining a low-pressure environment during filling.",
        key: "Accommodating means increasing volume with a small change in pressure.",
        prompt: "Can the bladder receive more volume while keeping pressure low?",
        visualDemoId: "accommodation"
      },
      {
        title: "The outlet must also store",
        text:
          "While the bladder receives volume, the bladder neck, urethra, sphincters, and pelvic floor maintain enough resistance to preserve continence. The outlet is not a passive conduit: it actively participates in the storage program.",
        key: "The bladder receives volume while the outlet maintains closure.",
        prompt: "Which structures sustain continence during storage?"
      },
      {
        title: "Sensation allows deciding, not just reacting",
        text:
          "As the bladder fills, afferent information is integrated as a progressive perception. The person recognizes the desire to void and can consciously defer voiding, an essential volitional ability for adapting voiding to the social context and the appropriate moment.",
        key: "Desire informs; voluntary control allows deciding when to void.",
        prompt: "How does a filling signal become a conscious decision?"
      },
      {
        title: "Sensation is not pressure",
        text:
          "Pressure is a physical variable; sensation is an experience built from afferent input, neurological integration, and context. They may be related during filling, but they are not equivalent. Sensation is learned by asking the patient, not by looking at a curve.",
        key: "Sensation belongs to the patient's experience; pressure belongs to physical measurement.",
        prompt: "Does this information come from the patient or from an instrument?"
      },
      {
        title: "Voluntary control integrates context",
        text:
          "Filling information reaches centers that assess safety, timing, and convenience. As long as voiding is not authorized, the storage program is maintained; when the context is appropriate, the transition to voiding can be initiated voluntarily.",
        key: "Normal voiding combines automatic reflexes with conscious control.",
        prompt: "What allows the active program to be maintained or changed voluntarily?"
      },
      {
        title: "Storage is active coordination",
        text:
          "During filling, the bladder accommodates, the detrusor remains relaxed, the outlet maintains resistance, afferents report volume, and the nervous system preserves the ability to postpone or initiate voiding.",
        key: "The apparent stillness of storage requires coordinated activity of the whole system.",
        prompt: "Which functions must be maintained simultaneously while the bladder fills?"
      },
      {
        title: "The transition requires a sequence",
        text:
          "The person recognizes the desire to void, decides to void, reduces outlet activity, and initiates the voiding program. Outlet relaxation and bladder contraction must be organized in the appropriate order and at the appropriate time.",
        key: "Voiding is not simply stopping storage: it is a coordinated change of program.",
        prompt: "What changes allow the transition from storage to voiding?",
        visualDemoId: "programSwitch"
      },
      {
        title: "The bladder must retain contractile capacity",
        text:
          "The same wall that distended during filling must then behave as a pump. The detrusor needs to initiate and sustain a contraction capable of generating the driving force needed for voiding.",
        key: "The normal bladder must be able to distend during storage and contract during voiding.",
        prompt: "What muscle property allows the reservoir to become a pump?"
      },
      {
        title: "The outlet must reduce its resistance",
        text:
          "For bladder force to produce flow, the bladder neck, urethra, sphincters, and pelvic floor must leave the closure program and offer a low-resistance pathway. Opening the outlet is a coordinated action, not a passive absence of activity.",
        key: "The pump drives; the outlet must allow passage.",
        prompt: "What must change in the bladder outlet for flow to begin?"
      },
      {
        title: "From contraction to flow",
        text:
          "Detrusor contraction generates a pressure gradient. When the outlet adequately reduces its resistance, that gradient moves urine and produces flow. The pressure needed depends on the resistance that must be overcome.",
        key: "Flow results from a driving force acting through an outlet that offers resistance.",
        prompt: "How are contraction, pressure gradient, resistance, and flow related?"
      },
      {
        title: "Voiding must be sustained and coordinated",
        text:
          "Bladder contraction and reduced outlet resistance must be maintained long enough to produce effective flow. Pump and conduit work as parts of a single system directed toward emptying.",
        key: "Coordination matters as much as the capacity of each structure on its own.",
        prompt: "Are the bladder and the outlet working at the same time in favor of emptying?"
      },
      {
        title: "Voiding means completing a functional goal",
        text:
          "Normal voiding produces flow, reduces bladder content, and ends when the contraction is no longer needed. The system then returns to the storage program and the outlet restores its resistance.",
        key: "The cycle is complete when the system returns to storage in a coordinated way.",
        prompt: "What changes allow a return to storage when voiding ends?"
      },
      {
        title: "Normal does not mean a single number",
        text:
          "Volumes, times, sensations, pressures, and flow pattern can vary with age, sex, position, privacy, habits, hydration, medications, and outlet characteristics. Normal physiology describes relationships and goals, not a single mandatory number.",
        key: "Normal preserves the functional goal within expected variability.",
        prompt: "Does the variation preserve safe, coordinated, and useful storage and voiding?"
      },
      {
        title: "From physiology to signal",
        text:
          "Once the goals and coordination of each phase are understood, curves can be read as an indirect representation of that function. The next chapter will show how to locate storage, transition, and voiding in time before interpreting each signal.",
        key: "First you understand the function; then you learn how the tracing tries to represent it.",
        prompt: "What physiological phenomenon will each part of the next tracing try to represent?"
      }
    ]
  },
  tracing: {
    block: "Block I · Foundations before interpreting curves",
    number: "Chapter 3",
    title: "From the micturition cycle to the urodynamic tracing",
    mentalModelTitle: "Reconstructing a physiological story",
    mentalModelText:
      "Physiology happens in the patient, and the equipment records a partial representation. Interpreting means following the signals over time and trying to reconstruct what produced them.",
    notThis: "Recognizing a picture and assigning it a diagnosis",
    isThis: "Combining temporal sequence and multichannel comparison",
    labId: "curveTimeline",
    labDescription:
      "Follow the cycle from left to right and compare the channels vertically to relate phase, event, sequence, and meaning.",
    screens: [
      {
        title: "Physiology happens; the equipment records",
        text:
          "The equipment does not directly see the detrusor, the sphincter, or the nervous system. It records pressures, volume, flow, events, reported sensations, and, when used, electrical activity.",
        key: "The tracing is a partial representation of physiology over time.",
        prompt: "What phenomenon are you trying to reconstruct from these signals?",
        visualDemoId: "curveTimeline"
      },
      {
        title: "The tracing is a story",
        text:
          "Each change depends on when it occurred, the phase, what the patient was doing, which channels changed, which changed first, and whether there was sensation, flow, or leakage.",
        key: "An isolated point loses the sequence that gives it meaning.",
        prompt: "What happened immediately before and after?"
      },
      {
        title: "Horizontal reading and vertical reading",
        text:
          "Horizontally, we follow filling, sensation, maneuver, permission to void, flow, and end. Vertically, we ask what happened simultaneously in vesical pressure, abdominal pressure, detrusor pressure, flow, electrical activity, and events.",
        key: "First locate the moment; then compare the signals.",
        prompt: "What does the sequence show, and what do the channels show at that instant?"
      },
      {
        title: "Two phases and a transition",
        text:
          "Cystometry observes the pressure-volume relationship, sensation, and continence during filling. The pressure-flow study begins with permission to void and analyzes how voiding is generated.",
        key: "Desire to void, permission to void, contraction, and onset of flow are not necessarily the same moment.",
        prompt: "Are we storing, in transition, or voiding?"
      },
      {
        title: "Each channel has an origin",
        text:
          "Vesical pressure (Pves) is recorded inside the bladder and includes the organ's own pressure plus the pressure transmitted from the abdomen. Abdominal pressure (Pabd), usually estimated from the rectum or vagina, serves as an external reference. Detrusor pressure (Pdet) is calculated by subtracting Pabd from Pves.",
        key: "Pves and Pabd are measured; Pdet is derived from both and depends on their quality.",
        prompt: "Which signal was measured, which was derived, and what context is missing?"
      },
      {
        title: "Representing normal storage",
        text:
          "During filling, volume increases and Pdet should remain relatively low, without an involuntary rise or an inappropriate slope. Small oscillations do not make the curve pathological.",
        key: "Stability does not mean a perfectly flat line.",
        prompt: "Does the change belong to the detrusor, the abdomen, movement, or technique?"
      },
      {
        title: "The cough teaches multichannel reading",
        text:
          "A well-transmitted cough raises Pves and Pabd by a similar magnitude and leaves Pdet relatively stable. It can also provoke leakage, and it serves as a quality check.",
        key: "Before interpreting meaning, check that the signals are reliable.",
        prompt: "Did Pves and Pabd record the same abdominal event?",
        visualDemoId: "pressureEquation"
      },
      {
        title: "A possible detrusor phenomenon",
        text:
          "If Pves rises and Pabd does not follow, Pdet rises. Before calling it a contraction, verify transmission, catheters, phase, provocation, symptoms, and leakage.",
        key: "First demonstrate a real rise in Pdet; then interpret what it represents.",
        prompt: "Do quality and context support a bladder origin?"
      },
      {
        title: "Pabd can fabricate a false Pdet",
        text:
          "A rectal contraction can raise Pabd without changing Pves and produce an artificial fall in Pdet. A derived signal can look physiological even though the event originates outside the bladder.",
        key: "Any isolated change in one input modifies the subtraction.",
        prompt: "Did the Pdet change originate in Pves or in Pabd?"
      },
      {
        title: "Sensations must be recorded",
        text:
          "First sensation, desire to void, urgency, and pain do not appear automatically on the curves. They are reported experiences that the operator must annotate and relate to volume and pressure.",
        key: "Urgency is not detrusor overactivity; one is a symptom and the other is a finding.",
        prompt: "What did the patient feel, and what happened simultaneously in Pdet?"
      },
      {
        title: "Leakage needs context",
        text:
          "Urine loss associated with an abdominal rise and stable Pdet does not represent the same mechanism as leakage during a real rise in Pdet. Synchronizing the event is essential.",
        key: "Leakage is not just yes or no: it must be placed within the sequence.",
        prompt: "What pressure and what event preceded the urine loss?"
      },
      {
        title: "There is an interval between permission and flow",
        text:
          "Between authorizing the void, relaxing the outlet, initiating the contraction, opening the urethra, and recording urine at the flowmeter, there may be a physiological and technical delay.",
        key: "Not all pressure preceding flow demonstrates obstruction or poor relaxation.",
        prompt: "Does the lag exceed what is expected, and is it corroborated?"
      },
      {
        title: "Pressure and flow are read together",
        text:
          "A low pressure may be sufficient when resistance is low, and a high pressure may reflect the resistance encountered. Flow alone does not identify what drove it either.",
        key: "The pressure-flow study exists to analyze a relationship, not two independent numbers.",
        prompt: "What pressure, resistance, and abdominal contribution accompany the flow?"
      },
      {
        title: "Ask what changed first",
        text:
          "Pabd first points to a cough, Valsalva, movement, or straining. Pves without Pabd may point to the bladder. Flow following Pabd suggests abdominal straining; a jump after a channel flattens requires a check of technique.",
        key: "The temporal sequence helps separate cause and consequence.",
        prompt: "Which signal changed first?"
      },
      {
        title: "The same shape can have several meanings",
        text:
          "High Pves, high Pdet, low flow, or a flat signal have different physiological and technical explanations. Recognizing the shape is only the beginning.",
        key: "Meaning arises from phase, channels, events, quality, and context.",
        prompt: "What alternatives explain this shape, and what evidence separates them?"
      },
      {
        title: "Eight steps to read any tracing",
        text:
          "Return to the question, identify the phase, confirm quality, describe the signal, relate it to the event, formulate an inference, state the limit, and answer the initial question.",
        key: "A prudent conclusion does not weaken the report: it makes it more accurate.",
        prompt: "Which step is missing before naming the finding?",
        visualDemoId: "curveTimeline"
      },
      {
        title: "Four examples that force you to relate",
        text:
          "Urgency with stable Pdet, a cough with concordant pressures, a vesical rise without Pabd, and flow driven by pulses of abdominal straining may seem simple, but they require different conclusions.",
        key: "Symptom, signal, and mechanism are not interchangeable.",
        prompt: "What does each example demonstrate, and what remains open?"
      },
      {
        title: "Reconstruct before interpreting",
        text:
          "Reading begins with phase, event, quality, the relationship between channels, sequence, and the patient's experience. Only then is a proportionate inference formulated.",
        key: "The tracing is not a picture to recognize; it is a physiological story to reconstruct.",
        prompt: "What story do the signals best explain, and what is its limit?"
      }
    ]
  },
  pressurePhysics: {
    block: "Block I · Foundations before interpreting curves",
    number: "Chapter 4",
    title: "Physical principles of pressure measurement",
    mentalModelTitle: "A pressure converted into a signal",
    mentalModelText:
      "In an external fluid-filled system, pressure is transmitted from the patient through a continuous column to a transducer. Zero, height, and transmission fidelity determine whether the curve represents the patient or the measurement system.",
    notThis: "A catheter that directly observes muscles or contractions",
    isThis: "A physical system that converts fluid pressure into an electrical signal",
    labId: "waterColumn",
    labDescription:
      "Manipulate a water column, change the zero and the transducer height, and compare continuous transmission with a line that contains air or is kinked.",
    screens: [
      {
        title: "How can equipment measure a pressure?",
        text:
          "The screen does not see the bladder, detrusor, sphincter, or urethra. It receives a signal produced by a transducer and displays it as pressure over time.",
        key: "Technology records pressure; the physiological mechanism is interpreted afterward.",
        prompt: "Which part of this statement is measurement, and which part would be inference?",
        visualDemoId: "waterColumn"
      },
      {
        title: "Pressure is force distributed over an area",
        text:
          "In physical terms, pressure is force per unit area. The catheter tip responds to the pressure of the surrounding fluid; it does not directly measure the force of the detrusor muscle.",
        key: "The catheter detects pressure in the fluid, not muscle force directly.",
        prompt: "What different phenomena could produce the same intravesical pressure?"
      },
      {
        title: "A fluid column transmits pressure",
        text:
          "In external fluid-filled systems, the bladder, catheter, tubing, and transducer must form a continuous hydraulic connection. Pressure changes propagate through that column, although dynamic fidelity depends on the line and its connections.",
        key: "Continuity allows transmission; continuity alone does not guarantee a perfect signal.",
        prompt: "Where could fidelity be lost between the patient and the transducer?",
        visualDemoId: "waterColumn"
      },
      {
        title: "The solution acts as a hydraulic connection",
        text:
          "In an external fluid-filled system, the solution in the line hydraulically connects the patient to the transducer. Air, loose connections, kinks, and blockages can damp, delay, or interrupt the response.",
        key: "A bubble does not create physiology: it modifies signal transmission.",
        prompt: "Does a damped response belong to the patient or to the line?",
        visualDemoId: "pressureTransmission"
      },
      {
        title: "Not all systems transmit the same way",
        text:
          "The fluid column and the reference height described here apply to the conventional system with an external fluid-filled transducer. Catheter-tip transducers and air-charged systems have different physical and quality-control characteristics.",
        key: "The principle must be applied to the measurement system actually in use.",
        prompt: "What type of transducer does this equipment use, before you apply a technical rule?"
      },
      {
        title: "What does cmH2O mean?",
        text:
          "One centimeter of water expresses the pressure capable of supporting a column of water of that height. The unit keeps an intuitive relationship with the relatively low pressures of the lower urinary tract.",
        key: "20 cmH2O represents a pressure equivalent to a 20 cm column of water.",
        prompt: "What changes on the manometer when pressure increases?",
        visualDemoId: "waterColumn"
      },
      {
        title: "Atmospheric zero defines the reference",
        text:
          "Before measuring, the external transducer is opened to the atmosphere and closed to the patient. The equipment assigns zero to that reference pressure and then records differences from it.",
        key: "Atmospheric zero is a reference procedure, not an absolute absence of pressure.",
        prompt: "What pressure is the transducer seeing at the instant of zeroing?",
        visualDemoId: "zeroAndLevel"
      },
      {
        title: "Zero does not mean absence of pressure",
        text:
          "The atmosphere continues to exert pressure on the patient, fluid, and transducer. By zeroing, we remove that common contribution from the reading to express how far the signal is above or below the reference.",
        key: "0 cmH2O means equal to the chosen atmospheric reference.",
        prompt: "What would happen if zeroing were performed with additional pressure applied?"
      },
      {
        title: "Height also generates pressure",
        text:
          "In a fluid column, a vertical difference adds hydrostatic pressure. In the conventional external system, the transducer is leveled with the upper border of the pubic symphysis to use a reproducible anatomical reference.",
        key: "A height error modifies the baseline even if the patient does not change.",
        prompt: "What artificial reading do you expect if the transducer is too low?",
        visualDemoId: "zeroAndLevel"
      },
      {
        title: "Changing position requires rechecking the level",
        text:
          "When the patient sits or stands, the vertical relationship between the bladder and the transducer changes. External transducers must be repositioned relative to the anatomical reference before a pressure jump is attributed to physiology.",
        key: "A postural change can move the patient and also move the physical reference.",
        prompt: "Did the jump arise in the patient, or because the height was no longer correct?",
        visualDemoId: "zeroAndLevel"
      },
      {
        title: "The transducer converts deformation into electricity",
        text:
          "Pressure minimally deforms a sensing element in the transducer. That deformation is converted into an electrical signal, then into a digital value, and finally into a curve.",
        key: "The curve is the end of a physical and electronic chain.",
        prompt: "At which link could a technically false signal originate?"
      },
      {
        title: "Physics comes before physiology",
        text:
          "An interrupted column, air, kinking, an incorrect zero, or an inadequate height can fabricate convincing curves. The measurement chain is checked first; only then is bladder behavior interpreted.",
        key: "If the physics of measurement fails, the curve does not allow physiology to be judged.",
        prompt: "What physical condition must you correct before naming a finding?",
        visualDemoId: "pressureTransmission"
      }
    ]
  },
  instrument: {
    block: "Block I · Foundations before interpreting curves",
    number: "Chapter 5",
    title: "What the equipment actually measures",
    mentalModelTitle: "Measuring is not explaining",
    mentalModelText:
      "The device records pressures, volume, flow, time, and events. Functional findings are built by relating those signals to the phase, quality, and context.",
    notThis: "A screen that displays diagnoses",
    isThis: "A measurement system that produces direct and derived signals",
    labId: "signalMap",
    labDescription:
      "Follow the origin of vesical and abdominal pressure, and observe how both build the derived detrusor pressure.",
    screens: [
      {
        title: "The bridge between physiology and tracing",
        text:
          "The equipment does not write overactivity, obstruction, underactivity, or lack of coordination. It measures variables from which the urodynamicist builds an interpretation.",
        key: "The equipment does not measure diagnoses: it measures pressures, volume, flow, and events.",
        prompt: "What specific variable supports the statement you want to make?"
      },
      {
        title: "An indirect representation",
        text:
          "The instrument does not directly observe contraction, sphincter relaxation, or sensation. It records variables that allow those phenomena to be approximated.",
        key: "Physiology is the phenomenon; the tracing is the way of trying to observe it.",
        prompt: "How was this signal obtained, and what phenomenon is it trying to represent?"
      },
      {
        title: "Vesical pressure (Pves): inside the bladder",
        text:
          "Vesical pressure, abbreviated Pves, is recorded through the intravesical catheter. It includes both the bladder's own pressure and the pressure transmitted from the abdomen; therefore, coughing, straining, and movement can raise it without a detrusor contraction.",
        key: "A rise in vesical pressure does not by itself demonstrate detrusor activity.",
        prompt: "Does abdominal pressure accompany the change observed in vesical pressure?"
      },
      {
        title: "Abdominal pressure (Pabd): the external reference",
        text:
          "Abdominal pressure, abbreviated Pabd, is usually estimated from the rectum or vagina and records changes transmitted to the bladder. It does not perfectly measure the whole abdomen, but it allows the abdominal contribution to be separated from the vesical one.",
        key: "Abdominal pressure prevents transmitted pressure from being turned into false detrusor activity.",
        prompt: "Does the abdominal channel credibly represent the event?"
      },
      {
        title: "Detrusor pressure (Pdet): a subtraction",
        text:
          "Detrusor pressure is abbreviated Pdet and is calculated as Pves minus Pabd. If both measured pressures rise together during a cough, the subtraction changes little; if Pves rises with stable Pabd, Pdet increases, provided the channels are reliable.",
        key: "The quality of Pdet depends entirely on its two input signals.",
        prompt: "What actually changed in Pves and Pabd?",
        visualDemoId: "pressureEquation"
      },
      {
        title: "Volume: what is infused is not always what is contained",
        text:
          "Diuresis, leakage, unquantified urine loss, partial emptying, and a pre-existing residual volume can separate infused volume, cystometric capacity, and actual bladder content.",
        key: "Volume needs to be related to pressure, sensation, leakage, voiding, and post-void residual.",
        prompt: "What volume does the displayed number actually represent?"
      },
      {
        title: "Flow: the visible result of voiding",
        text:
          "The flowmeter records urine per unit of time. Low flow alone does not distinguish increased resistance, insufficient contraction, poor relaxation, small volume, straining, or inhibition.",
        key: "Flow shows how the urine came out, not why it came out that way.",
        prompt: "What Pdet, Pabd, volume, and post-void residual accompany this flow?"
      },
      {
        title: "Events provide context",
        text:
          "Cough, effort, sensation, urgency, leakage, position, permission to void, flow, straining, and catheter manipulation must be synchronized with the signals.",
        key: "A curve without events is a curve without context.",
        prompt: "What was happening when the signal changed?"
      },
      {
        title: "Separate what is measured from what is inferred",
        text:
          "“Pves increased while Pabd remained stable” describes signals. “A detrusor contraction occurred” is an inference that requires reliable channels and a compatible phase and context.",
        key: "A reasonable inference is still different from the data that support it.",
        prompt: "Are you describing a measurement or explaining a phenomenon?"
      },
      {
        title: "Meaning appears in the relationship",
        text:
          "Compare Pves with Pabd, Pdet with volume and flow, flow with Pabd, signals with events, and voided volume with post-void residual. No single channel summarizes the system.",
        key: "First we understand the signal; then we interpret the phenomenon.",
        prompt: "When a curve changes, which signal actually changed, and what could explain it?",
        visualDemoId: "signalMap"
      }
    ]
  },
  artifacts: {
    block: "Block I · Foundations before interpreting curves",
    number: "Chapter 6",
    title: "Common artifacts and technical errors",
    mentalModelTitle: "Quality first, then pathology",
    mentalModelText:
      "A technically poor study can produce a false conclusion. Signal quality is not an operational detail: it is part of the interpretation.",
    notThis: "Every odd curve is disease",
    isThis: "Every odd curve requires a technical check",
    labId: "artifactDetective",
    labDescription:
      "Compare channels, identify the inconsistency, and decide what must be verified before interpreting physiology.",
    screens: [
      {
        title: "Before pathology: technical quality",
        text:
          "The first question about a strange curve should not be what disease the patient has, but whether the signal is reliable enough to answer the clinical question.",
        key: "Do not interpret physiology on a doubtful signal.",
        prompt: "Is this segment technically reliable for the question?"
      },
      {
        title: "The cough as a check",
        text:
          "A well-recorded cough should raise Pves and Pabd similarly, with Pdet relatively stable. This verifies pressure transmission and helps recognize abdominal events.",
        key: "The cough shows how the measurement system behaves.",
        prompt: "Do both channels transmit the same abdominal event?",
        visualDemoId: "artifactDetective"
      },
      {
        title: "Movement and abdominal effort",
        text:
          "Postural changes, abdominal contraction, Valsalva, or discomfort can modify Pves and Pabd. If they are not annotated as events, they can be mistaken for bladder activity.",
        key: "Not every pressure rise originates in the detrusor.",
        prompt: "Which channel changed first, and what event accompanies it?",
        visualDemoId: "artifactDetective"
      },
      {
        title: "Catheter, zero, and baseline",
        text:
          "A kinked, displaced, poorly flushed, or poorly transmitting catheter can distort the curve. Zero, calibration, and baseline stability condition the entire reading.",
        key: "A poorly set-up channel can fabricate a false story.",
        prompt: "Does the strange shape belong to the patient or to the measurement system?",
        visualDemoId: "artifactDetective"
      },
      {
        title: "A bad signal is not a difficult case",
        text:
          "Sometimes the problem is not that the case is complex, but that the segment does not allow a conclusion. Recognizing limits is better than producing an elegant but false interpretation.",
        key: "Uninterpretable is also a valid conclusion.",
        prompt: "Does this segment really allow the question to be answered?",
        visualDemoId: "artifactDetective"
      },
      {
        title: "Classify before concluding",
        text:
          "Each segment can be interpretable, partially interpretable, or uninterpretable for a specific question. That classification must precede any diagnostic discussion.",
        key: "Technical quality sets the ceiling of interpretation.",
        prompt: "How far does the quality of this segment allow you to conclude?"
      }
    ]
  },
  storageDisorders: {
    block: "Block II · Functional interpretation",
    number: "Chapter 7",
    title: "Storage disorders",
    mentalModelTitle: "Four goals and one result",
    mentalModelText:
      "Low pressure, a stable detrusor, a competent outlet, and useful sensation allow storage. Capacity results from the interaction among those dimensions.",
    notThis: "Turning a capacity value or a striking curve into a diagnosis",
    isThis: "Identifying which reservoir goal failed and under what conditions",
    labId: "storageMap",
    labDescription:
      "Compare synthetic patterns of sensation, detrusor activity, pressure-volume behavior, and leakage; observe how similar curves require different questions.",
    screens: [
      {
        title: "Storing is not simply not voiding",
        text:
          "The bladder must gain volume with little pressure, the detrusor must remain stable, the outlet must maintain continence, and sensation must report filling gradually. Cystometry studies those relationships and the circumstances of any leakage.",
        key: "Storage requires gaining volume without paying in pressure, without involuntary contractions, without leakage, and with useful sensation.",
        prompt: "Which reservoir goal was no longer met?"
      },
      {
        title: "Four initial questions",
        text:
          "Ask whether pressure stays low, whether the detrusor remains stable, whether the outlet holds, and whether sensation progresses coherently. Capacity appears as the result of the interaction among those four dimensions.",
        key: "A reduced capacity does not by itself explain which dimension is failing.",
        prompt: "Why did filling actually end?"
      },
      {
        title: "Symptom, sign, and finding are not synonyms",
        text:
          "Urgency, frequency, or leakage with effort belong to everyday experience. Detrusor overactivity, increased bladder sensation, low compliance, and urodynamic stress incontinence are observations obtained under the conditions of the study.",
        key: "The symptom raises the question; urodynamics tries to reproduce and characterize the mechanism.",
        prompt: "Am I describing what the patient experiences or what the test demonstrated?"
      },
      {
        title: "Overactive bladder is not the same as an overactive detrusor",
        text:
          "Overactive bladder is a clinical syndrome based on urgency, usually with frequency and nocturia, with or without urgency incontinence. Detrusor overactivity is a contraction observed during filling; it may occur with or without sensation or leakage.",
        key: "Failing to demonstrate a contraction during the test does not rule out the clinical syndrome.",
        prompt: "Was the usual symptom reproduced, and what happened to Pdet?"
      },
      {
        title: "Sensation is a sequence",
        text:
          "First sensation of filling, progressive desires to void, strong desire to void, urgency, pain, or atypical sensations are not interchangeable. Volumes help, but the signal comes from what the patient reports, not from a sensor in the equipment.",
        key: "Sensation is patient data recorded within the test.",
        prompt: "Did sensation progress, and does it resemble the patient's everyday experience?"
      },
      {
        title: "Increased, reduced, or absent sensation",
        text:
          "Early sensations with a strong desire to void at low volume and stable Pdet point to increased bladder sensation. Perception may also be delayed, reduced, absent, or expressed as pressure, distension, or autonomic symptoms. Comprehension, attention, neurological status, and filling rate modify the interpretation.",
        key: "Urgency without a rise in Pdet points first to a sensory phenomenon, not to a demonstrated contraction.",
        prompt: "Did sensation change without a change in detrusor pressure?"
      },
      {
        title: "The 500 mL reference is not a universal target",
        text:
          "ICS terminology uses an expected capacity of approximately 500 mL as a reference when defining absent sensation during cystometry. It should not be turned into a universal threshold of normality, nor should it force filling if safety or the study objective indicates stopping.",
        key: "A terminological definition does not replace clinical context or patient safety.",
        prompt: "What information allows you to state that sensation is absent without overdistending the bladder?"
      },
      {
        title: "Detrusor overactivity: demonstrate the origin",
        text:
          "One or more Pdet contractions during filling may be spontaneous or provoked, phasic or terminal, controllable or not. Before naming them, confirm that Pabd does not explain the change and rule out cough, Valsalva, movement, rectal activity, baseline drift, or catheter displacement.",
        key: "First demonstrate where the pressure comes from; then name the finding.",
        prompt: "Does Pdet rise with a technically coherent signal during the filling phase?"
      },
      {
        title: "Describe the contraction, do not just label it",
        text:
          "Record the volume at onset, whether it was spontaneous or provoked, shape, duration, perception, urgency, inhibition, leakage, associated pressure, and reproduction of the symptom. The visible contraction and the patient's experience are different data.",
        key: "“Shows overactivity” is less useful than describing what happened, when, and with what consequence.",
        prompt: "Did the contraction reproduce the usual problem, and what effect did it have?"
      },
      {
        title: "Neurological context and safe pressure",
        text:
          "Detrusor overactivity is termed neurogenic when there is a clinically relevant neurological condition. In these patients, it also matters whether the contraction or low compliance produces high-pressure storage and compromises protection of the upper urinary tract.",
        key: "A contraction does not by itself demonstrate a neurological origin or summarize the risk to the reservoir.",
        prompt: "What pressure does it reach, and how does the rest of storage behave?"
      },
      {
        title: "Compliance: how much it costs to gain volume",
        text:
          "Compliance expresses the relationship ΔV / ΔPdet. Accommodation is the physiological idea of receiving volume without raising pressure too much; compliance is the urodynamic way of describing that relationship.",
        key: "The more volume is incorporated with little change in Pdet, the better the reservoir behaves.",
        prompt: "How much volume did the bladder gain, and how much did Pdet actually change?"
      },
      {
        title: "Low compliance is not a peak",
        text:
          "It is recognized by a progressive or sustained rise in baseline pressure with volume, not by an isolated contraction. The points used for the calculation must exclude contractions and segments with artifact; a high filling rate, baseline drift, or unstable Pabd can fabricate false low compliance.",
        key: "A calculable number is not physiologically valid if the input signals are defective.",
        prompt: "Does the rise persist with volume and survive the technical check?"
      },
      {
        title: "Stable does not mean safe",
        text:
          "A bladder may show no involuntary contractions and still store at progressively increasing pressure. Especially in neuro-urology, protecting the upper urinary tract may be more important than demonstrating continence.",
        key: "A dry bladder is not necessarily a safe bladder.",
        prompt: "Was continence achieved while maintaining a low-pressure reservoir?"
      },
      {
        title: "Capacity is a result, not an explanation",
        text:
          "Capacity may be limited by sensation, urgency, contraction, leakage, low compliance, pain, infusion rate, anxiety, or a technical decision. It may also be high because of reduced sensation, habitual behavior, or large functional capacity.",
        key: "Capacity tells you where filling ended; it does not always tell you why it ended.",
        prompt: "What sensation, pressure, or event determined the end of filling?"
      },
      {
        title: "Leakage is interpreted through its relationships",
        text:
          "Relate any urine loss to phase, event, Pabd, Pves, Pdet, volume, and position. With an abdominal rise and stable Pdet, it points to urodynamic stress incontinence; with a Pdet contraction, to overactivity with leakage; with progressively rising baseline pressure, to high-pressure storage.",
        key: "Leakage is an event; the mechanism is deduced from pressure, phase, and context.",
        prompt: "What changed immediately before the urine loss?"
      },
      {
        title: "Leak point pressure has conditions",
        text:
          "Abdominal leak point pressure depends on volume, position, maneuver, catheter, detection, and technique. It describes the conditions under which urine loss appeared, but it does not by itself summarize clinical severity or automatically determine treatment.",
        key: "Leak point pressure should not be used in isolation to grade severity.",
        prompt: "Is the number accompanied by the conditions that allow it to be interpreted?"
      },
      {
        title: "Mechanisms can coexist",
        text:
          "Altered sensation, overactivity, low compliance, and outlet incompetence can combine. The test may reproduce only part of a mixed story; the most striking finding does not always explain the main symptom.",
        key: "Prioritize by reproduction of the problem, conditions, and functional consequences.",
        prompt: "Which finding explains the main problem, and what part of the story remained open?"
      },
      {
        title: "An ordered reading of storage",
        text:
          "Confirm quality and the clinical question; review sensation, the pressure-volume relationship, detrusor activity, the outlet, and the reason filling ended. Then return to the question and state which dimension failed, what was reproduced, and what was not demonstrated.",
        key: "Only after reconstructing the functional relationship is it appropriate to name the pattern.",
        prompt: "Does the conclusion explain which reservoir goal failed while keeping its limits?"
      }
    ]
  },
  voidingDisorders: {
    block: "Block II · Functional interpretation",
    number: "Chapter 8",
    title: "Voiding disorders",
    mentalModelTitle: "Pump, outlet, and conditions",
    mentalModelText:
      "Flow results from the relationship among detrusor force, outlet resistance, coordination, and the representativeness of the void.",
    notThis: "Using low flow or post-void residual as a diagnosis",
    isThis: "Explaining which relationship limits emptying, and with what certainty",
    labId: "pressureFlowMatrix",
    labDescription:
      "Compare qualitative pressure-flow patterns and distinguish force, resistance, abdominal straining, and inhibition without turning them into automatic diagnoses.",
    screens: [
      {
        title: "Low flow is not a diagnosis",
        text:
          "Flow depends on the force driving the urine and on the resistance opposing its exit. It can decrease because of low force, increased resistance, a combination of both, or an atypical void during the test.",
        key: "Flow shows how the urine comes out; on its own, it does not explain why.",
        prompt: "Does the problem seem to lie in the pump, the outlet, both, or the study conditions?"
      },
      {
        title: "What should happen during voiding",
        text:
          "The patient recognizes the desire to void and authorizes the change of program. The outlet relaxes, and the detrusor generates a sufficient and sustained contraction to produce flow and complete emptying.",
        key: "Normal does not mean high pressure: it means the pressure needed for the existing resistance.",
        prompt: "Did the contraction produce and sustain flow until emptying was complete?"
      },
      {
        title: "Symptom, measurement, and mechanism",
        text:
          "A weak stream or straining are symptoms. A low Qmax, a prolonged curve, or an elevated post-void residual are observations. Obstruction, underactivity, and dysfunctional voiding are mechanisms or findings that require integration.",
        key: "Post-void residual demonstrates incomplete emptying; it does not explain its cause.",
        prompt: "Am I describing what was observed, or am I already attributing a mechanism?"
      },
      {
        title: "Was this void representative?",
        text:
          "Before interpreting, review desire to void, volume, position, privacy, catheters, channel quality, free uroflow, abdominal contribution, and post-void residual. The statement “I never void like this” is also study data.",
        key: "A recorded void may not represent the usual void.",
        prompt: "Do the conditions allow this void to be used to answer the clinical question?"
      },
      {
        title: "Read pressure and flow together",
        text:
          "High Pdet with low flow suggests increased resistance. Low or brief Pdet with low flow suggests insufficient force or duration. Low Pdet with good flow and complete emptying may be normal if the outlet offers little resistance.",
        key: "Detrusor pressure and flow are interpreted as a relationship, not as isolated numbers.",
        prompt: "Was the observed pressure sufficient for the outlet it worked against?"
      },
      {
        title: "Obstruction: increased resistance",
        text:
          "The classic pressure-flow pattern combines reduced flow with increased detrusor pressure. Resistance may be anatomical or functional, but the tracing does not always locate the site or the cause on its own.",
        key: "Urodynamics can demonstrate increased resistance; anatomy requires other sources of information.",
        prompt: "Does the study support resistance, and what additional evidence would allow it to be located?"
      },
      {
        title: "Indices: useful within their context",
        text:
          "In men, BOOI = PdetQmax − 2 × Qmax: greater than 40 points to obstruction, 20–40 is equivocal, and less than 20 is unobstructed. BCI = PdetQmax + 5 × Qmax: greater than 150 is strong, 100–150 is conventionally normal, and less than 100 is weak.",
        key: "BOOI and BCI support the reading in men; they do not replace the curve and do not transfer automatically to women.",
        prompt: "Does the index confirm the reasoning, or is it trying to replace it?"
      },
      {
        title: "Detrusor underactivity",
        text:
          "It may appear as low detrusor pressure or a contraction that is too brief, usually associated with low flow and prolonged or incomplete emptying. It cannot be reduced to a maximum pressure, and it is not equivalent to the symptom syndrome of underactive bladder.",
        key: "The contraction must be assessed by force, duration, and ability to complete emptying.",
        prompt: "Was the pump weak, brief, or insufficient for that resistance?"
      },
      {
        title: "Acontractile detrusor or inhibition",
        text:
          "Not observing a contraction during a failed void does not always demonstrate an inability to contract outside the laboratory. Anxiety, catheters, position, and lack of privacy can inhibit voiding.",
        key: "Absence of a recorded contraction does not always equal physiological absence.",
        prompt: "What happened on free uroflowmetry or after the catheters were removed?"
      },
      {
        title: "Abdominal straining and an active outlet",
        text:
          "If Pabd and Pves rise with little real change in Pdet, flow has an abdominal contribution. If the outlet does not relax, flow may be intermittent. In the absence of neurological disease, the term is dysfunctional voiding; detrusor-sphincter dyssynergia requires a neurological context.",
        key: "Describing straining or outlet activity does not by itself justify diagnosing underactivity or dyssynergia.",
        prompt: "What generates the flow, and how does the outlet behave during the attempt?"
      },
      {
        title: "Integrate before concluding",
        text:
          "Confirm interpretability, identify what generates the flow, assess the outlet, measure efficiency, and return to the clinical question. Obstruction, underactivity, and poor coordination can coexist and produce intermediate patterns.",
        key: "Low flow is the beginning of the question, not the end of the report.",
        prompt: "Does the difficulty depend on the pump, the outlet, their coordination, or the test conditions?"
      }
    ]
  },
  coordinationDisorders: {
    block: "Block II · Functional interpretation",
    number: "Chapter 9",
    title: "Detrusor–outlet coordination",
    mentalModelTitle: "Reciprocity, timing, and context",
    mentalModelText:
      "During voiding, detrusor contraction turns into flow only if the outlet reduces its resistance at the right time.",
    notThis: "Naming dyssynergia because of an irregular curve or a high EMG",
    isThis: "Demonstrating what happened, when it happened, and in what context",
    labId: "coordinationTimeline",
    labDescription:
      "Compare synthetic timing relationships among Pdet, Pabd, flow, perineal activity, and outlet opening; first describe the phenomenon, then decide which label the evidence allows.",
    screens: [
      {
        title: "When the bladder pushes and the outlet does not yield",
        text:
          "During voiding, the detrusor must contract while the outlet decreases its resistance. If relaxation is delayed, incomplete, or variable, the bladder works against an opposition that should not be present.",
        key: "A coordination disorder can be a problem of timing, not isolated damage to one structure.",
        prompt: "Did the outlet allow the contraction to turn into flow?"
      },
      {
        title: "What coordinated voiding means",
        text:
          "The outlet reduces its resistance, the detrusor generates the necessary pressure, flow appears, and both phenomena are sustained until adequate emptying. In women, a small rise in Pdet may be normal if urethral relaxation allows good flow and complete emptying.",
        key: "Coordination does not require high pressure; it requires an effective relationship between pump and outlet.",
        prompt: "Was the pressure sufficient for the resistance actually present?"
      },
      {
        title: "Coordination is a temporal relationship",
        text:
          "The outlet may open late, relax only partially, or reactivate during voiding. But there is a physiological delay between the onset of pressure and the arrival of urine at the flowmeter: a brief separation does not demonstrate sphincter closure.",
        key: "To speak of delayed opening, more than a small lag between Pdet and flow is needed.",
        prompt: "Is the delay prolonged, and is it corroborated by EMG or imaging?"
      },
      {
        title: "The shape of the flow does not demonstrate the mechanism",
        text:
          "Intermittent or fluctuating flow can also result from abdominal straining, a weak or brief detrusor contraction, low volume, pain, movement, or an unrepresentative void.",
        key: "The curve describes how the urine comes out; it does not by itself identify which structure interrupts the flow.",
        prompt: "Do the flow pulses coincide with Pdet, Pabd, perineal activity, or movement?"
      },
      {
        title: "Detrusor-sphincter dyssynergia",
        text:
          "Dyssynergia is a detrusor contraction occurring simultaneously with inappropriate activation of the striated outlet in the context of a relevant neurological condition. The tracing may show elevated pressure, limited or intermittent flow, and concomitant perineal activity.",
        key: "The decisive word is neurological: the shape of the curve is not enough.",
        prompt: "Is there a neurological disease or lesion that makes this label valid?"
      },
      {
        title: "The lesion guides, but does not dictate the tracing",
        text:
          "Suprapontine lesions usually preserve synergy; suprasacral lesions may favor dyssynergia; and sacral, cauda equina, or peripheral lesions may be associated with underactivity, an acontractile detrusor, or changes in resistance. These are guiding associations, not absolute rules.",
        key: "Neurology anticipates possibilities; urodynamics shows what is happening in this patient.",
        prompt: "Does the observed pattern match the context without having been assumed from it?"
      },
      {
        title: "Dysfunctional voiding",
        text:
          "In a person without demonstrated neurological disease, inadequate or variable relaxation of the external sphincter or pelvic floor can produce intermittent flow. It can resemble dyssynergia, but the pathophysiological context is different.",
        key: "Similar tracings do not justify equivalent labels.",
        prompt: "Does the recording demonstrate poor relaxation, and what is the patient's neurological context?"
      },
      {
        title: "Describe when the evidence falls short",
        text:
          "If it is not possible to separate dysfunctional voiding, dyssynergia, voluntary closure, bladder neck obstruction, or artifact, it is better to describe the observed relationship: detrusor contraction, flow, and persistence or change of perineal activity.",
        key: "The description can be precise even if the etiology remains open.",
        prompt: "Does my conclusion state exactly what happened without assigning an undemonstrated cause?"
      },
      {
        title: "What EMG actually contributes",
        text:
          "Surface electrodes record electrical activity from nearby muscles. They can pick up the anal sphincter, pelvic floor, periurethral muscles, gluteal muscles, movement, and interference; they do not measure urethral pressure or demonstrate closure on their own.",
        key: "Increased EMG means electrical activity, not demonstrated obstruction.",
        prompt: "Did the signal respond to checks, and does it coincide in time with pressure, flow, or imaging?"
      },
      {
        title: "EMG and imaging are complementary",
        text:
          "Video-urodynamics can show bladder neck opening, the site of narrowing, proximal dilation, or reflux. EMG provides perineal activity. Because discordance can occur, neither should be interpreted as an isolated truth.",
        key: "Diagnostic strength comes from integrating concordant signals, not from making any one of them absolute.",
        prompt: "Do pressure, flow, EMG, imaging, and context tell the same story?"
      },
      {
        title: "Coordination is not the whole of obstruction",
        text:
          "High Pdet with low flow suggests increased resistance, but that resistance may be anatomical, at the bladder neck, or functional. An obstructing prostate or a stricture does not in itself imply poor neuromuscular coordination.",
        key: "First demonstrate resistance; then ask about its site and mechanism.",
        prompt: "What data allow you to separate fixed narrowing from variable outlet activation?"
      },
      {
        title: "Abdominal straining and the false appearance of dyssynergia",
        text:
          "Repeated straining raises Pabd and Pves, produces flow pulses, and can activate the pelvic floor or move the electrodes. If Pdet does not sustain voiding, the pattern can mimic a sphincter disorder.",
        key: "Before blaming the outlet, identify what is generating the flow.",
        prompt: "Does each flow pulse coincide with Pabd or with a sustained detrusor contraction?"
      },
      {
        title: "Why recognizing poor coordination matters",
        text:
          "A bladder working against an active outlet may void at high pressure, with limited flow and post-void residual. In neuro-urology, risk to the upper urinary tract is assessed across the whole cycle, especially with storage pressure and compliance; it is not deduced from the label alone.",
        key: "The abnormality matters because of its functional consequences, not only because of the shape of the curve.",
        prompt: "What pressure, efficiency, and storage behavior accompany the finding?"
      },
      {
        title: "Integrate before labeling",
        text:
          "Confirm representativeness and quality; identify what initiated the flow; observe outlet opening and its timing; review neurological and anatomical history. Then describe and, only if the evidence is sufficient, name the mechanism.",
        key: "First describe what the outlet did. Then, if appropriate, give it a name.",
        prompt: "Does the evidence allow a label, or does it require keeping a prudent functional description?"
      }
    ]
  },
  neuroUrology: {
    block: "Block III · Neuro-urology",
    number: "Chapter 10",
    title: "Neuro-urology by lesion site",
    mentalModelTitle: "Neurological map, demonstrated function",
    mentalModelText:
      "Localization allows a hypothesis to be formulated. Urodynamics establishes how this patient stores and voids, at what pressure, and with what coordination.",
    notThis: "Assigning a fixed bladder to each neurological diagnosis",
    isThis: "Comparing the expected pattern with the function actually measured",
    labId: "neuroLesionMap",
    labDescription:
      "Explore functional hypotheses by lesion level and contrast them with synthetic cases. The map is a teaching simplification: it guides probabilities; it does not predict individuals.",
    screens: [
      {
        title: "The lesion guides; urodynamics demonstrates",
        text:
          "Bladder control depends on the brain, pons, sacral spinal cord, and peripheral nerves. A lesion at each level changes the probabilities, but it does not by itself determine the tracing.",
        key: "The lesion indicates what we might find. Urodynamics shows what is actually happening.",
        prompt: "Am I using localization as a hypothesis or as a foregone conclusion?"
      },
      {
        title: "First: is it really neurogenic?",
        text:
          "An unusual curve, an involuntary contraction, or retention does not prove a neurological origin. There must be a relevant disease or lesion, described by level, extent, course, and completeness.",
        key: "The shape of a curve does not make it neurogenic.",
        prompt: "What is the neurological diagnosis, and which pathways could it affect?"
      },
      {
        title: "A three-level map",
        text:
          "The brain provides perception, inhibition, and decision; the pontine region coordinates contraction and opening; sacral circuits and peripheral nerves carry out sensation, contraction, and closure.",
        key: "This map is a useful simplification of an integrated, bilateral network.",
        prompt: "Does the lesion affect inhibition, coordination, execution, or more than one function?"
      },
      {
        title: "The general rule",
        text:
          "Suprapontine usually means loss of inhibition with preserved synergy. Suprasacral may preserve reflex contraction and lose coordination. Sacral or peripheral may alter sensation, contractility, and outlet competence.",
        key: "Localization generates probabilities, not a urodynamic verdict.",
        prompt: "What expected finding would the study have to demonstrate?"
      },
      {
        title: "Suprapontine lesions",
        text:
          "The classic pattern is neurogenic detrusor overactivity during storage and usually coordinated voiding. There may be urgency, incontinence, and reduced functional capacity.",
        key: "The bladder may activate too early, but the outlet usually follows it.",
        prompt: "Is the contraction involuntary, and does voiding remain coordinated?"
      },
      {
        title: "Suprapontine does not mean simple",
        text:
          "Acute retention, cognition, mobility, medications, obstruction, and mixed diseases can modify the pattern. A high post-void residual should not be automatically attributed to the brain lesion.",
        key: "The neurological diagnosis does not eliminate concomitant urological causes.",
        prompt: "What finding is not explained by the classic suprapontine pattern?"
      },
      {
        title: "Pontine or suprasacral lesions",
        text:
          "Reflex detrusor contraction may be preserved while descending coordination is lost. Overactivity, low compliance, dyssynergia, elevated pressure, limited flow, and post-void residual are possible.",
        key: "The bladder can contract and still meet an outlet that does not yield.",
        prompt: "Do pressure and flow demonstrate contraction against functional resistance?"
      },
      {
        title: "Continence does not equal safety",
        text:
          "A highly resistant outlet can prevent leakage while maintaining unfavorable pressures. Another person may be incontinent and store at low pressure. Risk is assessed across the whole cycle.",
        key: "A dry bladder is not necessarily a safe bladder.",
        prompt: "At what pressure does it store and void, even when there is no leakage?"
      },
      {
        title: "Spinal shock: a phase, not the final outcome",
        text:
          "After an acute injury, there may be a temporary loss of sensory, motor, and reflex activity, with complete, painless retention. As reflexes return, the pattern may change.",
        key: "The first urodynamic study may show one stage in an evolving picture.",
        prompt: "How much time has passed since the injury, and what function has recovered?"
      },
      {
        title: "Sacral lesions",
        text:
          "Involvement of afferents, parasympathetic outflow, and somatic motor neurons can produce reduced sensation, underactivity or an acontractile detrusor, and sphincter weakness.",
        key: "Retention and incontinence can coexist: both the pump and closure fail.",
        prompt: "Are contractility, sensation, outlet competence, or several of these altered?"
      },
      {
        title: "Cauda equina and peripheral nerves",
        text:
          "When afferent or efferent pathways are interrupted, large capacity, weak or absent contraction, abdominal voiding, post-void residual, and sphincter incompetence may appear.",
        key: "The signal may fail to travel from the bladder, to it, or in both directions.",
        prompt: "Does the patient feel filling, and can they generate an effective contraction?"
      },
      {
        title: "Sensation also informs",
        text:
          "Some people recognize filling through abdominal fullness, sweating, urethral sensation, restlessness, or increased spasticity, without a conventional desire to void.",
        key: "Absence of a normal desire to void does not equal a total absence of afferent information.",
        prompt: "How does this patient usually recognize that the bladder is full?"
      },
      {
        title: "Mixed and multifocal lesions",
        text:
          "Multiple sclerosis, conus medullaris lesions, spina bifida, diabetes, and neurodegenerative diseases can combine overactivity, poor coordination, underactivity, and sensory abnormalities.",
        key: "When the lesion is mixed, the tracing may be mixed too.",
        prompt: "Am I forcing a complex pattern into a single label?"
      },
      {
        title: "Autonomic dysreflexia: study safety",
        text:
          "In high spinal cord injuries, especially at T6 or above, bladder distension and urodynamics can trigger a dangerous autonomic response. Blood pressure and heart rate are part of a safe test.",
        key: "In at-risk patients, monitoring is neither optional nor an ancillary detail.",
        prompt: "Is there a monitoring and response plan before starting?"
      },
      {
        title: "What urodynamics must answer",
        text:
          "It must define sensation, detrusor activity, compliance, continence, contractility, coordination, flow, post-void residual, and pressures. Video-urodynamics adds dynamic anatomy and reflux.",
        key: "It is not enough to write “neurogenic bladder”: you have to describe what fails, in which phase, and with what consequence.",
        prompt: "Does the study define storage, voiding, and safety?"
      },
      {
        title: "Do not reduce risk to a number",
        text:
          "Risk depends on storage pressure, compliance, detrusor activity, resistance, coordination, duration, reflux, and course over time. Detrusor leak point pressure is not enough to estimate it.",
        key: "A value contributes to the analysis; it does not replace the complete behavior.",
        prompt: "Is this system working at pressures compatible with long-term safety?"
      },
      {
        title: "Symptoms can hide the risk",
        text:
          "Reduced sensation can mask distension, retention, or high pressure. Symptom intensity does not always reflect functional severity, and the pattern can change over time.",
        key: "Feeling well does not guarantee that the upper urinary tract is protected.",
        prompt: "What objective follow-up does this pattern, and its evolution, require?"
      },
      {
        title: "Reason in order",
        text:
          "Identify the level and stage of evolution; formulate storage and voiding hypotheses; recognize risks; compare with the tracing. If it does not match, review mixed lesion, concomitant pathology, technique, and representativeness.",
        key: "The neurological diagnosis provides the map; urodynamics shows how the system works.",
        prompt: "What did I expect, what did I observe, and what difference do I still need to explain?"
      }
    ]
  }
};

const scenarios = {
  storage: {
    title: "Teaching filling: low pressure",
    eventLabel: "storage: low pressure",
    event: {
      type: "storage",
      title: "Real life: silent filling",
      label: "no provocative maneuver",
      timing: "long event",
      reading: "The bladder should accept volume at low pressure with a closed outlet.",
      caution: "Teaching analogy: the tracing does not replace the history or examination."
    },
    question: "During normal storage, what combination do you expect?",
    answers: [
      ["Relaxed detrusor, closed outlet, and low pressure", true, "Correct. That is the functional logic of storage."],
      ["Detrusor contraction and open outlet", false, "That corresponds to the voiding program, not to storage."],
      ["Pves alone as the only relevant data point", false, "Pves alone is not enough. You must look at Pabd, Pdet, events, and context."],
      ["Automatic conclusion based on the appearance of the curve", false, "No. The curve guides you, but it is interpreted with the question, technique, and context."]
    ]
  },
  cough: {
    title: "Cough: abdominal event",
    eventLabel: "brief cough: Pves and Pabd rise",
    event: {
      type: "cough",
      title: "Real life: cough",
      label: "brief, rapid peak",
      timing: "milliseconds to a few seconds",
      reading: "Pabd and Pves rise almost together; Pdet should not invent a detrusor event if transmission is coherent.",
      caution: "The cough tests transmission and can trigger stress leakage, but it is not Valsalva."
    },
    question: "If Pves and Pabd rise together during a cough, what is the most prudent reading?",
    answers: [
      ["Definite detrusor contraction", false, "Do not jump ahead. If Pabd follows Pves, think first of an abdominal event."],
      ["Abdominal event or physiological artifact of the test", true, "Correct. The cough helps recognize pressure transmission and prevents overreacting."],
      ["Coordinated voiding", false, "There is no flow and no voluntary change of program."],
      ["Low bladder accommodation", false, "This cannot be concluded from a brief peak associated with Pabd."]
    ]
  },
  voiding: {
    title: "Voiding: pump and outlet",
    eventLabel: "permission to void + flow",
    event: {
      type: "voiding",
      title: "Real life: permission to void",
      label: "change of program",
      timing: "voiding phase",
      reading: "Flow appears when detrusor contraction and outlet opening align.",
      caution: "Flow without pressure and pressure without flow tell incomplete stories."
    },
    question: "Which combination best supports coordinated voiding?",
    answers: [
      ["Effective Pdet with onset of flow", true, "Good. The curve suggests a useful contraction with an open outlet."],
      ["Pves alone", false, "Pves alone does not allow abdomen, detrusor, and context to be separated."],
      ["Flow without pressure or events", false, "Flow helps, but it does not by itself explain coordination."],
      ["Rising Pabd as the main finding", false, "That may be abdominal effort, not necessarily coordinated voiding."]
    ]
  },
  abdominal: {
    title: "Abdominal effort: transmitted pressure",
    eventLabel: "Valsalva/standing: sustained Pabd",
    event: {
      type: "valsalva",
      title: "Real life: Valsalva / standing",
      label: "sustained pressure",
      timing: "seconds, not an instantaneous peak",
      reading: "Pabd rises in a sustained way and can carry Pves with it; the prudent reading depends on Pdet and on the annotated event.",
      caution: "Cough and Valsalva are not equivalent: one is explosive and brief; the other can be sustained."
    },
    question: "If Pabd rises in a sustained way and Pves follows it, what should you do before talking about the detrusor?",
    answers: [
      ["Look at Pdet and check whether the event was abdominal", true, "Correct. If Pdet does not rise proportionally, the abdominal explanation gains strength."],
      ["Name detrusor overactivity", false, "Premature. First separate abdomen from detrusor and review the events."],
      ["Ignore Pabd because only Pves matters", false, "That is a central error. Pabd exists precisely to avoid that confusion."],
      ["Conclude obstruction", false, "Obstruction is discussed during voiding, using the pressure-flow relationship, not on the basis of Pabd alone."]
    ]
  },
  signal: {
    title: "Poor signal: interpretive limit",
    eventLabel: "unstable signal: check channel and baseline",
    event: {
      type: "signal",
      title: "Real life: a signal that will not cooperate",
      label: "doubtful baseline",
      timing: "contaminated segment",
      reading: "If the channel drifts or transmits poorly, the segment may not answer the clinical question.",
      caution: "There is no teaching virtue in interpreting a signal that does not deserve trust."
    },
    question: "If the baseline drifts or a channel loses transmission, what is the most rigorous conclusion?",
    answers: [
      ["The segment may be uninterpretable for that question", true, "Correct. Recognizing a technical limit is better than inventing physiology."],
      ["As long as there is a curve, it is always interpreted", false, "No. A signal can exist and still not be reliable."],
      ["It is a rare pathology", false, "First rule out a technical problem. Rarity should not be the refuge of a poor signal."],
      ["Use only the channel that looks nice", false, "No. Multichannel interpretation requires coherence between signals."]
    ]
  },
  detrusorStorage: {
    title: "Detrusor during filling: possible activity",
    eventLabel: "Pdet rises without equivalent Pabd",
    event: {
      type: "detrusor",
      title: "Real life: urgency during filling",
      label: "Pdet rises without equivalent Pabd",
      timing: "possible bladder event",
      reading: "If quality is good and Pabd does not explain the change, detrusor activity during storage is discussed.",
      caution: "Quality and phase first; functional pattern second."
    },
    question: "During filling, Pves rises and Pabd does not follow. What is the most orderly teaching reading?",
    answers: [
      ["Check quality and, if Pdet rises, discuss detrusor activity during storage", true, "Correct. The signal suggests a failure of stability, always with technical control first."],
      ["Conclude a definitive clinical diagnosis", false, "No. The course teaches a functional teaching pattern, not an automatic final diagnosis."],
      ["Ignore Pabd because the phenomenon is in Pves", false, "No. Pabd is the channel that allows abdomen to be separated from detrusor."],
      ["Call it obstruction", false, "Obstruction is reasoned mainly during voiding, using the pressure-flow relationship."]
    ]
  },
  lowCompliance: {
    title: "Low compliance: pressure that rises with volume",
    eventLabel: "Pdet rises with volume",
    event: {
      type: "compliance",
      title: "Real life: stiff reservoir",
      label: "progressive pressure",
      timing: "during filling",
      reading: "The teaching problem is not an isolated peak, but the loss of a low-pressure volume-pressure relationship.",
      caution: "Compliance is reservoir behavior, not a label assigned for a pretty shape."
    },
    question: "If Pdet increases progressively during filling, which concept should come up first?",
    answers: [
      ["Pressure-volume relationship and compliance", true, "Correct. The question is not only whether there is a peak, but whether the reservoir maintains low pressure."],
      ["Unrecorded cough", false, "A cough is usually brief and accompanies Pves/Pabd; here the pattern is progressive."],
      ["Coordinated voiding", false, "There is no voiding phase and no coordinated voiding flow."],
      ["Immediate therapeutic conclusion", false, "The course must state limits before suggesting clinical consequences."]
    ]
  },
  leak: {
    title: "Leakage during storage: outlet under test",
    eventLabel: "Leakage",
    event: {
      type: "leak",
      title: "Real life: leakage with effort",
      label: "drop aligned with the event",
      timing: "during a maneuver or filling",
      reading: "Leakage is interpreted with pressure, event, and phase: it can point to the outlet, abdomen, detrusor, or a combination.",
      caution: "It represents stress urinary incontinence as a functional possibility, not as an automatic diagnosis."
    },
    question: "Leakage appears during storage. Which question avoids a premature conclusion?",
    answers: [
      ["What pressure and what event accompany the leakage", true, "Correct. Leakage must be read together with Pabd, Pdet, phase, and maneuver."],
      ["All leakage is detrusor overactivity", false, "No. It may be due to the closure mechanism, an abdominal event, or another combination."],
      ["Leakage has no teaching value", false, "It does have value, but only if it is contextualized with the channels and events."],
      ["Delete the event because it is confusing", false, "On the contrary: the event is an anchor for interpretation."]
    ]
  },
  storageOversensitivity: {
    title: "Early sensations with stable Pdet",
    eventLabel: "early urgency without Pdet change",
    sensationReport: "Here the patient reports urgency",
    traceChallenge: false,
    event: {
      type: "storage",
      title: "The patient feels before the pressure changes",
      label: "sensation during filling",
      timing: "at relatively low volume",
      reading: "The patient reports a strong desire to void or urgency while Pdet remains stable and no contraction is demonstrated.",
      caution: "Volume alone does not make the diagnosis; progression, usual experience, and recording quality matter."
    },
    question: "Which storage dimension should be analyzed first?",
    answers: [
      ["Increased bladder sensation during this filling", true, "Correct. Sensation changes without an abnormal rise in Pdet."],
      ["Demonstrated detrusor overactivity", false, "No Pdet contraction was recorded."],
      ["Demonstrated low compliance", false, "Baseline pressure does not rise progressively with volume."],
      ["Urodynamic stress incontinence", false, "There is no leakage associated with an abdominal rise."]
    ]
  },
  detrusorLeak: {
    title: "Detrusor contraction associated with leakage",
    eventLabel: "Pdet rises + leakage",
    event: {
      type: "leak",
      title: "Leakage appears during a contraction",
      label: "detrusor activity with urine loss",
      timing: "during filling",
      reading: "Pves and Pdet rise without an equivalent rise in Pabd; the leakage coincides in time with the contraction.",
      caution: "Sensation, volume, pressure, inhibition, and reproduction of the usual symptom should be described."
    },
    question: "Which relationship best explains the observed leakage?",
    answers: [
      ["Leakage associated with detrusor activity during filling", true, "Correct. The urine loss coincides with a Pdet contraction and not with abdominal effort."],
      ["Stress incontinence, because all leakage depends on the outlet", false, "The sequence does not show an abdominal rise as the trigger."],
      ["Low compliance due to an isolated peak", false, "Compliance is assessed as a progressive pressure-volume relationship."],
      ["Clinical diagnosis of overactive bladder confirmed", false, "The urodynamic finding does not replace the symptom-based definition or clinical integration."]
    ]
  },
  storagePressureLeak: {
    title: "Progressive baseline pressure up to leakage",
    eventLabel: "Pdet progresses + leakage",
    event: {
      type: "leak",
      title: "The reservoir leaks as pressure rises",
      label: "high-pressure storage",
      timing: "as filling progresses",
      reading: "Pdet rises progressively with volume, and leakage appears without a phasic contraction or an abdominal maneuver to explain it.",
      caution: "It must be differentiated from abdominal leak point pressure and validated against filling rate and technical quality."
    },
    question: "Which functional problem takes priority in this pattern?",
    answers: [
      ["Storage safety and the pressure-volume relationship", true, "Correct. Continence is no longer the only question when the reservoir gains pressure progressively."],
      ["Clinical severity calculated from leakage alone", false, "Leakage does not summarize the risk or the severity of the case."],
      ["An unannotated cough as the obligatory explanation", false, "The pattern is progressive and is not accompanied by Pabd."],
      ["Phasic detrusor overactivity", false, "There is no peak or transient contraction; progressive baseline elevation predominates."]
    ]
  },
  outletResistance: {
    title: "Sustained pressure with limited flow",
    eventLabel: "high Pdet + low flow",
    event: {
      type: "voiding",
      title: "The pump works against resistance",
      label: "pressure-flow pattern",
      timing: "during the voiding attempt",
      reading: "Pdet rises in a sustained way, but flow remains limited; the pattern suggests increased outlet resistance.",
      caution: "The pattern does not by itself locate the anatomical or functional cause."
    },
    question: "What is the most prudent initial interpretation?",
    answers: [
      ["Pattern suggestive of increased outlet resistance", true, "Correct. The pressure-flow relationship points to resistance; the cause requires additional integration."],
      ["Localized and demonstrated anatomical obstruction", false, "The curve can support increased resistance, but it does not always locate the site or its cause."],
      ["Isolated detrusor underactivity", false, "Sustained pressure does not support an isolated failure of force as the first reading."],
      ["Normal result because there is some flow", false, "The presence of flow does not normalize an inefficient relationship between pressure and outlet."]
    ]
  },
  detrusorUnderactivity: {
    title: "Brief contraction with inefficient emptying",
    eventLabel: "brief Pdet + low flow",
    event: {
      type: "voiding",
      title: "The pump does not sustain voiding",
      label: "insufficient force or duration",
      timing: "during the voiding attempt",
      reading: "The contraction appears, but it is small or too brief to maintain flow and complete emptying.",
      caution: "The reading depends on the resistance against which the detrusor works."
    },
    question: "What best describes this synthetic pattern?",
    answers: [
      ["Detrusor force or duration insufficient for the observed emptying", true, "Correct. The reading integrates the contraction, the flow, and the final efficiency."],
      ["Obstruction demonstrated by low flow alone", false, "Low flow alone does not distinguish resistance from insufficient force."],
      ["Normal voiding because Pdet increased", false, "Initiating a contraction does not guarantee sustaining it or completing emptying."],
      ["Completely acontractile detrusor", false, "A contraction does exist here; the teaching problem is its sufficiency or duration."]
    ]
  },
  abdominalVoiding: {
    title: "Flow with abdominal contribution",
    eventLabel: "Pabd rises + variable flow",
    event: {
      type: "valsalva",
      title: "Abdominal straining drives the flow",
      label: "Pves and Pabd rise together",
      timing: "sustained effort during voiding",
      reading: "Flow coincides with a rise in Pabd and Pves, while Pdet changes little.",
      caution: "Describing abdominal contribution is not automatically the same as diagnosing underactivity."
    },
    question: "Which statement is directly supported by these signals?",
    answers: [
      ["Voiding shows a relevant contribution from abdominal straining", true, "Correct. That describes the observed mechanism without yet attributing its cause."],
      ["Detrusor underactivity is demonstrated", false, "Straining may compensate for different mechanisms or reflect a habitual strategy; integration is missing."],
      ["Detrusor-sphincter dyssynergia is present", false, "That diagnosis requires outlet activity and a neurological context, not just elevated Pabd."],
      ["Pdet is high because Pves increased", false, "If Pabd follows Pves, the derived pressure may change little."]
    ]
  },
  inhibitedVoiding: {
    title: "Unrepresentative voiding attempt",
    eventLabel: "permission to void without response",
    event: {
      type: "signal",
      title: "The patient cannot void with catheters in place",
      label: "no contraction or flow",
      timing: "during the recorded attempt",
      reading: "No detrusor contraction or flow appears during the test, but the context may have inhibited voiding.",
      caution: "Compare with free uroflow and a subsequent void before reporting an acontractile detrusor."
    },
    question: "The patient voids normally after the catheters are removed. What is the most rigorous conclusion?",
    answers: [
      ["The instrumented phase was not representative and does not demonstrate an acontractile detrusor", true, "Correct. The subsequent void requires considering inhibition caused by the study conditions."],
      ["Acontractile detrusor confirmed", false, "A single failed void, contradicted by the subsequent void, is not enough to confirm it."],
      ["Bladder outlet obstruction demonstrated", false, "There is no interpretable pressure-flow relationship to support that conclusion."],
      ["The patient's account should be ignored", false, "Representativeness as reported by the patient is part of the interpretation."
      ]
    ]
  },
  delayedOutlet: {
    title: "Pressure before outlet opening",
    eventLabel: "Pdet starts before flow",
    event: {
      type: "voiding",
      title: "The outlet is slow to reduce its resistance",
      label: "temporal relationship",
      timing: "start of the voiding attempt",
      reading: "Pdet rises while perineal activity persists; flow appears when that activity decreases.",
      caution: "A brief lag may correspond to the physiological flow delay. Delayed opening requires a relevant interval and corroboration."
    },
    question: "Which conclusion best respects the scope of this synthetic tracing?",
    answers: [
      ["There is an opening delay that must be compared with the physiological delay and corroborated", true, "Correct. The temporal relationship is suggestive, but the small pressure-flow lag is not enough on its own."],
      ["Any pressure before flow demonstrates dyssynergia", false, "No. There is a physiological delay, and dyssynergia also requires a relevant neurological context."],
      ["Delayed flow demonstrates a urethral stricture", false, "The recording does not by itself locate or demonstrate an anatomical cause."],
      ["Elevated EMG directly measures urethral closure", false, "EMG records nearby electrical activity, not urethral pressure or opening directly."]
    ]
  },
  dysfunctionalOutlet: {
    title: "Variable outlet without neurological disease",
    eventLabel: "flow and EMG fluctuate",
    event: {
      type: "voiding",
      title: "The outlet reactivates during voiding",
      label: "variable relaxation",
      timing: "during a detrusor contraction",
      reading: "Flow is interrupted as perineal activity reappears in a person without demonstrated neurological disease.",
      caution: "Inadequate relaxation is described first; the diagnosis requires excluding straining, artifact, and other sources of resistance."
    },
    question: "Without a relevant neurological condition, which term is most appropriate if the mechanism is confirmed?",
    answers: [
      ["Dysfunctional voiding", true, "Correct. Lack of relaxation in a neurologically normal person is distinguished from dyssynergia."],
      ["Detrusor-sphincter dyssynergia", false, "That term requires a relevant neurological condition."],
      ["Demonstrated anatomical obstruction", false, "Variable outlet activity does not locate a fixed anatomical lesion."],
      ["Detrusor underactivity by definition", false, "Intermittency does not by itself demonstrate pump failure."]
    ]
  },
  neurogenicDyssynergia: {
    title: "Active contraction and outlet in a neurological context",
    eventLabel: "simultaneous Pdet + outlet activity",
    event: {
      type: "voiding",
      title: "Detrusor–outlet reciprocity is lost",
      label: "relevant neurological context",
      timing: "during the voiding attempt",
      reading: "A detrusor contraction coincides with persistent perineal activity and limited or intermittent flow.",
      caution: "The neurological context allows dyssynergia to be considered; the curve and EMG alone do not confirm it automatically."
    },
    question: "Which wording preserves the relationship between evidence and context?",
    answers: [
      ["Findings compatible with detrusor-sphincter dyssynergia in the neurological context described", true, "Correct. The conclusion integrates simultaneity, an active outlet, and relevant neurological disease."],
      ["Dyssynergia confirmed by intermittent flow alone", false, "The shape of the flow does not by itself identify the mechanism."],
      ["Dysfunctional voiding, because both patterns look similar", false, "The neurological context changes the terminology and the pathophysiology."],
      ["EMG directly demonstrates a closed urethra", false, "Electrical activity is complementary evidence, not a direct measurement of closure."]
    ]
  },
  abdominalCoordinationMimic: {
    title: "Abdominal straining that mimics poor coordination",
    eventLabel: "Pabd pulses + flow pulses",
    event: {
      type: "valsalva",
      title: "The abdomen generates the intermittent pattern",
      label: "functional mimic",
      timing: "during repeated straining",
      reading: "Each flow pulse coincides with Pabd and Pves, while Pdet does not sustain a contraction; the EMG may also shift with the effort.",
      caution: "Intermittent flow and EMG do not demonstrate dyssynergia if the main driver is abdominal straining."
    },
    question: "What must be identified before attributing the intermittency to the outlet?",
    answers: [
      ["What generates each flow pulse: Pdet or Pabd", true, "Correct. The timing relative to Pabd can reveal abdominal voiding that mimics poor coordination."],
      ["The most specific neurological label", false, "First the observed mechanism must be demonstrated and the neurological context known."],
      ["The isolated maximum value of Pves", false, "Pves includes abdominal pressure and does not by itself identify what generates the flow."],
      ["The visual shape of the flow without reviewing other channels", false, "The same shape can arise from different mechanisms."]
    ]
  },
  fixedOutletResistance: {
    title: "Fixed resistance without demonstrated perineal activation",
    eventLabel: "high Pdet + continuous low flow",
    event: {
      type: "voiding",
      title: "The pressure-flow relationship demonstrates resistance",
      label: "mechanism not yet localized",
      timing: "during a representative void",
      reading: "Pdet remains elevated and flow is low but continuous, without a concordant increase in perineal activity.",
      caution: "The pattern points to increased resistance; it does not demonstrate that the cause is poor coordination, nor does it identify an anatomical lesion."
    },
    question: "Which statement is defensible with these data?",
    answers: [
      ["There is a pattern of increased resistance, but the mechanism needs further localization", true, "Correct. Pressure-flow answers whether there is resistance; EMG, imaging, and anatomy help explain its cause."],
      ["There is dyssynergia because Pdet is high", false, "High pressure does not demonstrate sphincter activation, nor does it by itself provide a neurological context."],
      ["The absence of an EMG increase excludes all obstruction", false, "Anatomical resistance can exist without perineal activation."],
      ["Continuous flow demonstrates normal coordination", false, "Flow can be continuous and still reflect a high-resistance pressure-flow relationship."]
    ]
  }
};

  window.UroDynamicCourseContentEN = Object.freeze({ chapters, scenarios });
})();

(function registerUrodynamicAssessmentUI() {
  const t = window.UroT;

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function setErrorMessage(element, text) {
    if (!element) return;
    element.className = "assessment-message is-error";
    element.innerHTML = `<span class="status-icon" aria-hidden="true"></span><span>${escapeHtml(text)}</span>`;
  }

  function createDownload(filename, type, content) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function createAssessmentUI(options) {
    const {
      model,
      engine,
      state,
      revision,
      elements,
      courseContext,
      save,
      navigateToRemediation,
      onMasteryChange
    } = options;

    function mastery() {
      return engine.calculateMastery(model, state.assessment, courseContext());
    }

    function score(kind) {
      return engine.scoreExam(model[kind], state.assessment[kind]);
    }

    function setSection(section) {
      state.assessment.section = section;
      render();
      save();
    }

    function renderMastery() {
      const current = mastery();
      elements.masterySummary.innerHTML = `
        <span>${t("Dominio global con cobertura", "Overall mastery with coverage")}</span>
        <strong>${current.percent}%</strong>
        <p>${escapeHtml(current.level.label)} · ${t(
          `${current.evidencedCompetencies} de ${current.requiredCompetencies} competencias con evidencia · precisión ${current.accuracyPercent}%`,
          `${current.evidencedCompetencies} of ${current.requiredCompetencies} competencies with evidence · accuracy ${current.accuracyPercent}%`
        )}</p>
      `;
      elements.competencyGrid.innerHTML = current.competencies
        .map(
          (competency) => `
            <article class="competency-item level-${competency.level.id}">
              <header>
                <strong>${escapeHtml(competency.label)}</strong>
                <span>${competency.attempted ? t(`${competency.percent}% de precisión`, `${competency.percent}% accuracy`) : t("Sin evidencia", "No evidence")}</span>
              </header>
              <div class="competency-meter" aria-label="${escapeHtml(competency.label)}: ${competency.percent}%">
                <i style="width:${competency.percent}%"></i>
              </div>
              <p>${escapeHtml(competency.description)}</p>
              <small>${escapeHtml(competency.level.label)} · ${t(`${competency.attempted} evidencias`, `${competency.attempted} evidence ${competency.attempted === 1 ? "item" : "items"}`)}</small>
            </article>
          `
        )
        .join("");
      onMasteryChange(current);
    }

    function examStatusMarkup(kind, label) {
      const result = score(kind);
      const status = state.assessment[kind].submitted
        ? `${result.percent}% · ${result.correct}/${result.total}`
        : t(`${result.answered}/${result.total} respondidas`, `${result.answered}/${result.total} answered`);
      return `
        <article class="assessment-status">
          <span>${label}</span>
          <strong>${status}</strong>
          <p>${state.assessment[kind].submitted ? t("Evaluación completada", "Assessment completed") : t("Evaluación pendiente", "Assessment pending")}</p>
        </article>
      `;
    }

    function renderOverview() {
      const pre = score("pretest");
      const post = score("posttest");
      const delta = state.assessment.pretest.submitted && state.assessment.posttest.submitted
        ? post.percent - pre.percent
        : null;
      const capstone = engine.scoreCapstone(model, state.assessment.capstone);

      elements.content.innerHTML = `
        <section class="assessment-section">
          <header class="assessment-section-head">
            <div>
              <p class="overline">${t("Trayectoria evaluativa", "Assessment pathway")}</p>
              <h4>${t("Una misma rúbrica desde la línea base hasta la respuesta clínica", "One rubric from baseline to clinical answer")}</h4>
            </div>
            <p>${t("El porcentaje refleja evidencia registrada. No equivale por sí solo a certificación clínica.", "The percentage reflects recorded evidence. On its own, it is not clinical certification.")}</p>
          </header>
          <div class="assessment-status-grid">
            ${examStatusMarkup("pretest", t("Pretest", "Pretest"))}
            ${examStatusMarkup("posttest", t("Postest", "Post-test"))}
            <article class="assessment-status">
              <span>${t("Caso final", "Final case")}</span>
              <strong>${state.assessment.capstone.submitted ? t(`${capstone.percent}% automático`, `${capstone.percent}% auto-scored`) : t("Pendiente", "Pending")}</strong>
              <p>${capstone.requiresHumanReview ? t("Texto libre pendiente de revisión humana", "Free text pending human review") : t("Sin respuesta final", "No final answer")}</p>
            </article>
            <article class="assessment-status">
              <span>${t("Cambio pre/post", "Pre/post change")}</span>
              <strong>${delta === null ? t("Sin comparación", "No comparison") : t(`${delta >= 0 ? "+" : ""}${delta} puntos`, `${delta >= 0 ? "+" : ""}${delta} points`)}</strong>
              <p>${t("Comparable porque ambos exámenes cubren los mismos seis dominios.", "Comparable because both tests cover the same six domains.")}</p>
            </article>
          </div>
        </section>

        <section class="assessment-section assessment-actions-band">
          <div>
            <p class="overline">${t("Siguiente evidencia", "Next evidence")}</p>
            <h4>${!state.assessment.pretest.submitted
              ? t("Establece tu línea base", "Set your baseline")
              : !state.assessment.posttest.submitted
                ? t("Completa el recorrido antes del postest", "Complete the course before the post-test")
                : !state.assessment.capstone.submitted
                  ? t("Resuelve un caso desconocido", "Solve an unseen case")
                  : t("Compara tu informe con la rúbrica", "Compare your report with the rubric")}</h4>
          </div>
          <div class="assessment-action-row">
            <button type="button" class="primary-action" data-open-assessment="${!state.assessment.pretest.submitted ? "pretest" : !state.assessment.posttest.submitted ? "posttest" : !state.assessment.capstone.submitted ? "capstone" : "report"}">${t("Continuar evaluación", "Continue assessment")}</button>
            <button type="button" class="secondary-action" data-export-results>${t("Exportar resultados anónimos", "Export anonymous results")}</button>
          </div>
        </section>

        <section class="assessment-section institutional-note">
          <strong>${t("Modo docente local", "Local teaching mode")}</strong>
          <p>${t("La exportación no contiene nombre, correo, RUT ni datos clínicos. La gestión real de cohortes requiere posteriormente un backend autenticado.", "The export contains no name, email, national ID number (RUT), or clinical data. Real cohort management will later require an authenticated backend.")}</p>
        </section>
      `;

      elements.content.querySelectorAll("[data-open-assessment]").forEach((button) => {
        button.addEventListener("click", () => setSection(button.dataset.openAssessment));
      });
      const exportButton = elements.content.querySelector("[data-export-results]");
      exportButton?.addEventListener("click", exportAnonymousResults);
    }

    function errorSummaryMarkup(result) {
      const errors = Object.entries(result.errorCounts).sort((a, b) => b[1] - a[1]);
      if (!errors.length) {
        return `<div class="adaptive-summary good"><strong>${t("Sin errores clasificados", "No classified errors")}</strong><p>${t("Conservaste calidad, contexto y límites en las respuestas enviadas.", "You preserved quality, context, and limits in the submitted answers.")}</p></div>`;
      }
      return `
        <div class="adaptive-summary warn">
          <strong>${t("Patrones que requieren refuerzo", "Patterns that need reinforcement")}</strong>
          <ul>
            ${errors
              .map(([errorId, count]) => {
                const error = model.errorTaxonomy[errorId];
                return `<li><b>${escapeHtml(error.label)}</b><span>${count} ${count === 1 ? t("respuesta", "answer") : t("respuestas", "answers")}</span><p>${escapeHtml(error.microLesson)}</p></li>`;
              })
              .join("")}
          </ul>
        </div>
      `;
    }

    function renderExam(kind) {
      const items = model[kind];
      const examState = state.assessment[kind];
      const result = score(kind);
      const title = kind === "pretest"
        ? t("Pretest estructurado", "Structured pretest")
        : t("Postest estructurado", "Structured post-test");
      const purpose = kind === "pretest"
        ? t("Establece una línea base. Las respuestas correctas se muestran solamente después del envío.", "Sets a baseline. Correct answers are shown only after you submit.")
        : t("Mide los mismos seis dominios con situaciones distintas y permite comparar el cambio.", "Measures the same six domains with different situations so the change can be compared.");

      elements.content.innerHTML = `
        <section class="assessment-section exam-shell">
          <header class="assessment-section-head">
            <div>
              <p class="overline">${kind === "pretest" ? t("Línea base", "Baseline") : t("Medición posterior", "Follow-up measurement")}</p>
              <h4>${title}</h4>
            </div>
            <p>${purpose}</p>
          </header>
          ${examState.submitted ? errorSummaryMarkup(result) : ""}
          <ol class="exam-list">
            ${items
              .map((item, itemIndex) => {
                const selected = Number(examState.answers[item.id]);
                const answered = Number.isInteger(selected);
                const correct = answered && selected === item.correctIndex;
                return `
                  <li class="exam-item ${examState.submitted ? (correct ? "good" : "warn") : ""}">
                    <header>
                      <span>${String(itemIndex + 1).padStart(2, "0")}</span>
                      <div>
                        <small>${escapeHtml(model.domains.find((domain) => domain.id === item.domain)?.label || item.domain)} · ${escapeHtml(model.competencies.find((competency) => competency.id === item.competency)?.label || item.competency)}</small>
                        <strong>${escapeHtml(item.prompt)}</strong>
                      </div>
                    </header>
                    <div class="exam-options">
                      ${item.options
                        .map(
                          (option, optionIndex) => `
                            <label class="${examState.submitted && optionIndex === item.correctIndex ? "correct-option" : ""}">
                              <input type="radio" name="${item.id}" value="${optionIndex}" ${selected === optionIndex ? "checked" : ""} ${examState.submitted ? "disabled" : ""} />
                              <span>${String.fromCharCode(65 + optionIndex)}</span>
                              <b>${escapeHtml(option)}</b>
                            </label>
                          `
                        )
                        .join("")}
                    </div>
                    ${examState.submitted
                      ? `<div class="exam-feedback ${correct ? "good" : "warn"}"><strong>${correct ? t("Lectura correcta", "Correct reading") : escapeHtml(model.errorTaxonomy[item.errorType].label)}</strong><p>${escapeHtml(item.explanation)}</p>${correct ? "" : `<button type="button" class="text-action" data-remediation-chapter="${item.remediation.chapter}" data-remediation-scenario="${item.remediation.scenario}">${t("Abrir caso equivalente", "Open equivalent case")}</button>`}</div>`
                      : ""}
                  </li>
                `;
              })
              .join("")}
          </ol>
          <footer class="assessment-submit-row">
            <span>${t(`${result.answered} de ${result.total} respondidas`, `${result.answered} of ${result.total} answered`)}</span>
            ${examState.submitted
              ? `<button type="button" class="secondary-action" data-reset-exam="${kind}">${kind === "pretest" ? t("Reiniciar pretest", "Reset pretest") : t("Reiniciar postest", "Reset post-test")}</button>`
              : `<button type="button" class="primary-action" data-submit-exam="${kind}">${t("Enviar evaluación", "Submit assessment")}</button>`}
          </footer>
          <div class="assessment-message" id="assessmentMessage"></div>
        </section>
      `;

      if (!examState.submitted) {
        elements.content.querySelectorAll('input[type="radio"]').forEach((input) => {
          input.addEventListener("change", () => {
            examState.answers[input.name] = Number(input.value);
            save();
            renderMastery();
            const message = elements.content.querySelector("#assessmentMessage");
            const updated = score(kind);
            if (message) message.textContent = t(`${updated.answered} de ${updated.total} respondidas.`, `${updated.answered} of ${updated.total} answered.`);
          });
        });
      }

      elements.content.querySelector("[data-submit-exam]")?.addEventListener("click", () => {
        const current = score(kind);
        if (!current.complete) {
          setErrorMessage(elements.content.querySelector("#assessmentMessage"), t("Responde todos los reactivos antes de enviar.", "Answer every item before submitting."));
          return;
        }
        examState.submitted = true;
        examState.completedAt = new Date().toISOString();
        save();
        render();
      });

      elements.content.querySelector("[data-reset-exam]")?.addEventListener("click", () => {
        state.assessment[kind] = engine.createDefaultAssessmentState(model)[kind];
        save();
        render();
      });

      elements.content.querySelectorAll("[data-remediation-chapter]").forEach((button) => {
        button.addEventListener("click", () => {
          navigateToRemediation(button.dataset.remediationChapter, button.dataset.remediationScenario);
        });
      });
    }

    function capstoneTraceMarkup() {
      const position = state.assessment.capstone.eventPosition;
      const marker = Number.isFinite(position)
        ? `<line class="capstone-marker" x1="${70 + position * 820}" y1="42" x2="${70 + position * 820}" y2="294"></line>`
        : "";
      return `
        <svg id="capstoneTrace" class="capstone-trace" viewBox="0 0 960 330" role="img" tabindex="0" aria-label="${t("Caso final sintético con cuatro señales y un cambio del canal abdominal", "Synthetic final case with four signals and a change in the abdominal channel")}">
          <title>${t("Caso final sintético", "Synthetic final case")}</title>
          <desc>${t("Durante el llenado, la presión abdominal cambia de línea de base después de un cambio de posición mientras la presión vesical permanece relativamente estable.", "During filling, abdominal pressure shifts its baseline after a change in position while vesical pressure stays relatively stable.")}</desc>
          <g class="capstone-grid">
            <line x1="70" y1="82" x2="890" y2="82"></line>
            <line x1="70" y1="148" x2="890" y2="148"></line>
            <line x1="70" y1="214" x2="890" y2="214"></line>
            <line x1="70" y1="280" x2="890" y2="280"></line>
          </g>
          <g class="capstone-labels">
            <text x="12" y="86">Pves</text>
            <text x="12" y="152">Pabd</text>
            <text x="12" y="218">Pdet</text>
            <text x="12" y="284">${t("Flujo", "Flow")}</text>
          </g>
          <rect class="capstone-position-band" x="496" y="38" width="82" height="246"></rect>
          <path class="capstone-line pves" d="M70 82 C220 81 360 82 490 81 C620 82 750 81 890 80"></path>
          <path class="capstone-line pabd" d="M70 148 C220 147 360 149 500 148 L514 180 C630 181 760 180 890 180"></path>
          <path class="capstone-line pdet" d="M70 214 C220 214 360 213 500 214 L514 182 C630 181 760 181 890 180"></path>
          <path class="capstone-line flow" d="M70 280 L890 280"></path>
          ${marker}
        </svg>
      `;
    }

    function renderCapstone() {
      const capstoneState = state.assessment.capstone;
      const caseData = model.capstoneCase;
      const capstoneScore = engine.scoreCapstone(model, capstoneState);

      elements.content.innerHTML = `
        <section class="assessment-section capstone-shell">
          <header class="assessment-section-head">
            <div>
              <p class="overline">${t("Evaluación auténtica", "Authentic assessment")}</p>
              <h4>${escapeHtml(caseData.title)}</h4>
              <div class="trace-case-meta">
                <span>${caseData.synthetic ? t("Caso sintético", "Synthetic case") : t("Caso gobernado", "Governed case")}</span>
                <span>${t("Nivel integrador", "Integrative level")}</span>
              </div>
            </div>
            <p>${t("Caso sintético desconocido. Los textos libres requieren revisión humana.", "Unseen synthetic case. Free-text answers require human review.")}</p>
          </header>
          <div class="capstone-context">
            <strong>${t("Pregunta clínica", "Clinical question")}</strong>
            <p>${escapeHtml(caseData.question)}</p>
            <strong>${t("Contexto", "Context")}</strong>
            <p>${escapeHtml(caseData.context)}</p>
          </div>
          <div class="capstone-trace-wrap">
            ${capstoneTraceMarkup()}
            <p id="capstoneEventStatus">${Number.isFinite(capstoneState.eventPosition)
              ? t(`Marca registrada en ${Math.round(capstoneState.eventPosition * 100)}% del trazado.`, `Mark recorded at ${Math.round(capstoneState.eventPosition * 100)}% of the tracing.`)
              : t("Marca sobre el trazado el inicio del evento que limita la interpretación. También puedes usar las flechas y Enter.", "On the tracing, mark the onset of the event that limits interpretation. You can also use the arrow keys and Enter.")}</p>
          </div>
          <div class="capstone-questions">
            ${caseData.structuredQuestions
              .map(
                (question) => `
                  <fieldset>
                    <legend>${escapeHtml(question.prompt)}</legend>
                    ${question.options
                      .map(
                        (option, index) => `
                          <label>
                            <input type="radio" name="capstone-${question.id}" value="${index}" ${Number(capstoneState.answers[question.id]) === index ? "checked" : ""} ${capstoneState.submitted ? "disabled" : ""} />
                            <span>${String.fromCharCode(65 + index)}</span>
                            <b>${escapeHtml(option)}</b>
                          </label>
                        `
                      )
                      .join("")}
                  </fieldset>
                `
              )
              .join("")}
            ${["inference", "limit", "response"]
              .map((fieldId) => {
                const field = model.reportFields.find((item) => item.id === fieldId);
                return `
                  <label class="capstone-text-field">
                    <strong>${escapeHtml(field.label)}</strong>
                    <span>${escapeHtml(field.prompt)}</span>
                    <textarea data-capstone-text="${fieldId}" rows="4" ${capstoneState.submitted ? "disabled" : ""}>${escapeHtml(capstoneState.answers[fieldId] || "")}</textarea>
                  </label>
                `;
              })
              .join("")}
          </div>
          ${capstoneState.submitted
            ? `
              <section class="capstone-result">
                <header><strong>${t(`${capstoneScore.percent}% en componentes automáticos`, `${capstoneScore.percent}% on auto-scored components`)}</strong><span>${t("Texto libre: revisión humana requerida", "Free text: human review required")}</span></header>
                <dl>
                  ${Object.entries(caseData.expertReport)
                    .map(([key, value]) => `<div><dt>${escapeHtml(model.competencies.find((item) => item.id === key)?.label || key)}</dt><dd>${escapeHtml(value)}</dd></div>`)
                    .join("")}
                </dl>
                <label class="review-check"><input type="checkbox" id="capstoneReviewed" ${capstoneState.reviewed ? "checked" : ""} /> ${t("Comparé mi respuesta con cada criterio de la rúbrica.", "I compared my answer with each rubric criterion.")}</label>
              </section>
            `
            : ""}
          <footer class="assessment-submit-row">
            <span>${t(`${capstoneScore.attempted} de ${capstoneScore.total} componentes automáticos respondidos`, `${capstoneScore.attempted} of ${capstoneScore.total} auto-scored components answered`)}</span>
            ${capstoneState.submitted
              ? `<button type="button" class="secondary-action" data-reset-capstone>${t("Reiniciar caso", "Reset case")}</button>`
              : `<button type="button" class="primary-action" data-submit-capstone>${t("Comparar con la rúbrica", "Compare with the rubric")}</button>`}
          </footer>
          <div class="assessment-message" id="assessmentMessage"></div>
        </section>
      `;

      if (!capstoneState.submitted) {
        elements.content.querySelectorAll('input[name^="capstone-"]').forEach((input) => {
          input.addEventListener("change", () => {
            capstoneState.answers[input.name.replace("capstone-", "")] = Number(input.value);
            save();
          });
        });
        elements.content.querySelectorAll("[data-capstone-text]").forEach((textarea) => {
          textarea.addEventListener("input", () => {
            capstoneState.answers[textarea.dataset.capstoneText] = textarea.value;
            save();
          });
        });

        const trace = elements.content.querySelector("#capstoneTrace");
        let keyboardPosition = Number.isFinite(capstoneState.eventPosition) ? capstoneState.eventPosition : 0.5;
        function setEventPosition(position) {
          capstoneState.eventPosition = Math.max(0, Math.min(1, position));
          save();
          renderCapstone();
        }
        trace.addEventListener("click", (event) => {
          const rect = trace.getBoundingClientRect();
          setEventPosition((event.clientX - rect.left) / rect.width);
        });
        trace.addEventListener("keydown", (event) => {
          if (!["ArrowLeft", "ArrowRight", "Enter", " "].includes(event.key)) return;
          event.preventDefault();
          if (event.key === "ArrowLeft") keyboardPosition = Math.max(0, keyboardPosition - 0.02);
          if (event.key === "ArrowRight") keyboardPosition = Math.min(1, keyboardPosition + 0.02);
          if (event.key === "Enter" || event.key === " ") setEventPosition(keyboardPosition);
          const status = elements.content.querySelector("#capstoneEventStatus");
          if (status && !["Enter", " "].includes(event.key)) {
            status.textContent = t(
              `Cursor de teclado en ${Math.round(keyboardPosition * 100)}%. Presiona Enter para marcar.`,
              `Keyboard cursor at ${Math.round(keyboardPosition * 100)}%. Press Enter to mark.`
            );
          }
        });
      }

      elements.content.querySelector("[data-submit-capstone]")?.addEventListener("click", () => {
        const current = engine.scoreCapstone(model, capstoneState);
        if (!current.complete) {
          setErrorMessage(
            elements.content.querySelector("#assessmentMessage"),
            t(
              "Completa las tres preguntas, marca el evento y redacta inferencia, límite y respuesta con al menos 20 caracteres.",
              "Complete the three questions, mark the event, and write the inference, limit, and answer with at least 20 characters each."
            )
          );
          return;
        }
        capstoneState.submitted = true;
        capstoneState.completedAt = new Date().toISOString();
        save();
        render();
      });
      elements.content.querySelector("[data-reset-capstone]")?.addEventListener("click", () => {
        state.assessment.capstone = engine.createDefaultAssessmentState(model).capstone;
        save();
        render();
      });
      elements.content.querySelector("#capstoneReviewed")?.addEventListener("change", (event) => {
        capstoneState.reviewed = event.target.checked;
        save();
        renderMastery();
      });
    }

    function reportCompleteness() {
      const fields = Object.values(state.assessment.report.fields);
      return fields.filter((value) => String(value).trim().length >= 20).length;
    }

    function reportAsText() {
      return [
        t("UroDynaMic Tutor - Informe razonado", "UroDynaMic Tutor - Reasoned report"),
        t(`Revisión: ${revision}`, `Revision: ${revision}`),
        "",
        ...model.reportFields.flatMap((field) => [
          field.label.toUpperCase(),
          String(state.assessment.report.fields[field.id] || "").trim() || t("[Sin completar]", "[Not completed]"),
          ""
        ]),
        t("Material educativo. Requiere revisión humana antes de cualquier uso clínico.", "Educational material. Requires human review before any clinical use.")
      ].join("\r\n");
    }

    function renderReport() {
      const reportState = state.assessment.report;
      const complete = reportCompleteness();
      elements.content.innerHTML = `
        <section class="assessment-section report-builder">
          <header class="assessment-section-head">
            <div>
              <p class="overline">${t("Constructor de informe razonado", "Reasoned report builder")}</p>
              <h4>${t("Ocho pasos antes de redactar una conclusión", "Eight steps before writing a conclusion")}</h4>
            </div>
            <p>${t(`${complete} de ${model.reportFields.length} campos suficientemente desarrollados.`, `${complete} of ${model.reportFields.length} fields sufficiently developed.`)}</p>
          </header>
          <div class="report-fields">
            ${model.reportFields
              .map(
                (field, index) => `
                  <label>
                    <span>${String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>${escapeHtml(field.label)}</strong>
                      <small>${escapeHtml(field.prompt)}</small>
                      <textarea data-report-field="${field.id}" rows="4">${escapeHtml(reportState.fields[field.id])}</textarea>
                      ${reportState.compared ? `<aside><b>${t("Rúbrica experta", "Expert rubric")}</b><p>${escapeHtml(model.capstoneCase.expertReport[field.id])}</p></aside>` : ""}
                    </div>
                  </label>
                `
              )
              .join("")}
          </div>
          <footer class="assessment-submit-row">
            <span>${t("La plataforma mide completitud, no valida automáticamente el juicio clínico.", "The platform measures completeness; it does not automatically validate clinical judgment.")}</span>
            <div class="assessment-action-row">
              <button type="button" class="secondary-action" data-compare-report>${reportState.compared ? t("Ocultar rúbrica", "Hide rubric") : t("Comparar con rúbrica", "Compare with rubric")}</button>
              <button type="button" class="primary-action" data-download-report>${t("Descargar borrador", "Download draft")}</button>
            </div>
          </footer>
        </section>
      `;

      elements.content.querySelectorAll("[data-report-field]").forEach((textarea) => {
        textarea.addEventListener("input", () => {
          reportState.fields[textarea.dataset.reportField] = textarea.value;
          reportState.updatedAt = new Date().toISOString();
          save();
        });
      });
      elements.content.querySelector("[data-compare-report]")?.addEventListener("click", () => {
        reportState.compared = !reportState.compared;
        save();
        renderReport();
      });
      elements.content.querySelector("[data-download-report]")?.addEventListener("click", () => {
        createDownload(
          t("UroDynaMic_Tutor_informe_razonado.txt", "UroDynaMic_Tutor_reasoned_report.txt"),
          "text/plain;charset=utf-8",
          reportAsText()
        );
      });
    }

    function renderInstructor() {
      const instructor = model.instructorMode;
      elements.content.innerHTML = `
        <section class="assessment-section instructor-view">
          <header class="assessment-section-head">
            <div>
              <p class="overline">${t("Modo docente e institucional", "Teaching and institutional mode")}</p>
              <h4>${t("Implementar el curso con objetivos y evidencia comparables", "Implement the course with comparable objectives and evidence")}</h4>
            </div>
            <p>${escapeHtml(instructor.cohortPolicy)}</p>
          </header>
          <dl class="instructor-meta">
            <div><dt>${t("Audiencia", "Audience")}</dt><dd>${escapeHtml(instructor.audience)}</dd></div>
            <div><dt>${t("Duración sugerida", "Suggested duration")}</dt><dd>${escapeHtml(instructor.suggestedDuration)}</dd></div>
          </dl>
          <div class="instructor-columns">
            <section>
              <h5>${t("Prerrequisitos", "Prerequisites")}</h5>
              <ul>${instructor.prerequisites.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </section>
            <section>
              <h5>${t("Resultados de aprendizaje", "Learning outcomes")}</h5>
              <ul>${instructor.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
            </section>
          </div>
          <section class="instructor-sequence">
            <h5>${t("Secuencia recomendada", "Recommended sequence")}</h5>
            <ol>
              <li><span>01</span><div><strong>${t("Línea base", "Baseline")}</strong><p>${t("Aplicar el pretest sin mostrar respuestas correctas.", "Give the pretest without showing the correct answers.")}</p></div></li>
              <li><span>02</span><div><strong>${t("Práctica progresiva", "Progressive practice")}</strong><p>${t("Recorrer casos básicos y luego intermedios, usando remediación según el tipo de error.", "Work through basic and then intermediate cases, using remediation matched to the error type.")}</p></div></li>
              <li><span>03</span><div><strong>${t("Medición posterior", "Follow-up measurement")}</strong><p>${t("Aplicar el postest con los mismos seis dominios y comparar el cambio.", "Give the post-test on the same six domains and compare the change.")}</p></div></li>
              <li><span>04</span><div><strong>${t("Evaluación auténtica", "Authentic assessment")}</strong><p>${t("Revisar humanamente el caso final y el informe razonado con la rúbrica de ocho pasos.", "Have a person review the final case and the reasoned report against the eight-step rubric.")}</p></div></li>
            </ol>
          </section>
          <footer class="assessment-submit-row">
            <p>${t("El archivo se descarga en este equipo. No se envía a ningún servidor.", "The file downloads to this device. It is not sent to any server.")}</p>
            <button type="button" class="primary-action" data-export-results>${t("Exportar resultado anónimo", "Export anonymous result")}</button>
          </footer>
        </section>
      `;
      elements.content.querySelector("[data-export-results]")?.addEventListener("click", exportAnonymousResults);
    }

    function exportAnonymousResults() {
      const payload = engine.buildAnonymousExport(model, state.assessment, courseContext(), revision);
      createDownload(
        t(
          `urodynamic-tutor-resultados-anonimos-${new Date().toISOString().slice(0, 10)}.json`,
          `urodynamic-tutor-anonymous-results-${new Date().toISOString().slice(0, 10)}.json`
        ),
        "application/json;charset=utf-8",
        JSON.stringify(payload, null, 2)
      );
    }

    function render() {
      renderMastery();
      elements.tabs.forEach((button) => {
        const active = button.dataset.assessmentSection === state.assessment.section;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      const renderers = {
        overview: renderOverview,
        pretest: () => renderExam("pretest"),
        posttest: () => renderExam("posttest"),
        capstone: renderCapstone,
        report: renderReport,
        instructor: renderInstructor
      };
      (renderers[state.assessment.section] || renderOverview)();
    }

    elements.tabs.forEach((button) => {
      button.addEventListener("click", () => setSection(button.dataset.assessmentSection));
    });

    return {
      render,
      renderMastery,
      exportAnonymousResults
    };
  }

  window.UroDynamicAssessmentUI = Object.freeze({ createAssessmentUI });
})();

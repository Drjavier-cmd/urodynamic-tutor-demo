const feedback = document.getElementById("caseFeedback");
const answers = document.querySelectorAll(".answer");
const t = window.UroT;

answers.forEach((answer) => {
  answer.addEventListener("click", () => {
    const isCorrect = answer.dataset.correct === "true";

    answers.forEach((item) => {
      item.classList.remove("selected", "incorrect");
    });

    answer.classList.add(isCorrect ? "selected" : "incorrect");
    feedback.className = `feedback ${isCorrect ? "good" : "warn"}`;
    feedback.textContent = isCorrect
      ? t(
          "Correcto: primero se compara Pves con Pabd antes de inferir actividad detrusoriana.",
          "Correct: compare Pves with Pabd before inferring detrusor activity."
        )
      : t(
          "Lectura insegura: esa respuesta salta desde una señal medida hacia una conclusión que el segmento no sostiene.",
          "Unsafe reading: that answer jumps from a measured signal to a conclusion this segment does not support."
        );
  });
});

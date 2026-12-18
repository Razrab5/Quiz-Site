
const scoreElement = document.getElementById("score");
const totalElement = document.getElementById("total");
const messageElement = document.getElementById("result-message");
const percentageElement = document.getElementById("percentage");

const score = Number(localStorage.getItem("quizScore"));
const total = Number(localStorage.getItem("quizTotal"));

if (
    localStorage.getItem("quizScore") === null ||
    localStorage.getItem("quizTotal") === null ||
    !Number.isFinite(score) ||
    !Number.isFinite(total) ||
    total <= 0 ||
    score < 0 ||
    score > total
) {
    scoreElement.textContent = "—";
    totalElement.textContent = "нет данных";
    messageElement.textContent = "Сначала пройди викторину!";
    percentageElement.textContent = "";

} else {
    const percentage = Math.round((score / total) * 100);

    scoreElement.textContent = score;
    totalElement.textContent = `из ${total}`;
    percentageElement.textContent = `Твой результат: ${percentage}%`;

    if (percentage === 100) {
        messageElement.textContent = "Идеальный результат! 🏆";
    } else if (percentage >= 70) {
        messageElement.textContent = "Отличная работа! 🔥";
    } else if (percentage >= 40) {
        messageElement.textContent = "Неплохо! Есть куда расти! 👍";
    } else {
        messageElement.textContent = "Не сдавайся! Попробуй ещё раз! 💪";
    }
}

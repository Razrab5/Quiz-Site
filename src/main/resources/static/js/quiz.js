
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const questionCounter = document.getElementById("question-counter");
const questionCategory = document.getElementById("question-category");
const progressFill = document.getElementById("progress-fill");
const message = document.getElementById("quiz-message");
const nextButton = document.getElementById("next-button");

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let userAnswers = [];
let playerName = localStorage.getItem("quizPlayerName") || "Игрок";

async function loadQuestions() {
    try {
        const response = await fetch("/api/questions");

        if (!response.ok) {
            throw new Error("Не удалось загрузить вопросы");
        }

        questions = await response.json();

        if (questions.length === 0) {
            questionText.textContent = "Пока нет доступных вопросов.";
            questionCounter.textContent = "0 вопросов";
            message.textContent = "Сначала добавьте вопросы в базу данных.";
            return;
        }

        userAnswers = new Array(questions.length).fill(null);
        showQuestion();

    } catch (error) {
        questionText.textContent = "Ошибка загрузки вопросов";
        message.textContent = "Проверь, запущен ли сервер.";
        console.error(error);
    }
}

function showQuestion() {
    selectedAnswer = null;

    const question = questions[currentQuestionIndex];

    questionText.textContent = question.text;

    questionCounter.textContent =
        `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;

    questionCategory.textContent =
        question.category || "Общие знания";

    progressFill.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    answersContainer.innerHTML = "";
    message.textContent = "";

    nextButton.disabled = true;
    nextButton.textContent =
        currentQuestionIndex === questions.length - 1
            ? "Завершить викторину"
            : "Следующий вопрос";

    const options = [
        { key: "A", text: question.optionA },
        { key: "B", text: question.optionB },
        { key: "C", text: question.optionC },
        { key: "D", text: question.optionD }
    ];

    options.forEach(option => {
        const button = document.createElement("button");

        button.className = "answer-option";
        button.textContent = `${option.key}. ${option.text}`;

        button.addEventListener("click", () => {
            selectAnswer(option.key, button);
        });

        answersContainer.appendChild(button);
    });
}

async function selectAnswer(answer, selectedButton) {
    if (selectedAnswer !== null) {
        return;
    }

    selectedAnswer = answer;
    userAnswers[currentQuestionIndex] = answer;

    const buttons =
        answersContainer.querySelectorAll(".answer-option");

    buttons.forEach(button => {
        button.disabled = true;
    });

    try {
        const response = await fetch("/api/check-answer", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                questionId: questions[currentQuestionIndex].id,
                answer: answer
            })
        });

        if (!response.ok) {
            throw new Error("Не удалось проверить ответ");
        }

        const result = await response.json();

        if (result.correct) {
            score++;
            selectedButton.classList.add("correct");
            message.textContent = "Правильно! Отличная работа!";
        } else {
            selectedButton.classList.add("wrong");
            message.textContent = "Неправильно! Попробуй следующий вопрос.";
        }

        nextButton.disabled = false;

    } catch (error) {
        console.error(error);
        message.textContent = "Ошибка проверки ответа. Попробуй обновить страницу.";
    }
}

async function finishQuiz() {
    questionText.textContent = "Викторина завершена!";
    answersContainer.innerHTML = "";

    questionCounter.textContent = "Результат";
    questionCategory.textContent = "";

    progressFill.style.width = "100%";

    nextButton.disabled = true;
    nextButton.style.display = "none";

    message.textContent = "Сохраняем результат...";

    try {
        const response = await fetch("/api/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                playerName: playerName,
                questionIds: questions.map(q => q.id),
                answers: userAnswers
            })
        });

        if (!response.ok) {
            throw new Error("Не удалось сохранить результат");
        }

        const result = await response.json();

        localStorage.setItem("quizScore", result.score);
        localStorage.setItem("quizTotal", result.totalQuestions);

       window.location.href = "/result.html";

    } catch (error) {
        console.error(error);
        message.textContent =
            `Результат: ${score} из ${questions.length}. Не удалось сохранить его на сервере.`;
    }
}

nextButton.addEventListener("click", () => {
    if (selectedAnswer === null) {
        return;
    }

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        finishQuiz();
    }
});

loadQuestions();


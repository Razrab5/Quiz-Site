
const username = localStorage.getItem("quizPlayerName");
const score = localStorage.getItem("quizScore");
const total = localStorage.getItem("quizTotal");

const profileUsername = document.getElementById("profile-username");
const usernameValue = document.getElementById("username-value");
const lastScore = document.getElementById("last-score");

const logoutButton = document.getElementById("logout-button");
const settingsMessage = document.getElementById("settings-message");

// Показываем имя пользователя
if (username) {
    profileUsername.textContent = username;
    usernameValue.textContent = username;
} else {
    profileUsername.textContent = "Гость";
    usernameValue.textContent = "Не выполнен вход";
}

// Показываем последний результат
if (score !== null && total !== null) {
    lastScore.textContent = `${score} из ${total}`;
} else {
    lastScore.textContent = "Нет результатов";
}

// Выход из аккаунта
logoutButton.addEventListener("click", () => {
    localStorage.removeItem("quizPlayerName");

    settingsMessage.textContent = "Вы вышли из аккаунта.";

    setTimeout(() => {
        window.location.href = "/login.html";
    }, 1000);
});

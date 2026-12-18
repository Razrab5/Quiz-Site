
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

const authMessage = document.getElementById("auth-message");

function showLogin() {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");

    loginTab.classList.add("active");
    registerTab.classList.remove("active");

    authMessage.textContent = "";
}

function showRegister() {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");

    registerTab.classList.add("active");
    loginTab.classList.remove("active");

    authMessage.textContent = "";
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;

    authMessage.textContent = "Проверяем данные...";

    try {
        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message || "Не удалось войти");
        }

        localStorage.setItem("quizPlayerName", username);

        authMessage.textContent = message;

        setTimeout(() => {
            window.location.href = "/quiz.html";
        }, 1000);

    } catch (error) {
        authMessage.textContent = error.message;
    }
});

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("register-username").value.trim();
    const email = document.getElementById("register-email").value.trim();
    const password = document.getElementById("register-password").value;

    authMessage.textContent = "Создаём аккаунт...";

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username,
                email: email,
                password: password
            })
        });

        const message = await response.text();

        if (!response.ok) {
            throw new Error(message || "Не удалось зарегистрироваться");
        }

        localStorage.setItem("quizPlayerName", username);

        authMessage.textContent = "Аккаунт создан! Теперь можно войти.";

        registerForm.reset();

        setTimeout(() => {
            showLogin();
            document.getElementById("login-username").value = username;
        }, 1200);

    } catch (error) {
        authMessage.textContent = error.message;
    }
});


const leaderboardBody = document.getElementById("leaderboard-body");
const leaderboardMessage = document.getElementById("leaderboard-message");

async function loadLeaderboard() {
    try {
        leaderboardBody.innerHTML = `
            <tr>
                <td colspan="4" class="loading-message">
                    Загружаем рейтинг...
                </td>
            </tr>
        `;

        const response = await fetch("/api/leaderboard");

        if (!response.ok) {
            throw new Error("Ошибка загрузки рейтинга");
        }

        const players = await response.json();

        leaderboardBody.innerHTML = "";

        if (players.length === 0) {
            leaderboardBody.innerHTML = `
                <tr>
                    <td colspan="4" class="loading-message">
                        Пока никто не прошёл викторину.
                    </td>
                </tr>
            `;
            return;
        }

        players.forEach(player => {
            const row = document.createElement("tr");

            const rankCell = document.createElement("td");
            const nameCell = document.createElement("td");
            const scoreCell = document.createElement("td");
            const dateCell = document.createElement("td");

            const rank = Number(player.rank);

            if (rank === 1) {
                rankCell.textContent = "🥇 1";
            } else if (rank === 2) {
                rankCell.textContent = "🥈 2";
            } else if (rank === 3) {
                rankCell.textContent = "🥉 3";
            } else {
                rankCell.textContent = rank;
            }

            nameCell.textContent = player.playerName || "Игрок";

            scoreCell.textContent =
                `${player.score} / ${player.totalQuestions}`;

            dateCell.textContent = player.createdAt
                ? new Date(player.createdAt).toLocaleDateString("ru-RU")
                : "—";

            row.appendChild(rankCell);
            row.appendChild(nameCell);
            row.appendChild(scoreCell);
            row.appendChild(dateCell);

            leaderboardBody.appendChild(row);
        });

    } catch (error) {
        console.error(error);

        leaderboardBody.innerHTML = `
            <tr>
                <td colspan="4" class="loading-message">
                    Не удалось загрузить рейтинг.
                </td>
            </tr>
        `;

        leaderboardMessage.textContent =
            "Проверь, запущен ли сервер.";
    }
}

loadLeaderboard();

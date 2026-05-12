import { getCurrentUser, logoutUser, getFavorites, removeFavorite } from "./auth.js";

function loadDashboard() {
    const user = getCurrentUser();

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    document.getElementById("welcome").textContent = `Dobrodošao, ${user}!`;

    document.getElementById("logout-btn").addEventListener("click", () => {
        logoutUser();
        window.location.href = "login.html";
    });

    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById("favorites");
    const favorites = getFavorites();

    if (favorites.length === 0) {
        container.textContent = "Nemaš omiljenih timova.";
        return;
    }

    container.innerHTML = "";
    favorites.forEach(team => {
        const div = document.createElement("div");
        div.classList.add("league-card");
        div.innerHTML = `
            <h3>${team.name}</h3>
            <button class="remove-btn" data-id="${team.id}">Ukloni</button>
        `;
        div.querySelector(".remove-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            removeFavorite(team.id);
            renderFavorites();
        });
        div.addEventListener("click", () => {
            window.location.href = `team.html?id=${team.id}`;
        });
        container.appendChild(div);
    });
}

loadDashboard();
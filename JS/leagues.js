import { getCompetitions } from "./api.js";

async function loadLeagues() {
    try {
        const competitions = await getCompetitions();
        const container = document.getElementById("leagues");

        if (!competitions || competitions.length === 0) {
            container.textContent = "Nema dostupnih takmičenja.";
            return;
        }

        container.innerHTML = "";

        competitions.forEach(league => {
            const div = document.createElement("div");
            div.classList.add("league-card");

            div.innerHTML = `
                <h3>${league.name}</h3>
                <p>${league.area.name}</p>
            `;

            div.addEventListener("click", function () {
                window.location.href = "standings.html?id=" + league.id;
            });

            container.appendChild(div);
        });

    } catch (error) {
        console.error("Greška pri učitavanju liga:", error);
        document.getElementById("leagues").textContent = "Greška: " + error.message;
    }
}

loadLeagues();
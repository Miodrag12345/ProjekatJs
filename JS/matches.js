async function fetchWithProxy(url) {
    const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url + "?token=55fff31365b3450aa5ae1075f4545b8f")}`;
    const response = await fetch(proxyUrl);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return JSON.parse(data.contents);
}

async function loadMatches() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        document.getElementById("rounds").textContent = "Nije pronađen ID takmičenja.";
        return;
    }

    try {
        const data = await fetchWithProxy(`https://api.football-data.org/v4/competitions/${id}/matches`);

        if (data.competition) {
            document.getElementById("competition-name").textContent = data.competition.name + " - Utakmice";
            document.title = data.competition.name;
        }

        const allMatches = data.matches;

        renderMatches(allMatches);

        document.getElementById("btn-all").addEventListener("click", () => {
            setActive("btn-all");
            renderMatches(allMatches);
        });

        document.getElementById("btn-finished").addEventListener("click", () => {
            setActive("btn-finished");
            renderMatches(allMatches.filter(m => m.status === "FINISHED"));
        });

        document.getElementById("btn-scheduled").addEventListener("click", () => {
            setActive("btn-scheduled");
            renderMatches(allMatches.filter(m => m.status === "SCHEDULED" || m.status === "TIMED"));
        });

    } catch (error) {
        document.getElementById("rounds").textContent = `Greška: ${error.message}`;
        console.error(error);
    }
}

function setActive(btnId) {
    document.querySelectorAll("#filters button").forEach(b => b.classList.remove("active"));
    document.getElementById(btnId).classList.add("active");
}

function renderMatches(matches) {
    const container = document.getElementById("rounds");
    container.innerHTML = "";

    if (!matches || matches.length === 0) {
        container.textContent = "Nema utakmica.";
        return;
    }

    const rounds = {};
    matches.forEach(match => {
        const round = match.matchday ? `Kolo ${match.matchday}` : "Ostalo";
        if (!rounds[round]) rounds[round] = [];
        rounds[round].push(match);
    });

    Object.entries(rounds).forEach(([round, roundMatches]) => {
        const roundDiv = document.createElement("div");
        roundDiv.classList.add("round");

        const title = document.createElement("h2");
        title.textContent = round;
        roundDiv.appendChild(title);

        roundMatches.forEach(match => {
            const card = document.createElement("div");
            card.classList.add("match-card");

            const date = new Date(match.utcDate);
            const dateStr = date.toLocaleDateString("sr-RS");
            const timeStr = date.toLocaleTimeString("sr-RS", { hour: "2-digit", minute: "2-digit" });

            const score = match.status === "FINISHED"
                ? `${match.score.fullTime.home} - ${match.score.fullTime.away}`
                : `${dateStr} u ${timeStr}`;

            const stadium = match.venue ? `🏟️ ${match.venue}` : "";

            card.innerHTML = `
                <div class="match-teams">
                    <span class="home">${match.homeTeam.name}</span>
                    <span class="score">${score}</span>
                    <span class="away">${match.awayTeam.name}</span>
                </div>
                <div class="match-info">${stadium}</div>
            `;

            if (match.status === "FINISHED") {
                card.style.borderLeft = "4px solid green";
            } else {
                card.style.borderLeft = "4px solid #aaa";
            }

            roundDiv.appendChild(card);
        });

        container.appendChild(roundDiv);
    });
}

loadMatches();
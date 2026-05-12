const TOKEN = "55fff31365b3450aa5ae1075f4545b8f";

async function fetchWithProxy(url) {
    const API_URL = "https://api.codetabs.com/v1/proxy/?quest=";
    const response = await fetch(API_URL + url + `?token=${TOKEN}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
}

async function loadStandings() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        document.getElementById("standings").textContent = "Nije pronađen ID takmičenja.";
        return;
    }

    try {
        const data = await fetchWithProxy(`https://api.football-data.org/v4/competitions/${id}/standings`);
        console.log("API odgovor:", data);

        const container = document.getElementById("standings");

        if (!data.standings || data.standings.length === 0) {
            container.textContent = "Tabela nije dostupna za ovo takmičenje.";
            return;
        }

        if (data.competition) {
            document.getElementById("competition-name").textContent = data.competition.name;
            document.title = data.competition.name;
        }

        const standings = data.standings[0].table;
        const totalTeams = standings.length;

        const table = document.createElement("table");
        table.innerHTML = `
            <tr>
                <th>#</th>
                <th>Tim</th>
                <th>Odigrano</th>
                <th>Pobede</th>
                <th>Remi</th>
                <th>Porazi</th>
                <th>Gol razlika</th>
                <th>Bodovi</th>
            </tr>
        `;

        standings.forEach(row => {
            const tr = document.createElement("tr");

            tr.innerHTML = `
                <td>${row.position}</td>
                <td>${row.team.name}</td>
                <td>${row.playedGames}</td>
                <td>${row.won}</td>
                <td>${row.draw}</td>
                <td>${row.lost}</td>
                <td>${row.goalDifference}</td>
                <td>${row.points}</td>
            `;

            if (row.position === 1) {
                tr.style.backgroundColor = "gold";
                tr.style.fontWeight = "bold";
            } else if (row.position > totalTeams - 3) {
                tr.style.backgroundColor = "#ffcccc";
            }

            tr.style.cursor = "pointer";
            tr.addEventListener("click", () => {
                window.location.href = `team.html?id=${row.team.id}`;
            });

            table.appendChild(tr);
        });

        container.appendChild(table);
        document.getElementById("matches-link").href = `matches.html?id=${id}`;

    } catch (error) {
        document.getElementById("standings").textContent = `Greška: ${error.message}`;
        console.error(error);
    }
}

loadStandings();
import { getCurrentUser, addFavorite } from "./auth.js";

const TOKEN = "55fff31365b3450aa5ae1075f4545b8f";
const API_URL = "https://api.codetabs.com/v1/proxy/?quest=https://api.football-data.org";

async function fetchAPI(endpoint) {
    const response = await fetch(API_URL + endpoint + `?token=${TOKEN}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
}

async function loadTeam() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id) {
        document.getElementById("team-info").textContent = "Nije pronađen ID tima.";
        return;
    }

    try {
        const data = await fetchAPI(`/v4/teams/${id}`);
        console.log("Team data:", data);

        const info = document.getElementById("team-info");

        info.innerHTML = `
            <div class="team-header">
                <img src="${data.crest}" alt="${data.name}" width="100">
                <div>
                    <h1>${data.name}</h1>
                    <p>🏟️ ${data.venue || "Nepoznat stadion"}</p>
                    <p>🌍 ${data.area?.name || ""}</p>
                    <p>🎨 Boje: ${data.clubColors || "N/A"}</p>
                    <p>📅 Osnovan: ${data.founded || "N/A"}</p>
                </div>
            </div>
        `;


        const user = getCurrentUser();
        if (user) {
            const btn = document.createElement("button");
            btn.textContent = "⭐ Dodaj u omiljene";
            btn.style.marginTop = "10px";
            btn.addEventListener("click", () => {
                addFavorite(data.id, data.name);
                btn.textContent = "✅ Dodato u omiljene!";
                btn.disabled = true;
            });
            info.appendChild(btn);
        } else {
            const p = document.createElement("p");
            p.innerHTML = `<a href="login.html">Prijavi se</a> da dodaš tim u omiljene.`;
            info.appendChild(p);
        }

        const squad = document.getElementById("squad");

        if (!data.squad || data.squad.length === 0) {
            squad.textContent = "Nema dostupnih igrača.";
            return;
        }

        const table = document.createElement("table");
        table.innerHTML = `
            <tr>
                <th>Ime</th>
                <th>Pozicija</th>
                <th>Nacionalnost</th>
            </tr>
        `;

        data.squad.forEach(player => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${player.name}</td>
                <td>${player.position || "N/A"}</td>
                <td>${player.nationality || "N/A"}</td>
            `;
            table.appendChild(tr);
        });

        squad.appendChild(table);

    } catch (error) {
        document.getElementById("team-info").textContent = `Greška: ${error.message}`;
        console.error(error);
    }
}

loadTeam();
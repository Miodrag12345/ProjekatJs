const TOKEN = "55fff31365b3450aa5ae1075f4545b8f";
const API_URL = "https://api.codetabs.com/v1/proxy/?quest=https://api.football-data.org";

async function fetchAPI(endpoint) {
    const response = await fetch(API_URL + endpoint + `?token=${TOKEN}`);

    if (!response.ok) {
        const errorText = await response.text();
        console.error("API error:", errorText);
        throw new Error(`HTTP error ${response.status}`);
    }

    return await response.json();
}

export async function getCompetitions() {
    const data = await fetchAPI("/v4/competitions");
    console.log("data:", data);
    return data.competitions;
}

export async function getStandings(leagueId) {
    const data = await fetchAPI(`/v4/competitions/${leagueId}/standings`);
    return data;
}

export async function getMatches(leagueId) {
    const data = await fetchAPI(`/v4/competitions/${leagueId}/matches`);
    return data.matches;
}

export async function getTeam(teamId) {
    const data = await fetchAPI(`/v4/teams/${teamId}`);
    return data;
}
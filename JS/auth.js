export function registerUser(username, password) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const exists = users.find(u => u.username === username);
    if (exists) throw new Error("Korisnik već postoji!");
    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));
}

export function loginUser(username, password) {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) throw new Error("Pogrešno korisničko ime ili lozinka!");
    localStorage.setItem("currentUser", username);
}

export function logoutUser() {
    localStorage.removeItem("currentUser");
}

export function getCurrentUser() {
    return localStorage.getItem("currentUser");
}

export function addFavorite(teamId, teamName) {
    const user = getCurrentUser();
    if (!user) throw new Error("Nisi prijavljen!");
    const key = `favorites_${user}`;
    const favorites = JSON.parse(localStorage.getItem(key) || "[]");
    if (!favorites.find(f => f.id === teamId)) {
        favorites.push({ id: teamId, name: teamName });
        localStorage.setItem(key, JSON.stringify(favorites));
    }
}

export function removeFavorite(teamId) {
    const user = getCurrentUser();
    if (!user) return;
    const key = `favorites_${user}`;
    const favorites = JSON.parse(localStorage.getItem(key) || "[]");
    const updated = favorites.filter(f => f.id !== teamId);
    localStorage.setItem(key, JSON.stringify(updated));
}

export function getFavorites() {
    const user = getCurrentUser();
    if (!user) return [];
    const key = `favorites_${user}`;
    return JSON.parse(localStorage.getItem(key) || "[]");
}
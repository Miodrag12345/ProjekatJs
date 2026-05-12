import { registerUser } from "./auth.js";

document.getElementById("register-btn").addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    if (!username || !password) {
        message.textContent = "Popuni sva polja!";
        message.style.color = "red";
        return;
    }

    try {
        registerUser(username, password);
        message.textContent = "Uspešna registracija! Preusmeravanje...";
        message.style.color = "green";
        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);
    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});
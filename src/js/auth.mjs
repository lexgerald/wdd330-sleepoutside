// To test this out,
// email: user1@email.com  password: user1  -> this credentials will work. Otherwise, any other credentials will return an error message from the server.

import { getLocalStorage, setLocalStorage } from "./utils.mjs";

const TOKEN_KEY = "so_token";
const rawBaseURL = import.meta.env.VITE_SERVER_URL || "https://wdd330-backend.onrender.com";
const baseURL = rawBaseURL.replace(/\/+$/, "");

export async function loginRequest(creds) {
    const response = await fetch(`${baseURL}/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json",},
        body: JSON.stringify(creds),
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Invalid email or password.");
    }

    const data = await response.json();
    const token = data.accessToken || data.token;
    if (!token) {throw new Error("Server did not return an authentication token.");}
    setLocalStorage(TOKEN_KEY, token);
    return token;
}

export function getToken() {
    return getLocalStorage(TOKEN_KEY);
}

export function isAuthenticated() {
    const token = getToken();
    if (!token) return false;

    try {
        const parts = token.split(".");
        if (parts.length === 3) {
            const payload = JSON.parse(atob(parts[1]));
            if (payload.exp && Date.now() >= payload.exp * 1000) {
                localStorage.removeItem(TOKEN_KEY);
                return false;
            }
        }
    } catch {
        // Non-JWT token string
    }
    return true;
}

export function checkLogin(redirectPath = "/orders/index.html") {
    if (!isAuthenticated()) {
        const encodedRedirect = encodeURIComponent(redirectPath);
        window.location.replace(`/login/index.html?redirect=${encodedRedirect}`);
        return false;
    }
    return true;
}
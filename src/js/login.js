import { loadHeaderFooter, getParam } from "./utils.mjs";
import { loginRequest } from "./auth.mjs";

loadHeaderFooter();

const loginForm = document.querySelector("#login-form");
const errorEl = document.querySelector("#login-error");
const redirectTarget = getParam("redirect") || "/orders/index.html";

loginForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    errorEl.hidden = true;
    errorEl.textContent = "";

    const formData = new FormData(loginForm);
    const creds = {
        email: formData.get("email")?.toString().trim(),
        password: formData.get("password")?.toString(),
    };

    const submitBtn = loginForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
        await loginRequest(creds);
        // Prevent unsafe open redirects outside your origin
        const safeRedirect = redirectTarget.startsWith("/")
            ? redirectTarget
            : "/orders/index.html";
        window.location.assign(safeRedirect);
    } catch (err) {
        errorEl.textContent = err.message || "Login failed. Please try again.";
        errorEl.hidden = false;
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
});
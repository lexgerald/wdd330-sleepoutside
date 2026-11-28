import { loadHeaderFooter } from "./utils.mjs";
import { checkLogin, getToken } from "./auth.mjs";

loadHeaderFooter();

const rawBaseURL = import.meta.env.VITE_SERVER_URL || "https://wdd330-backend.onrender.com";
const baseURL = rawBaseURL.replace(/\/+$/, "");
const statusEl = document.querySelector("#orders-status");
const listEl = document.querySelector("#orders-list");

function formatOrder(order) {
    const id = order.id || order._id || "Order";
    const customer = [order.fname, order.lname].filter(Boolean).join(" ") || "Customer";
    const total =
        typeof order.orderTotal === "number"
            ? `$${order.orderTotal.toFixed(2)}`
            : order.orderTotal || "";
    const itemsCount = Array.isArray(order.items) ? order.items.length : 0;

    return `
    <li class="order-card card">
      <h2>Order #${id}</h2>
      <p><strong>Customer:</strong> ${customer}</p>
      <p><strong>Items:</strong> ${itemsCount}</p>
      ${total ? `<p><strong>Total:</strong> ${total}</p>` : ""}
    </li>`;
}

async function initOrders() {
    if (!checkLogin("/orders/index.html")) return;

    const token = getToken();
    try {
        const response = await fetch(`${baseURL}/orders`, {
            method: "GET",
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });

        if (response.status === 401 || response.status === 403) {
            localStorage.removeItem("so_token");
            window.location.replace("/login/index.html?redirect=%2Forders%2Findex.html");
            return;
        }

        if (!response.ok) {
            throw new Error("Could not load orders.");
        }

        const orders = await response.json();
        const list = Array.isArray(orders) ? orders : orders.orders || [];

        if (list.length === 0) {
            statusEl.textContent = "No orders found.";
            return;
        }

        statusEl.hidden = true;
        listEl.innerHTML = list.map(formatOrder).join("");
    } catch (err) {
        statusEl.textContent = err.message || "Error loading orders.";
    }
}
initOrders();
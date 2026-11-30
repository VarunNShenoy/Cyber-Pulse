/* PWA registration: service worker + install prompt */

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch((err) => {
            console.error("Service worker registration failed:", err);
        });
    });
}

// Offer an "Install app" button when the browser says the app is installable
let deferredInstallPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;

    if (document.getElementById("installBtn")) return;

    const status = document.querySelector(".header-status");
    if (!status) return;

    const btn = document.createElement("button");
    btn.id = "installBtn";
    btn.type = "button";
    btn.className = "clear-btn";
    btn.textContent = "Install app";
    btn.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        btn.remove();
    });
    status.appendChild(btn);
});

window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    const btn = document.getElementById("installBtn");
    if (btn) btn.remove();
});

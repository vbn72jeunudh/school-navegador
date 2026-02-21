let tabs = [];
let currentTab = -1;
let dark = true;
let settingsPassword = localStorage.getItem("settingsPassword") || "";

/* ============================
   PESTAÑAS Y NAVEGADOR
   ============================ */

function openTab() {
    let url = document.getElementById("urlInput").value.trim();
    if (!url) return;

    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }

    const encoded = btoa(url);
    const finalURL = "/fetch/" + encoded + "/"; // cambia /fetch/ si tu ruta es otra

    tabs.push({ url: finalURL });
    currentTab = tabs.length - 1;

    updateTabs();
    loadTab();
    saveHistory(url);
}

function updateTabs() {
    const tabBar = document.getElementById("tabBar");
    tabBar.innerHTML = "";

    tabs.forEach((t, i) => {
        const tab = document.createElement("div");
        tab.className = "tab" + (i === currentTab ? " active" : "");
        tab.innerText = "Pestaña " + (i + 1);
        tab.onclick = () => {
            currentTab = i;
            loadTab();
            updateTabs();
        };
        tabBar.appendChild(tab);
    });
}

function loadTab() {
    if (currentTab >= 0) {
        document.getElementById("browserFrame").src = tabs[currentTab].url;
    }
}

/* ============================
   HISTORIAL
   ============================ */

function saveHistory(url) {
    let history = JSON.parse(localStorage.getItem("history") || "[]");
    history.unshift({
        url: url,
        date: new Date().toLocaleString()
    });
    localStorage.setItem("history", JSON.stringify(history.slice(0, 25)));
}

function showHistory() {
    let history = JSON.parse(localStorage.getItem("history") || "[]");
    if (history.length === 0) {
        alert("No hay historial todavía.");
        return;
    }
    let text = "Historial:\n\n";
    history.forEach(entry => {
        text += `• ${entry.url}  (${entry.date})\n`;
    });
    alert(text);
}

/* ============================
   TEMA
   ============================ */

function toggleTheme() {
    dark = !dark;
    if (dark) {
        document.body.style.background = "#0d0d0d";
        document.body.style.color = "#fff";
    } else {
        document.body.style.background = "#f2f2f2";
        document.body.style.color = "#000";
    }
}

/* ============================
   PANTALLA COMPLETA
   ============================ */

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
    } else {
        document.exitFullscreen().catch(() => {});
    }
}

/* ============================
   MENÚ SECRETO (tecla M)
   ============================ */

document.addEventListener("keydown", (e) => {
    if (e.key.toLowerCase() === "m") {
        const menu = document.getElementById("secretMenu");
        menu.style.display = menu.style.display === "none" ? "block" : "none";
    }
});

/* ============================
   AJUSTES
   ============================ */

function openSettings() {
    if (settingsPassword) {
        const entered = prompt("Introduce la contraseña de ajustes:");
        if (entered !== settingsPassword) {
            alert("Contraseña incorrecta.");
            return;
        }
    }
    document.getElementById("settingsMenu").style.display = "block";
}

function closeSettings() {
    document.getElementById("settingsMenu").style.display = "none";
}

function saveSettings() {
    const newPass = document.getElementById("settingsPasswordInput").value.trim();
    const newTitle = document.getElementById("titleInput").value.trim();
    const newBigName = document.getElementById("bigNameInput").value.trim();
    const newAppName = document.getElementById("appNameInput").value.trim();
    const iconChoice = document.getElementById("iconSelect").value;

    if (newPass) {
        settingsPassword = newPass;
        localStorage.setItem("settingsPassword", newPass);
    }

    if (newTitle) {
        document.title = newTitle;
        localStorage.setItem("customTitle", newTitle);
    }

    if (newBigName) {
        document.getElementById("bigName").innerText = newBigName;
        localStorage.setItem("bigName", newBigName);
    }

    if (newAppName) {
        const meta = document.querySelector("meta[name='application-name']");
        meta.setAttribute("content", newAppName);
        localStorage.setItem("customAppName", newAppName);
    }

    changeIcon(iconChoice);
    localStorage.setItem("iconChoice", iconChoice);

    document.getElementById("settingsMenu").style.display = "none";
}

function changeIcon(type) {
    const favicon = document.getElementById("favicon");
    if (type === "gmail") {
        favicon.href = "https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico";
    } else if (type === "youtube") {
        favicon.href = "https://www.youtube.com/s/desktop/fe2e6c1e/img/favicon_144x144.png";
    } else if (type === "discord") {
        favicon.href = "https://discord.com/assets/847541504914fd33810e70a0ea73177e.ico";
    }
}

/* ============================
   ONLOAD
   ============================ */

window.onload = () => {
    document.querySelector(".main").style.opacity = "1";
    document.querySelector(".main").style.transform = "translateY(0px)";

    const savedTitle = localStorage.getItem("customTitle");
    const savedAppName = localStorage.getItem("customAppName");
    const savedBigName = localStorage.getItem("bigName");
    const savedIcon = localStorage.getItem("iconChoice");
    const savedPass = localStorage.getItem("settingsPassword");

    if (savedTitle) document.title = savedTitle;
    if (savedAppName) {
        const meta = document.querySelector("meta[name='application-name']");
        meta.setAttribute("content", savedAppName);
    }
    if (savedBigName) document.getElementById("bigName").innerText = savedBigName;
    if (savedIcon) changeIcon(savedIcon);
    if (savedPass) settingsPassword = savedPass;
};

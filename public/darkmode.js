
const themeSwitch = document.getElementById("theme-switch");

const darkIcon = document.getElementById("dark-mode-icon");
const lightIcon = document.getElementById("light-mode-icon");

function ativarDarkMode() {
    document.body.classList.add("dark-mode");

    darkIcon.style.display = "none";
    lightIcon.style.display = "block";

    localStorage.setItem("darkMode", "ativado");
}

function desativarDarkMode() {
    document.body.classList.remove("dark-mode");

    darkIcon.style.display = "block";
    lightIcon.style.display = "none";

    localStorage.setItem("darkMode", "desativado");
}

// Recuperar preferência
if (localStorage.getItem("darkMode") === "ativado") {
    ativarDarkMode();
} else {
    desativarDarkMode();
}

// Alternar tema
themeSwitch.addEventListener("click", () => {
    if (document.body.classList.contains("dark-mode")) {
        desativarDarkMode();
    } else {
        ativarDarkMode();
    }
});


(function () {
    const savedTheme = localStorage.getItem("breakbite-theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    }

    function updateButton() {
        const button = document.querySelector(".theme-toggle");
        if (!button) return;
        const isDark = document.body.classList.contains("dark-mode");
        button.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }

    document.addEventListener("DOMContentLoaded", function () {
        updateButton();
        const button = document.querySelector(".theme-toggle");
        if (button) {
            button.addEventListener("click", function () {
                document.body.classList.toggle("dark-mode");
                const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
                localStorage.setItem("breakbite-theme", theme);
                updateButton();
            });
        }
    });
})();

window.minooUi = {
        getColorTheme: () => {
        const theme = localStorage.getItem("minoo-color-theme");
        return theme === "sage" ? "sage" : "ocean";
    },
    setColorTheme: value => {
        const theme = value === "sage" ? "sage" : "ocean";
        localStorage.setItem("minoo-color-theme", theme);
        document.documentElement.dataset.colorTheme = theme;
        document.querySelectorAll(".app-shell").forEach(shell => {
            shell.classList.remove("theme-ocean", "theme-sage");
            shell.classList.add("theme-" + theme);
        });
    },
    downloadPdf: (base64, fileName) => {
        const binary = atob(base64);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
        const blob = new Blob([bytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = fileName || "FactorGhaza.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }
};

// Apply the saved palette immediately when the UI script loads.
document.documentElement.dataset.colorTheme = window.minooUi.getColorTheme();

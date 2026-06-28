document.addEventListener("DOMContentLoaded", () => {
    
    const button = document.getElementById("action-btn");
    const title = document.getElementById("title");

    // Click event tracking script link setup
    button.addEventListener("click", () => {
        if (title.textContent === "Welcome to BrightSpecks") {
            title.textContent = "System Operational ✅";
            title.style.color = "#10b981"; // Emerald Green status confirmation
            button.textContent = "Revert Status";
        } else {
            title.textContent = "The Beginning is Just a Start";
            title.style.color = "#0f172a"; // Slate text restoration color
            button.textContent = "Check Status";
        }
    });
});

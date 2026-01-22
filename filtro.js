const filtro = document.getElementById("filtro");
const cards = document.querySelectorAll(".oferta-card");

filtro.addEventListener("change", () => {
    const value = filtro.value;
    cards.forEach(card => {
        card.style.display =
            value === "all" || card.classList.contains(value)
            ? "block"
            : "none";
    });
});

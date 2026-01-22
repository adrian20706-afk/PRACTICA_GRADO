/* HEADER DINÁMICO */
let lastScroll = 0;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    let currentScroll = window.pageYOffset;

    if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }

    lastScroll = currentScroll;
});


/* PRECIO DINÁMICO SEGÚN HORAS */
const horasSelect = document.getElementById("horas");
const precioInput = document.getElementById("precio");

horasSelect.addEventListener("change", () => {
    const horas = parseFloat(horasSelect.value);
    let precio = 0;

    if (horas === 1) precio = 20;
    if (horas === 1.5) precio = 30;
    if (horas === 2) precio = 40;

    precioInput.value = precio + " €";
});

<script>
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

document.querySelectorAll(".galeria img").forEach(img => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
    });
});

lightbox.addEventListener("click", () => {
    lightbox.style.display = "none";
});
</script>

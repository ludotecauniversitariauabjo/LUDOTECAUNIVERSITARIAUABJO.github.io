// ======================================================
// CARRUSEL
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelector(".slides");
    const slide = document.querySelectorAll(".slide");

    const btnPrev = document.querySelector(".prev");
    const btnNext = document.querySelector(".next");

    let indice = 0;
    const total = slide.length;

    function mostrarSlide() {

        slides.style.transform = `translateX(-${indice * 100}%)`;

    }

    function siguiente() {

        indice++;

        if (indice >= total) {

            indice = 0;

        }

        mostrarSlide();

    }

    function anterior() {

        indice--;

        if (indice < 0) {

            indice = total - 1;

        }

        mostrarSlide();

    }

    btnNext.addEventListener("click", siguiente);

    btnPrev.addEventListener("click", anterior);

    // Cambio automático cada 4 segundos
    let autoplay = setInterval(siguiente, 4000);

    // Reiniciar temporizador cuando el usuario interactúa
    function reiniciarAutoplay() {

        clearInterval(autoplay);

        autoplay = setInterval(siguiente, 4000);

    }

    btnNext.addEventListener("click", reiniciarAutoplay);
    btnPrev.addEventListener("click", reiniciarAutoplay);

});

// ======================================================
// MENÚ RESPONSIVE
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    const menuResponsive = document.querySelector(".menu-responsive");
    const menu = document.getElementById("menu");

    menuResponsive.addEventListener("click", () => {

        menu.classList.toggle("activo");

    });

});


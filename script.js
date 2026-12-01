const menutoggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

// abrir y cerrar menu
menutoggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// cerrar menu al hacer clic fuera
document.addEventListener("click", (e) => {
    if (
        !menutoggle.contains(e.target) &&
        !navMenu.contains(e.target)
    ) {
      navMenu.classList.remove("active");
    }
});
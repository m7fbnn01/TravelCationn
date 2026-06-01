const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {

  navMenu.classList.toggle("active");

  menuToggle.classList.toggle("active");

});

window.addEventListener("load", () => {
    setTimeout(() => {
        const loading = document.getElementById("loading-screen");
        loading.style.opacity = "0";

        setTimeout(() => {
            loading.style.display = "none";
        }, 500);
    }, 1500);
});

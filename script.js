var menuButton = document.querySelector(".menu-toggle");
var nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", function () {
    var menuIsOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
});

var currentYear = document.querySelector(".current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

var items = document.querySelectorAll(".portfolio-item");

var lightbox = document.querySelector(".lightbox");

if (lightbox) {
    var lightboxImage = lightbox.querySelector("img");
    var lightboxTitle = lightbox.querySelector("p");

    items.forEach(function (item) {
        item.addEventListener("click", function () {
            lightboxImage.src = item.dataset.full;
            lightboxImage.alt = item.querySelector("img").alt;
            lightboxTitle.textContent = item.dataset.title;
            lightbox.showModal();
        });
    });

    lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
        lightbox.close();
    });
}


// JavaScript feature 1: open and close the mobile menu.
var button = document.querySelector(".menu");
var nav = document.querySelector("nav");

button.addEventListener("click", function () {
    nav.classList.toggle("show");
});

// JavaScript feature 2: open the portfolio popup with a clicked picture.
var popup = document.querySelector(".popup");

if (popup) {
    var pics = document.querySelectorAll(".pic");
    var bigImg = popup.querySelector("img");
    var caption = popup.querySelector("p");

    pics.forEach(function (pic) {
        pic.addEventListener("click", function () {
            bigImg.src = pic.querySelector("img").src;
            caption.textContent = pic.querySelector("strong").textContent;
            popup.showModal();
        });
    });
}

// JavaScript feature 3: show the current year in the footer.
var year = document.querySelector(".year");

if (year) {
    year.textContent = new Date().getFullYear();
}

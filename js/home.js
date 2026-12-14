let slides = document.getElementsByClassName("slide-image");
let slideIndex = 0;
let prevBtn = document.getElementById("prev");
let nextBtn = document.getElementById("next");

function showSlide() {
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slides[slideIndex].style.display = "block";
}

function nextSlide() {
    slideIndex++;

    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    showSlide();
}

function prevSlide() {
    slideIndex--;

    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    showSlide();
}

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);
showSlide();

let contactForm = document.querySelector("#form form");
function checkContact(event) {
    event.preventDefault();
    alert("Është dërguar mesazhi");
}

contactForm.addEventListener("submit", checkContact);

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

let role = localStorage.getItem("campusRole");
let authLinks = document.getElementById("authLinks");
let profile = document.getElementById("profile");
let workspaceLink = document.getElementById("workspaceLink");
let logOut = document.getElementById("logOut");

if (role === "student" || role === "professor") {
    authLinks.hidden = true;
    profile.hidden = false;

    if (role === "student") {
        workspaceLink.href = "studentworkspace.html#studentProfile";
    }
    else {
        workspaceLink.href = "professorworkspace.html#professorProfile";
    }
} else {
    authLinks.hidden = false;
    profile.hidden = true;
}

function logoutUser() {
    localStorage.removeItem("campusRole");
    authLinks.hidden = false;
    profile.hidden = true;
}

logOut.addEventListener("click", logoutUser);

let contactForm = document.querySelector("#form form");
function checkContact(event) {
    event.preventDefault();
    alert("Nuk është dërguar mesazhi");
}

contactForm.addEventListener("submit", checkContact);

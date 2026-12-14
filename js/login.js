let loginForm = document.querySelector(".loginForm");
let emailInput = document.getElementById("emaili");
let passInput = document.getElementById("fjalekalimi");
let showBtn = document.getElementById("butoniShfaq");
let remember = document.getElementById("remember");
let message = document.getElementById("mesazhi");
let studentBtn = document.querySelector(".btnStudent");
let professorBtn = document.querySelector(".btnProf");

if (showBtn && passInput) {
    showBtn.addEventListener("click", function () {
        togglePassword(passInput, showBtn);
    });
}

function loginUser(role) {
    clearCampusSession();

    if (remember && remember.checked) {
        localStorage.setItem("campusRole", role);
    } else {
        sessionStorage.setItem("campusRole", role);
    }

    if (role === "student") {
        window.location.href = "studentworkspace.html";
    } else if (role === "professor") {
        window.location.href = "professorworkspace.html";
    }
}

if (loginForm && emailInput && passInput && message) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let email = emailInput.value.trim().toLowerCase();
        let password = passInput.value;

        if (email === "" || password === "") {
            message.textContent = "Plotësoni emailin dhe fjalëkalimin.";
        } else if (email === "student@demo.edu" && password === "Student123!") {
            loginUser("student");
        } else if (email === "professor@demo.edu" && password === "Professor123!") {
            loginUser("professor");
        } else {
            message.textContent = "Emaili ose fjalëkalimi nuk është i saktë.";
        }
    });
}

if(studentBtn){
    studentBtn.addEventListener("click", function (event){
        event.preventDefault();

        emailInput.value = "student@demo.edu";
        passInput.value = "Student123!";
        message.textContent = "Kliko Hyre per te vazhduar.";
    });
}

if(professorBtn){
    professorBtn.addEventListener("click", function (event){
        event.preventDefault();

        emailInput.value = "professor@demo.edu";
        passInput.value = "Professor123!";
        message.textContent = "Kliko Hyre per te vazhduar.";
    });
}
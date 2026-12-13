let userRole = localStorage.getItem("campusRole");

if (userRole !== "student" && userRole !== "professor") {
    userRole = sessionStorage.getItem("campusRole");
}

let isLogged = userRole === "student" || userRole === "professor";
let authMenu = document.getElementById("authLinks");
let profileMenu = document.getElementById("profile");
let profileLink = document.getElementById("workspaceLink");
let logoutBtn = document.getElementById("logOut");

if (authMenu) {
    authMenu.hidden = isLogged;
}

if (profileMenu) {
    profileMenu.hidden = !isLogged;
}

if (profileLink && isLogged) {
    if (userRole === "student") {
        profileLink.href = "studentworkspace.html";
    } else if (userRole === "professor") {
        profileLink.href = "professorworkspace.html";
    }
}

let pageLinks = document.getElementsByTagName("a");

for (let link of pageLinks) {
    let dest = link.getAttribute("href");

    if (
        dest === "communityhub.html" ||
        dest === "digLibrary.html" ||
        dest === "studentworkspace.html" ||
        dest === "professorworkspace.html"
    ) {
        link.addEventListener("click", function (event) {
            if (!isLogged) {
                event.preventDefault();
                window.location.href = "register.html";
            }
        });
    }
}

let communityPage = document.querySelector(".community");
let libraryPage = document.querySelector(".library");
let studentPage = document.querySelector(".studentWorkspace");
let professorPage = document.querySelector(".professorWorkspace");
let protectedPage = communityPage || libraryPage || studentPage || professorPage;

if (protectedPage && !isLogged) {
    window.location.replace("register.html");
} else if (studentPage && userRole === "professor") {
    window.location.replace("professorworkspace.html");
} else if (professorPage && userRole === "student") {
    window.location.replace("studentworkspace.html");
}

function clearCampusSession() {
    localStorage.removeItem("campusRole");
    localStorage.removeItem("campusName");
    sessionStorage.removeItem("campusRole");
    sessionStorage.removeItem("campusName");
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        clearCampusSession();
        isLogged = false;

        if (authMenu) {
            authMenu.hidden = false;
        }

        if (profileMenu) {
            profileMenu.hidden = true;
        }

        if (protectedPage) {
            window.location.href = "register.html";
        }
    });
}

function togglePassword(passInput, showBtn, secondInput) {
    if (passInput.type === "password") {
        passInput.type = "text";

        if (secondInput) {
            secondInput.type = "text";
        }

        showBtn.textContent = "Fshih";
    } else {
        passInput.type = "password";

        if (secondInput) {
            secondInput.type = "password";
        }

        showBtn.textContent = "Shfaq";
    }
}

let signupForm = document.getElementById("signupForm");
let signupPass = document.getElementById("signupPassword");
let confirmPass = document.getElementById("confirmPassword");
let showPass = document.getElementById("showPassword");
let signupName = document.getElementById("signupName");

if (showPass && signupPass) {
    showPass.addEventListener("click", function () {
        togglePassword(signupPass, showPass, confirmPass);
    });
}

if (signupForm && signupPass && signupName) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        let studentName = signupName.value.trim();

        if (studentName === "") {
            alert("Shkruani emrin e plotë.");
            signupName.focus();
            return;
        }

        if (confirmPass && signupPass.value !== confirmPass.value) {
            alert("Fjalëkalimet nuk përputhen.");
            confirmPass.focus();
            return;
        }

        clearCampusSession();
        localStorage.setItem("campusRole", "student");
        localStorage.setItem("campusName", studentName);

        alert("Llogaria u krijua!");
        window.location.href = "studentworkspace.html";
    });
}
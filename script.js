// LEARNHUB ONLINE LEARNING WEBSITE

document.addEventListener("DOMContentLoaded", function() {

    console.log("Welcome to LearnHub!");

    // MOBILE MENU / NAVIGATION
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function(link) {
        link.addEventListener("click", function() {
            console.log("Opening: " + link.textContent);
        });
    });

    // SEARCH COURSES
    const searchInput = document.getElementById("courseSearch");
    const courseCards = document.querySelectorAll(".course-card");

    if (searchInput) {
        searchInput.addEventListener("input", function() {
            const searchValue = searchInput.value.toLowerCase();

            courseCards.forEach(function(card) {
                const courseName = card.textContent.toLowerCase();

                card.style.display = courseName.includes(searchValue)
                    ? "block"
                    : "none";
            });
        });
    }

    // ENROLL BUTTONS
    const enrollButtons = document.querySelectorAll(".enroll-btn");

    enrollButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            alert("Welcome! You selected this course. Please log in to continue.");
            window.location.href = "login.html";
        });
    });

    // LOGIN FORM
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const email = document.getElementById("email").value;
            const password = document.getElementById("password").value;

            if (email.trim() === "" || password.trim() === "") {
                alert("Please complete all fields.");
                return;
            }

            alert("Login demonstration only. Connect a secure backend to authenticate students.");
        });
    }

    // REGISTRATION FORM
    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function(event) {
            event.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;

            if (name.trim() === "" || email.trim() === "") {
                alert("Please complete all required fields.");
                return;
            }

            alert("Registration demonstration successful!");
        });
    }

});
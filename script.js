
const form = document.getElementById("studentForm");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm");
const strength = document.getElementById("strength");
const error = document.getElementById("error");
const studentList = document.getElementById("studentList");

// Password strength validation
password.addEventListener("input", function () {
    const value = password.value;

    if (value.length < 8) {
        strength.textContent = "Weak: At least 8 characters required";
        strength.style.color = "red";
    }
    else if (!/[A-Z]/.test(value) ||
             !/[0-9]/.test(value) ||
             !/[!@#$%^&*]/.test(value)) {
        strength.textContent =
            "Medium: Add uppercase, number and special character";
        strength.style.color = "orange";
    }
    else {
        strength.textContent = "Strong Password!";
        strength.style.color = "green";
    }
});

// Form submission
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email || !password.value || !confirmPassword.value) {
        error.textContent = "Please fill all fields!";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        error.textContent = "Enter a valid email address!";
        return;
    }

    if (password.value.length < 8 ||
        !/[A-Z]/.test(password.value) ||
        !/[0-9]/.test(password.value) ||
        !/[!@#$%^&*]/.test(password.value)) {
        error.textContent = "Password does not meet requirements!";
        return;
    }

    if (password.value !== confirmPassword.value) {
        error.textContent = "Passwords do not match!";
        return;
    }

    // Dynamically add student to DOM
    const li = document.createElement("li");
    li.textContent = name + " - " + email;
    studentList.appendChild(li);

    alert("Registration Successful!");

    form.reset();
    strength.textContent = "";
    error.textContent = "";

    navigate("students");
});

// Client-side routing
function navigate(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(page).classList.add("active");

    location.hash = page;
}

// Navigation links
document.querySelectorAll("[data-link]").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        navigate(this.getAttribute("href").substring(1));
    });
});

// Handle browser back and forward
window.addEventListener("hashchange", function () {
    const page = location.hash.substring(1);
    const validPages = ["home", "register", "students"];

    if (validPages.includes(page)) {
        document.querySelectorAll(".page").forEach(section => {
            section.classList.remove("active");
        });

        document.getElementById(page).classList.add("active");
    }
});

// Initial page
const initialPage = location.hash.substring(1);
navigate(["home", "register", "students"].includes(initialPage)
    ? initialPage : "home");

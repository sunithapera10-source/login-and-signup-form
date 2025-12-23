document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("signupName").value;
    let email = document.getElementById("signupEmail").value;
    let password = document.getElementById("signupPassword").value;

    let valid = true;

    if (name === "") {
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    } else {
        document.getElementById("nameError").innerText = "";
    }

    if (!email.includes("@")) {
        document.getElementById("emailError").innerText = "Invalid email format";
        valid = false;
    } else {
        document.getElementById("emailError").innerText = "";
    }

    if (password.length < 6) {
        document.getElementById("passwordError").innerText =
            "Password must be at least 6 characters";
        valid = false;
    } else {
        document.getElementById("passwordError").innerText = "";
    }

    if (valid) {
        alert("Signup Successful");
    }
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let valid = true;

    if (email === "") {
        document.getElementById("loginEmailError").innerText = "Email is required";
        valid = false;
    } else {
        document.getElementById("loginEmailError").innerText = "";
    }

    if (password === "") {
        document.getElementById("loginPasswordError").innerText = "Password is required";
        valid = false;
    } else {
        document.getElementById("loginPasswordError").innerText = "";
    }

    if (valid) {
        alert("Login Successful");
    }
});
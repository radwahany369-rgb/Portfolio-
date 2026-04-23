
// SHOW / HIDE PASSWORD
function togglePassword() {
    let password = document.getElementById("password");
    let toggle = document.getElementById("toggle");

    if (password.type === "password") {
        password.type = "text";
        toggle.innerText = "🙈";
    } else {
        password.type = "password";
        toggle.innerText = "👁️";
    }
}

// VALIDATION
function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    error.innerText = "";

    if (email === "" || password === "") {
        error.innerText = "Please enter your email and password";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        error.innerText = " Invalid email address ";
        return;
    }

    if (password.length < 8) {
        error.innerText = " Password must be at least 8 characters";
        return;
    }

    alert("Login successful 🎉");
}
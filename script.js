// ==========================================
// Login & Registration System
// ==========================================

const authTabs = document.getElementById("authTabs");
const loginTabBtn = document.getElementById("loginTabBtn");
const registerTabBtn = document.getElementById("registerTabBtn");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const loggedInPanel = document.getElementById("loggedInPanel");
const authMessage = document.getElementById("authMessage");

const navAuthBtn = document.getElementById("navAuthBtn");
const navUserBox = document.getElementById("navUserBox");
const navUserName = document.getElementById("navUserName");
const navLogoutBtn = document.getElementById("navLogoutBtn");
const panelLogoutBtn = document.getElementById("panelLogoutBtn");

const memberName = document.getElementById("memberName");
const memberEmail = document.getElementById("memberEmail");
const memberPhone = document.getElementById("memberPhone");

const customerNameInput = document.getElementById("customerName");
const customerEmailInput = document.getElementById("customerEmail");

// Switch between Login and Register tabs
function showAuthTab(tabName) {
    authMessage.textContent = "";

    if (tabName === "login") {
        loginForm.classList.remove("hidden");
        registerForm.classList.add("hidden");
        loginTabBtn.classList.add("active");
        registerTabBtn.classList.remove("active");
    } else {
        loginForm.classList.add("hidden");
        registerForm.classList.remove("hidden");
        loginTabBtn.classList.remove("active");
        registerTabBtn.classList.add("active");
    }
}

loginTabBtn.addEventListener("click", function () {
    showAuthTab("login");
});

registerTabBtn.addEventListener("click", function () {
    showAuthTab("register");
});

// Handle Registration
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim().toLowerCase();
    const phone = document.getElementById("registerPhone").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("registerConfirmPassword").value;

    if (password !== confirmPassword) {
        authMessage.style.color = "#dc2626";
        authMessage.textContent = "Passwords do not match. Please try again.";
        return;
    }

    const users = JSON.parse(localStorage.getItem("carRentalUsers")) || [];

    const emailExists = users.some(function (user) {
        return user.email === email;
    });

    if (emailExists) {
        authMessage.style.color = "#dc2626";
        authMessage.textContent = "This email is already registered. Please login.";
        return;
    }

    const newUser = { name, email, phone, password };
    users.push(newUser);
    localStorage.setItem("carRentalUsers", JSON.stringify(users));

    registerForm.reset();
    showAuthTab("login");
    authMessage.style.color = "#16803c";
    authMessage.textContent = "Account created successfully! Please login now.";
});

// Handle Login
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("carRentalUsers")) || [];

    const matchedUser = users.find(function (user) {
        return user.email === email && user.password === password;
    });

    if (!matchedUser) {
        authMessage.style.color = "#dc2626";
        authMessage.textContent = "Invalid email or password.";
        return;
    }

    localStorage.setItem("carRentalCurrentUser", JSON.stringify(matchedUser));
    loginForm.reset();
    authMessage.style.color = "#16803c";
    authMessage.textContent = "Login successful!";
    updateAuthUI();
});

// Update UI based on login state
function updateAuthUI() {
    const currentUser = JSON.parse(localStorage.getItem("carRentalCurrentUser"));

    if (currentUser) {
        // Navbar
        navAuthBtn.classList.add("hidden");
        navUserBox.classList.remove("hidden");
        navUserName.textContent = "Hi, " + currentUser.name.split(" ")[0];

        // Account section
        authTabs.classList.add("hidden");
        loginForm.classList.add("hidden");
        registerForm.classList.add("hidden");
        loggedInPanel.classList.remove("hidden");

        memberName.textContent = currentUser.name;
        memberEmail.textContent = currentUser.email;
        memberPhone.textContent = currentUser.phone;

        // Auto-fill booking form
        customerNameInput.value = currentUser.name;
        customerEmailInput.value = currentUser.email;
    } else {
        // Navbar
        navAuthBtn.classList.remove("hidden");
        navUserBox.classList.add("hidden");

        // Account section
        authTabs.classList.remove("hidden");
        loggedInPanel.classList.add("hidden");
        showAuthTab("login");
    }
}

// Handle Logout
function logoutUser() {
    localStorage.removeItem("carRentalCurrentUser");
    authMessage.textContent = "";
    customerNameInput.value = "";
    customerEmailInput.value = "";
    updateAuthUI();
}

navLogoutBtn.addEventListener("click", logoutUser);
panelLogoutBtn.addEventListener("click", logoutUser);

// Re-fill user details if booking form is reset while logged in
bookingForm.addEventListener("submit", function () {
    const currentUser = JSON.parse(localStorage.getItem("carRentalCurrentUser"));
    if (currentUser) {
        setTimeout(function () {
            customerNameInput.value = currentUser.name;
            customerEmailInput.value = currentUser.email;
        }, 0);
    }
});

// Check login state on page load
updateAuthUI();

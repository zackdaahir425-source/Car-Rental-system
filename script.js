// Car Rental System

const cars = [
    {
        id: 1,
        name: "Toyota Land Cruiser",
        category: "SUV",
        price: 120,
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 2,
        name: "Mercedes-Benz C-Class",
        category: "Luxury",
        price: 150,
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 3,
        name: "Toyota Corolla",
        category: "Sedan",
        price: 45,
        image: "https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 4,
        name: "Range Rover Sport",
        category: "SUV",
        price: 180,
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 5,
        name: "BMW 5 Series",
        category: "Luxury",
        price: 140,
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=85"
    },
    {
        id: 6,
        name: "Honda Civic",
        category: "Sedan",
        price: 50,
        image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=85"
    }
];

// Get HTML elements
const carsContainer = document.getElementById("carsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const selectedCar = document.getElementById("selectedCar");
const pickupDate = document.getElementById("pickupDate");
const returnDate = document.getElementById("returnDate");
const totalPrice = document.getElementById("totalPrice");

const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");
const bookingSummary = document.getElementById("bookingSummary");

// Display all cars
function displayCars(carList) {
    carsContainer.innerHTML = "";

    document.getElementById("noResults").hidden = carList.length > 0;

    carList.forEach(function (car) {
        const carCard = document.createElement("div");
        carCard.className = "car-card";

        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div class="car-info">
                <h3>${car.name}</h3>
                <p class="car-category">${car.category} | Available for rent</p>
                <div class="car-details">
                    <p class="car-price">$${car.price} <small>/ day</small></p>
                    <button class="rent-button" data-car-id="${car.id}">Rent Now</button>
                </div>
            </div>
        `;

        carsContainer.appendChild(carCard);
    });
}

// Search and filter cars
function filterCars() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredCars = cars.filter(function (car) {
        const matchesName = car.name.toLowerCase().includes(searchText);
        const matchesCategory =
            selectedCategory === "all" || car.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    displayCars(filteredCars);
}

searchInput.addEventListener("input", filterCars);
categoryFilter.addEventListener("change", filterCars);

// Fill the booking car dropdown
function populateCarOptions() {
    cars.forEach(function (car) {
        const option = document.createElement("option");
        option.value = car.id;
        option.textContent = `${car.name} - $${car.price}/day`;
        selectedCar.appendChild(option);
    });
}

// Select a car from the car cards
carsContainer.addEventListener("click", function (event) {
    const button = event.target.closest(".rent-button");
    if (!button) return;

    selectedCar.value = button.dataset.carId;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
    calculatePrice();
});

// Get today's date
function getToday() {
    const todayDate = new Date();
    const year = todayDate.getFullYear();
    const month = String(todayDate.getMonth() + 1).padStart(2, "0");
    const day = String(todayDate.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

// Prevent selecting past dates
const today = getToday();
pickupDate.min = today;
returnDate.min = today;

// Calculate rental price
function calculatePrice() {
    const carId = Number(selectedCar.value);
    const car = cars.find(function (item) {
        return item.id === carId;
    });

    const pickup = pickupDate.value;
    const returnDateValue = returnDate.value;

    totalPrice.value = "";

    if (!car || !pickup || !returnDateValue) {
        bookingSummary.textContent = "Select a car and dates to calculate the price.";
        return;
    }

    const startDate = new Date(pickup + "T00:00:00");
    const endDate = new Date(returnDateValue + "T00:00:00");
    const days = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));

    if (days <= 0) {
        bookingSummary.textContent = "Return date must be after the pickup date.";
        return;
    }

    const total = days * car.price;
    totalPrice.value = `$${total.toFixed(2)}`;
    bookingSummary.textContent = `${car.name} | ${days} day(s) | $${car.price} per day | Total: $${total.toFixed(2)}`;
}

selectedCar.addEventListener("change", calculatePrice);

pickupDate.addEventListener("change", function () {
    returnDate.min = pickupDate.value;
    if (returnDate.value && returnDate.value <= pickupDate.value) {
        returnDate.value = "";
    }
    calculatePrice();
});

returnDate.addEventListener("change", calculatePrice);

// Handle booking form
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const carId = Number(selectedCar.value);

    const car = cars.find(function (item) {
        return item.id === carId;
    });

    const pickup = pickupDate.value;
    const returnValue = returnDate.value;
    const startDate = new Date(pickup + "T00:00:00");
    const endDate = new Date(returnValue + "T00:00:00");
    const days = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));

    if (!car || !name || !email || days <= 0) {
        bookingMessage.style.color = "#dc2626";
        bookingMessage.textContent = "Please complete all fields and check your dates.";
        return;
    }

    const total = days * car.price;

    bookingMessage.style.color = "#16803c";
    bookingMessage.textContent =
        `Booking request received! ${name}, you selected ${car.name} for ${days} day(s). Total: $${total.toFixed(2)}.`;

    bookingForm.reset();
    returnDate.min = today;
    totalPrice.value = "";
    bookingSummary.textContent = "Select a car and dates to calculate the price.";

    const currentUser = JSON.parse(localStorage.getItem("carRentalCurrentUser"));
    if (currentUser) {
        document.getElementById("customerName").value = currentUser.name;
        document.getElementById("customerEmail").value = currentUser.email;
    }
});

// Initialize cars
populateCarOptions();
displayCars(cars);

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
        navAuthBtn.classList.add("hidden");
        navUserBox.classList.remove("hidden");
        navUserName.textContent = "Hi, " + currentUser.name.split(" ")[0];

        authTabs.classList.add("hidden");
        loginForm.classList.add("hidden");
        registerForm.classList.add("hidden");
        loggedInPanel.classList.remove("hidden");

        memberName.textContent = currentUser.name;
        memberEmail.textContent = currentUser.email;
        memberPhone.textContent = currentUser.phone;

        customerNameInput.value = currentUser.name;
        customerEmailInput.value = currentUser.email;
    } else {
        navAuthBtn.classList.remove("hidden");
        navUserBox.classList.add("hidden");

        authTabs.classList.remove("hidden");
        loggedInPanel.classList.add("hidden");
        showAuthTab("login");
    }
}

function logoutUser() {
    localStorage.removeItem("carRentalCurrentUser");
    authMessage.textContent = "";
    customerNameInput.value = "";
    customerEmailInput.value = "";
    updateAuthUI();
}

navLogoutBtn.addEventListener("click", logoutUser);
panelLogoutBtn.addEventListener("click", logoutUser);

// Check login state on load
updateAuthUI();

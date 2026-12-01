
// BreakBite - Frontend Account and Admin Demo
// This is a demonstration only. Do not use real passwords.

// Storage keys
const USERS_KEY = "breakbiteUsers";
const CURRENT_USER_KEY = "breakbiteCurrentUser";
const ADMIN_SESSION_KEY = "breakbiteAdmin";

// Demo administrator credentials
// These are publicly visible in frontend JavaScript.
const ADMIN_ID = "demo@breakbite.com";
const ADMIN_PASSWORD = "DemoAdmin123";


// ----------------------------------
// USER STORAGE FUNCTIONS
// ----------------------------------

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function cleanAnswer(value) {
    return value.trim().toLowerCase().replace(/\s+/g, " ");
}


// ----------------------------------
// MESSAGE DISPLAY
// ----------------------------------

function message(id, text, ok = false) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = text;
        element.style.color = ok ? "#237448" : "#b3261e";
    }
}


// ----------------------------------
// ACCOUNT PANEL SWITCHING
// ----------------------------------

function showPanel(id) {
    document.querySelectorAll(".account-panel").forEach(panel => {
        panel.hidden = true;
    });

    const selectedPanel = document.getElementById(id);

    if (selectedPanel) {
        selectedPanel.hidden = false;
    }

    document.querySelectorAll(".tab-button").forEach(button => {
        button.classList.toggle("active", button.dataset.panel === id);
    });
}


// ----------------------------------
// PAGE INITIALIZATION
// ----------------------------------

document.addEventListener("DOMContentLoaded", function () {

    // Account tab buttons
    document.querySelectorAll(".tab-button").forEach(button => {
        button.addEventListener("click", function () {
            showPanel(button.dataset.panel);
        });
    });


    // ----------------------------------
    // ADMIN LOGIN PANEL
    // ----------------------------------

    const adminToggle = document.getElementById("showAdmin");

    if (adminToggle) {
        adminToggle.addEventListener("click", function () {
            const panel = document.getElementById("adminLoginPanel");

            if (panel) {
                panel.hidden = !panel.hidden;
            }
        });
    }


    // ----------------------------------
    // USER REGISTRATION
    // ----------------------------------

    const registerForm = document.getElementById("registerForm");

    if (registerForm) {
        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const id = document.getElementById("regId").value.trim().toLowerCase();
            const users = getUsers();

            // Check for existing account
            if (users.some(user => user.id === id)) {
                message("registerMessage", "An account with this email / ID already exists.");
                return;
            }

            // Create new user
            const user = {
                name: document.getElementById("regName").value.trim(),
                id: id,
                password: document.getElementById("regPassword").value,

                answers: [1, 2, 3].map(number =>
                    cleanAnswer(document.getElementById("security" + number).value)
                ),

                createdAt: new Date().toLocaleString()
            };

            users.push(user);
            saveUsers(users);

            message("registerMessage", "Account created successfully! You can now log in.", true);

            registerForm.reset();
            showPanel("loginPanel");

            document.getElementById("loginId").value = id;
        });
    }


    // ----------------------------------
    // USER LOGIN
    // ----------------------------------

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const id = document.getElementById("loginId").value.trim().toLowerCase();
            const password = document.getElementById("password").value;

            const user = getUsers().find(user =>
                user.id === id && user.password === password
            );

            if (!user) {
                message("loginMessage", "Incorrect email / ID or password.");
                return;
            }

            // Save current user session
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({
                name: user.name,
                id: user.id
            }));

            message("loginMessage", "Welcome, " + user.name + "! Login successful.", true);

            setTimeout(function () {
                location.href = "homepage.html";
            }, 700);
        });
    }


    // ----------------------------------
    // FORGOT PASSWORD
    // ----------------------------------

    const forgotForm = document.getElementById("forgotForm");

    if (forgotForm) {
        forgotForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const id = document.getElementById("forgotId").value.trim().toLowerCase();
            const users = getUsers();

            const index = users.findIndex(user => user.id === id);

            if (index < 0) {
                message("forgotMessage", "No account found with those details.");
                return;
            }

            const answers = [1, 2, 3].map(number =>
                cleanAnswer(document.getElementById("answer" + number).value)
            );

            // Check all three security answers
            const correctAnswers = answers.every((answer, i) =>
                answer === users[index].answers[i]
            );

            if (!correctAnswers) {
                message("forgotMessage", "Security answers do not match. Please check all three answers.");
                return;
            }

            // Update password
            users[index].password = document.getElementById("newPassword").value;

            saveUsers(users);

            message("forgotMessage", "Password reset successful. You can now log in.", true);

            forgotForm.reset();
            showPanel("loginPanel");
        });
    }


    // ----------------------------------
    // ADMIN LOGIN
    // ----------------------------------

    const adminForm = document.getElementById("adminLoginForm");

    if (adminForm) {
        adminForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const id = document.getElementById("adminId").value.trim();
            const password = document.getElementById("adminPassword").value;

            // Check administrator credentials
            if (id !== ADMIN_ID || password !== ADMIN_PASSWORD) {
                message("adminMessage", "Invalid administrator credentials.");
                return;
            }

            // Start admin session
            sessionStorage.setItem(ADMIN_SESSION_KEY, "yes");

            document.getElementById("adminLoginPanel").hidden = true;
            document.querySelector(".account-card").hidden = true;
            document.getElementById("adminDashboard").hidden = false;

            loadAdminStats();
        });
    }


    // ----------------------------------
    // ADMIN LOGOUT
    // ----------------------------------

    const adminLogout = document.getElementById("adminLogout");

    if (adminLogout) {
        adminLogout.addEventListener("click", function () {

            sessionStorage.removeItem(ADMIN_SESSION_KEY);

            document.getElementById("adminDashboard").hidden = true;
            document.querySelector(".account-card").hidden = false;
        });
    }


    // ----------------------------------
    // RESTORE ADMIN SESSION
    // ----------------------------------

    if (
        sessionStorage.getItem(ADMIN_SESSION_KEY) === "yes" &&
        document.getElementById("adminDashboard")
    ) {
        document.querySelector(".account-card").hidden = true;
        document.getElementById("adminDashboard").hidden = false;

        loadAdminStats();
    }

});


// ----------------------------------
// ADMIN DASHBOARD STATISTICS
// ----------------------------------

function loadAdminStats() {

    // Visitor count
    document.getElementById("statVisitors").textContent =
        localStorage.getItem("breakbiteVisitors") || "0";

    // Page views
    document.getElementById("statViews").textContent =
        localStorage.getItem("breakbitePageViews") || "0";

    // Registered users
    document.getElementById("statUsers").textContent =
        getUsers().length;

    // Scheduled orders
    const orders = JSON.parse(
        localStorage.getItem("breakbiteOrders") || "[]"
    );

    document.getElementById("statOrders").textContent = orders.length;


    // Display registered users in admin table
    const tableBody = document.getElementById("userTable");

    tableBody.innerHTML = "";

    getUsers().forEach(user => {

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const idCell = document.createElement("td");

        nameCell.textContent = user.name;
        idCell.textContent = user.id;

        row.append(nameCell, idCell);

        tableBody.appendChild(row);
    });


    // Display message if no users exist
    if (!tableBody.children.length) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 2;
        cell.textContent = "No registered accounts yet.";

        row.appendChild(cell);
        tableBody.appendChild(row);
    }
}

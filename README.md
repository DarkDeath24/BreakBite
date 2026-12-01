🍽️ BreakBite – Campus Canteen Ordering Website

BreakBite is a frontend-only web app that lets college students browse canteen menus, build a cart, and schedule food orders in advance, so there's good food, less waiting.

Built with plain HTML, CSS and JavaScript. No frameworks, no backend, no build step.

⚠️ Demo project. All data (accounts, orders, statistics) lives in the browser's localStorage. See Limitations.

✨ Features
For students
Multi-canteen menu: Mingos Big, Mingos Small, Hari Super Sandwich, MM Foods Big and MM Foods Small
Veg / Non-Veg filter on every menu
Cart with quantity management, persisted across pages
Order scheduling: pick a time slot, canteen and payment method (UPI, card, or pay at canteen), then get a generated bill
Student accounts: create account, log in, and log out (session shown in the navbar)
Password recovery via three security questions (favourite colour, place of birth, first school)
Feedback form per canteen
Announcements, Locations, Chefs and About Us pages
Site-wide
🌙 Dark / Light mode (preference remembered)
🌐 Multilingual: English, ಕನ್ನಡ (Kannada), हिन्दी (Hindi), தமிழ் (Tamil), తెలుగు (Telugu)
🤖 BreakBite Help chatbot: keyword-based assistant answering FAQs on timings, payments, locations, accounts and more
👥 Visitor counter in the footer (per browser profile) plus page-view tracking
Admin dashboard

A separate admin login opens a dashboard showing:

Visitor count and total page views
Number of registered accounts and a list of them
Number of scheduled orders
🗂️ Project Structure
BreakBite/
├── homepage.html / .css        # Landing page: specials, combos, locations
├── menu.html / .css / .js      # Canteen menus, filters, cart
├── schedule.html / .css / .js  # Order scheduling, payment choice, bill
├── login.html / .css           # Login, register, forgot password, admin dashboard
├── auth.js                     # Account + admin logic (localStorage)
├── account-session.js          # Shows signed-in user / logout in navbar
├── feedback.html / .css / .js  # Feedback form
├── locations.html / .css       # Canteen locations
├── chefs.html / .css           # Chef profiles
├── announcements.html / .css   # Announcements
├── aboutus.html / .css         # About the project/team
├── assistant.js / .css         # Help chatbot
├── visitor.js                  # Visitor and page-view counter
├── theme.js / .css             # Dark mode
└── language.js / .css          # Site-wide translation
🚀 Getting Started

No installation required.

Clone the repository:
bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
Keep all HTML, CSS and JS files in the same folder.
Open homepage.html in any modern browser.

Optionally, serve it locally:

bash
python -m http.server 8000
# then visit http://localhost:8000/homepage.html

Requirements: a modern browser and an internet connection (food photos are loaded from online sources, and language translation uses an online endpoint).

🧭 How to Use
Create an account on the Login page (or browse as a guest).
Open Menu, choose a canteen, filter by veg/non-veg, and add items to your cart.
Go to Schedule Your Order, then choose a time, canteen and payment method, and confirm to see your bill.
Use the Help button (bottom-right) for quick answers, the navbar toggle for dark mode, and the dropdown to switch language.
For the admin dashboard, use the Admin Login section on the Login page. Demo credentials are defined in auth.js.
🛠️ Tech Stack
Layer	Technology
Structure	HTML5
Styling	CSS3 (per-page stylesheets, dark theme)
Logic	Vanilla JavaScript (ES6)
Storage	Browser localStorage / sessionStorage
Translation	Google public translation endpoint (cached locally)


⚠️ Limitations & Security Notice

This is a classroom/demo project, not production-ready:

Passwords and security answers are stored in plain text in localStorage.
Admin credentials are hard-coded in auth.js. DO NOT reuse this design for a real site.
Visitor counts and order statistics are per browser profile, not global, and reset if storage is cleared.
Orders and payments are simulated; no real transactions occur.
The chatbot uses preset keyword matching, not AI.

A real deployment would need a backend, a database, hashed passwords, server-side authentication and proper analytics.

🔮 Possible Improvements
Node.js/Express (or similar) backend with a database
Secure authentication with hashed passwords and JWT/sessions
Real payment gateway integration (UPI/cards)
Live order tracking and canteen-side order management
Server-side feedback storage and global analytics

👤 Author

Manya J

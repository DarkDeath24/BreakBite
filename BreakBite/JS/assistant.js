
function toggleAssistant() {
    const b = document.getElementById('assistantBox');
    if (b) {
        b.style.display = b.style.display === 'block' ? 'none' : 'block';
    }
}

function checkEnter(e) {
    if (e.key === 'Enter') askAssistant();
}

function useSuggestion(v) {
    const i = document.getElementById('userQuestion');
    if (i) {
        i.value = v;
        askAssistant();
    }
}

function askAssistant() {
    const i = document.getElementById('userQuestion');
    const c = document.getElementById('chatContent');

    if (!i || !c) return;

    const q = i.value.trim();
    if (!q) return;

    const u = document.createElement('div');
    u.className = 'user-message';
    u.textContent = q;
    c.appendChild(u);

    const t = q.toLowerCase();

    let a = "I don't have that information yet. Please contact hello@breakbite.campus.edu.";

    // Greetings
    if (/^(hi+|hello+|hey+|good morning|good afternoon|good evening)( there)?[!. ]*$/i.test(q)) {
        a = "Hey there! 👋 Welcome to BreakBite! How can I help you today?";
    }

    // How are you?
    else if (/how are you|how r u/.test(t)) {
        a = "I'm doing great! 😊 Ready to help you with your BreakBite orders. What can I do for you?";
    }

    // Timings
    else if (/timing|open|close|hours/.test(t)) {
        a = 'Our canteens are generally open between 8 AM and 6 PM. Check Locations for details.';
    }

    // Orders and scheduling
    else if (/schedule|advance|order|cart/.test(t)) {
        a = 'Open Menu, add food to your cart, then visit Schedule Your Order to choose a time, location and payment method.';
    }

    // Payment
    else if (/payment|upi|cash|card/.test(t)) {
        a = 'The demo supports UPI, card and cash as displayed on Schedule Your Order.';
    }

    // Locations
    else if (/location|canteen|where/.test(t)) {
        a = 'BreakBite includes Mingos Big, Mingos Small, Hari Super Sandwich, MM Foods Big and MM Foods Small.';
    }

    // Vegetarian food
    else if (/vegetarian|\bveg\b/.test(t)) {
        a = 'Use the Vegetarian filter on the Menu page to find vegetarian options.';
    }

    // Forgot password
    else if (/forgot|password|reset/.test(t)) {
        a = 'Open Login, choose Forgot Password, enter your registered email or student ID, and answer all three security questions.';
    }

    // Account creation
    else if (/account|register|create|sign up/.test(t)) {
        a = 'Open Login and choose Create Account. Add your details, password and three security-question answers.';
    }

    // Cancellation
    else if (/cancel|change/.test(t)) {
        a = 'For order changes or cancellations, contact the BreakBite team.';
    }

    const r = document.createElement('div');
    r.className = 'assistant-message';
    r.textContent = a;

    c.appendChild(r);

    i.value = '';
    c.scrollTop = c.scrollHeight;
}

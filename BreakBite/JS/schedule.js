let cart = JSON.parse(localStorage.getItem("breakbiteCart")) || [];

const canteenNames = {
    mingosBig: "Mingos Big",
    mingosSmall: "Mingos Small",
    hari: "Hari Super Sandwich",
    mmBig: "MM Foods Big",
    mmSmall: "MM Foods Small"
};

function getTotal() {
    let total = 0;

    cart.forEach(function(item) {
        total += item.price * item.quantity;
    });

    return total;
}

function displayCart() {
    const table = document.getElementById("cartTable");
    const totalRow = table.querySelector(".total");

    table.querySelectorAll(".cart-item").forEach(function(row) {
        row.remove();
    });

    if (cart.length === 0) {
        const row = document.createElement("tr");
        row.className = "cart-item";

        row.innerHTML = `
            <td colspan="4">Your cart is empty.</td>
        `;

        table.insertBefore(row, totalRow);
    } else {
        cart.forEach(function(item) {
            const row = document.createElement("tr");
            row.className = "cart-item";

            const itemTotal = item.price * item.quantity;

            row.innerHTML = `
                <td>${item.name}</td>
                <td>₹${item.price}</td>
                <td>${item.quantity}</td>
                <td>₹${itemTotal}</td>
            `;

            table.insertBefore(row, totalRow);
        });
    }

    const total = getTotal();

    document.getElementById("cartTotal").textContent = total;
    document.getElementById("paymentAmount").textContent = total;
    document.getElementById("reviewTotal").textContent = total;
}

function getSelectedTime() {
    const selected =
        document.querySelector('input[name="time"]:checked');

    if (!selected) {
        return "";
    }

    if (selected.value === "other") {
        return document.getElementById("otherTime").value.trim();
    }

    return selected.value;
}

function getSelectedLocation() {
    const selected =
        document.querySelector('input[name="location"]:checked');

    return selected ? selected.value : "";
}

function getSelectedPayment() {
    const selected =
        document.querySelector('input[name="payment"]:checked');

    return selected ? selected.value : "";
}

function displayReview() {
    const reviewItems =
        document.getElementById("reviewItems");

    reviewItems.innerHTML = "";

    if (cart.length === 0) {
        reviewItems.textContent = "Your cart is empty.";
        return;
    }

    cart.forEach(function(item) {
        const p = document.createElement("p");
        const itemTotal = item.price * item.quantity;

        p.textContent =
            `${item.name} × ${item.quantity} — ₹${itemTotal}`;

        reviewItems.appendChild(p);
    });

    document.getElementById("reviewTotal").textContent = getTotal();
}

function setDefaultLocation() {
    if (cart.length === 0) {
        return;
    }

    const canteen = cart[0].canteen;

    const locationMap = {
        mingosBig: "Mingos Big",
        mingosSmall: "Mingos Small",
        hari: "Hari Super Sandwich",
        mmBig: "MM Foods Big",
        mmSmall: "MM Foods Small"
    };

    const locationName = locationMap[canteen];

    const radio = document.querySelector(
        `input[name="location"][value="${locationName}"]`
    );

    if (radio) {
        radio.checked = true;
    }
}

document.getElementById("proceedButton")
    .addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty. Please add food from the Menu first.");
            return;
        }

        const time = getSelectedTime();
        const location = getSelectedLocation();
        const payment = getSelectedPayment();

        if (time === "") {
            alert("Please select an order time.");
            return;
        }

        if (location === "") {
            alert("Please select a canteen.");
            return;
        }

        if (payment === "") {
            alert("Please select a payment method.");
            return;
        }

        displayReview();

        document.getElementById("review").scrollIntoView({
            behavior: "smooth"
        });
    });

document.getElementById("confirmButton")
    .addEventListener("click", function() {

        if (cart.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const time = getSelectedTime();
        const location = getSelectedLocation();
        const payment = getSelectedPayment();

        if (time === "") {
            alert("Please select an order time.");
            return;
        }

        if (location === "") {
            alert("Please select a canteen.");
            return;
        }

        if (payment === "") {
            alert("Please select a payment method.");
            return;
        }

        const orderId =
            "#BB" + Math.floor(1000 + Math.random() * 9000);

        document.getElementById("orderId").textContent = orderId;
        document.getElementById("billLocation").textContent = location;
        document.getElementById("billTime").textContent = time;
        document.getElementById("billTotal").textContent = getTotal();

        const billItems =
            document.getElementById("billItems");

        billItems.innerHTML = "";

        cart.forEach(function(item) {
            const p = document.createElement("p");
            const itemTotal = item.price * item.quantity;

            p.textContent =
                `${item.name} × ${item.quantity} — ₹${itemTotal}`;

            billItems.appendChild(p);
        });

        document.getElementById("billPayment").textContent =
            payment === "Pay at Canteen"
                ? "✓ Payment selected: Pay at Canteen"
                : "✓ Paid via " + payment;

        // Save a local order record so the admin dashboard can count scheduled orders.
        const savedOrders = JSON.parse(localStorage.getItem("breakbiteOrders")) || [];
        savedOrders.push({
            orderId: orderId,
            location: location,
            time: time,
            payment: payment,
            total: getTotal(),
            items: cart.map(function(item) {
                return { name: item.name, price: item.price, quantity: item.quantity };
            }),
            createdAt: new Date().toLocaleString()
        });
        localStorage.setItem("breakbiteOrders", JSON.stringify(savedOrders));

        document.getElementById("bill").style.display = "block";

        document.getElementById("bill").scrollIntoView({
            behavior: "smooth"
        });

        cart = [];
        localStorage.removeItem("breakbiteCart");
    });

document.getElementById("bill").style.display = "none";

setDefaultLocation();
displayCart();
displayReview();

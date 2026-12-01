const menus = {
    mingosBig: [
        ["Veg Fried Rice", 70, "veg"],
        ["Schezwan Fried Rice", 80, "veg"],
        ["Paneer Fried Rice", 90, "veg"],
        ["Veg Noodles", 70, "veg"],
        ["Gobi Manchurian", 80, "veg"],
        ["Paneer Manchurian", 100, "veg"],
        ["French Fries", 70, "veg"],
        ["Veg Burger", 70, "veg"],
        ["Chicken Fried Rice", 110, "nonveg"],
        ["Egg Fried Rice", 90, "nonveg"],
        ["Chicken Noodles", 110, "nonveg"],
        ["Chicken Burger", 100, "nonveg"]
    ],

    mingosSmall: [
        ["Tea", 12, "veg"],
        ["Coffee", 20, "veg"],
        ["Samosa", 20, "veg"],
        ["Veg Puff", 25, "veg"],
        ["Veg Sandwich", 45, "veg"],
        ["French Fries", 65, "veg"],
        ["Veg Noodles", 65, "veg"],
        ["Egg Puff", 30, "nonveg"],
        ["Egg Sandwich", 55, "nonveg"],
        ["Egg Fried Rice", 85, "nonveg"],
        ["Chicken Roll", 80, "nonveg"]
    ],

    hari: [
        ["American Sweet Corn Sandwich", 60, "veg"],
        ["Veg Cheese Sandwich", 60, "veg"],
        ["Cheese Chilli Sandwich", 70, "veg"],
        ["Hari Special Sandwich", 80, "veg"],
        ["Sandwich Toast", 50, "veg"],
        ["Capsicum Cheese Sandwich", 70, "veg"],
        ["Dahi Toast", 60, "veg"],
        ["Chocolate Sandwich", 60, "veg"],
        ["Jam Toast", 40, "veg"],
        ["Bhel Puri", 50, "veg"],
        ["Bread Masala", 50, "veg"],
        ["Cold Coffee", 85, "veg"],
        ["Chocolate Shake", 85, "veg"],
        ["Mango Shake", 95, "veg"],
        ["Rich Sharbat", 50, "veg"]
    ],

    mmBig: [
        ["Paneer Fried Rice", 90, "veg"],
        ["Baby Corn Fried Rice", 90, "veg"],
        ["Gobi Fried Rice", 90, "veg"],
        ["Schezwan Fried Rice", 100, "veg"],
        ["Veg Fried Rice", 80, "veg"],
        ["Veg Noodles", 80, "veg"],
        ["Gobi Manchurian", 100, "veg"],
        ["Paneer Manchurian", 120, "veg"],
        ["Ghee Plain Dosa", 60, "veg"],
        ["Ghee Masala Dosa", 80, "veg"],
        ["Idli Vada", 50, "veg"],
        ["Egg Fried Rice", 100, "nonveg"],
        ["Chicken Fried Rice", 120, "nonveg"],
        ["Chicken Noodles", 120, "nonveg"],
        ["Chicken Biryani", 130, "nonveg"]
    ],

    mmSmall: [
        ["Veg Fried Rice", 80, "veg"],
        ["Schezwan Fried Rice", 100, "veg"],
        ["Veg Noodles", 80, "veg"],
        ["Gobi Manchurian", 100, "veg"],
        ["Paneer Chilli", 120, "veg"],
        ["Ghee Masala Dosa", 80, "veg"],
        ["French Fries", 70, "veg"],
        ["Egg Fried Rice", 100, "nonveg"],
        ["Chicken Fried Rice", 120, "nonveg"],
        ["Chicken Biryani", 130, "nonveg"]
    ]
};

const canteenNames = {
    mingosBig: "Mingos Big",
    mingosSmall: "Mingos Small",
    hari: "Hari Super Sandwich",
    mmBig: "MM Foods Big",
    mmSmall: "MM Foods Small"
};

let currentCanteen = "mingosBig";
let cart = JSON.parse(localStorage.getItem("breakbiteCart")) || [];

function changeCanteen(name) {
    currentCanteen = name;

    document.getElementById("canteenTitle").textContent =
        canteenNames[name] + " Canteen";

    displayMenu();
}

// Direct, verified dish-to-photo mapping for every menu item
const foodPhotos = {
    "American Sweet Corn Sandwich": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/corn-sandwich-recipe.jpg",
    "Baby Corn Fried Rice": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/corn-rice.jpg",
    "Bhel Puri": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/09/bhel-puri.jpg",
    "Bread Masala": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/06/bread-upma-recipe.jpg",
    "Capsicum Cheese Sandwich": "https://www.sharmispassions.com/wp-content/uploads/2019/07/CapsicumCheeseSandwich2-475x375.jpg",
    "Cheese Chilli Sandwich": "https://www.indianveggiedelight.com/wp-content/uploads/2017/03/veg-chilli-cheese-toast-featured.jpg",
    "Chicken Biryani": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/hyderabadi-biryani-recipe-chicken.jpg",
    "Chicken Burger": "https://images.immediate.co.uk/production/volatile/sites/30/2025/04/Crispiest-buttermilk-fried-chicken-burgers-90854e5.jpg",
    "Chicken Fried Rice": "https://foodfoodonlyfood.wordpress.com/wp-content/uploads/2019/02/1-3.jpg",
    "Chicken Noodles": "https://www.cubesnjuliennes.com/wp-content/uploads/2020/06/Chicken-Hakka-Noodles-Recipe-1.jpg",
    "Chicken Roll": "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/02/chicken-kathi-roll-chicken-frankie.jpg",
    "Chocolate Sandwich": "https://i.ytimg.com/vi/UYjF4wO6jKg/maxresdefault.jpg",
    "Chocolate Shake": "https://cookilicious.com/wp-content/uploads/2025/01/Brownie-Milkshake-Recipe-20-scaled.jpg",
    "Coffee": "https://www.kumaradharacoffee.com/cdn/shop/files/4_1080x.jpg?v=1697177654",
    "Cold Coffee": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/cold-coffee-recipe.jpg",
    "Dahi Toast": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/12/yogurt-sandwich-hung-curd-sandwich.jpg",
    "Egg Fried Rice": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/egg-fried-rice-recipe.jpg",
    "Egg Puff": "https://mariasmenu.com/wp-content/uploads/Kerala-Egg-Puffs.png",
    "Egg Sandwich": "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/05/egg-mayo-sandwich.jpg",
    "French Fries": "https://www.recipetineats.com/tachyon/2022/09/Fries-with-rosemary-salt_1.jpg",
    "Ghee Masala Dosa": "https://www.cookwithmanali.com/wp-content/uploads/2020/05/Masala-Dosa.jpg",
    "Ghee Plain Dosa": "https://hebbarskitchen.com/wp-content/uploads/2019/11/ghee-roast-dosa-recipe-dosa-ghee-roast-ney-roast-dosa-recipe-15.jpeg",
    "Gobi Fried Rice": "https://vismaifood.com/storage/app/uploads/public/cdf/85b/7c4/thumb__1200_0_0_0_auto.jpg",
    "Gobi Manchurian": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/02/gobi-manchurian-cauliflower-manchurian.jpg",
    "Hari Special Sandwich": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/03/veg-grilled-sandwich-recipe-500x500.jpg",
    "Idli Vada": "https://upload.wikimedia.org/wikipedia/commons/8/8c/South_Indian_Breakast_Idli_Vada_Sambar_Chutney.JPG",
    "Jam Toast": "https://chitrasfoodbook.com/wp-content/uploads/2020/06/Bread-butter-jam.jpg",
    "Mango Shake": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/04/mango-milkshake-recipe.jpg",
    "Paneer Chilli": "https://www.cookrepublic.com/wp-content/uploads/2021/09/chilli-paneer02.jpg",
    "Paneer Fried Rice": "https://www.indianveggiedelight.com/wp-content/uploads/2023/09/paneer-fried-rice-featured.jpg",
    "Paneer Manchurian": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/paneer-manchurian-recipe.jpg",
    "Rich Sharbat": "https://vismaifood.com/storage/app/uploads/public/fe4/94e/02e/thumb__1200_0_0_0_auto.jpg",
    "Samosa": "https://www.eitanbernath.com/wp-content/uploads/2019/06/SAMOSA-538-LOW-RES.jpg",
    "Sandwich Toast": "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEihRaCSO1kZXfRe2Vu8wAEoSltAxZ9ljgH9aDAous9UuduTbF9ceiiGHyXKQzXe0K0X120PksC0keAw7AdzF7qJALFvG73mJmyKHPTUaB9BR_FPzR_V_7OvdHuZhD_6vMkOf3NNNag6qL7p/s1600/Mumbai_Masala_Toast_1.jpg",
    "Schezwan Fried Rice": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/schezwan-fried-rice-recipe.jpg",
    "Tea": "https://cookingfromheart.com/wp-content/uploads/2018/07/Masala-Chai-6.jpg",
    "Veg Burger": "https://hebbarskitchen.com/wp-content/uploads/mainPhotos/aloo-tikki-burger-recipe-mcaloo-tikki-recipe-burger-tikki-recipe-1.jpeg",
    "Veg Cheese Sandwich": "https://www.indianhealthyrecipes.com/wp-content/uploads/2024/05/veg-cheese-sandwich-recipe.jpg",
    "Veg Fried Rice": "https://thejamlab.co/wp-content/uploads/2025/09/IMG_4981-1-scaled.jpg",
    "Veg Noodles": "https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/hakka-noodles-recipe.jpg",
    "Veg Puff": "https://signatureconcoctions.com/wp-content/uploads/2020/10/IMG_0885.jpeg",
    "Veg Sandwich": "https://www.indianhealthyrecipes.com/wp-content/uploads/2022/12/tomato-cucumber-sandwich-recipe.jpg"
};

function getFallbackPhoto(foodName) {
    const name = foodName.toLowerCase();
    if (name.includes("dosa") || name.includes("idli") || name.includes("vada")) {
        return "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("biryani")) {
        return "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("burger")) {
        return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("fries")) {
        return "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("sandwich") || name.includes("toast") || name.includes("puff") || name.includes("roll")) {
        return "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("tea")) {
        return "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("coffee")) {
        return "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("shake") || name.includes("sharbat")) {
        return "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("samosa") || name.includes("bhel")) {
        return "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("noodles")) {
        return "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("rice")) {
        return "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85";
    }
    if (name.includes("manchurian") || name.includes("paneer")) {
        return "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=85";
    }
    return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=85";
}

function getFoodPhoto(foodName) {
    if (foodPhotos[foodName]) {
        return foodPhotos[foodName];
    }
    const key = Object.keys(foodPhotos).find(
        item => item.toLowerCase() === foodName.trim().toLowerCase()
    );
    return key ? foodPhotos[key] : getFallbackPhoto(foodName);
}

function displayMenu() {
    const list = document.getElementById("foodList");
    const filter = document.getElementById("foodFilter").value;
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const items = menus[currentCanteen].filter(item => {
        const matchesType =
            filter === "all" || item[2] === filter;

        const matchesSearch =
            item[0].toLowerCase().includes(search);

        return matchesType && matchesSearch;
    });

    if (items.length === 0) {
        list.innerHTML =
            '<p class="empty">No food items found.</p>';
        return;
    }

    items.forEach(item => {
        const [name, price, type] = item;

        const card = document.createElement("div");
        card.className = "card";

        const foodPhoto = getFoodPhoto(name);
        const fallbackPhoto = getFallbackPhoto(name);

        card.innerHTML = `
            <img class="menu-food-photo" src="${foodPhoto}" alt="${name}" loading="lazy" onerror="this.onerror=null;this.src='${fallbackPhoto}';">
            <h3>${name}</h3>
            <p class="type">
                ${type === "veg" ? "🟢 Vegetarian" : "🔴 Non-Vegetarian"}
            </p>
            <p class="price">₹${price}</p>
            <button>Add to Cart</button>
        `;

        card.querySelector("button").addEventListener("click", function() {
            addToCart(name, price, currentCanteen);
        });

        list.appendChild(card);
    });
}

function addToCart(name, price, canteen) {

    if (cart.length > 0 && cart[0].canteen !== canteen) {
        alert(
            "Your cart already contains items from " +
            canteenNames[cart[0].canteen] +
            ". Please finish that order or clear the cart first."
        );
        return;
    }

    const existing = cart.find(item =>
        item.name === name && item.canteen === canteen
    );

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            canteen: canteen,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    const container = document.getElementById("cartItems");

    container.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {
        container.textContent = "Your cart is empty.";
    }

    cart.forEach(function(item, index) {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        const row = document.createElement("div");
        row.className = "cart-row";

        const name = document.createElement("span");

        name.textContent =
            `${item.name} × ${item.quantity} — ₹${subtotal}`;

        const remove = document.createElement("button");

        remove.textContent = "Remove";

        remove.addEventListener("click", function() {
            cart.splice(index, 1);
            updateCart();
        });

        row.append(name, remove);
        container.appendChild(row);
    });

    document.getElementById("total").textContent = total;

    localStorage.setItem(
        "breakbiteCart",
        JSON.stringify(cart)
    );
}

function clearCart() {
    cart = [];
    localStorage.removeItem("breakbiteCart");
    updateCart();
}

function goToSchedule() {
    if (cart.length === 0) {
        alert("Please add at least one food item to your cart.");
        return;
    }

    window.location.href = "schedule.html";
}

displayMenu();
updateCart();

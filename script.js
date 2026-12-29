/* ==================================
   CAMPUSBITE APPLICATION SETTINGS
================================== */

const HUB = {

    title: "RGUKT CampusBite",

    tax: 0.05,

    offer: 0.10

};

let basket = [];


/* ==================================
   MODULE 1: VARIABLES AND SCOPE
================================== */

function showScopeDetails() {

    var campus = "RGUKT";

    let selectedMeal = "Chicken Biryani";

    const mealCost = 150;


    function getAmount() {

        return mealCost * 2;

    }


    if (true) {

        let offerAmount = 30;

        const taxAmount = 5;

        console.log("Offer:", offerAmount);

        console.log("Tax:", taxAmount);

    }


    function nestedScope() {

        const message =
            "Nested function can access its outer scope.";


        function printMessage() {

            console.log(message);

        }

        printMessage();

    }

    nestedScope();


    document.getElementById("scopeResult").innerHTML =

        `<strong>Campus:</strong> ${campus}<br>

         <strong>Meal:</strong> ${selectedMeal}<br>

         <strong>Price:</strong> ₹${mealCost}<br>

         <strong>Quantity:</strong> 2<br>

         <strong>Calculated Amount:</strong> ₹${getAmount()}`;

}


/* ==================================
   MODULE 2: JAVASCRIPT FUNCTIONS
================================== */


// Function Declaration

function getFoodAmount(price, count) {

    return price * count;

}


function testDeclaration() {

    const amount = getFoodAmount(120, 2);

    document.getElementById("functionResult").textContent =

        "Function Declaration: ₹" + amount;

}


// Function Expression

const findTax = function(amount) {

    return amount * HUB.tax;

};


function testExpression() {

    const taxValue = findTax(400);

    document.getElementById("functionResult").textContent =

        "Function Expression: GST = ₹" + taxValue;

}


// Arrow Function

const findOffer = amount => amount * HUB.offer;


function testArrow() {

    const saving = findOffer(500);

    document.getElementById("functionResult").textContent =

        "Arrow Function: Discount = ₹" + saving;

}


// Anonymous Function

function testAnonymous() {

    const showMessage = function() {

        return "Anonymous function successfully executed!";

    };


    document.getElementById("functionResult").textContent =

        showMessage();

}


// IIFE

function testIIFE() {

    const message = (function() {

        return "CampusBite is ready to serve!";

    })();


    document.getElementById("functionResult").textContent =

        "IIFE Result: " + message;

}


/* ==================================
   MODULE 3: JAVASCRIPT EVENTS
================================== */


// Mouse Events

const mouseArea = document.getElementById("mouseTest");

const mouseOutput = document.getElementById("mouseOutput");


mouseArea.addEventListener("click", function() {

    mouseOutput.textContent = "Single click detected!";

});


mouseArea.addEventListener("dblclick", function() {

    mouseOutput.textContent = "Double click detected!";

});


mouseArea.addEventListener("mouseover", function() {

    mouseArea.style.backgroundColor = "#34816d";

});


mouseArea.addEventListener("mouseout", function() {

    mouseArea.style.backgroundColor = "#e87958";

});


// Keyboard Event

document.getElementById("keyInput")

.addEventListener("keyup", function(event) {

    document.getElementById("keyOutput").textContent =

        "Last key entered: " + event.key;

});


// Form Events

const nameField = document.getElementById("studentInput");


nameField.addEventListener("focus", function() {

    nameField.style.backgroundColor = "#fff1db";

});


nameField.addEventListener("blur", function() {

    nameField.style.backgroundColor = "white";

});


document.getElementById("studentForm")

.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("studentOutput").textContent =

        "Welcome to CampusBite, " + nameField.value + "!";

});


/* ==================================
   MODULE 4: EVENT HANDLING
================================== */


// Inline Event

function inlineExample() {

    alert("Inline event handler is working!");

}


// DOM Event Property

document.getElementById("domExample").onclick = function() {

    document.getElementById("triggerOutput").textContent =

        "DOM onclick property successfully executed.";

};


// Event Listener

const listenerButton =

    document.getElementById("listenerExample");


function listenerAction() {

    document.getElementById("triggerOutput").textContent =

        "Sample event listener executed successfully.";

}


listenerButton.addEventListener("click", listenerAction);


// Remove Event Listener

function removeListener() {

    listenerButton.removeEventListener(
        "click",
        listenerAction
    );


    document.getElementById("triggerOutput").textContent =

        "The sample event listener has been removed.";

}


// Programmatic Click

function simulateClick() {

    listenerButton.click();

}


// Custom Event

document.addEventListener("basketChanged", function(event) {

    document.getElementById("triggerOutput").textContent =

        "Custom event received. Basket items: " +

        event.detail.count;

});


function fireCustomEvent() {

    const basketEvent = new CustomEvent("basketChanged", {

        detail: {

            count: basket.length

        }

    });


    document.dispatchEvent(basketEvent);

}


// Order Event

document.addEventListener("orderCompleted", function(event) {

    console.log("Order Reference:", event.detail.reference);

    console.log("Order Status:", event.detail.status);

});


/* ==================================
   MODULE 5: POPUP BOXES
================================== */


// Alert

function openAlert() {

    alert("Welcome to RGUKT CampusBite!");

}


// Confirm

function openConfirmation() {

    const answer = confirm("Would you like to continue?");


    document.getElementById("popupOutput").textContent =

        answer ? "You selected OK." : "You selected Cancel.";

}


// Prompt

function openPrompt() {

    const student = prompt("Please enter your name:");

    const output = document.getElementById("popupOutput");


    if (student !== null && student.trim() !== "") {

        output.textContent =

            "Hello " + student + "! Welcome.";

    } else {

        output.textContent =

            "No name was entered.";

    }

}


/* ==================================
   MODULE 6: FOOD MENU AND BASKET
================================== */


// Food Menu

const menu = [

    { name: "Chicken Fried Rice", price: 60, icon: "🍚" },

    { name: "Chicken Noodles", price: 60, icon: "🍜" },

    { name: "Fry Biryani", price: 120, icon: "🍗" },

    { name: "Ramboo Biryani", price: 150, icon: "🍛" },

    { name: "Egg Rice", price: 50, icon: "🥚" },

    { name: "Veg Fried Rice", price: 40, icon: "🥗" },

    { name: "Veg Noodles", price: 40, icon: "🍝" },

    { name: "Masala Dosa", price: 30, icon: "🥞" },

    { name: "Chicken Dosa", price: 50, icon: "🌮" },

    { name: "Bread Omlette", price: 50, icon: "🍳" }

];


// Display Menu

function renderMenu(list) {

    const foodArea = document.getElementById("foodList");

    foodArea.innerHTML = "";


    list.forEach((meal, index) => {

        const article = document.createElement("article");

        article.className = "food-card";


        article.style.animationDelay = (index * 0.12) + "s";


        article.innerHTML = `

            <div class="food-emoji">

                ${meal.icon}

            </div>

            <h3>${meal.name}</h3>

            <p class="food-price">

                ₹${meal.price}

            </p>

            <button type="button">

                Add to Basket +

            </button>

        `;


        article.querySelector("button")

        .addEventListener("click", function() {

            insertMeal(meal);

            this.textContent = "✓ Added!";

            this.style.backgroundColor = "#34816d";


            setTimeout(() => {

                this.textContent = "Add to Basket +";

                this.style.backgroundColor = "";

            }, 800);

        });


        foodArea.appendChild(article);

    });


    if (list.length === 0) {

        foodArea.textContent =

            "No matching food items found.";

    }

}


// Add Food Item

function insertMeal(meal) {

    const match = basket.find(

        entry => entry.name === meal.name

    );


    if (match) {

        match.quantity += 1;

    } else {

        basket.push({

            name: meal.name,

            price: meal.price,

            quantity: 1

        });

    }


    renderBasket();


    document.dispatchEvent(new CustomEvent("basketChanged", {

        detail: {

            count: basket.length

        }

    }));

}


// Display Basket

function renderBasket() {

    const basketArea = document.getElementById("basketItems");

    basketArea.innerHTML = "";


    document.getElementById("cartMessage").textContent =

        basket.length === 0

        ? "Your basket is currently empty."

        : "You have " + basket.length +

          " different food item(s).";


    basket.forEach((entry, position) => {

        const row = document.createElement("div");

        row.className = "cart-item";


        row.innerHTML = `

            <div>

                <strong>${entry.name}</strong>

                <p>₹${entry.price} × ${entry.quantity}</p>

                <p>Amount: ₹${entry.price * entry.quantity}</p>

            </div>


            <div>

                <button class="minus">−</button>

                <button class="plus">+</button>

                <button class="delete">Remove</button>

            </div>

        `;


        row.querySelector(".minus").onclick = () =>

            updateQuantity(position, -1);


        row.querySelector(".plus").onclick = () =>

            updateQuantity(position, 1);


        row.querySelector(".delete").onclick = () =>

            deleteMeal(position);


        basketArea.appendChild(row);

    });


    refreshBill();

}


// Quantity Control

function updateQuantity(position, change) {

    basket[position].quantity += change;


    if (basket[position].quantity < 1) {

        basket.splice(position, 1);

    }


    renderBasket();

}


// Remove Food

function deleteMeal(position) {

    basket.splice(position, 1);

    renderBasket();

}


// Bill Calculation

function refreshBill() {

    const baseAmount = basket.reduce((sum, entry) => {

        return sum + entry.price * entry.quantity;

    }, 0);


    const taxAmount = baseAmount * HUB.tax;

    const savings = baseAmount * HUB.offer;

    const payable = baseAmount + taxAmount - savings;


    document.getElementById("subtotal").textContent =

        baseAmount.toFixed(2);


    document.getElementById("gst").textContent =

        taxAmount.toFixed(2);


    document.getElementById("discount").textContent =

        savings.toFixed(2);


    document.getElementById("grandTotal").textContent =

        payable.toFixed(2);


    // Bill Animation

    const bill = document.querySelector(".bill-panel");

    bill.classList.remove("bill-update");

    void bill.offsetWidth;

    bill.classList.add("bill-update");

}


// Place Order

function submitOrder() {

    if (basket.length === 0) {

        alert("Please add food to your basket first!");

        return;

    }


    const confirmation = confirm(

        "Are you ready to place your order?"

    );


    if (!confirmation) {

        return;

    }


    const customer = prompt(

        "Enter your name to confirm your order:"

    );


    if (customer === null || customer.trim() === "") {

        alert("Please enter a valid name. Order not completed.");

        return;

    }


    const reference =

        "CB" + Date.now().toString().slice(-6);


    document.dispatchEvent(new CustomEvent("orderCompleted", {

        detail: {

            reference: reference,

            status: "Confirmed"

        }

    }));


    alert(

        "Thank you, " + customer +

        "!\nYour order is confirmed." +

        "\nOrder Reference: " + reference

    );


    basket = [];

    renderBasket();

}


// Clear Basket

function emptyBasket() {

    basket = [];

    renderBasket();

}


// Search Food

document.getElementById("foodSearch")

.addEventListener("input", function() {

    const keyword = this.value.trim().toLowerCase();


    const results = menu.filter(meal =>

        meal.name.toLowerCase().includes(keyword)

    );


    renderMenu(results);

});


/* ==================================
   ANIMATION 1: SCROLL REVEAL
================================== */


const revealObserver = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.15

    }

);


document.querySelectorAll(".reveal, .demo-card")

.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


/* ==================================
   ANIMATION 2: DYNAMIC FOOD ANIMATION
================================== */


const foodObserver = new MutationObserver(function(records) {

    records.forEach(function(record) {

        record.addedNodes.forEach(function(node) {

            if (node.nodeType === 1 &&

                node.classList.contains("food-card")) {

                node.classList.add("reveal");

                revealObserver.observe(node);

            }

        });

    });

});


foodObserver.observe(

    document.getElementById("foodList"),

    {

        childList: true

    }

);


/* ==================================
   ANIMATION 3: CART ITEM ANIMATION
================================== */


const cartObserver = new MutationObserver(function(records) {

    records.forEach(function(record) {

        record.addedNodes.forEach(function(node) {

            if (node.nodeType === 1 &&

                node.classList.contains("cart-item")) {

                node.classList.add("reveal");

                revealObserver.observe(node);

            }

        });

    });

});


cartObserver.observe(

    document.getElementById("basketItems"),

    {

        childList: true

    }

);


/* ==================================
   ANIMATION 4: BUTTON CLICK EFFECT
================================== */


document.addEventListener("click", function(event) {

    if (event.target.tagName === "BUTTON") {

        event.target.classList.add("button-click");

        setTimeout(function() {

            event.target.classList.remove("button-click");

        }, 200);

    }

});


/* ==================================
   ANIMATION 5: PAGE LOAD
================================== */


window.addEventListener("load", function() {

    console.log(

        "%c Welcome to RGUKT CampusBite! ",

        "background:#20243a;color:#ff9b71;font-size:20px;padding:10px;"

    );

    console.log("CampusBite animations loaded successfully!");

});


/* ==================================
   START APPLICATION
================================== */


(function startCampusBite() {

    console.log(HUB.title + " is running!");

    renderMenu(menu);

    renderBasket();

})();

// Grocery Data
const groceries = {
    rice: [
        { name: "Basmati", price: 300 },
        { name: "Sella", price: 250 },
        { name: "Irri", price: 180 }
    ],

    potato: [
        { name: "Red Potato", price: 100 },
        { name: "White Potato", price: 80 },
        { name: "Baby Potato", price: 150 }
    ],

    oil: [
        { name: "Cooking Oil", price: 550 },
        { name: "Canola Oil", price: 650 },
        { name: "Sunflower Oil", price: 600 }
    ],

    chicken: [
        { name: "Broiler", price: 450 },
        { name: "Desi", price: 900 },
        { name: "Boneless", price: 700 }
    ],

    flour: [
        { name: "Fine Atta", price: 150 },
        { name: "Chakki Atta", price: 170 },
        { name: "Maida", price: 130 }
    ]
};


// Selected Items
let bill = [];

let selectedItem = "";


// Grocery Buttons
const buttons = document.querySelectorAll(".item-btn");

const selectionArea =
    document.getElementById("selection-area");

const billItems =
    document.getElementById("bill-items");

const totalDisplay =
    document.getElementById("total");


// Button Click Events
buttons.forEach(button => {

    button.addEventListener("click", function () {

        selectedItem = this.id;

        showOptions(selectedItem);

    });

});


// Show Grocery Types
function showOptions(item) {

    let options = groceries[item];

    let html = `<h3>Select ${item} Type</h3>`;

    html += `<select id="item-type">`;

    options.forEach(option => {

        html += `
            <option value="${option.name}">
                ${option.name} - Rs. ${option.price}
            </option>
        `;

    });

    html += `</select>`;

    html += `
        <br><br>

        <label>Quantity:</label>

        <input
            type="number"
            id="quantity"
            min="0.1"
            step="0.1"
            placeholder="Enter quantity"
        >

        <br><br>

        <button id="add-btn">Add to Bill</button>
    `;

    selectionArea.innerHTML = html;


    document.getElementById("add-btn")
        .addEventListener("click", addToBill);

}


// Add Item to Bill
function addToBill() {

    const type =
        document.getElementById("item-type").value;

    const quantity =
        Number(document.getElementById("quantity").value);

    if (!Number.isFinite(quantity) || quantity <= 0) {

        alert("Please enter a valid quantity!");

        return;

    }


    const option = groceries[selectedItem].find(
        item => item.name === type
    );


    const price = option.price;

    const existingItem = bill.find(
        item =>
            item.name === type &&
            item.category === selectedItem
    );


    if (existingItem) {

        existingItem.quantity += quantity;

    } else {

        bill.push({

            category: selectedItem,

            name: type,

            price: price,

            quantity: quantity

        });

    }


    displayBill();

    alert(type + " added to bill!");

}


// Display Bill
function displayBill() {

    billItems.innerHTML = "";

    bill.forEach(item => {

        const itemTotal =
            item.price * item.quantity;

        billItems.innerHTML += `

            <p>
                <strong>${item.name}</strong><br>

                ${item.quantity} × Rs. ${item.price}

                = Rs. ${itemTotal.toFixed(2)}
            </p>

        `;

    });

}


// Calculate Total
document.getElementById("calculate-btn")
    .addEventListener("click", function () {

        let total = 0;

        bill.forEach(item => {

            total += item.price * item.quantity;

        });

        totalDisplay.textContent =
            total.toFixed(2);

        if (bill.length === 0) {

            alert("Please add some grocery items first!");

        }

    });

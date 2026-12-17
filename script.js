function toggleMenu() {
    var navList = document.getElementById("nav-list");
    navList.classList.toggle("active");
}
function addToCart(itemName, itemPrice) {
    var cart = JSON.parse(localStorage.getItem("restaurantCart")) || [];
    var found = false;

    for (var i = 0; i < cart.length; i++) {
        if (cart[i].name === itemName) {
            cart[i].qty += 1;
            found = true;
            break;
        }
    }

    if (!found) {
        cart.push({ name: itemName, price: itemPrice, qty: 1 });
    }

    localStorage.setItem("restaurantCart", JSON.stringify(cart));
    alert(itemName + " has been added to your cart!");
}

function displayCart() {
    var cartTable = document.getElementById("cart-body");
    var totalSpan = document.getElementById("grand-total");

    if (!cartTable) return;

    var cart = JSON.parse(localStorage.getItem("restaurantCart")) || [];
    cartTable.innerHTML = "";
    var grandTotal = 0;

    if (cart.length === 0) {
        cartTable.innerHTML = "<tr><td colspan='5'>Your cart is empty!</td></tr>";
        totalSpan.innerText = "0";
        return;
    }

    for (var i = 0; i < cart.length; i++) {
        var itemTotal = cart[i].price * cart[i].qty;
        grandTotal += itemTotal;

        var row = "<tr>" +
            "<td>" + cart[i].name + "</td>" +
            "<td>Rs. " + cart[i].price + "</td>" +
            "<td>" + cart[i].qty + "</td>" +
            "<td>Rs. " + itemTotal + "</td>" +
            "<td><button class='btn' onclick='removeItem(" + i + ")'>Remove</button></td>" +
            "</tr>";
        cartTable.innerHTML += row;
    }

    totalSpan.innerText = grandTotal;
}

function removeItem(index) {
    var cart = JSON.parse(localStorage.getItem("restaurantCart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("restaurantCart", JSON.stringify(cart));
    displayCart();
}

function searchMenu() {
    var input = document.getElementById("search-input").value.toLowerCase();
    var cards = document.getElementsByClassName("menu-card");

    for (var i = 0; i < cards.length; i++) {
        var title = cards[i].getElementsByTagName("h3")[0].innerText.toLowerCase();
        if (title.indexOf(input) > -1) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
}

function validateReservation(event) {
    event.preventDefault();
    var name = document.getElementById("res-name").value;
    var phone = document.getElementById("res-phone").value;
    var date = document.getElementById("res-date").value;
    var guests = document.getElementById("res-guests").value;

    if (name === "" || phone === "" || date === "" || guests === "") {
        alert("Please fill all required fields!");
        return false;
    }

    alert("Thank you, " + name + "! Your table for " + guests + " guests on " + date + " is reserved.");
    document.getElementById("reservation-form").reset();
    return true;
}

function toggleFaq(element) {
    var answer = element.nextElementSibling;
    if (answer.style.display === "block") {
        answer.style.display = "none";
    } else {
        answer.style.display = "block";
    }
}

function placeOrder(event) {
    event.preventDefault();
    var name = document.getElementById("cust-name").value;
    var address = document.getElementById("cust-address").value;
    var phone = document.getElementById("cust-phone").value;

    if (name === "" || address === "" || phone === "") {
        alert("Please enter your name, phone, and delivery address!");
        return false;
    }

    localStorage.setItem("orderCustomer", name);
    localStorage.removeItem("restaurantCart");
    window.location.href = "order-confirmation.html";
    return true;
}

function submitGeneralForm(event, message) {
    event.preventDefault();
    alert(message);
    event.target.reset();
}

function addReview(event) {
    event.preventDefault();
    var user = document.getElementById("rev-name").value;
    var comment = document.getElementById("rev-text").value;

    if (user === "" || comment === "") {
        alert("Please fill both fields!");
        return;
    }

    var box = document.getElementById("reviews-list");
    var newCard = "<div class='card' style='padding:20px; text-align:left;'>" +
                  "<h3>" + user + " ★★★★★</h3>" +
                  "<p>" + comment + "</p></div>";
    box.innerHTML += newCard;
    event.target.reset();
    alert("Thank you for your feedback!");
}

window.onload = displayCart;
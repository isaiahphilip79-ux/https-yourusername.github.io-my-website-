let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = JSON.parse(localStorage.getItem("total")) || 0;

// Add to cart
function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    saveCart();
    updateCart();
}

// Save to localStorage
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", JSON.stringify(total));
}

// Update UI
function updateCart() {
    const cartList = document.getElementById("cart");
    const totalDisplay = document.getElementById("total");

    cartList.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - ₦" + item.price;
        cartList.appendChild(li);
    });

    totalDisplay.textContent = total;
}

// Load cart when page opens
window.onload = function () {
    updateCart();
};
function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello, I want to order:\n\n";

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name} - ₦${item.price}\n`;
    });

    message += `\nTotal: ₦${total}`;

    // Replace with your WhatsApp number (use international format, no +)
    let phoneNumber = "2349064603253 or 2348105466372";

    let url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}
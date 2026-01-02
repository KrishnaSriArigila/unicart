let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

function loadCart() {
    const cartItems = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const div = document.createElement("div");
        div.textContent = `${item.name} - ₹${item.price}`;
        cartItems.appendChild(div);
        total += item.price;
    });

    totalEl.textContent = "Total: ₹" + total;
}

if (document.getElementById("cart-items")) {
    loadCart();
}

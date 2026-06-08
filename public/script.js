let cart = [];

function addToCart(productName) {
    cart.push(productName);

    document.getElementById("cartCount").innerText =
        "Cart Items: " + cart.length;

    alert(productName + " added to cart!");
}
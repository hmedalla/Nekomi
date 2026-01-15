const cartItems = document.getElementById("cartItems");
const cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(item => {
    total += item.total;
    const div = document.createElement("div");
    div.innerHTML = `
        <p><strong>${item.game}</strong></p>
        <p>${item.quantity} × ₱${item.price}</p>
        <p>Subtotal: ₱${item.total}</p>
        <hr>
    `;
    cartItems.appendChild(div);
});

cartItems.innerHTML += `<h3>Total: ₱${total}</h3>`;

function placeOrder() {
    const id = document.getElementById("playerId").value;
    if (!id) {
        alert("Enter Player ID");
        return;
    }

    alert("Order placed! We will top up Player ID: " + id);
    localStorage.removeItem("cart");
}

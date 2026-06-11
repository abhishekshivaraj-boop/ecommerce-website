let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartItems = document.getElementById("cart-items");
let total = 0;

cart.forEach((item, index) => {
  total += item.price * 80;

  cartItems.innerHTML += `
  <div class="card mb-2">
    <div class="card-body d-flex justify-content-between">
      <span>${item.title.substring(0, 30)}...</span>
      <span>₹ ${Math.round(item.price * 80)}</span>
      <button class="btn btn-danger btn-sm" onclick="removeItem(${index})">X</button>
    </div>
  </div>`;
});

document.getElementById("total").innerText = Math.round(total);

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
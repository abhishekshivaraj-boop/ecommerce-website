const productList = document.getElementById("product-list");

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(products => {
  products.forEach(product => {
    productList.innerHTML += `
    <div class="col-md-4 col-lg-3 mb-4">
      <div class="card h-100">
        <img src="${product.image}" class="card-img-top p-3" height="200">
        <div class="card-body d-flex flex-column">
          <h6>${product.title.substring(0, 40)}...</h6>
          <p class="fw-bold">₹ ${Math.round(product.price * 80)}</p>
          <button class="btn btn-primary mt-auto" 
          onclick='addToCart(${JSON.stringify(product)})'>
          Add to Cart
          </button>
        </div>
      </div>
    </div>`;
  });
});

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Product added to cart!");
}
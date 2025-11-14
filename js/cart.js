let ProductsInCart = localStorage.getItem("ProductsInCart");
let allProducts = document.querySelector(".products");
let cartContant = document.querySelector(".cart_contant");

if (ProductsInCart) {
    let item = JSON.parse(ProductsInCart);
    showCartProducts(item);
}

function showCartProducts(products) {
    let total = 0;
    products = products.map(item => {
      if (item.qty === undefined || item.qty === null) {
          item.qty = 1;
      }
      return item;
  });
    let y = products.map(item => {
        total += item.price * item.qty;
        return `
        <div class="cart_item">
            <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}">
            <div class="product_item_desc">
                <h2>${item.title}</h2>
                <span>Category: ${item.Category}</span>
                <span>Price: $${item.price}</span>
            </div>
            <div class="product_item_action">
                <div class="quantity_control">
                    <button onclick="decreaseQty(${item.id})">-</button>
                    <span>Quantity: ${item.qty}</span>
                    <button onclick="increaseQty(${item.id})">+</button>
                </div>
                <button class="add_to_cart" onclick="removeFromCart(${item.id})">Remove from Cart</button>
            </div>
        </div>
        `;
    }).join("");

    y += `
        <div class="cart_total">
            <h3>Total Price: $${total.toFixed(2)}</h3>
            <hr>
        </div>
    `;

    cartContant.innerHTML = y;
}

function increaseQty(id) {
  let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  cartItems = cartItems.map(item => {
      if (item.id === id) {
          if (item.qty === undefined || item.qty === null) {
              item.qty = 1;
          } else {
              item.qty += 1;
          }
      }
      return item;
  });
  localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
  showCartProducts(cartItems);
}

function decreaseQty(id) {
  let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  cartItems = cartItems.map(item => {
      if (item.id === id) {
          if (item.qty === undefined || item.qty === null) {
              item.qty = 1;
          } else if (item.qty > 1) {
              item.qty -= 1;
          }
      }
      return item;
  });
  localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
  showCartProducts(cartItems);
}


function removeFromCart(id) {
    let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
    cartItems = cartItems.filter(item => item.id !== id);
    localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
    showCartProducts(cartItems);
}


function showFavorites() {
  let favorites = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
  if (favorites.length === 0) {
    document.querySelector(".favorite").innerHTML = "";
    return;
  }

  let z = `<h2>Favorite Items</h2>`;
  z += favorites.map(item => {
      return `
      <div class="cart_item">
          <img class="product_item_img" src="${item.imageUrl}" alt="${item.title}">
          <div class="product_item_desc">
              <h2>${item.title}</h2>
              <span>Category: ${item.Category}</span>
              <span>Price: $${item.price}</span>
          </div>
          <div class="product_item_action">
          <i class="fas fa-heart fav" style="color: #f51919; margin:auto" onclick="removeFromFavorites(${item.id})"></i>
          </div>
      </div>
      `;
  }).join("");

  document.querySelector(".favorite").innerHTML = z;
}
showFavorites()

function removeFromFavorites(id) {
  let favoriteItem = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
  favoriteItem = favoriteItem.filter(item => item.id !== id);
  localStorage.setItem("FavoriteItems", JSON.stringify(favoriteItem));
  showFavorites();
}



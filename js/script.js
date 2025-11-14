
let allProducts = document.querySelector(".products")
let products = [
    {
        id:1,
        title: "Mesh slip-on",
        price: "60",
        Category: "Woman",
        imageUrl : "images/shoe1.jpg"
    },
    {
        id:2,
        title: "Leather sandals",
        price: "80",
        Category: "Woman",
        imageUrl : "images/shoe2.jpg"
    },
    {
        id:3,
        title: "pointed-toe stiletto",
        price: "100",
        Category: "Woman",
        imageUrl : "images/shoe3.jpg"
    },
    {
        id:4,
        title: "casual sneakers",
        price: "90",
        Category: "Men",
        imageUrl : "images/shoe4.jpg"
    },
    {
        id:5,
        title: "Black Leather Shoe",
        price: "120",
        Category: "Men",
        imageUrl : "images/shoe5.jpg"
    },
    {
        id:6,
        title: "cute-bunny Sneakers",
        price: "60",
        Category: "Girls",
        imageUrl : "images/shoe6.jpg"
    },
    {
        id:7,
        title: "floral slip-on",
        price: "50",
        Category: "Girls",
        imageUrl : "images/shoe7.jpg"
    },
    {
        id:8,
        title: "spiderman Sneakers",
        price: "50",
        Category: "Boys",
        imageUrl : "images/shoe8.jpg"
    },
    {
        id:9,
        title: "nike Sneakers",
        price: "80",
        Category: "Boys",
        imageUrl : "images/shoe9.jpg"
    },   
]

function showItems (){
    let y = products.map((item) => {
        return `
        <div class="product_item">
            <img class="product_item_img" src="${item.imageUrl}" alt="">
            <div class="product_item_desc">
              <h2>${item.title}</h2>
              <span>Price: $${item.price}</span>
              <span>Category: ${item.Category}</span>
            </div>
            <div class="product_item_action">
              <button class="add_to_cart" onClick="addToCart(${item.id})">Add To Cart</button>
              <i class="far fa-heart fav" onclick="addToFavorites(${item.id})"></i>
              </div>
          </div>
        `
    })
    allProducts.innerHTML = y.join("");
}
showItems ()


let cartProductsDiv = document.querySelector(".cart_products div")
let cartCount = document.querySelector(".cart_count")

let addedItem = localStorage.getItem("ProductsInCart") ? JSON.parse(localStorage.getItem("ProductsInCart")) : [];

if(addedItem) {
    addedItem.map(item => {
        cartProductsDiv.innerHTML += `<p>${item.title}</p>`;
    })
    cartCount.style.display = "block";
    cartCount.innerHTML = addedItem.length;
}


function addToCart(id){
    if (localStorage.getItem("username")) {
      let choosenItem = products.find(item => item.id === id);
      let cartItems = JSON.parse(localStorage.getItem("ProductsInCart")) || [];
  
      let exists = cartItems.some(item => item.id === id);
      if (exists) return; 
  
      cartProductsDiv.innerHTML += `<p>${choosenItem.title}</p>`;
      cartItems.push(choosenItem);
      localStorage.setItem("ProductsInCart", JSON.stringify(cartItems));
  
      let cartCounter = document.querySelectorAll(".cart_products div p");
      cartCount.innerHTML = cartCounter.length;
    } else {
      window.location = "login.html";
    }
  }
  


let shoppingCartIcon = document.querySelector(".shopping_cart")
let cartProducts = document.querySelector(".cart_products")
shoppingCartIcon.addEventListener("click", opencart)

function opencart(){
    if (cartProducts.style.display === "block") {
        cartProducts.style.display = "none";
    } else {
        cartProducts.style.display = "block";
    }
}



function addToFavorites(id) {
    if(localStorage.getItem("username")){
    let favorites = JSON.parse(localStorage.getItem("FavoriteItems")) || [];
    let selectedItem = products.find(item => item.id === id);

    if (!favorites.some(item => item.id === id)) {
        favorites.push(selectedItem);
        localStorage.setItem("FavoriteItems", JSON.stringify(favorites));
    }
}
else {
    window.location ="login.html"
    }
}

allProducts.addEventListener("click", (e) => {
    if (e.target.classList.contains("add_to_cart")) {
      e.target.classList.toggle("clicked");
    }
  
    if (e.target.classList.contains("fav")) {
      e.target.classList.toggle("clicked");
    }
  });
    


  let searchBtn = document.querySelector(".search_btn")
  searchBtn.addEventListener("click", searching)

  function searching(){
    let searchType = document.querySelector("#searchType").value;
    let searchInput = document.querySelector("#search").value.trim().toLowerCase();
    let filtered = [];

  if (searchType === "name") {
    filtered = products.filter(item => item.title.toLowerCase().includes(searchInput));
  } else if (searchType === "category") {
    filtered = products.filter(item => item.Category.toLowerCase().includes(searchInput));
  }

  showFilteredItems(filtered);
}

function showFilteredItems(filteredProducts) {
    if (filteredProducts.length === 0) {
      allProducts.innerHTML = "<p>No products found.</p>";
      return;
    }
  
    let y = filteredProducts.map(item => {
      return `
        <div class="product_item">
          <img class="product_item_img" src="${item.imageUrl}" alt="">
          <div class="product_item_desc">
            <h2>${item.title}</h2>
            <span>Price: $${item.price}</span>
            <span>Category: ${item.Category}</span>
          </div>
          <div class="product_item_action">
            <button class="add_to_cart" onclick="addToCart(${item.id})">Add To Cart</button>
            <i class="far fa-heart fav" onclick="addToFavorites(${item.id})"></i>
          </div>
        </div>
      `;
    }).join("");
  
    allProducts.innerHTML = y;
  }
  
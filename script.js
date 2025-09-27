// ===== Open Page  =====
function pen() {
  window.location.href = "pen.html";
}
function notebook() {
  window.location.href = "notebook.html";
}
function art() {
  window.location.href = "art.html";
}
function craft() {
  window.location.href = "craft.html";
}
function other() {
  window.location.href = "other.html";
}

// ==== Scroll Section ==== 

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });
});

// ==== Header ====

const header__icon = document.getElementById("header__icon")
const header__links = document.getElementById("header__links")

if (header__icon) {
  header__icon.addEventListener("click", () => {
    header__links.classList.toggle("active")
  })
}

// ==== Cart And Wishlist ====

let cart = [];
let wishlist = [];

const cartItems = document.getElementById("cartItems");
const wishlistItems = document.getElementById("wishlistItems");
const cartTotal = document.getElementById("cartTotal");

// Add to Cart
function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  updateCart();
}

// Update Cart
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    cartItems.innerHTML += `
                    <li>${item.name} - ${item.price.toFixed(2)} Rs. 
                        <button class="cart-button" onclick="removeFromCart(${index})">
                        <span><i class='bx bx-x-circle'></i></span>
                        </button>
                    </li>
                `;
  });

  cartTotal.textContent = `Total: ${total.toFixed(2)} Rs.`;
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}

// Buy Now for a single item
function buyNow(productName, price) {
  alert(`You are buying: ${productName} for ${price.toFixed(2)} Rs.`);
  cart = [];
  updateCart();
}

// Buy Now All Items in Cart
function buyNowCart() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let totalAmount = cart.reduce((sum, product) => sum + product.price, 0);
  alert(`Thank you for your purchase! Total Amount: ${totalAmount.toFixed(2)} Rs.`);

  // Empty the cart after purchase
  cart = [];
  updateCart();
}

// Add to Wishlist
function addToWishlist(productName) {
  if (!wishlist.includes(productName)) {
    wishlist.push(productName);
    updateWishlist();
  }
}

function removeFromWishlist(index) {
  wishlist.splice(index, 1);
  updateWishlist();
}

// Update Wishlist
function updateWishlist() {
  wishlistItems.innerHTML = "";
  wishlist.forEach((item, index) => {
    wishlistItems.innerHTML += `
      <li>${item} 
          <button class="cart-button" onclick="removeFromWishlist(${index})">
            
              <span><i class='bx bx-x-circle'></i></span>
                        
          </button>
      </li>
    `;
  });
}

// Price Filter
document.getElementById("priceFilter").addEventListener("change", function () {
  var sortOrder = this.value;
  var productList = document.getElementById("productList");
  var products = productList.getElementsByClassName("product");
  
  // Convert HTMLCollection to an array
  var productsArray = [];
  for (var i = 0; i < products.length; i++) {
      productsArray.push(products[i]);
  }

  productsArray.sort(function (a, b) {
      var priceA = parseFloat(a.getElementsByTagName("p")[1].textContent);
      var priceB = parseFloat(b.getElementsByTagName("p")[1].textContent);

      if (sortOrder === "low") {
          return priceA - priceB;
      } else if (sortOrder === "high") {
          return priceB - priceA;
      } else {
          return 0;
      }
  });

  // Append sorted products back to the container
  for (var j = 0; j < productsArray.length; j++) {
      productList.appendChild(productsArray[j]);
  }
});
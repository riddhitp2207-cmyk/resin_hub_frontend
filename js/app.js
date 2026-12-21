/* ==========================================================
   RESIN HUB - Simple & Easy-to-Explain Frontend JavaScript
   Uses simple arrays, functions, and browser localStorage
   ========================================================== */

// 1. CATEGORIES DATA (Matches Category Table in PPT)
var categories = [
  { cat_id: 0, cat_name: "All", cat_desc: "All handcrafted resin items", img: "images/home-decor.jpg" },
  { cat_id: 1, cat_name: "Keychains", cat_desc: "Ocean, floral & initial keychains", img: "images/keychain-ocean.jpg" },
  { cat_id: 2, cat_name: "Photo Frames", cat_desc: "Varmala & memory preservation frames", img: "images/frame-varmala.jpg" },
  { cat_id: 3, cat_name: "Wall Clocks", cat_desc: "Beach & geode resin clocks", img: "images/clock-pink-beach.jpg" },
  { cat_id: 4, cat_name: "Jewelry & Clips", cat_desc: "Botanical necklaces & hair clips", img: "images/jewelry-necklace.jpg" },
  { cat_id: 5, cat_name: "Pooja & Wedding", cat_desc: "Pooja thali, haldi & ring platters", img: "images/pooja-thali.jpg" },
  { cat_id: 6, cat_name: "Home Decor", cat_desc: "Nameplates, trays & gift hampers", img: "images/nameplate.jpg" }
];

// 2. PRODUCTS DATA (Matches Product Table in PPT: p_id, p_name, p_price, p_desc, p_qty, p_img)
var products = [
  {
    p_id: 11,
    cat_id: 1,
    p_name: "Ocean Wave Resin Keychain",
    p_price: 300,
    p_desc: "Sparkling ocean wave keychain handcrafted with glossy clear epoxy resin.",
    p_qty: 12,
    p_img: "images/keychain-ocean.jpg"
  },
  {
    p_id: 12,
    cat_id: 1,
    p_name: "Preserved Rose Keychain",
    p_price: 350,
    p_desc: "Real dried rose petals preserved inside a cute crystal keychain.",
    p_qty: 8,
    p_img: "images/keychain-rose.jpg"
  },
  {
    p_id: 13,
    cat_id: 1,
    p_name: "Blue Alphabet Resin Keychain",
    p_price: 250,
    p_desc: "Custom letter keychain with delicate blue shimmer and gold flakes.",
    p_qty: 15,
    p_img: "images/keychain-letter.jpg"
  },
  {
    p_id: 14,
    cat_id: 2,
    p_name: "Varmala Preservation Frame",
    p_price: 2499,
    p_desc: "Preserve your wedding varmala flowers and photo together forever.",
    p_qty: 5,
    p_img: "images/frame-varmala.jpg"
  },
  {
    p_id: 15,
    cat_id: 2,
    p_name: "Baby Memory Resin Frame",
    p_price: 1499,
    p_desc: "Adorable baby milestone frame to treasure tiny keepsakes safely.",
    p_qty: 6,
    p_img: "images/frame-baby.jpg"
  },
  {
    p_id: 16,
    cat_id: 2,
    p_name: "Floral Photo Keepsake Frame",
    p_price: 1199,
    p_desc: "Pressed botanical photo frame crafted to brighten bedside tables.",
    p_qty: 7,
    p_img: "images/frame-floral.jpg"
  },
  {
    p_id: 17,
    cat_id: 3,
    p_name: "Pink Beach Wall Clock",
    p_price: 1850,
    p_desc: "Dreamy pastel pink beach wave resin clock with golden hands.",
    p_qty: 4,
    p_img: "images/clock-pink-beach.jpg"
  },
  {
    p_id: 18,
    cat_id: 3,
    p_name: "Classic Geode Epoxy Clock",
    p_price: 1999,
    p_desc: "Modern geode-style wall clock with crystal accents and silent sweep.",
    p_qty: 5,
    p_img: "images/clock-epoxy.jpg"
  },
  {
    p_id: 19,
    cat_id: 4,
    p_name: "Bougainvillea Floral Necklace",
    p_price: 599,
    p_desc: "Lightweight pendant necklace with real preserved bougainvillea bloom.",
    p_qty: 10,
    p_img: "images/jewelry-necklace.jpg"
  },
  {
    p_id: 20,
    cat_id: 4,
    p_name: "Pendant & Earring Combo",
    p_price: 799,
    p_desc: "Matching handmade resin pendant and earrings gift set.",
    p_qty: 9,
    p_img: "images/jewelry-combo.jpg"
  },
  {
    p_id: 21,
    cat_id: 4,
    p_name: "Floral Resin Hair Clip",
    p_price: 220,
    p_desc: "Cute glossy resin hair clip decorated with tiny dried flowers.",
    p_qty: 18,
    p_img: "images/hair-clip.jpg"
  },
  {
    p_id: 22,
    cat_id: 5,
    p_name: "Handcrafted Resin Pooja Thali",
    p_price: 999,
    p_desc: "Festive pooja thali with rich colors, pearls, and gold detailing.",
    p_qty: 6,
    p_img: "images/pooja-thali.jpg"
  },
  {
    p_id: 23,
    cat_id: 5,
    p_name: "Resin Haldi Platter",
    p_price: 1299,
    p_desc: "Bright and traditional resin haldi platter for wedding celebrations.",
    p_qty: 4,
    p_img: "images/haldi-platter.jpg"
  },
  {
    p_id: 24,
    cat_id: 5,
    p_name: "Engagement Ring Platter",
    p_price: 1399,
    p_desc: "Personalized floral ring platter crafted for special ceremonies.",
    p_qty: 5,
    p_img: "images/ring-platter.jpg"
  },
  {
    p_id: 25,
    cat_id: 6,
    p_name: "Custom Home Nameplate",
    p_price: 1599,
    p_desc: "Elegant resin nameplate personalized with your family name.",
    p_qty: 6,
    p_img: "images/nameplate.jpg"
  },
  {
    p_id: 26,
    cat_id: 6,
    p_name: "Botanical Serving Tray",
    p_price: 1150,
    p_desc: "Glossy decorative resin tray with gold handles for coffee tables.",
    p_qty: 7,
    p_img: "images/tray-decor.jpg"
  },
  {
    p_id: 27,
    cat_id: 6,
    p_name: "Cute Kids Gift Hamper",
    p_price: 1450,
    p_desc: "Curated resin gift box featuring custom name keepsakes.",
    p_qty: 5,
    p_img: "images/gift-hamper.jpg"
  }
];

// Default Customer Feedback (Matches Feedback Table in PPT)
var defaultFeedback = [
  { f_id: 8001, name: "Ria Sharma", f_msg: "My varmala frame turned out magical! So neat and glossy." },
  { f_id: 8002, name: "Aarav Patel", f_msg: "Ordered an ocean keychain with name engraving. Loved the packaging!" },
  { f_id: 8003, name: "Meera Joshi", f_msg: "The pink beach wall clock looks stunning in our living room." }
];

// Active filter state
var selectedCategoryId = 0;
var activeCustomProduct = null;

// ==========================================================
// HELPER FUNCTIONS FOR LOCALSTORAGE
// ==========================================================
function getCart() {
  var data = localStorage.getItem("resin_cart");
  return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
  localStorage.setItem("resin_cart", JSON.stringify(cart));
  updateCartBadge();
}

function getOrders() {
  var data = localStorage.getItem("resin_orders");
  if (data) {
    return JSON.parse(data);
  }
  // One sample order so tracking page is easy to demo right away
  var sampleOrders = [
    {
      o_id: 1001,
      tracking_no: "TRK1007853",
      o_date: "2026-12-16",
      o_status: "Shipped",
      pay_type: "Online",
      total_amount: 1299,
      address: "Sola Bhagvat, S.G. Highway, Ahmedabad",
      items: [
        { p_name: "Resin Haldi Platter", qty: 1, price: 1299, customText: "Gold Flakes (+Rs.0)" }
      ]
    }
  ];
  localStorage.setItem("resin_orders", JSON.stringify(sampleOrders));
  return sampleOrders;
}

function saveOrders(orders) {
  localStorage.setItem("resin_orders", JSON.stringify(orders));
}

function getFeedbackList() {
  var data = localStorage.getItem("resin_feedback");
  return data ? JSON.parse(data) : defaultFeedback;
}

function updateCartBadge() {
  var cart = getCart();
  var totalQty = 0;
  for (var i = 0; i < cart.length; i++) {
    totalQty += cart[i].qty;
  }
  var badges = document.querySelectorAll(".cart-count-badge");
  for (var j = 0; j < badges.length; j++) {
    badges[j].textContent = totalQty;
  }
}

// Show a small cute toast alert at the bottom right
function showMessage(text) {
  var box = document.getElementById("toastBox");
  if (!box) {
    alert(text);
    return;
  }
  document.getElementById("toastText").textContent = text;
  var toast = new bootstrap.Toast(box);
  toast.show();
}

// ==========================================================
// HOME PAGE: RENDER CATEGORIES, PRODUCTS & FEEDBACK
// ==========================================================
function renderCategories() {
  var container = document.getElementById("categoryList");
  if (!container) return;

  var html = "";
  for (var i = 0; i < categories.length; i++) {
    var cat = categories[i];
    var activeClass = cat.cat_id === selectedCategoryId ? "active" : "";
    html +=
      '<div class="col-6 col-sm-4 col-md-3 col-lg">' +
        '<div class="category-card ' + activeClass + '" onclick="selectCategory(' + cat.cat_id + ')">' +
          '<img src="' + cat.img + '" alt="' + cat.cat_name + '">' +
          '<h6 class="mb-1 fw-semibold">' + cat.cat_name + '</h6>' +
          '<small class="text-muted d-none d-md-block">' + cat.cat_desc + '</small>' +
        '</div>' +
      '</div>';
  }
  container.innerHTML = html;
}

function selectCategory(catId) {
  selectedCategoryId = catId;
  renderCategories();
  renderProducts();
}

function renderProducts() {
  var grid = document.getElementById("productGrid");
  if (!grid) return;

  var searchInput = document.getElementById("searchInput");
  var query = searchInput ? searchInput.value.toLowerCase().trim() : "";

  var filtered = [];
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var matchCat = (selectedCategoryId === 0) || (p.cat_id === selectedCategoryId);
    var matchSearch = p.p_name.toLowerCase().indexOf(query) !== -1 || p.p_desc.toLowerCase().indexOf(query) !== -1;
    if (matchCat && matchSearch) {
      filtered.push(p);
    }
  }

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted fs-5">No matching resin products found. Try another keyword!</p></div>';
    return;
  }

  var html = "";
  for (var j = 0; j < filtered.length; j++) {
    var item = filtered[j];
    html +=
      '<div class="col-sm-6 col-lg-4">' +
        '<div class="card product-card">' +
          '<div class="product-img-wrap">' +
            '<img src="' + item.p_img + '" alt="' + item.p_name + '">' +
            '<span class="badge-stock">In Stock: ' + item.p_qty + '</span>' +
          '</div>' +
          '<div class="card-body d-flex flex-column p-4">' +
            '<h5 class="card-title mb-1">' + item.p_name + '</h5>' +
            '<p class="text-muted small mb-3">' + item.p_desc + '</p>' +
            '<div class="mt-auto">' +
              '<div class="d-flex justify-content-between align-items-center mb-3">' +
                '<span class="price-tag">Rs. ' + item.p_price + '</span>' +
                '<span class="badge rounded-pill text-bg-light border">Handmade</span>' +
              '</div>' +
              '<div class="d-flex gap-2">' +
                '<button class="btn btn-outline-resin btn-sm flex-fill" onclick="openCustomizeModal(' + item.p_id + ')">' +
                  '<i class="bi bi-magic me-1"></i>Customize' +
                '</button>' +
                '<button class="btn btn-resin btn-sm flex-fill" onclick="quickAddToCart(' + item.p_id + ')">' +
                  '<i class="bi bi-bag-plus me-1"></i>Add to Cart' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  grid.innerHTML = html;
}

function renderFeedback() {
  var list = document.getElementById("feedbackList");
  if (!list) return;
  var items = getFeedbackList();
  var html = "";
  for (var i = 0; i < items.length; i++) {
    var fb = items[i];
    var initial = fb.name.charAt(0).toUpperCase();
    html +=
      '<div class="col-md-4">' +
        '<div class="feedback-card">' +
          '<div class="d-flex align-items-center mb-3">' +
            '<div class="avatar-circle me-3">' + initial + '</div>' +
            '<div>' +
              '<h6 class="mb-0 fw-semibold">' + fb.name + '</h6>' +
              '<small class="text-warning">&#9733;&#9733;&#9733;&#9733;&#9733;</small>' +
            '</div>' +
          '</div>' +
          '<p class="text-muted small mb-0">"' + fb.f_msg + '"</p>' +
        '</div>' +
      '</div>';
  }
  list.innerHTML = html;
}

// ==========================================================
// CUSTOMIZATION MODAL (Matches Customization Table in PPT)
// ==========================================================
function openCustomizeModal(productId) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].p_id === productId) {
      activeCustomProduct = products[i];
      break;
    }
  }
  if (!activeCustomProduct) return;

  document.getElementById("customProductName").textContent = activeCustomProduct.p_name;
  document.getElementById("customBasePrice").textContent = activeCustomProduct.p_price;
  document.getElementById("customTypeSelect").value = "100|Name Engraving";
  document.getElementById("customDetailInput").value = "";
  updateCustomTotal();

  var modal = new bootstrap.Modal(document.getElementById("customizeModal"));
  modal.show();
}

function updateCustomTotal() {
  if (!activeCustomProduct) return;
  var selectVal = document.getElementById("customTypeSelect").value;
  var parts = selectVal.split("|");
  var extraCost = parseInt(parts[0], 10);
  var total = activeCustomProduct.p_price + extraCost;
  document.getElementById("customTotalPrice").textContent = total;
}

function addCustomizedToCart() {
  if (!activeCustomProduct) return;
  var selectVal = document.getElementById("customTypeSelect").value;
  var parts = selectVal.split("|");
  var extraCost = parseInt(parts[0], 10);
  var custType = parts[1];
  var detail = document.getElementById("customDetailInput").value.trim();

  if (detail === "") {
    detail = "Standard finish";
  }

  addToCartItem(activeCustomProduct, custType + ": " + detail, extraCost);

  var modalEl = document.getElementById("customizeModal");
  var modal = bootstrap.Modal.getInstance(modalEl);
  modal.hide();
}

function quickAddToCart(productId) {
  for (var i = 0; i < products.length; i++) {
    if (products[i].p_id === productId) {
      addToCartItem(products[i], "No customization", 0);
      return;
    }
  }
}

function addToCartItem(product, customText, extraCost) {
  var cart = getCart();
  var unitPrice = product.p_price + extraCost;

  // Check if same product + same customization already exists
  var found = false;
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].p_id === product.p_id && cart[i].customText === customText) {
      cart[i].qty += 1;
      found = true;
      break;
    }
  }

  if (!found) {
    cart.push({
      p_id: product.p_id,
      p_name: product.p_name,
      p_img: product.p_img,
      unitPrice: unitPrice,
      qty: 1,
      customText: customText
    });
  }

  saveCart(cart);
  showMessage(product.p_name + " added to your cart!");
}

// ==========================================================
// CART & CHECKOUT PAGE
// ==========================================================
var discountPercent = 0;

function renderCartPage() {
  var container = document.getElementById("cartItemsContainer");
  if (!container) return;

  var cart = getCart();
  if (cart.length === 0) {
    container.innerHTML =
      '<div class="text-center py-5 bg-white rounded-4 shadow-sm">' +
        '<i class="bi bi-bag-heart fs-1 text-muted"></i>' +
        '<h5 class="mt-3">Your Resin Hub cart is empty</h5>' +
        '<p class="text-muted">Explore our handcrafted resin products and add your favorites!</p>' +
        '<a href="index.html#products" class="btn btn-resin">Browse Products</a>' +
      '</div>';
    updateCartSummary(0);
    return;
  }

  var html = "";
  var subtotal = 0;
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    var lineTotal = item.unitPrice * item.qty;
    subtotal += lineTotal;

    html +=
      '<div class="card border-0 shadow-sm rounded-4 mb-3 p-3">' +
        '<div class="row align-items-center g-3">' +
          '<div class="col-3 col-md-2">' +
            '<img src="' + item.p_img + '" class="img-fluid rounded-3" alt="' + item.p_name + '">' +
          '</div>' +
          '<div class="col-9 col-md-5">' +
            '<h6 class="mb-1 fw-semibold">' + item.p_name + '</h6>' +
            '<small class="text-muted d-block">Custom: ' + item.customText + '</small>' +
            '<span class="text-muted small">Rs. ' + item.unitPrice + ' each</span>' +
          '</div>' +
          '<div class="col-6 col-md-3">' +
            '<div class="input-group input-group-sm">' +
              '<button class="btn btn-outline-secondary" onclick="changeCartQty(' + i + ', -1)">-</button>' +
              '<input type="text" class="form-control text-center" value="' + item.qty + '" readonly>' +
              '<button class="btn btn-outline-secondary" onclick="changeCartQty(' + i + ', 1)">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="col-6 col-md-2 text-end">' +
            '<div class="fw-bold text-dark mb-1">Rs. ' + lineTotal + '</div>' +
            '<button class="btn btn-link btn-sm text-danger p-0" onclick="removeCartItem(' + i + ')">Remove</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }
  container.innerHTML = html;
  updateCartSummary(subtotal);
}

function changeCartQty(index, delta) {
  var cart = getCart();
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
  renderCartPage();
}

function removeCartItem(index) {
  var cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCartPage();
}

function applyOfferCode() {
  var code = document.getElementById("promoInput").value.trim().toUpperCase();
  var msg = document.getElementById("promoMsg");
  if (code === "RESIN20") {
    discountPercent = 20;
    msg.className = "small text-success mt-1";
    msg.textContent = "Offer applied! 20% Summer Sale discount added.";
  } else {
    discountPercent = 0;
    msg.className = "small text-danger mt-1";
    msg.textContent = "Invalid code. Try RESIN20 for 20% off!";
  }
  renderCartPage();
}

function updateCartSummary(subtotal) {
  var discountAmt = Math.round((subtotal * discountPercent) / 100);
  var finalTotal = subtotal - discountAmt;
  document.getElementById("summarySubtotal").textContent = "Rs. " + subtotal;
  document.getElementById("summaryDiscount").textContent = "- Rs. " + discountAmt;
  document.getElementById("summaryTotal").textContent = "Rs. " + finalTotal;
}

function placeOrder(event) {
  event.preventDefault();
  var cart = getCart();
  if (cart.length === 0) {
    alert("Please add at least one product before placing an order.");
    return;
  }

  var address = document.getElementById("checkoutAddress").value.trim();
  var payType = document.querySelector('input[name="payType"]:checked').value;

  var subtotal = 0;
  var orderItems = [];
  for (var i = 0; i < cart.length; i++) {
    subtotal += cart[i].unitPrice * cart[i].qty;
    orderItems.push({
      p_name: cart[i].p_name,
      qty: cart[i].qty,
      price: cart[i].unitPrice,
      customText: cart[i].customText
    });
  }
  var discountAmt = Math.round((subtotal * discountPercent) / 100);
  var finalTotal = subtotal - discountAmt;

  var orders = getOrders();
  var newOrder = {
    o_id: 1001 + orders.length,
    tracking_no: "TRK100" + Math.floor(1000 + Math.random() * 9000),
    o_date: new Date().toISOString().slice(0, 10),
    o_status: "Confirmed",
    pay_type: payType,
    total_amount: finalTotal,
    address: address,
    items: orderItems
  };

  orders.unshift(newOrder);
  saveOrders(orders);
  saveCart([]);

  alert("Order Placed Successfully! Tracking No: " + newOrder.tracking_no);
  window.location.href = "orders.html";
}

// ==========================================================
// ORDERS & FEEDBACK PAGE
// ==========================================================
function renderOrdersPage() {
  var list = document.getElementById("ordersList");
  if (!list) return;

  var orders = getOrders();
  var html = "";
  for (var i = 0; i < orders.length; i++) {
    var ord = orders[i];
    var step2 = (ord.o_status === "Crafting" || ord.o_status === "Shipped" || ord.o_status === "Delivered") ? "completed" : "";
    var step3 = (ord.o_status === "Shipped" || ord.o_status === "Delivered") ? "completed" : "";
    var step4 = (ord.o_status === "Delivered") ? "completed" : "";

    var itemsText = "";
    for (var j = 0; j < ord.items.length; j++) {
      itemsText += "<li>" + ord.items[j].p_name + " x " + ord.items[j].qty + " <small class='text-muted'>(" + ord.items[j].customText + ")</small></li>";
    }

    html +=
      '<div class="card border-0 shadow-sm rounded-4 p-4 mb-4">' +
        '<div class="d-flex flex-wrap justify-content-between align-items-center mb-3">' +
          '<div>' +
            '<h5 class="mb-0">Order #' + ord.o_id + '</h5>' +
            '<small class="text-muted">Date: ' + ord.o_date + ' | Tracking: <strong>' + ord.tracking_no + '</strong></small>' +
          '</div>' +
          '<div class="text-end">' +
            '<span class="badge rounded-pill text-bg-warning px-3 py-2">' + ord.o_status + '</span>' +
            '<div class="fw-bold mt-1">Total: Rs. ' + ord.total_amount + ' (' + ord.pay_type + ')</div>' +
          '</div>' +
        '</div>' +
        '<ul class="small mb-3">' + itemsText + '</ul>' +
        '<div class="row text-center pt-2 border-top">' +
          '<div class="col-3 track-step completed"><div class="track-dot">1</div><div class="small">Confirmed</div></div>' +
          '<div class="col-3 track-step ' + step2 + '"><div class="track-dot">2</div><div class="small">Crafting</div></div>' +
          '<div class="col-3 track-step ' + step3 + '"><div class="track-dot">3</div><div class="small">Shipped</div></div>' +
          '<div class="col-3 track-step ' + step4 + '"><div class="track-dot">4</div><div class="small">Delivered</div></div>' +
        '</div>' +
      '</div>';
  }
  list.innerHTML = html;
}

function submitFeedback(event) {
  event.preventDefault();
  var name = document.getElementById("fbName").value.trim();
  var msg = document.getElementById("fbMsg").value.trim();
  if (!name || !msg) return;

  var list = getFeedbackList();
  list.unshift({ f_id: 8000 + list.length + 1, name: name, f_msg: msg });
  localStorage.setItem("resin_feedback", JSON.stringify(list));

  document.getElementById("fbName").value = "";
  document.getElementById("fbMsg").value = "";
  alert("Thank you! Your feedback is now visible on the Home page.");
}

// ==========================================================
// LOGIN & REGISTRATION DEMO
// ==========================================================
function handleRoleLogin(event) {
  event.preventDefault();
  var role = document.getElementById("loginRole").value;
  var email = document.getElementById("loginEmail").value;

  localStorage.setItem("resin_user", JSON.stringify({ role: role, email: email }));
  if (role === "Admin") {
    window.location.href = "admin-dashboard.html";
  } else if (role === "Delivery Person") {
    window.location.href = "delivery-dashboard.html";
  } else {
    window.location.href = "index.html";
  }
}

function handleCustomerRegister(event) {
  event.preventDefault();
  var name = document.getElementById("regName").value;
  alert("Welcome to Resin Hub, " + name + "! Registration successful. Please login.");
}

// Initialize page on load
document.addEventListener("DOMContentLoaded", function () {
  updateCartBadge();
  renderCategories();
  renderProducts();
  renderFeedback();
  renderCartPage();
  renderOrdersPage();
});

/* =========================================
   BUN WORLD IYENGAR BAKERY - MENU & CART JS
   ========================================= */

const MENU_ITEMS = [
  // --- 1. BUNS & BREADS ---
  { id: 1, name: "Cream Bun", category: "Buns & Breads", price: 30, note: "Signature Malleshwaram classic" },
  { id: 2, name: "Masala Bun", category: "Buns & Breads", price: 20, note: "Spiced herb & onion filling" },
  { id: 3, name: "Potato Bun", category: "Buns & Breads", price: 30, note: "Soft bun stuffed with spiced potato" },
  { id: 4, name: "Potato Capsicum Bun", category: "Buns & Breads", price: 30, note: "Crunchy capsicum & aloo masala" },
  { id: 5, name: "Onion Bun", category: "Buns & Breads", price: 30, note: "Freshly baked savoury onion bun" },
  { id: 6, name: "Green Bun", category: "Buns & Breads", price: 20, note: "Coriander & green chilli house special" },
  { id: 7, name: "Special Bun", category: "Buns & Breads", price: 20, note: "Sweet & soft classic bakery bun" },
  { id: 8, name: "Ordinary Bun", category: "Buns & Breads", price: 20, note: "Light, fluffy everyday tea bun" },
  { id: 9, name: "Pav Bun", category: "Buns & Breads", price: 30, note: "Soft pav pack for bhaji & vada" },
  { id: 10, name: "Burger Bun", category: "Buns & Breads", price: 30, note: "Sesame-topped soft burger buns" },
  { id: 11, name: "Hot Dog Bun", category: "Buns & Breads", price: 30, note: "Long soft rolls baked daily" },
  { id: 12, name: "Chocolate Dough", category: "Buns & Breads", price: 35, note: "Rich cocoa-swirled sweet bun" },
  { id: 13, name: "Masala Bread (Big)", category: "Buns & Breads", price: 55, note: "Aromatic spiced sandwich loaf" },
  { id: 14, name: "Brown Bread (Big)", category: "Buns & Breads", price: 55, note: "Wholesome whole-wheat loaf" },
  { id: 15, name: "Multigrain Bread", category: "Buns & Breads", price: 55, note: "Seeded multi-grain healthy loaf" },
  { id: 16, name: "Garlic Bread", category: "Buns & Breads", price: 35, note: "Herb & roasted garlic loaf" },
  { id: 17, name: "Pizza Base (Small)", category: "Buns & Breads", price: 30, note: "Ready-to-top fresh crust" },

  // --- 2. PUFFS & SAVOURIES ---
  { id: 18, name: "Veg / Potato Puff", category: "Puffs & Savouries", price: 30, note: "Flaky golden puff with aloo masala" },
  { id: 19, name: "Onion Puff", category: "Puffs & Savouries", price: 30, note: "Crispy layers with caramelized onion" },
  { id: 20, name: "Paneer Puff", category: "Puffs & Savouries", price: 35, note: "Spiced cottage cheese puff pastry" },
  { id: 21, name: "Egg Puff", category: "Puffs & Savouries", price: 35, note: "Classic Iyengar bakery egg masala puff" },
  { id: 22, name: "Samosa", category: "Puffs & Savouries", price: 30, note: "Crisp pastry with spiced potato & peas" },
  { id: 23, name: "Veg Cutlet", category: "Puffs & Savouries", price: 30, note: "Golden crumb-fried vegetable patty" },
  { id: 24, name: "Dil Pasand (1 Pc)", category: "Puffs & Savouries", price: 35, note: "Flaky puff stuffed with coconut & tutti-frutti" },
  { id: 25, name: "Vegetable Danish (1 Pc)", category: "Puffs & Savouries", price: 35, note: "Buttery Danish pastry with savoury veg" },
  { id: 26, name: "Bread Toast (1 Pc)", category: "Puffs & Savouries", price: 15, note: "Crisp golden buttered toast" },

  // --- 3. SANDWICHES, BURGERS & PIZZAS ---
  { id: 27, name: "Bun Butter Jam", category: "Sandwiches & Burgers", price: 20, note: "Fresh bun with generous butter & fruit jam" },
  { id: 28, name: "Veg Plain Sandwich", category: "Sandwiches & Burgers", price: 30, note: "Fresh cucumber, tomato & green chutney" },
  { id: 29, name: "Veg Grilled Sandwich", category: "Sandwiches & Burgers", price: 35, note: "Toasted golden sandwich with house masala" },
  { id: 30, name: "Veg Cheese Sandwich", category: "Sandwiches & Burgers", price: 45, note: "Loaded with melted cheese & veggies" },
  { id: 31, name: "Mushroom Capsicum Sandwich", category: "Sandwiches & Burgers", price: 45, note: "Sautéed mushroom & crunchy capsicum" },
  { id: 32, name: "Mixed Veg Masala Sandwich", category: "Sandwiches & Burgers", price: 45, note: "Spiced Bengaluru-style street toast" },
  { id: 33, name: "Paneer Sandwich", category: "Sandwiches & Burgers", price: 45, note: "Grilled paneer tikka style filling" },
  { id: 34, name: "Corn Spinach Sandwich", category: "Sandwiches & Burgers", price: 40, note: "Creamy sweet corn & spinach" },
  { id: 35, name: "Egg Sandwich", category: "Sandwiches & Burgers", price: 45, note: "Hearty boiled/masala egg sandwich" },
  { id: 36, name: "Chilli Cheese Toast with Egg", category: "Sandwiches & Burgers", price: 35, note: "Spicy green chilli, cheese & egg" },
  { id: 37, name: "Russian Salad Sandwich (Fri & Sat)", category: "Sandwiches & Burgers", price: 40, note: "Weekend special creamy mayo salad" },
  { id: 38, name: "Veg Submarine Sandwich", category: "Sandwiches & Burgers", price: 35, note: "Long sub roll packed with fresh veggies" },
  { id: 39, name: "Cheese Submarine Sandwich", category: "Sandwiches & Burgers", price: 45, note: "Cheesy loaded submarine roll" },
  { id: 40, name: "Mayo, Tomato & Cheese Sub", category: "Sandwiches & Burgers", price: 45, note: "Creamy eggless mayo & tangy tomato" },
  { id: 41, name: "Egg Masala Submarine", category: "Sandwiches & Burgers", price: 45, note: "Spiced egg filling in a soft sub roll" },
  { id: 42, name: "Veg Burger", category: "Sandwiches & Burgers", price: 35, note: "Crispy veg patty, sauces & fresh bun" },
  { id: 43, name: "Cheese Burger", category: "Sandwiches & Burgers", price: 45, note: "Veg burger topped with a cheese slice" },
  { id: 44, name: "Hot Dog Bun (With Cutlet)", category: "Sandwiches & Burgers", price: 35, note: "Hot dog roll with spiced veg cutlet" },
  { id: 45, name: "Veg Pizza", category: "Sandwiches & Burgers", price: 45, note: "Bakery-style cheesy vegetable pizza" },
  { id: 46, name: "Mushroom Pizza", category: "Sandwiches & Burgers", price: 45, note: "Topped with mushrooms & melted cheese" },
  { id: 47, name: "Add-on: Extra Cheese", category: "Sandwiches & Burgers", price: 10, note: "Extra cheese slice for any sandwich" },
  { id: 48, name: "Add-on: Extra Mayonnaise", category: "Sandwiches & Burgers", price: 5, note: "Eggless mayonnaise available" },

  // --- 4. CAKES & PASTRIES ---
  { id: 49, name: "Honey Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Iconic jam & desiccated coconut sponge" },
  { id: 50, name: "Japanese Cake (1 Pc)", category: "Cakes & Pastries", price: 50, note: "Cashew-meringue & buttercream delicacy" },
  { id: 51, name: "Russian Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Layered chocolate & vanilla sponge slice" },
  { id: 52, name: "Vanilla Ordinary Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Classic nostalgic cream pastry" },
  { id: 53, name: "Chocolate Ordinary Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Old-school chocolate cream slice" },
  { id: 54, name: "Butterscotch Ordinary Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Crunchy praline cream slice" },
  { id: 55, name: "Pineapple Ordinary Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Retro pineapple cream slice" },
  { id: 56, name: "Fresh Cake Pineapple (1 Pc)", category: "Cakes & Pastries", price: 55, note: "Whipped fresh cream & pineapple" },
  { id: 57, name: "Fresh Cake Mango (1 Pc)", category: "Cakes & Pastries", price: 65, note: "Fruity mango cream pastry" },
  { id: 58, name: "Fresh Cake Butterscotch (1 Pc)", category: "Cakes & Pastries", price: 65, note: "Fresh cream with caramel crunch" },
  { id: 59, name: "Fresh Cake Litchi (1 Pc)", category: "Cakes & Pastries", price: 65, note: "Light & refreshing litchi cream" },
  { id: 60, name: "Fresh Cake Hot Chocolate Fudge", category: "Cakes & Pastries", price: 80, note: "Decadent chocolate fudge pastry" },
  { id: 61, name: "Fresh Cake Coffee Caramel (1 Pc)", category: "Cakes & Pastries", price: 70, note: "Filter-coffee & caramel cream" },
  { id: 62, name: "Fresh Cake Badam (1 Pc)", category: "Cakes & Pastries", price: 80, note: "Rich almond cream pastry" },
  { id: 63, name: "Fresh Cake Strawberry (1 Pc)", category: "Cakes & Pastries", price: 80, note: "Berry fresh cream slice" },
  { id: 64, name: "Fresh Cake Kiwi Fruit (1 Pc)", category: "Cakes & Pastries", price: 80, note: "Tangy kiwi & whipped cream" },
  { id: 65, name: "Fresh Cake Ferrero (1 Pc)", category: "Cakes & Pastries", price: 90, note: "Hazelnut chocolate luxury pastry" },
  { id: 66, name: "Eggless Black Forest (1 Pc)", category: "Cakes & Pastries", price: 80, note: "100% eggless dark chocolate & cherry" },
  { id: 67, name: "Eggless White Forest (1 Pc)", category: "Cakes & Pastries", price: 80, note: "100% eggless white chocolate shavings" },
  { id: 68, name: "Eggless Pineapple Cake (1 Pc)", category: "Cakes & Pastries", price: 70, note: "100% eggless fresh pineapple pastry" },
  { id: 69, name: "Truffle Cake (1 Pc)", category: "Cakes & Pastries", price: 85, note: "Dense Belgian-style chocolate ganache" },
  { id: 70, name: "Chocolate Oreo Pastry (1 Pc)", category: "Cakes & Pastries", price: 85, note: "Crushed Oreo & chocolate cream" },
  { id: 71, name: "Blueberry Cake (1 Pc)", category: "Cakes & Pastries", price: 80, note: "Tangy blueberry compote slice" },
  { id: 72, name: "Rainbow Cake (1 Pc)", category: "Cakes & Pastries", price: 60, note: "Colorful multi-layered vanilla slice" },
  { id: 73, name: "Red Velvet Cake (1 Pc)", category: "Cakes & Pastries", price: 60, note: "Velvety cocoa sponge with cream frosting" },
  { id: 74, name: "Mango Cheesecake (1 Pc)", category: "Cakes & Pastries", price: 90, note: "Creamy mango-topped cheesecake" },
  { id: 75, name: "Blueberry Cheesecake (1 Pc)", category: "Cakes & Pastries", price: 90, note: "Rich cheesecake with berry glaze" },
  { id: 76, name: "Chocolate Lava Cake", category: "Cakes & Pastries", price: 50, note: "Warm molten chocolate center" },
  { id: 77, name: "Brownie (1 Pc)", category: "Cakes & Pastries", price: 55, note: "Fudgy chocolate square" },
  { id: 78, name: "Pudding Cake", category: "Cakes & Pastries", price: 35, note: "Classic bakery bread-and-cake pudding" },
  { id: 79, name: "Apple Cake (1 Pc)", category: "Cakes & Pastries", price: 18, note: "Pocket-friendly spiced apple turnover" },
  { id: 80, name: "Jam Roll (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Swiss roll swirled with fruit jam" },
  { id: 81, name: "Chocolate Roll (1 Pc)", category: "Cakes & Pastries", price: 35, note: "Soft chocolate sponge Swiss roll" },
  { id: 82, name: "Banana Walnut Cake (1 Pc)", category: "Cakes & Pastries", price: 50, note: "Moist tea-time banana & walnut slice" },
  { id: 83, name: "Cup Cake (1 Pc)", category: "Cakes & Pastries", price: 20, note: "Soft vanilla/choco tea cupcake" },
  { id: 84, name: "Eggless Cup Cake (1 Pc)", category: "Cakes & Pastries", price: 35, note: "100% eggless frosted cupcake" },
  { id: 85, name: "Sponge Cake (Small)", category: "Cakes & Pastries", price: 110, note: "Whole plain tea-time sponge loaf" },
  { id: 86, name: "Fruit Cake Slice (1 Pc)", category: "Cakes & Pastries", price: 60, note: "Rich plum & candied fruit slice" },
  { id: 87, name: "Fruit Cake (Small)", category: "Cakes & Pastries", price: 210, note: "Whole small festive fruit cake" },
  { id: 88, name: "Fruit Cake (Big)", category: "Cakes & Pastries", price: 350, note: "Large family-pack festive fruit cake" },

  // --- 5. BISCUITS, RUSKS & TEA-TIME ---
  { id: 89, name: "Salt Biscuits", category: "Biscuits & Rusks", price: 75, note: "Crisp, flaky Iyengar salt biscuits" },
  { id: 90, name: "Khara Biscuits", category: "Biscuits & Rusks", price: 75, note: "Spicy curry-leaf & green chilli biscuits" },
  { id: 91, name: "Butter Nice Biscuits", category: "Biscuits & Rusks", price: 75, note: "Sugar-sprinkled buttery biscuits" },
  { id: 92, name: "Coconut Biscuits", category: "Biscuits & Rusks", price: 75, note: "Roasted coconut crunch cookies" },
  { id: 93, name: "Eggless Coconut Biscuits", category: "Biscuits & Rusks", price: 75, note: "100% eggless coconut cookies" },
  { id: 94, name: "Coconut Macaroon", category: "Biscuits & Rusks", price: 40, note: "Chewy golden coconut macaroons" },
  { id: 95, name: "Honey Flakes", category: "Biscuits & Rusks", price: 75, note: "Sweet honey-glazed crisp biscuits" },
  { id: 96, name: "Ginger Biscuits", category: "Biscuits & Rusks", price: 75, note: "Warm ginger-spiced tea biscuits" },
  { id: 97, name: "Kesar Delight Biscuits", category: "Biscuits & Rusks", price: 110, note: "Premium saffron-infused shortbread" },
  { id: 98, name: "Cashew Crisp Biscuits", category: "Biscuits & Rusks", price: 110, note: "Loaded with roasted cashew bits" },
  { id: 99, name: "Badam Biscuits", category: "Biscuits & Rusks", price: 110, note: "Rich almond-topped butter cookies" },
  { id: 100, name: "Ragi Biscuits", category: "Biscuits & Rusks", price: 75, note: "Wholesome finger-millet cookies" },
  { id: 101, name: "Pineapple Biscuits", category: "Biscuits & Rusks", price: 75, note: "Fruity pineapple-flavored cookies" },
  { id: 102, name: "Wheat Biscuits", category: "Biscuits & Rusks", price: 35, note: "Light whole-wheat tea biscuits" },
  { id: 103, name: "Masala Biscuits", category: "Biscuits & Rusks", price: 30, note: "Mini spiced savoury snack pack" },
  { id: 104, name: "Milk Biscuits", category: "Biscuits & Rusks", price: 110, note: "Rich creamy milk cookies" },
  { id: 105, name: "Sweet & Salt Biscuits", category: "Biscuits & Rusks", price: 75, note: "Balanced sweet-and-salty crunch" },
  { id: 106, name: "Chocolate Vanilla Biscuits", category: "Biscuits & Rusks", price: 110, note: "Two-tone marble butter cookies" },
  { id: 107, name: "Butter Wafers (200g)", category: "Biscuits & Rusks", price: 70, note: "Paper-thin crispy butter wafers" },
  { id: 108, name: "Sugar Toast", category: "Biscuits & Rusks", price: 70, note: "Caramelized sweet crispy toast" },
  { id: 109, name: "Pepper Toast", category: "Biscuits & Rusks", price: 70, note: "Crushed black pepper crispy toast" },
  { id: 110, name: "Bourn Rusk", category: "Biscuits & Rusks", price: 70, note: "Chocolate-malt crunchy rusks" },
  { id: 111, name: "Oma Rusk", category: "Biscuits & Rusks", price: 70, note: "Ajwain (carom seed) digestive rusks" },
  { id: 112, name: "Oma Sweet Rusk", category: "Biscuits & Rusks", price: 70, note: "Sweet ajwain tea-time rusks" },
  { id: 113, name: "Oma Salt Rusk", category: "Biscuits & Rusks", price: 70, note: "Savoury salted ajwain rusks" },
  { id: 114, name: "Plain Rusk", category: "Biscuits & Rusks", price: 70, note: "Classic twice-baked milk rusks" },
  { id: 115, name: "Masala Rusk", category: "Biscuits & Rusks", price: 70, note: "Spiced herb & chilli crunchy rusks" },
  { id: 116, name: "Wheat Rusk", category: "Biscuits & Rusks", price: 70, note: "High-fiber whole wheat rusks" },

  // --- 6. MILKSHAKES & COLD COFFEE ---
  { id: 117, name: "Vanilla Milkshake", category: "Milkshakes & Beverages", price: 45, note: "Chilled creamy vanilla shake" },
  { id: 118, name: "Chocolate Milkshake", category: "Milkshakes & Beverages", price: 50, note: "Thick classic chocolate shake" },
  { id: 119, name: "Mango Milkshake", category: "Milkshakes & Beverages", price: 50, note: "Sweet Alphonso-style mango shake" },
  { id: 120, name: "Butterscotch Milkshake", category: "Milkshakes & Beverages", price: 45, note: "Caramel butterscotch chilled shake" },
  { id: 121, name: "Kiwi Fruit Milkshake", category: "Milkshakes & Beverages", price: 50, note: "Refreshing tangy kiwi shake" },
  { id: 122, name: "Strawberry Fruit Milkshake", category: "Milkshakes & Beverages", price: 50, note: "Classic pink berry shake" },
  { id: 123, name: "Hot Chocolate Fudge", category: "Milkshakes & Beverages", price: 45, note: "Warm rich chocolate beverage" },
  { id: 124, name: "Cold Coffee", category: "Milkshakes & Beverages", price: 50, note: "Blended frothy Bengaluru cold coffee" },
  { id: 125, name: "Banana Milkshake", category: "Milkshakes & Beverages", price: 50, note: "Wholesome fresh banana shake" }
];

// =========================================
// CART STATE (Persists across pages)
// =========================================
let cart = JSON.parse(localStorage.getItem("bunWorldCart")) || [];

function saveCart() {
  localStorage.setItem("bunWorldCart", JSON.stringify(cart));
  updateCartUI();
}

function addToCart(id) {
  const item = MENU_ITEMS.find(m => m.id === id);
  if (!item) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart();
  openCart();
}

function changeQty(id, delta) {
  const index = cart.findIndex(c => c.id === id);
  if (index === -1) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  document.querySelectorAll(".cart-badge").forEach(badge => {
    badge.textContent = totalCount;
  });

  const cartItemsBox = document.getElementById("cartItemsContainer");
  const cartTotalEl = document.getElementById("cartTotalAmount");
  if (!cartItemsBox || !cartTotalEl) return;

  if (cart.length === 0) {
    cartItemsBox.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:40px;">Your bakery basket is empty! Add fresh Cream Buns, Puffs, or Cakes from our menu.</p>`;
  } else {
    cartItemsBox.innerHTML = cart.map(item => `
      <div class="cart-row">
        <div>
          <strong style="color:var(--brown-dark); font-size:0.95rem;">${item.name}</strong>
          <div style="font-size:0.82rem; color:var(--text-muted);">₹${item.price} × ${item.qty} = <strong>₹${item.price * item.qty}</strong></div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
          <span style="font-weight:700; min-width:18px; text-align:center;">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  cartTotalEl.textContent = `₹${totalPrice}`;
}

function openCart() {
  document.getElementById("cartDrawer")?.classList.add("open");
  document.getElementById("drawerOverlay")?.classList.add("open");
}

function closeCart() {
  document.getElementById("cartDrawer")?.classList.remove("open");
  document.getElementById("drawerOverlay")?.classList.remove("open");
}

// =========================================
// ON-SCREEN PRE-ORDER CONFIRMATION POPUP
// =========================================
function placePreOrder() {
  if (cart.length === 0) {
    showConfirmationModal(
      "Your Basket is Empty",
      "Please add at least one item from our menu before placing a store pickup pre-order!",
      ""
    );
    return;
  }

  const customerName = document.getElementById("preorderName")?.value.trim() || "Valued Guest";
  const pickupTime = document.getElementById("preorderTime")?.value || "In 30 Mins";
  const orderId = "BW-" + Math.floor(1000 + Math.random() * 9000);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemsList = cart.map(i => `• ${i.name} (x${i.qty}) — ₹${i.price * i.qty}`).join("<br>");

  const summaryHTML = `
    <strong>Order ID:</strong> #${orderId}<br>
    <strong>Pickup Name:</strong> ${customerName}<br>
    <strong>Pickup Slot:</strong> ${pickupTime}<br>
    <hr style="border:0; border-top:1px dashed #C8B197; margin:8px 0;">
    ${itemsList}
    <hr style="border:0; border-top:1px dashed #C8B197; margin:8px 0;">
    <strong>Total Payable at Counter: ₹${totalAmount}</strong>
  `;

  cart = [];
  saveCart();
  closeCart();

  showConfirmationModal(
    "Pre-Order Confirmed!",
    `Thank you, ${customerName}! Your fresh batch is queued at Bun World Iyengar Bakery, 8th Main Malleshwaram.`,
    summaryHTML
  );
}

function showConfirmationModal(title, message, summaryHTML) {
  const modal = document.getElementById("confirmModal");
  if (!modal) return;
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalMessage").textContent = message;
  const summaryBox = document.getElementById("modalSummary");
  if (summaryHTML) {
    summaryBox.style.display = "block";
    summaryBox.innerHTML = summaryHTML;
  } else {
    summaryBox.style.display = "none";
  }
  modal.classList.add("open");
}

function closeModal() {
  document.getElementById("confirmModal")?.classList.remove("open");
}

// =========================================
// MENU RENDERING & FILTERING (menu.html)
// =========================================
let activeCategory = "All";

function renderMenu(filterText = "") {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;

  const query = filterText.toLowerCase().trim();
  const filtered = MENU_ITEMS.filter(item => {
    const matchesCat = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.note.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); padding:30px;">No bakery items matched "${filterText}". Try searching for "Bun", "Puff", "Cake", or "Sandwich".</p>`;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="menu-item">
      <div>
        <span class="item-cat">${item.category}</span>
        <h3 class="item-name">${item.name}</h3>
        <p class="item-note">${item.note}</p>
      </div>
      <div class="item-footer">
        <span class="item-price">₹${item.price}.00</span>
        <button class="add-btn" onclick="addToCart(${item.id})">+ Add to Cart</button>
      </div>
    </div>
  `).join("");
}

function setCategory(cat, btnElement) {
  activeCategory = cat;
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  if (btnElement) btnElement.classList.add("active");
  const searchInput = document.getElementById("menuSearch");
  renderMenu(searchInput ? searchInput.value : "");
}

// =========================================
// INITIALIZE ON PAGE LOAD
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  updateCartUI();
  renderMenu();

  // Mobile Menu Toggle
  const toggle = document.getElementById("mobileToggle");
  const navLinks = document.getElementById("navLinks");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => navLinks.classList.toggle("show"));
  }

  // Daily Updates Subscription Form
  const subForm = document.getElementById("subscribeForm");
  if (subForm) {
    subForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("subName").value.trim();
      const email = document.getElementById("subEmail").value.trim();
      const phone = document.getElementById("subPhone").value.trim();
      showConfirmationModal(
        "Subscribed to Fresh Oven Alerts!",
        `Welcome to the Bun World family, ${name}! You'll now receive daily updates when hot Cream Buns, Puffs, and Weekend Specials come out of the oven.`,
        `<strong>Subscriber:</strong> ${name}<br><strong>Email:</strong> ${email}<br><strong>Phone:</strong> ${phone}`
      );
      subForm.reset();
    });
  }

  // Custom & Bulk Order Form
  const bulkForm = document.getElementById("bulkOrderForm");
  if (bulkForm) {
    bulkForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bulkName").value.trim();
      const phone = document.getElementById("bulkPhone").value.trim();
      const type = document.getElementById("bulkType").value;
      const date = document.getElementById("bulkDate").value;
      const qty = document.getElementById("bulkQty").value;
      const notes = document.getElementById("bulkNotes").value.trim();
      const refId = "BULK-" + Math.floor(100 + Math.random() * 900);

      showConfirmationModal(
        "Custom / Bulk Request Received!",
        `Thank you, ${name}! Our head baker at Malleshwaram will call you on ${phone} within 2 hours to finalize your order.`,
        `<strong>Request ID:</strong> #${refId}<br><strong>Order Type:</strong> ${type}<br><strong>Event Date:</strong> ${date}<br><strong>Quantity / Weight:</strong> ${qty}<br><strong>Notes:</strong> ${notes || "Standard bakery packing"}`
      );
      bulkForm.reset();
    });
  }
});

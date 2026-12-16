const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const menuLabel = menuToggle.querySelector(".sr-only");

function closeMenu(restoreFocus = false) {
  menuToggle.setAttribute("aria-expanded", "false");
  menuLabel.textContent = "வழிசெலுத்தலைத் திறக்கவும்";
  siteNav.classList.remove("is-open");
  if (restoreFocus) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuLabel.textContent = isExpanded ? "வழிசெலுத்தலைத் திறக்கவும்" : "வழிசெலுத்தலை மூடவும்";
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    closeMenu();
  }
});

document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") === "true"
    && !siteNav.contains(event.target)
    && !menuToggle.contains(event.target)) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu(true);
  }
});

const productCatalog = {
  rice: {
    title: "அரிசி & தானியங்கள்",
    intro: "உங்கள் அன்றாட உணவிற்கான அரிசி வகைகளை இங்கே பாருங்கள்.",
    items: [
      ["🌾", "பச்சரிசி"],
      ["🍚", "புழுங்கல் அரிசி"],
      ["🌿", "பொன்னி அரிசி"],
      ["🥣", "இட்லி அரிசி"],
      ["🍽️", "பாஸ்மதி அரிசி"],
      ["🌾", "கல்சர் அரிசி"]
    ]
  },
  cooking: {
    title: "சமையலறைப் பொருட்கள்",
    intro: "எண்ணெய், சிறுதானியம், பருப்பு, மசாலா என சமையலுக்குத் தேவையானவை.",
    items: [
      ["🫗", "நல்லெண்ணெய்"],
      ["🥥", "தேங்காய் எண்ணெய்"],
      ["🌻", "சூரியகாந்தி எண்ணெய்"],
      ["🫘", "கடலை எண்ணெய்"],
      ["🌾", "கம்பு"],
      ["🌰", "கேழ்வரகு"],
      ["🍃", "சாமை"],
      ["🌱", "தினை"],
      ["🫘", "துவரம் பருப்பு"],
      ["🫘", "உளுத்தம் பருப்பு"],
      ["🌶️", "மிளகாய் & மசாலா"],
      ["🧂", "உப்பு"],
      ["🍚", "சர்க்கரை"],
      ["🍜", "ராகி சேமியா"],
      ["🍜", "வறுத்த சேமியா"],
      ["🌾", "கோதுமை மாவு"],
      ["🌶️", "மிளகாய் தூள்"],
      ["🌿", "மல்லித் தூள்"],
      ["🥣", "மைதா மாவு"],
      ["🌰", "கேழ்வரகு மாவு"],
      ["🍯", "நாட்டுச் சர்க்கரை"],
      ["🍚", "அரிசி மாவு"]
    ]
  },
  home: {
    title: "வீட்டுப் பொருட்கள்",
    intro: "வீட்டைச் சுத்தமாகவும் ஒழுங்காகவும் வைத்திருக்க உதவும் பொருட்கள்.",
    items: [
      ["🧺", "துணி சோப்பு"],
      ["🧼", "குளியல் சோப்பு"],
      ["🧽", "பாத்திரம் கழுவும் சோப்பு"],
      ["🫧", "சலவைத் தூள்"],
      ["🧴", "தரை சுத்தம் செய்யும் திரவம்"],
      ["🧴", "Harpic"],
      ["🪥", "பற்பசை"],
      ["🧹", "துடைப்பம்"],
      ["🪣", "வாளி & குவளை"]
    ]
  },
  more: {
    title: "இன்னும் பல அன்றாடப் பொருட்கள்",
    intro: "ஒரு துறை கடையில் தேவைப்படும் பல பொருட்களும் ஒரே இடத்தில்.",
    items: [
      ["🥛", "பால்"],
      ["🥣", "தயிர்"],
      ["🧈", "நெய்"],
      ["🍜", "நூடுல்ஸ் & உடனடி உணவுகள்"],
      ["🍫", "Dairy Milk"],
      ["🍫", "Snickers"],
      ["🍪", "Milk Bikis"],
      ["🍪", "Oreo"],
      ["🍪", "Marie"],
      ["🧻", "காகிதப் பொருட்கள்"],
      ["📓", "எழுதுபொருட்கள்"],
      ["☕", "தேநீர் & காபி தூள்"],
      ["🧃", "குளிர் பானங்கள்"],
      ["🥤", "7UP"],
      ["🥤", "Coca-Cola"],
      ["🥤", "Mirinda"],
      ["🥭", "Maaza"],
      ["💧", "குடிநீர் பாட்டில்"],
      ["🧴", "ஷாம்பு"],
      ["🥚", "முட்டை"],
      ["🔋", "அலங்காரப் பொருட்கள்"],
      ["💍", "வளையல்கள்"],
      ["✨", "காதணிகள்"]
    ]
  }
};

const categoryButtons = document.querySelectorAll(".category-card");
const productPanel = document.querySelector("#product-panel");
const productTitle = document.querySelector(".product-title");
const productIntro = document.querySelector(".product-intro");
const productCount = document.querySelector(".product-count");
const productList = document.querySelector(".product-list");
const cartToggle = document.querySelector(".cart-toggle");
const floatingCartToggle = document.querySelector("#floating-cart-toggle");
const cartDrawer = document.querySelector("#cart-drawer");
const cartBackdrop = document.querySelector("#cart-backdrop");
const cartClose = document.querySelector("#cart-close");
const cartCount = document.querySelector("#cart-count");
const floatingCartCount = document.querySelector("#floating-cart-count");
const cartEmpty = document.querySelector("#cart-empty");
const cartItems = document.querySelector("#cart-items");
const cartOfferStatus = document.querySelector("#cart-offer-status");
const checkoutOrder = document.querySelector("#checkout-order");
const wishlistCount = document.querySelector("#wishlist-count");
const wishlistGrid = document.querySelector("#wishlist-grid");
const wishlistEmpty = document.querySelector("#wishlist-empty");
const searchForm = document.querySelector("#product-search");
const searchInput = document.querySelector("#product-search-input");
const searchResults = document.querySelector("#search-results");
let lastCartTrigger = cartToggle;
const cart = new Map();
const wishlist = new Map();
const selectedProductOptions = new Map();

function findProducts(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) {
    return [];
  }

  return Object.entries(productCatalog).flatMap(([category, details]) =>
    details.items
      .filter(([, name]) => name.toLocaleLowerCase().includes(normalizedQuery))
      .map(([, name]) => ({ category, name, categoryTitle: details.title }))
  );
}

function openCategory(categoryKey) {
  const category = productCatalog[categoryKey];
  categoryButtons.forEach((button) => {
    button.setAttribute("aria-expanded", String(button.dataset.category === categoryKey));
  });
  productTitle.textContent = category.title;
  productIntro.textContent = category.intro;
  productCount.textContent = `${category.items.length} பொருட்கள்`;
  productList.replaceChildren();

  category.items.forEach(([, name]) => {
    productList.append(createProductCard(categoryKey, name));
  });

  productPanel.hidden = false;
  renderProductListButtons();
}

function hideSearchResults() {
  searchResults.hidden = true;
  searchInput.setAttribute("aria-expanded", "false");
}

function showSearchProducts(matches, query) {
  categoryButtons.forEach((button) => button.setAttribute("aria-expanded", "false"));
  productTitle.textContent = "தேடல் முடிவுகள்";
  productIntro.textContent = `“${query}” தேடலுக்கான பொருட்கள்.`;
  productCount.textContent = `${matches.length} பொருட்கள்`;
  productList.replaceChildren();
  matches.forEach(({ category, name }) => {
    productList.append(createProductCard(category, name));
  });
  productPanel.hidden = false;
  hideSearchResults();
  renderProductListButtons();
  renderWishlistButtons();
  productPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function selectSearchResult(result) {
  searchInput.value = result.name;
  showSearchProducts([result], result.name);
}

function renderSearchResults() {
  const matches = findProducts(searchInput.value).slice(0, 6);
  searchResults.replaceChildren();

  if (!searchInput.value.trim()) {
    hideSearchResults();
    return;
  }

  if (matches.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "search-empty";
    emptyMessage.textContent = "பொருட்கள் எதுவும் கிடைக்கவில்லை.";
    searchResults.append(emptyMessage);
  } else {
    matches.forEach((result) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "search-result";
      option.setAttribute("role", "option");

      const name = document.createElement("strong");
      name.textContent = result.name;
      const category = document.createElement("span");
      category.textContent = result.categoryTitle;
      option.append(name, category);
      option.addEventListener("click", () => selectSearchResult(result));
      searchResults.append(option);
    });
  }

  searchResults.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

searchInput.addEventListener("input", renderSearchResults);
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideSearchResults();
  }
});
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const matches = findProducts(searchInput.value);
  if (matches.length) {
    showSearchProducts(matches, searchInput.value.trim());
  } else {
    renderSearchResults();
  }
});
document.addEventListener("click", (event) => {
  if (!searchForm.contains(event.target)) {
    hideSearchResults();
  }
});



function getProductImage(category, name) {
  const productImages = {
    "பச்சரிசி": "images/pacharisi.jpg",
    "புழுங்கல் அரிசி": "images/puzhungal-arisi.jpg",
    "பொன்னி அரிசி": "images/ponni-arisi.jpg",
    "இட்லி அரிசி": "images/idli-arisi.jpg",
    "பாஸ்மதி அரிசி": "images/basmati-arisi.jpg",
    "கல்சர் அரிசி": "images/kalsar_rice.png",

    "நல்லெண்ணெய்": "images/sesame-oil.jpg",
    "தேங்காய் எண்ணெய்": "images/coconut-oil.jpg",
    "சூரியகாந்தி எண்ணெய்": "images/goldwinner.jpg",
    "கடலை எண்ணெய்": "images/groundnut-oil.jpg",
    "கம்பு": "images/kambu.jpg",
    "கேழ்வரகு": "images/ragi.jpg",
    "சாமை": "images/samai.jpg",
    "தினை": "images/thinai.jpg",
    "துவரம் பருப்பு": "images/toor-dal.jpg",
    "உளுத்தம் பருப்பு": "images/urad-dal.jpg",
    "மிளகாய் & மசாலா": "images/chilli-masala.jpg",
    "உப்பு": "images/salt-sugar.jpg",
    "சர்க்கரை": "images/salt-sugar.jpg",
    "ராகி சேமியா": "images/anil_ragi_semiya.png",
    "வறுத்த சேமியா": "images/anil_semiya.png",
    "கோதுமை மாவு": "images/atta.png.png",
    "மிளகாய் தூள்": "images/chillipowder.png",
    "மல்லித் தூள்": "images/coriander_powder.png.png",
    "மைதா மாவு": "images/maida.png.png",
    "கேழ்வரகு மாவு": "images/ragi_flour.png.png",
    "நாட்டுச் சர்க்கரை": "images/nattu_sakkarai.png",
    "அரிசி மாவு": "images/rice_flour.png.png",

    "துணி சோப்பு": "images/surf.jpg",
    "சலவைத் தூள்": "images/soap powders.jpg",
    "துடைப்பம்": "images/brooms.jpg",
    "வாளி & குவளை": "images/bucket,png.jpg",
    "பாத்திரம் கழுவும் சோப்பு": "images/vessel soap.jpg",
    "தரை சுத்தம் செய்யும் திரவம்": "images/lizol.jpg",

    "நூடுல்ஸ் & உடனடி உணவுகள்": "images/noodles,png.jpg",
    "தேநீர் & காபி தூள்": "images/coffee_tea_powder.png",
    "குளியல் சோப்பு": "images/soap.jpg",
    "ஷாம்பு": "images/shampoo.jpg",
    "பற்பசை": "images/brushpaste.jpg",
    "காகிதப் பொருட்கள்": "images/notebooks.png",
    "எழுதுபொருட்கள்": "images/pen.jpg",
    "அலங்காரப் பொருட்கள்": "images/makeup_kits.jpg",
    "குளிர் பானங்கள்": "images/juice.jpg",
    "7UP": "images/7up.png (2).png",
    "பால்": "images/milk.png.png",
    "தயிர்": "images/curd.png.png",
    "Dairy Milk": "images/dairy_milk.png.png",
    "நெய்": "images/ghee.png",
    "Snickers": "images/chocolate.png.png",
    "Coca-Cola": "images/coca_cola.png.png",
    "Harpic": "images/harpic.png.png",
    "குடிநீர் பாட்டில்": "images/water.png.png",
    "முட்டை": "images/egg.png.png",
    "Mirinda": "images/miranda.png.png",
    "Milk Bikis": "images/milk_bikies.png.png",
    "Maaza": "images/maaza.png.png",
    "Oreo": "images/oreo_bikies.png.png",
    "Marie": "images/marie.png.png",
    "வளையல்கள்": "images/bangless.png",
    "காதணிகள்": "images/earringss.png"
  };

  return productImages[name] || "";
}

function getCartProductKey(name, size) {
  return `${name}::${size}`;
}

function getProductSelectionOptions(category, name) {
  if (category === "rice") {
    return {
      ariaLabel: "அளவை",
      options: ["1 kg", "2 kg", "3 kg", "4 kg", "5 kg", "6 kg", "7 kg", "8 kg", "9 kg", "10 kg", "26 kg"]
    };
  }

  if (category === "cooking") {
    const oilProducts = ["நல்லெண்ணெய்", "தேங்காய் எண்ணெய்", "சூரியகாந்தி எண்ணெய்", "கடலை எண்ணெய்"];
    return {
      ariaLabel: "அளவை",
      options: oilProducts.includes(name)
        ? ["100 ml", "250 ml", "500 ml", "1 L"]
        : ["100 g", "250 g", "500 g", "1 kg"]
    };
  }

  const brandOptions = {
    "குளியல் சோப்பு": {
      ariaLabel: "பிராண்டை",
      options: ["Lifebuoy", "Hamam", "Cinthol", "Dove", "Nature Power", "Vivel", "Lux"]
    },
    "ஷாம்பு": {
      ariaLabel: "பிராண்டை",
      options: ["Head & Shoulders", "Clinic Plus", "All Clear", "Meera", "Meera shampoo", "Karthika", "Karthika shampoo", "Dove"]
    }
  };
  if (brandOptions[name]) {
    return brandOptions[name];
  }

  if (name === "முட்டை") {
    return { ariaLabel: "எண்ணிக்கையை", options: ["1 pc", "6 pcs", "12 pcs"] };
  }

  if (name === "நெய்") {
    return { ariaLabel: "அளவை", options: ["100 ml", "200 ml", "500 ml"] };
  }

  const juiceProducts = [
    "குளிர் பானங்கள்",
    "7UP",
    "Coca-Cola",
    "Mirinda",
    "Maaza",
    "குடிநீர் பாட்டில்"
  ];
  if (juiceProducts.includes(name)) {
    return { ariaLabel: "அளவை", options: ["200 ml", "500 ml", "1 L", "2 L"] };
  }

  return ["பால்", "தயிர்"].includes(name)
    ? { ariaLabel: "அளவை", options: ["200 ml", "500 ml", "1 L"] }
    : null;
}

function getProductSelectionGroups(category, name) {
  if (name === "பற்பசை") {
    return [
      {
        key: "brand",
        ariaLabel: "பிராண்டை",
        options: ["Colgate", "Closeup", "Sensodyne", "Dabur Red"]
      },
      {
        key: "weight",
        ariaLabel: "எடையை",
        options: ["50 g", "100 g"]
      }
    ];
  }

  if (name === "சலவைத் தூள்") {
    return [
      {
        key: "brand",
        ariaLabel: "பிராண்டை",
        options: ["Surf excel", "Rin", "Oorvasi", "Ponvandu"]
      },
      {
        key: "weight",
        ariaLabel: "எடையை",
        options: ["100 g", "250 g", "500 g", "1 kg"]
      }
    ];
  }

  if (name === "துணி சோப்பு") {
    return [
      {
        key: "brand",
        ariaLabel: "பிராண்டை",
        options: ["Surf excel", "Rin", "Oorvasi", "Ponvandu"]
      },
      {
        key: "quantity",
        ariaLabel: "எண்ணிக்கையை",
        options: ["1 pc", "2 pcs", "3 pcs", "5 pcs"]
      }
    ];
  }

  const selection = getProductSelectionOptions(category, name);
  return selection ? [{ key: "option", ...selection }] : [];
}

function getSelectedProductVariant(card) {
  return Array.from(card.querySelectorAll(".product-size-select"), (select) => select.value).join(" · ");
}

function changeCartQuantity(category, name, image, change, size = "") {
  const key = getCartProductKey(name, size);
  const product = cart.get(key);
  if (!product && change < 0) {
    return;
  }

  if (!product) {
    cart.set(key, { category, name, image, size, quantity: change });
  } else {
    product.quantity += change;
    if (product.quantity <= 0) {
      cart.delete(key);
    }
  }

  renderCart();
}

function createProductCard(category, name) {
  const card = document.createElement("article");
  card.className = "product-item";

  const visual = document.createElement("div");
  visual.className = "product-visual";
  const imagePath = getProductImage(category, name);
  if (imagePath) {
    const image = document.createElement("img");
    image.className = "product-image";
    image.src = imagePath;
    image.alt = name;
    image.loading = "lazy";
    visual.append(image);
  }

  const offerBadge = document.createElement("span");
  offerBadge.className = "product-offer-badge";
  const offerPercent = document.createElement("span");
  offerPercent.textContent = "2%";
  const offerCondition = document.createElement("span");
  offerCondition.textContent = "OFF · 2+";
  offerBadge.append(offerPercent, offerCondition);

  const wishButton = document.createElement("button");
  wishButton.type = "button";
  wishButton.className = "wishlist-toggle";
  wishButton.dataset.productName = name;
  wishButton.setAttribute("aria-pressed", String(wishlist.has(name)));
  wishButton.setAttribute("aria-label", `${name} ${wishlist.has(name) ? "விருப்பப் பட்டியலிலிருந்து நீக்கவும்" : "விருப்பப் பட்டியலில் சேர்க்கவும்"}`);
  wishButton.textContent = wishlist.has(name) ? "♥" : "♡";
  wishButton.addEventListener("click", () => {
    if (wishlist.has(name)) {
      wishlist.delete(name);
    } else {
      wishlist.set(name, { category });
    }
    renderWishlist();
  });
  visual.append(offerBadge, wishButton);

  const productName = document.createElement("h4");
  productName.textContent = name;

  const selectionSelects = [];
  getProductSelectionGroups(category, name).forEach((group) => {
    const sizeSelect = document.createElement("select");
    sizeSelect.className = "product-size-select";
    sizeSelect.dataset.productName = name;
    sizeSelect.dataset.optionKey = group.key;
    sizeSelect.setAttribute("aria-label", `${name} ${group.ariaLabel} தேர்ந்தெடுக்கவும்`);
    group.options.forEach((value) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      sizeSelect.append(option);
    });

    const savedOptions = selectedProductOptions.get(name) || {};
    const savedOption = savedOptions[group.key];
    sizeSelect.value = savedOption && group.options.includes(savedOption) ? savedOption : group.options[0];
    savedOptions[group.key] = sizeSelect.value;
    selectedProductOptions.set(name, savedOptions);
    sizeSelect.addEventListener("change", () => {
      const currentOptions = selectedProductOptions.get(name) || {};
      currentOptions[group.key] = sizeSelect.value;
      selectedProductOptions.set(name, currentOptions);
      const selectedVariant = getSelectedProductVariant(card);
      if (!cart.has(getCartProductKey(name, selectedVariant))) {
        changeCartQuantity(category, name, imagePath, 1, selectedVariant);
      } else {
        renderProductListButtons();
      }
    });
    selectionSelects.push(sizeSelect);
  });

  card.append(visual, productName, ...selectionSelects);

  const actions = document.createElement("div");
  actions.className = "product-price-row";
  const price = document.createElement("span");
  price.className = "product-price";
  price.textContent = "விலை கேட்கவும்";

  const quantityControl = document.createElement("div");
  quantityControl.className = "quantity-control product-quantity-control";
  quantityControl.dataset.productName = name;

  const decrease = document.createElement("button");
  decrease.type = "button";
  decrease.className = "quantity-decrease";
  decrease.textContent = "−";
  const selectedVariant = getSelectedProductVariant(card);
  decrease.disabled = !cart.has(getCartProductKey(name, selectedVariant));
  decrease.setAttribute("aria-label", `${name} எண்ணிக்கையைக் குறைக்கவும்`);
  decrease.addEventListener("click", () => changeCartQuantity(category, name, imagePath, -1, getSelectedProductVariant(card)));

  const quantity = document.createElement("span");
  quantity.className = "quantity-value";
  quantity.setAttribute("aria-live", "polite");
  const cartProduct = cart.get(getCartProductKey(name, selectedVariant));
  quantity.textContent = String(cartProduct ? cartProduct.quantity : 0);

  const increase = document.createElement("button");
  increase.type = "button";
  increase.textContent = "+";
  increase.setAttribute("aria-label", `${name} எண்ணிக்கையை அதிகரிக்கவும்`);
  increase.addEventListener("click", () => changeCartQuantity(category, name, imagePath, 1, getSelectedProductVariant(card)));

  quantityControl.append(decrease, quantity, increase);
  actions.append(price, quantityControl);
  card.append(actions);
  return card;
}

function renderProductListButtons() {
  document.querySelectorAll(".product-size-select").forEach((select) => {
    const savedOptions = selectedProductOptions.get(select.dataset.productName);
    const savedOption = savedOptions && savedOptions[select.dataset.optionKey];
    if (savedOption && select.value !== savedOption) {
      select.value = savedOption;
    }
  });

  document.querySelectorAll(".product-quantity-control").forEach((control) => {
    const card = control.closest(".product-item");
    const variant = getSelectedProductVariant(card);
    const product = cart.get(getCartProductKey(control.dataset.productName, variant));
    const quantity = product ? product.quantity : 0;
    control.querySelector(".quantity-value").textContent = String(quantity);
    control.querySelector(".quantity-decrease").disabled = quantity === 0;
  });
}

function renderWishlistButtons() {
  document.querySelectorAll(".wishlist-toggle").forEach((button) => {
    const name = button.dataset.productName;
    const isWishlisted = wishlist.has(name);
    button.setAttribute("aria-pressed", String(isWishlisted));
    button.setAttribute("aria-label", `${name} ${isWishlisted ? "விருப்பப் பட்டியலிலிருந்து நீக்கவும்" : "விருப்பப் பட்டியலில் சேர்க்கவும்"}`);
    button.textContent = isWishlisted ? "♥" : "♡";
  });
}

function renderWishlist() {
  wishlistGrid.replaceChildren();
  wishlistCount.textContent = String(wishlist.size);
  wishlistEmpty.hidden = wishlist.size > 0;
  wishlist.forEach((product, name) => {
    wishlistGrid.append(createProductCard(product.category, name));
  });
  renderProductListButtons();
  renderWishlistButtons();
}

function renderCart() {
  cartItems.replaceChildren();
  let totalItems = 0;

  cart.forEach((product) => {
    const name = product.name;
    totalItems += product.quantity;

    const row = document.createElement("li");
    row.className = product.image ? "cart-row" : "cart-row cart-row-no-image";
    if (product.image) {
      const image = document.createElement("img");
      image.className = "cart-row-image";
      image.src = product.image;
      image.alt = "";
      row.append(image);
    }

    const details = document.createElement("div");
    const productName = document.createElement("span");
    productName.className = "cart-row-name";
    productName.textContent = product.size ? `${name} · ${product.size}` : name;
    const price = document.createElement("span");
    price.className = "cart-row-price";
    price.textContent = "விலை கடையில் உறுதி செய்யப்படும்";
    details.append(productName, price);

    const quantityControl = document.createElement("div");
    quantityControl.className = "quantity-control";

    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "−";
    decrease.setAttribute("aria-label", `${name} எண்ணிக்கையைக் குறைக்கவும்`);
    decrease.addEventListener("click", () => changeCartQuantity(product.category, name, product.image, -1, product.size));

    const quantity = document.createElement("span");
    quantity.textContent = String(product.quantity);

    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "+";
    increase.setAttribute("aria-label", `${name} எண்ணிக்கையை அதிகரிக்கவும்`);
    increase.addEventListener("click", () => changeCartQuantity(product.category, name, product.image, 1, product.size));

    quantityControl.append(decrease, quantity, increase);
    row.append(details, quantityControl);
    cartItems.append(row);
  });

  cartCount.textContent = String(totalItems);
  const itemLabel = totalItems === 1 ? "பொருள்" : "பொருட்கள்";
  cartToggle.setAttribute("aria-label", `கூடையில் ${totalItems} ${itemLabel}; திறக்கவும்`);
  floatingCartToggle.hidden = totalItems === 0;
  floatingCartCount.textContent = String(totalItems);
  floatingCartToggle.setAttribute("aria-label", `கூடையில் ${totalItems} ${itemLabel}; திறக்கவும்`);
  cartEmpty.hidden = cart.size > 0;
  checkoutOrder.setAttribute("aria-disabled", String(cart.size === 0));
  const repeatedProducts = Array.from(cart.values())
    .filter((product) => product.quantity >= 2)
    .map((product) => product.size ? `${product.name} (${product.size})` : product.name);
  const repeatOffer = repeatedProducts.length
    ? `${repeatedProducts.join(", ")} மீது 2% சலுகைக்குத் தகுதி உண்டு. `
    : "ஒரே பொருளை 2+ வாங்கினால் 2% சலுகை. ";
  cartOfferStatus.textContent = cart.size === 0
    ? "ஒரே பொருளை 2+ வாங்கினால் 2%; ₹1,500 முதல் 5%; ₹2,000 முதல் 15% சலுகை. விலைகள் சேர்த்ததும் தகுதியைக் கணக்கிடலாம்."
    : `${repeatOffer}மொத்த விலை தெரியாததால் ₹1,500 / ₹2,000 சலுகையை இப்போது கணக்கிட முடியாது.`;
  renderProductListButtons();

  if (cart.size === 0) {
    checkoutOrder.href = "#";
    return;
  }

  const orderLines = Array.from(cart.values(), (product) => {
    const size = product.size ? ` (${product.size})` : "";
    return `- ${product.name}${size} × ${product.quantity}`;
  });
  const message = [
    "வணக்கம், Amutha Maligai. இந்தப் பொருட்களை ஆர்டர் செய்ய விரும்புகிறேன்:",
    ...orderLines,
    "விலையை உறுதி செய்து, பொருந்தும் சலுகையையும் தெரிவிக்கவும்."
  ].join("\n");
  checkoutOrder.href = `https://wa.me/919843369372?text=${encodeURIComponent(message)}`;
}

function openCart(event) {
  lastCartTrigger = event.currentTarget;
  cartDrawer.hidden = false;
  cartBackdrop.hidden = false;
  document.body.classList.add("cart-is-open");
  cartToggle.setAttribute("aria-expanded", "true");
  floatingCartToggle.setAttribute("aria-expanded", "true");
  cartClose.focus();
}

function closeCart() {
  cartDrawer.hidden = true;
  cartBackdrop.hidden = true;
  document.body.classList.remove("cart-is-open");
  cartToggle.setAttribute("aria-expanded", "false");
  floatingCartToggle.setAttribute("aria-expanded", "false");
  (lastCartTrigger.hidden ? cartToggle : lastCartTrigger).focus();
}

cartToggle.addEventListener("click", openCart);
floatingCartToggle.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartBackdrop.addEventListener("click", closeCart);
checkoutOrder.addEventListener("click", (event) => {
  if (checkoutOrder.getAttribute("aria-disabled") === "true") {
    event.preventDefault();
  }
});

document.addEventListener("keydown", (event) => {
  if (cartDrawer.hidden) {
    return;
  }

  if (event.key === "Escape") {
    closeCart();
    return;
  }

  if (event.key === "Tab") {
    const focusableElements = Array.from(
      cartDrawer.querySelectorAll('button:not(:disabled), a[href]:not([aria-disabled="true"])')
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      button.setAttribute("aria-expanded", "false");
      productPanel.hidden = true;
      return;
    }

    openCategory(button.dataset.category);
    productPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const products = [
    { id: 1, name: "Leather Crossbody Bag", price: 4500, img: "images/imagesbag.jpg", category: "accessories" },
    { id: 2, name: "Ceramic Coffee Mug", price: 850, img: "images/imagesmug.jpg", category: "home" },
    { id: 3, name: "Wireless Headphones", price: 12999, img: "images/imagesheadphones.jpg", category: "tech" },
    { id: 4, name: "Minimalist Wrist Watch", price: 5500, img: "images/imageswatch.jpg", category: "accessories" },
    { id: 5, name: "Desktop Table Lamp", price: 2200, img: "images/imagesdesklamp.jpg", category: "home" },
    { id: 6, name: "Daily Canvas Tote", price: 1200, img: "images/imagessoycandleceder.jpg", category: "home" },
    { id: 7, name: "Smart Phone", price: 45999, img: "images/imagessmartphone.jpg", category: "tech" },
    { id: 8, name: "Ceramic Planter", price: 1500, img: "images/imagesceramicplanter.jpg", category: "home" }
];

let cart = JSON.parse(localStorage.getItem("curated_cart")) || [];

function renderProducts(productsToDisplay) {
    const grid = document.getElementById("product-grid");
    grid.innerHTML = productsToDisplay.map(p => `
        <div class="product-card">
            <div class="img-container">
                <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/400x400?text=Fix+Filename'">
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <p>₹${p.price.toLocaleString('en-IN')}</p>
                <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join("");
}

function filterProducts(category) {
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Fixed Quantity Logic
function addToCart(id) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        const product = products.find(p => p.id === id);
        cart.push({ ...product, quantity: 1 });
    }
    
    updateUI();
    document.getElementById("cart-sidebar").classList.add("active");
}

function changeQuantity(id, delta) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateUI();
}

function remove(id) {
    cart = cart.filter(item => item.id !== id);
    updateUI();
}

function updateUI() {
    localStorage.setItem("curated_cart", JSON.stringify(cart));
    
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").innerText = totalCount;
    
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = cart.map((item) => `
        <div style="display:flex; align-items:center; gap:15px; margin-bottom:20px;">
            <div style="width:70px; height:70px; background:#f4f4f4; border-radius:10px; overflow:hidden;">
                <img src="${item.img}" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div style="flex-grow:1">
                <p style="font-size:14px; font-weight:500;">${item.name}</p>
                <p style="font-size:13px; color:#888; margin-bottom:5px;">₹${item.price.toLocaleString('en-IN')}</p>
                <div style="display:flex; align-items:center; gap:10px;">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
            <button onclick="remove(${item.id})" style="background:none; border:none; cursor:pointer; color:#ccc; font-size:20px;">✕</button>
        </div>
    `).join("");

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById("total-price").innerText = total.toLocaleString('en-IN');
}

function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("active");
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
    } else {
        alert("Thank you for your purchase! Your order has been placed.");
        cart = [];
        updateUI();
        toggleCart();
    }
}

renderProducts(products);
updateUI();
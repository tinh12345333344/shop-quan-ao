AOS.init();
// ---- CART SYSTEM ---- //

const CART_KEY = "SHOP_CART";

// Load cart từ localStorage
function loadCart() {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
}

// Save cart
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add to cart
function addToCart(product) {
    let cart = loadCart();
    let item = cart.find(p => p.id === product.id);

    if (item) {
        item.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart(cart);
    alert("Đã thêm vào giỏ!");
    renderCart();
}

// Remove item
function removeFromCart(id) {
    let cart = loadCart().filter(item => item.id !== id);
    saveCart(cart);
    renderCart();
}

// Update quantity
function updateQty(id, newQty) {
    let cart = loadCart();
    let item = cart.find(p => p.id === id);

    if (!item) return;

    if (newQty <= 0) {
        removeFromCart(id);
    } else {
        item.qty = newQty;
    }

    saveCart(cart);
    renderCart();
}

// Render cart ra HTML
function renderCart() {
    const cart = loadCart();
    const container = document.querySelector("#cart-items");
    const totalEl = document.querySelector("#cart-total");

    if (!container) return; // không phải trang giỏ hàng

    container.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.qty;

        container.innerHTML += `
            <div class="cart-row">
                <img src="${item.img}" class="cart-img"/>

                <div class="cart-info">
                    <p>${item.name}</p>
                    <p>${item.price.toLocaleString()}đ</p>
                </div>

                <input type="number" min="1"
                       value="${item.qty}"
                       onchange="updateQty('${item.id}', this.value)"
                       class="cart-qty">

                <button onclick="removeFromCart('${item.id}')"
                        class="cart-remove">X</button>
            </div>
        `;
    });

    totalEl.textContent = total.toLocaleString() + "đ";
}

// Khi click nút Add to cart
document.querySelectorAll(".add-to-cart").forEach(btn => {
    btn.onclick = () => {
        addToCart({
            id: btn.dataset.id,
            name: btn.dataset.name,
            price: Number(btn.dataset.price),
            img: btn.dataset.img
        });
    };
});

// Render cart ngay khi load trang
window.onload = () => {
    renderCart();
};

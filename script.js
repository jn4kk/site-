let currentLanguage = 'is';
let currentCategory = 'jackets';

const products = {
    jackets: [
        {
            id: 1,
            name: { is: 'Kofta', en: 'Jacket' },
            price: 24990,
            oldPrice: 31290,
            description: { is: 'Thægileg og thurrkandi kofta fyrir utilegumistsarf.', en: 'Comfortable and breathable jacket for outdoor activities.' },
            images: ['images/jacket1.jpg', 'images/jacket1.jpg', 'images/jacket1.jpg']
        },
        {
            id: 2,
            name: { is: 'Kofta med haetti', en: 'Hoodie' },
            price: 28990,
            oldPrice: 36290,
            description: { is: 'Vot og thægileg kofta med haetti.', en: 'Warm and comfortable hoodie with hood.' },
            images: ['images/hoodie1.jpg', 'images/hoodie1.jpg', 'images/hoodie1.jpg']
        },
        {
            id: 3,
            name: { is: 'Fatalina', en: 'T-Shirt' },
            price: 12990,
            oldPrice: 16290,
            description: { is: 'Lett og thurrkandi fatalina fyrir daglega notkun.', en: 'Lightweight and breathable t-shirt for everyday use.' },
            images: ['images/tshirt1.jpg', 'images/tshirt1.jpg', 'images/tshirt1.jpg']
        },
        {
            id: 4,
            name: { is: 'Langslævar fatalina', en: 'Long Sleeve T-Shirt' },
            price: 15990,
            oldPrice: 20290,
            description: { is: 'Thægileg langsæva fatalina fyrir kaldan tima.', en: 'Comfortable long sleeve t-shirt for cold weather.' },
            images: ['images/longsleeve1.jpg', 'images/longsleeve1.jpg', 'images/longsleeve1.jpg']
        },
        {
            id: 5,
            name: { is: 'Maia', en: 'Tank Top' },
            price: 9990,
            oldPrice: 12890,
            description: { is: 'Lett maia fyrir sumaer og æfingu.', en: 'Lightweight tank top for summer and workouts.' },
            images: ['images/tank1.jpg', 'images/tank1.jpg', 'images/tank1.jpg']
        },
        {
            id: 6,
            name: { is: 'Kofta a skridu', en: 'Zipper Jacket' },
            price: 32990,
            oldPrice: 41290,
            description: { is: 'Stilhrein kofta a skridu fyrir hvers konar tidkendi.', en: 'Stylish zipper jacket for any occasion.' },
            images: ['images/zipper1.jpg', 'images/zipper1.jpg', 'images/zipper1.jpg']
        }
    ],
    pants: [
        {
            id: 7,
            name: { is: 'Ithrottabuxur', en: 'Sports Pants' },
            price: 21990,
            oldPrice: 27890,
            description: { is: 'Thægilegar ithrottabuxur fyrir æfingu og daglega notkun.', en: 'Comfortable sports pants for workouts and daily use.' },
            images: ['images/sportpants1.jpg', 'images/sportpants1.jpg', 'images/sportpants1.jpg']
        },
        {
            id: 8,
            name: { is: 'Gallabuxur', en: 'Jeans' },
            price: 31990,
            oldPrice: 39890,
            description: { is: 'Klassisk og thægileg gallabuxur fyrir alla stærdir.', en: 'Classic and comfortable jeans for all sizes.' },
            images: ['images/jeans1.jpg', 'images/jeans1.jpg', 'images/jeans1.jpg']
        },
        {
            id: 9,
            name: { is: 'Stutta buxur', en: 'Shorts' },
            price: 14990,
            oldPrice: 18890,
            description: { is: 'Lett og thurrkandi stutta buxur fyrir sumaer.', en: 'Lightweight and breathable shorts for summer.' },
            images: ['images/shorts1.jpg', 'images/shorts1.jpg', 'images/shorts1.jpg']
        },
        {
            id: 10,
            name: { is: 'Gallastu buxur', en: 'Denim Shorts' },
            price: 19990,
            oldPrice: 24890,
            description: { is: 'Stilhrein gallastu buxur fyrir sumar og veislur.', en: 'Stylish denim shorts for summer and parties.' },
            images: ['images/denimshorts1.jpg', 'images/denimshorts1.jpg', 'images/denimshorts1.jpg']
        },
        {
            id: 11,
            name: { is: 'Cargo buxur', en: 'Cargo Pants' },
            price: 27990,
            oldPrice: 34890,
            description: { is: 'Marghaæfar cargo buxur med mörgum vösum.', en: 'Versatile cargo pants with multiple pockets.' },
            images: ['images/cargo1.jpg', 'images/cargo1.jpg', 'images/cargo1.jpg']
        },
        {
            id: 12,
            name: { is: 'Baggi buxur', en: 'Baggy Pants' },
            price: 25990,
            oldPrice: 32890,
            description: { is: 'Rúm og thægileg baggi buxur i stærdum.', en: 'Loose and comfortable baggy pants in sizes.' },
            images: ['images/baggy1.jpg', 'images/baggy1.jpg', 'images/baggy1.jpg']
        }
    ],
    shoes: [
        {
            id: 13,
            name: { is: 'Hlaupskór', en: 'Running Shoes' },
            price: 45990,
            oldPrice: 57890,
            description: { is: 'Faglegar hlaupskór med dempi fyrir hámark afköst.', en: 'Professional running shoes with cushioning for maximum performance.' },
            images: ['images/running1.jpg', 'images/running1.jpg', 'images/running1.jpg']
        },
        {
            id: 14,
            name: { is: 'Vetrarkjoll', en: 'Winter Boots' },
            price: 52990,
            oldPrice: 66290,
            description: { is: 'Thægilir og hly vetrarkjoll fyrir kalda tidkenda.', en: 'Comfortable and warm winter boots for cold weather.' },
            images: ['images/winter1.jpg', 'images/winter1.jpg', 'images/winter1.jpg']
        },
        {
            id: 15,
            name: { is: 'Kænusnekkir', en: 'Sneakers' },
            price: 31990,
            oldPrice: 39890,
            description: { is: 'Stilhreinir kænusnekkir fyrir daglega notkun.', en: 'Stylish sneakers for everyday use.' },
            images: ['images/sneakers1.jpg', 'images/sneakers1.jpg', 'images/sneakers1.jpg']
        },
        {
            id: 16,
            name: { is: 'Stigvel', en: 'Boots' },
            price: 55990,
            oldPrice: 69890,
            description: { is: 'Klassiskar og thægilegar stigvel fyrir alla tidkenda.', en: 'Classic and comfortable boots for any occasion.' },
            images: ['images/boots1.jpg', 'images/boots1.jpg', 'images/boots1.jpg']
        },
        {
            id: 17,
            name: { is: 'Hversdagskjoll', en: 'Casual Shoes' },
            price: 28990,
            oldPrice: 36290,
            description: { is: 'Thægilir og stilhreinir hversdagskjoll fyrir daglegustarf.', en: 'Comfortable and stylish casual shoes for daily activities.' },
            images: ['images/casual1.jpg', 'images/casual1.jpg', 'images/casual1.jpg']
        },
        {
            id: 18,
            name: { is: 'Flottir hlaupskór', en: 'Fast Running Shoes' },
            price: 48990,
            oldPrice: 61290,
            description: { is: 'Flottir og lettir hlaupskór fyrir maraton og lengri hlaupt.', en: 'Fast and lightweight running shoes for marathons and long runs.' },
            images: ['images/running2.jpg', 'images/running2.jpg', 'images/running2.jpg']
        }
    ]
};

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    loadLanguageFromStorage();
    setupCategoryButtons();
    renderProducts();
    setupEventListeners();
    loadCartFromLocalStorage();
});

function loadLanguageFromStorage() {
    const savedLanguage = localStorage.getItem('language') || 'is';
    currentLanguage = savedLanguage;
    setLanguage(savedLanguage);
}

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.lang === lang) {
            btn.classList.add('active');
        }
    });

    document.querySelectorAll('.category-btn').forEach(btn => {
        const text = btn.dataset[lang];
        if (text) {
            btn.textContent = text;
        }
    });

    document.querySelectorAll('[data-is][data-en]').forEach(element => {
        const text = element.dataset[lang];
        if (text) {
            element.textContent = text;
        }
    });

    renderProducts();
    updateCartItemsDisplay();
}

function setupLanguageSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.dataset.lang;
            setLanguage(lang);
        });
    });
}

function setupCategoryButtons() {
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderProducts();
        });
    });
}

function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    const categoryProducts = products[currentCategory] || [];

    categoryProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const name = typeof product.name === 'object' ? product.name[currentLanguage] : product.name;
        const viewText = currentLanguage === 'is' ? 'Skoða vöru' : 'View Product';
        
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.images[0]}" alt="${name}">
            </div>
            <div class="product-details">
                <h3 class="product-name">${name}</h3>
                <div class="product-card-price">${product.price} kr</div>
                <button class="product-card-btn" onclick="openProductModal('${currentCategory}', ${product.id})">
                    ${viewText}
                </button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function openProductModal(category, productId) {
    const categoryProducts = products[category] || [];
    const product = categoryProducts.find(p => p.id === productId);
    if (!product) return;

    const name = typeof product.name === 'object' ? product.name[currentLanguage] : product.name;
    const description = typeof product.description === 'object' ? product.description[currentLanguage] : product.description;
    
    document.getElementById('productName').textContent = name;
    document.getElementById('productDescription').textContent = description;
    document.getElementById('productPrice').textContent = product.price + ' kr';
    document.getElementById('productOldPrice').textContent = product.oldPrice + ' kr';
    document.getElementById('mainImage').src = product.images[0];

    const thumbnails = document.getElementById('thumbnails');
    thumbnails.innerHTML = '';
    product.images.forEach((image, index) => {
        const thumb = document.createElement('div');
        thumb.className = `thumbnail ${index === 0 ? 'active' : ''}`;
        thumb.innerHTML = `<img src="${image}" alt="Photo ${index + 1}">`;
        thumb.onclick = () => {
            document.getElementById('mainImage').src = image;
            document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        };
        thumbnails.appendChild(thumb);
    });

    document.getElementById('sizeSelect').value = 'M';
    document.getElementById('quantity').value = '1';

    const addBtn = document.getElementById('addToCartBtn');
    addBtn.onclick = () => addToCart(category, productId);

    const modal = document.getElementById('productModal');
    modal.classList.add('show');
}

document.querySelectorAll('.close').forEach(closeBtn => {
    closeBtn.onclick = () => {
        closeBtn.closest('.modal').classList.remove('show');
    };
});

window.onclick = (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
};

document.getElementById('increment').addEventListener('click', () => {
    const quantityInput = document.getElementById('quantity');
    quantityInput.value = parseInt(quantityInput.value) + 1;
});

document.getElementById('decrement').addEventListener('click', () => {
    const quantityInput = document.getElementById('quantity');
    if (parseInt(quantityInput.value) > 1) {
        quantityInput.value = parseInt(quantityInput.value) - 1;
    }
});

function addToCart(category, productId) {
    const categoryProducts = products[category] || [];
    const product = categoryProducts.find(p => p.id === productId);
    const size = document.getElementById('sizeSelect').value;
    const quantity = parseInt(document.getElementById('quantity').value);
    const name = typeof product.name === 'object' ? product.name[currentLanguage] : product.name;

    const cartItem = {
        id: Date.now(),
        productId: product.id,
        name: name,
        price: product.price,
        size: size,
        quantity: quantity,
        image: product.images[0]
    };

    cart.push(cartItem);
    saveCartToLocalStorage();
    updateCartCount();

    document.getElementById('productModal').classList.remove('show');

    const addedText = currentLanguage === 'is' ? 'var bætt í körfu!' : 'was added to cart!';
    showNotification(`${name} ${addedText}`);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

document.getElementById('cartBtn').addEventListener('click', openCart);

function openCart() {
    renderCartItems();
    document.getElementById('cartModal').classList.add('show');
}

document.getElementById('closeCartModal').addEventListener('click', () => {
    document.getElementById('cartModal').classList.remove('show');
});

document.getElementById('continueShopping').addEventListener('click', () => {
    document.getElementById('cartModal').classList.remove('show');
});

function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        const emptyText = currentLanguage === 'is' ? 'Karfan er tóm' : 'Cart is empty';
        cartItemsContainer.innerHTML = `<p style="text-align: center; padding: 20px; color: #999;">${emptyText}</p>`;
        return;
    }

    cart.forEach(item => {
        const cartItemElement = document.createElement('div');
        cartItemElement.className = 'cart-item';
        const sizeLabel = currentLanguage === 'is' ? 'Stærð' : 'Size';
        const quantityLabel = currentLanguage === 'is' ? 'Magn' : 'Quantity';
        const removeLabel = currentLanguage === 'is' ? 'Fjarlægja' : 'Remove';
        
        cartItemElement.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-details">${sizeLabel}: ${item.size} | ${quantityLabel}: ${item.quantity}</div>
            </div>
            <div class="cart-item-price">${item.price * item.quantity} kr</div>
            <button class="remove-btn" onclick="removeFromCart(${item.id})">${removeLabel}</button>
        `;
        cartItemsContainer.appendChild(cartItemElement);
    });

    updateCartTotal();
}

function updateCartItemsDisplay() {
    if (cart.length > 0) {
        renderCartItems();
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCartToLocalStorage();
    updateCartCount();
    renderCartItems();
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = total;
}

document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
        const emptyText = currentLanguage === 'is' ? 'Karfan er tóm!' : 'Cart is empty!';
        alert(emptyText);
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderSummary = cart.map(item => `${item.name} (${item.size}) x${item.quantity}: ${item.price * item.quantity} kr`).join('\n');

    const thankYou = currentLanguage === 'is' ? 'Takk fyrir pöntunina!' : 'Thank you for your order!';
    const items = currentLanguage === 'is' ? 'Vörur:' : 'Items:';
    const total_text = currentLanguage === 'is' ? 'Samtals:' : 'Total:';
    const contact = currentLanguage === 'is' ? 'Við munum hafa samband við þig til að staðfesta afhendingu.' : 'We will contact you to confirm delivery.';

    const message = `${thankYou}\n\n${items}\n${orderSummary}\n\n${total_text} ${total} kr\n\n${contact}`;
    alert(message);

    cart = [];
    saveCartToLocalStorage();
    updateCartCount();
    document.getElementById('cartModal').classList.remove('show');
    
    const successText = currentLanguage === 'is' ? 'Pöntun var lögð fram með góðum árangri!' : 'Order placed successfully!';
    showNotification(successText);
});

function saveCartToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

function setupEventListeners() {
    setupLanguageSwitcher();
}

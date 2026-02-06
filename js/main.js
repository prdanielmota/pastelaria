// Cart Data
let cart = [];

// Menu Items Data
const menuItems = [
    // Tradicionais
    { id: 1, name: 'Pastel de Carne', price: 12.00, category: 'tradicionais', description: 'Carne moída temperada com temperos secretos' },
    { id: 2, name: 'Pastel de Queijo', price: 10.00, category: 'tradicionais', description: 'Queijo mussarela derretido' },
    { id: 3, name: 'Pastel de Frango', price: 11.00, category: 'tradicionais', description: 'Frango desfiado com catupiry' },
    { id: 4, name: 'Pastel de Calabresa', price: 12.00, category: 'tradicionais', description: 'Calabresa acebolada' },
    { id: 5, name: 'Pastel de Pizza', price: 14.00, category: 'tradicionais', description: 'Mussarela, pepperoni e oregano' },
    
    // Especiais
    { id: 6, name: 'Pastel de Camarão', price: 22.00, category: 'especiais', description: 'Camarão refogado com temperos' },
    { id: 7, name: 'Pastel de Cupim', price: 18.00, category: 'especiais', description: 'Cupim desfiado suculento' },
    { id: 8, name: 'Pastel de Linguiça', price: 15.00, category: 'especiais', description: 'Linguiça toscana acebolada' },
    { id: 9, name: 'Pastel de Coração', price: 14.00, category: 'especiais', description: 'Coração de galinha grelhado' },
    { id: 10, name: 'Pastel de Legumes', price: 12.00, category: 'especiais', description: 'Legumes salteados com queijo' },
    
    // Doces
    { id: 11, name: 'Pastel de Chocolate', price: 10.00, category: 'doces', description: 'Chocolate ao leite' },
    { id: 12, name: 'Pastel de Doce de Leite', price: 11.00, category: 'doces', description: 'Doce de leite caseiro' },
    { id: 13, name: 'Pastel de Banana', price: 9.00, category: 'doces', description: 'Banana comCanela e açúcar' },
    { id: 14, name: 'Pastel de Romeu e Julieta', price: 12.00, category: 'doces', description: 'Goiabada com queijo crema' },
    
    // Bebidas
    { id: 15, name: 'Refrigerante Lata', price: 6.00, category: 'bebidas', description: 'Coca, Guaraná, Fanta' },
    { id: 16, name: 'Refrigerante 600ml', price: 8.00, category: 'bebidas', description: 'Garrafa 600ml' },
    { id: 17, name: 'Suco Natural', price: 10.00, category: 'bebidas', description: 'Laranja, Limão, Maracujá' },
    { id: 18, name: 'Água Mineral', price: 4.00, category: 'bebidas', description: 'Com ou sem gás' },
    
    // Combos
    { id: 19, name: 'Combo Solo', price: 18.00, category: 'combos', description: '2 pasteis + 1 Refrigerante' },
    { id: 20, name: 'Combo Dupla', price: 32.00, category: 'combos', description: '4 pasteis + 2 Refrigerantes' },
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderMenu();
    loadCart();
    updateCartUI();
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
        }
    });
    
    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Render Menu
function renderMenu(filter = 'todos') {
    const grid = document.getElementById('menuGrid');
    
    const filteredItems = filter === 'todos' 
        ? menuItems 
        : menuItems.filter(item => item.category === filter);
    
    grid.innerHTML = filteredItems.map(item => `
        <div class="menu-item" data-category="${item.category}">
            <div class="menu-item-image">🥟</div>
            <div class="menu-item-content">
                <span class="menu-item-category">${getCategoryName(item.category)}</span>
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-item-footer">
                    <span class="menu-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</span>
                    <button class="btn-add" onclick="addToCart(${JSON.stringify(item).replace(/"/g, '&quot;')})">
                        <i class="fas fa-plus"></i> Adicionar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'tradicionais': '🥇 Tradicional',
        'especiais': '⭐ Especial',
        'doces': '🍯 Doce',
        'bebidas': '🥤 Bebida',
        'combos': '📦 Combo'
    };
    return names[category] || category;
}

// Filter Category
function filterCategory(category) {
    renderMenu(category);
    
    // Update active button
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.closest('.category-btn').classList.add('active');
    
    // Scroll to menu
    document.getElementById('cardapio').scrollIntoView({ behavior: 'smooth' });
}

// Add to Cart
function addToCart(item) {
    const existingItem = cart.find(i => i.id === item.id);
    
    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...item, qty: 1 });
    }
    
    saveCart();
    updateCartUI();
    toggleCart(true);
    
    // Show toast
    showToast(`${item.name} adicionado!`);
}

// Remove from Cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    updateCartUI();
}

// Update Quantity
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    cartCount.textContent = totalQty;
    cartTotal.textContent = `R$ ${totalPrice.toFixed(2).replace('.', ',')}`;
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag"></i>
                <p>Seu carrinho está vazio!</p>
                <small>Adicione pasteis deliciosos</small>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div style="font-size: 2rem;">🥟</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">R$ ${item.price.toFixed(2).replace('.', ',')}</div>
                </div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join('');
    }
}

// Toggle Cart
function toggleCart(show = false) {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    
    if (show) {
        overlay.classList.add('active');
        sidebar.classList.add('active');
    } else {
        overlay.classList.remove('active');
        sidebar.classList.remove('active');
    }
}

// Toggle Mobile Menu
function toggleMobileMenu() {
    const overlay = document.getElementById('mobileMenu');
    overlay.classList.toggle('active');
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('pastelariaCart', JSON.stringify(cart));
}

// Load Cart from LocalStorage
function loadCart() {
    const saved = localStorage.getItem('pastelariaCart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Show Toast
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: #28a745;
        color: white;
        padding: 15px 30px;
        border-radius: 30px;
        font-weight: 500;
        z-index: 3000;
        transition: transform 0.3s;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
    }, 100);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// Checkout via WhatsApp
function checkout() {
    if (cart.length === 0) {
        showToast('Adicione itens ao carrinho!');
        return;
    }
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    let message = `🥟 *Pedido - Pastelaria do Sabor*%0A%0A`;
    
    cart.forEach(item => {
        message += `• ${item.name} x${item.qty} - R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}%0A`;
    });
    
    message += `%0A*Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}*%0A%0A`;
    message += `📍 Endereço: %0A`;
    message += `📞 Contato: %0A`;
    
    const whatsappUrl = `https://wa.me/559292844649?text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// Send Order Form
function sendOrder(e) {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Adicione itens ao carrinho primeiro!');
        return;
    }
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const notes = document.getElementById('notes').value;
    
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    
    let message = `🥟 *Novo Pedido - Pastelaria do Sabor*%0A%0A`;
    message += `*Cliente:* ${name}%0A`;
    message += `*Telefone:* ${phone}%0A`;
    message += `*Endereço:* ${address}%0A%0A`;
    message += `*Itens:*%0A`;
    
    cart.forEach(item => {
        message += `• ${item.name} x${item.qty} - R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}%0A`;
    });
    
    message += `%0A*Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}*%0A`;
    
    if (notes) {
        message += `%0A*Observações:* ${notes}%0A`;
    }
    
    const whatsappUrl = `https://wa.me/559292844649?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    // Clear form and cart
    document.getElementById('orderForm').reset();
    cart = [];
    saveCart();
    updateCartUI();
    
    alert('Pedido enviado pelo WhatsApp!');
}

console.log('🥟 Pastelaria do Sabor - Site carregado com sucesso!');

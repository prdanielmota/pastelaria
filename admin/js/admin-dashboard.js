// Admin Dashboard Controller
document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard
    initDashboard();
    
    // Navigation
    initNavigation();
    
    // Render initial data
    renderDashboard();
    renderProducts();
    renderCategories();
    renderOrders();
    renderStock();
});

// Dashboard Stats
function initDashboard() {
    const stats = AdminData.getStats();
    
    document.getElementById('totalVendas').textContent = 
        `R$ ${stats.sales.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    document.getElementById('totalPedidos').textContent = stats.orders;
    document.getElementById('novosClientes').textContent = stats.newCustomers;
}

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const page = this.dataset.page;
            showPage(page);
            
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Show Page
function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    
    const page = document.getElementById(pageName + 'Page');
    if (page) {
        page.classList.add('active');
    }
    
    // Update title
    const titles = {
        'dashboard': 'Dashboard',
        'produtos': 'Produtos',
        'categorias': 'Categorias',
        'pedidos': 'Pedidos',
        'estoque': 'Estoque',
        'relatorios': 'Relatórios',
        'configuracoes': 'Configurações'
    };
    
    document.getElementById('pageTitle').textContent = titles[pageName] || pageName;
}

// Mobile Sidebar
function toggleMobileSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');
    
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Render Dashboard
function renderDashboard() {
    // Recent Orders
    const recentOrdersHtml = AdminData.orders.slice(0, 5).map(order => {
        const initials = order.customer.split(' ').map(n => n[0]).join('');
        return `
            <div class="order-item">
                <div class="order-avatar">${initials}</div>
                <div class="order-info">
                    <div class="order-name">${order.customer}</div>
                    <div class="order-details">${order.items} itens</div>
                </div>
                <div class="order-total">R$ ${order.total.toFixed(2)}</div>
            </div>
        `;
    }).join('');
    
    document.getElementById('recentOrders').innerHTML = recentOrdersHtml;
    
    // Top Products
    const topProducts = [...AdminData.products].sort((a, b) => b.sold - a.sold).slice(0, 4);
    
    const topProductsHtml = topProducts.map((product, index) => `
        <div class="product-item">
            <div class="product-rank">${index + 1}</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-sold">${product.sold} vendidos</div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('topProducts').innerHTML = topProductsHtml;
}

// Render Products
function renderProducts() {
    const tbody = document.getElementById('productsTableBody');
    
    tbody.innerHTML = AdminData.products.map(product => `
        <tr>
            <td><input type="checkbox"></td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span>🥟</span>
                    <div>
                        <strong>${product.name}</strong>
                        <br><small style="color: #6c757d;">${product.description}</small>
                    </div>
                </div>
            </td>
            <td>${getCategoryName(product.category)}</td>
            <td>R$ ${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td><span class="status-badge ${product.status}">${product.status === 'active' ? 'Ativo' : 'Inativo'}</span></td>
            <td>
                <div class="action-btns">
                    <button class="action-btn edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'tradicionais': 'Tradicionais',
        'especiais': 'Especiais',
        'doces': 'Doces',
        'bebidas': 'Bebidas',
        'combos': 'Combos'
    };
    return names[category] || category;
}

// Filter Products
function filterProducts() {
    const search = document.getElementById('productSearch').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const status = document.getElementById('statusFilter').value;
    
    let filtered = AdminData.products;
    
    if (search) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(search) || 
            p.description.toLowerCase().includes(search)
        );
    }
    
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    
    if (status) {
        filtered = filtered.filter(p => p.status === status);
    }
    
    const tbody = document.getElementById('productsTableBody');
    
    tbody.innerHTML = filtered.map(product => `
        <tr>
            <td><input type="checkbox"></td>
            <td>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <span>🥟</span>
                    <div>
                        <strong>${product.name}</strong>
                        <br><small style="color: #6c757d;">${product.description}</small>
                    </div>
                </div>
            </td>
            <td>${getCategoryName(product.category)}</td>
            <td>R$ ${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td><span class="status-badge ${product.status}">${product.status === 'active' ? 'Ativo' : 'Inativo'}</span></td>
            <td>
                <div class="action-btns">
                    <button class="action-btn edit" onclick="editProduct(${product.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteProduct(${product.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Open Product Modal
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

// Close Modal
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Save Product
function saveProduct(e) {
    e.preventDefault();
    
    const product = {
        id: document.getElementById('productId').value || Date.now(),
        name: document.getElementById('productName').value,
        description: document.getElementById('productDescription').value,
        category: document.getElementById('productCategory').value,
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value),
        status: document.getElementById('productStatus').value,
        sold: 0
    };
    
    if (document.getElementById('productId').value) {
        AdminData.updateProduct(parseInt(product.id), product);
    } else {
        AdminData.addProduct(product);
    }
    
    closeModal('productModal');
    renderProducts();
    
    // Reset form
    document.getElementById('productForm').reset();
    document.getElementById('productId').value = '';
    
    alert('Produto salvo com sucesso!');
}

// Edit Product
function editProduct(id) {
    const product = AdminData.products.find(p => p.id === id);
    
    if (product) {
        document.getElementById('productModalTitle').textContent = 'Editar Produto';
        document.getElementById('productId').value = product.id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productDescription').value = product.description;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productStock').value = product.stock;
        document.getElementById('productStatus').value = product.status;
        
        openModal('productModal');
    }
}

// Delete Product
function deleteProduct(id) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
        AdminData.deleteProduct(id);
        renderProducts();
        alert('Produto excluído!');
    }
}

// Render Categories
function renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    
    grid.innerHTML = AdminData.categories.map(category => `
        <div class="category-card">
            <div class="category-icon" style="background: ${category.color}">
                <i class="${category.icon}"></i>
            </div>
            <div class="category-name">${category.name}</div>
            <div class="category-count">${category.count} produtos</div>
            <div class="category-actions">
                <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                <button class="action-btn delete" onclick="deleteCategory(${category.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Save Category
function saveCategory(e) {
    e.preventDefault();
    
    const category = {
        name: document.getElementById('categoryName').value,
        icon: document.getElementById('categoryIcon').value,
        color: document.getElementById('categoryColor').value,
        count: 0
    };
    
    AdminData.addCategory(category);
    closeModal('categoryModal');
    renderCategories();
    
    document.getElementById('categoryForm').reset();
    alert('Categoria salva!');
}

// Delete Category
function deleteCategory(id) {
    if (confirm('Tem certeza que deseja excluir esta categoria?')) {
        AdminData.deleteCategory(id);
        renderCategories();
        alert('Categoria excluída!');
    }
}

// Render Orders
function renderOrders() {
    const tbody = document.getElementById('ordersTableBody');
    
    tbody.innerHTML = AdminData.orders.map(order => `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.items} itens</td>
            <td>R$ ${order.total.toFixed(2)}</td>
            <td><span class="status-badge ${order.status}">${getStatusName(order.status)}</span></td>
            <td>${order.date}</td>
            <td>
                <div class="action-btns">
                    <button class="action-btn edit"><i class="fas fa-eye"></i></button>
                    <button class="action-btn"><i class="fas fa-check"></i></button>
                </div>
            </td>
        </tr>
    `).join('');
}

// Get Status Name
function getStatusName(status) {
    const names = {
        'pending': 'Pendente',
        'preparing': 'Em preparo',
        'delivering': 'Em entrega',
        'delivered': 'Entregue',
        'canceled': 'Cancelado'
    };
    return names[status] || status;
}

// Render Stock
function renderStock() {
    const tbody = document.getElementById('stockTableBody');
    
    tbody.innerHTML = AdminData.products.map(product => {
        const isLow = product.stock < 50;
        const isCritical = product.stock < 20;
        
        return `
            <tr>
                <td>
                    <div style="display: flex; align-items: center; gap: 10px;">
                        <span>🥟</span>
                        <strong>${product.name}</strong>
                    </div>
                </td>
                <td>${getCategoryName(product.category)}</td>
                <td>
                    <span style="color: ${isCritical ? '#dc3545' : isLow ? '#ffc107' : '#28a745'}">
                        ${product.stock}
                    </span>
                </td>
                <td>20</td>
                <td>
                    <span class="status-badge ${isCritical ? 'inactive' : isLow ? 'pending' : 'active'}">
                        ${isCritical ? 'Crítico' : isLow ? 'Baixo' : 'OK'}
                    </span>
                </td>
                <td>
                    <button class="btn-primary" style="padding: 8px 15px;">
                        <i class="fas fa-plus"></i> Repor
                    </button>
                </td>
            </tr>
        `;
    }).join('');
}

// Close modal when clicking outside
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
    }
};

console.log('🥟 Admin Dashboard carregado com sucesso!');

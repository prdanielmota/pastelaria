// Admin Data Store
const AdminData = {
    // Current admin user
    currentAdmin: null,
    
    // Products
    products: [
        { id: 1, name: 'Pastel de Carne', category: 'tradicionais', price: 12.00, description: 'Carne moída temperada', stock: 150, status: 'active', sold: 523 },
        { id: 2, name: 'Pastel de Queijo', category: 'tradicionais', price: 10.00, description: 'Queijo mussarela', stock: 200, status: 'active', sold: 487 },
        { id: 3, name: 'Pastel de Frango', category: 'tradicionais', price: 11.00, description: 'Frango desfiado', stock: 180, status: 'active', sold: 342 },
        { id: 4, name: 'Pastel de Calabresa', category: 'tradicionais', price: 12.00, description: 'Calabresa acebolada', stock: 120, status: 'active', sold: 289 },
        { id: 5, name: 'Pastel de Pizza', category: 'tradicionais', price: 14.00, description: 'Mussarela e pepperoni', stock: 100, status: 'active', sold: 256 },
        { id: 6, name: 'Pastel de Camarão', category: 'especiais', price: 22.00, description: 'Camarão refogado', stock: 50, status: 'active', sold: 178 },
        { id: 7, name: 'Pastel de Cupim', category: 'especiais', price: 18.00, description: 'Cupim desfiado', stock: 60, status: 'active', sold: 145 },
        { id: 8, name: 'Pastel de Linguiça', category: 'especiais', price: 15.00, description: 'Linguiça toscana', stock: 80, status: 'active', sold: 167 },
        { id: 9, name: 'Pastel de Chocolate', category: 'doces', price: 10.00, description: 'Chocolate ao leite', stock: 200, status: 'active', sold: 412 },
        { id: 10, name: 'Pastel de Doce de Leite', category: 'doces', price: 11.00, description: 'Doce de leite caseiro', stock: 180, status: 'active', sold: 378 },
        { id: 11, name: 'Refrigerante Lata', category: 'bebidas', price: 6.00, description: 'Coca, Guaraná', stock: 500, status: 'active', sold: 1234 },
        { id: 12, name: 'Combo Família', category: 'combos', price: 69.90, description: '6 pasteis + 2 refrigerantes', stock: 30, status: 'active', sold: 89 },
    ],
    
    // Categories
    categories: [
        { id: 1, name: 'Tradicionais', icon: 'fas fa-star', color: '#e85d04', count: 5 },
        { id: 2, name: 'Especiais', icon: 'fas fa-crown', color: '#9b59b6', count: 4 },
        { id: 3, name: 'Doces', icon: 'fas fa-heart', color: '#e91e63', count: 3 },
        { id: 4, name: 'Bebidas', icon: 'fas fa-glass-cheers', color: '#3498db', count: 2 },
        { id: 5, name: 'Combos', icon: 'fas fa-box', color: '#27ae60', count: 2 },
    ],
    
    // Orders
    orders: [
        { id: '#PED-001', customer: 'Maria Rodrigues', items: 3, total: 45.00, status: 'delivered', date: '2026-02-05 19:30' },
        { id: '#PED-002', customer: 'João Pedro', items: 2, total: 32.00, status: 'preparing', date: '2026-02-05 19:25' },
        { id: '#PED-003', customer: 'Ana Silva', items: 5, total: 78.90, status: 'pending', date: '2026-02-05 19:20' },
        { id: '#PED-004', customer: 'Carlos Souza', items: 1, total: 22.00, status: 'delivered', date: '2026-02-05 19:15' },
        { id: '#PED-005', customer: 'Patricia Lima', items: 4, total: 55.50, status: 'delivering', date: '2026-02-05 19:10' },
        { id: '#PED-006', customer: 'Roberto Carlos', items: 2, total: 28.00, status: 'pending', date: '2026-02-05 19:05' },
    ],
    
    // Sales data for charts
    salesData: {
        labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
        values: [1200, 1450, 1100, 1680, 1890, 2100, 1850]
    },

    // Initialize
    init() {
        this.loadFromStorage();
    },

    // Save to localStorage
    saveToStorage() {
        localStorage.setItem('pastelariaAdminData', JSON.stringify({
            products: this.products,
            categories: this.categories,
            orders: this.orders
        }));
    },

    // Load from localStorage
    loadFromStorage() {
        const saved = localStorage.getItem('pastelariaAdminData');
        if (saved) {
            const data = JSON.parse(saved);
            this.products = data.products || this.products;
            this.categories = data.categories || this.categories;
            this.orders = data.orders || this.orders;
        }
    },

    // Product CRUD
    addProduct(product) {
        product.id = Date.now();
        this.products.push(product);
        this.saveToStorage();
        return product;
    },

    updateProduct(id, updates) {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products[index] = { ...this.products[index], ...updates };
            this.saveToStorage();
            return true;
        }
        return false;
    },

    deleteProduct(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.saveToStorage();
    },

    // Category CRUD
    addCategory(category) {
        category.id = Date.now();
        this.categories.push(category);
        this.saveToStorage();
        return category;
    },

    deleteCategory(id) {
        this.categories = this.categories.filter(c => c.id !== id);
        this.saveToStorage();
    },

    // Get dashboard stats
    getStats() {
        const today = new Date().toLocaleDateString('pt-BR');
        const totalSales = this.orders.reduce((sum, order) => sum + order.total, 0);
        const totalOrders = this.orders.length;
        
        return {
            sales: totalSales,
            orders: totalOrders,
            newCustomers: 12,
            rating: 4.9
        };
    }
};

// Initialize data
AdminData.init();

// Admin Auth
const AdminAuth = {
    // Default admin credentials
    admin: {
        email: 'admin@pastelaria.com',
        password: 'pastelaria123'
    },

    // Check if logged in
    isLoggedIn() {
        return localStorage.getItem('pastelariaAdminLogged') === 'true';
    },

    // Login
    login(email, password) {
        if (email === this.admin.email && password === this.admin.password) {
            localStorage.setItem('pastelariaAdminLogged', 'true');
            localStorage.setItem('pastelariaAdminEmail', email);
            return true;
        }
        return false;
    },

    // Logout
    logout() {
        localStorage.removeItem('pastelariaAdminLogged');
        localStorage.removeItem('pastelariaAdminEmail');
        window.location.href = 'index.html';
    },

    // Redirect if not logged in
    requireAuth() {
        if (!this.isLoggedIn()) {
            window.location.href = 'index.html';
        }
    }
};

// Handle Login Form
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorEl = document.getElementById('errorMessage');
    
    if (AdminAuth.login(email, password)) {
        window.location.href = 'dashboard.html';
    } else {
        errorEl.textContent = 'E-mail ou senha incorretos!';
        errorEl.classList.add('show');
    }
}

// Logout
function logout() {
    AdminAuth.logout();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    // Check if on login page
    if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
        // Already logged in?
        if (AdminAuth.isLoggedIn()) {
            window.location.href = 'dashboard.html';
        }
    } else {
        // Require auth for dashboard
        AdminAuth.requireAuth();
    }
});

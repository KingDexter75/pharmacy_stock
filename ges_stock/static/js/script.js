// PharmStock - Main JavaScript File
// Change theme function
function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pharmstock-theme', theme);
    if (window.PharmStock && window.PharmStock.showAlert) {
        window.PharmStock.showAlert(`Thème changé vers ${theme}`, 'success');
    }
}

// Initialize page
document.addEventListener('DOMContentLoaded', function () {
    // Load saved theme
    const savedTheme = localStorage.getItem('pharmstock-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
});

// Open add category modal
function openAddCategoryModal() {
    document.getElementById('modal-title').innerHTML = '<i class="fas fa-plus text-primary"></i> New category';
    document.getElementById('category-form').reset();
    document.getElementById('category-id').value = '';
    document.getElementById('category-modal').showModal();
}

// Utility functions
function showAlert(message, type = 'info') {
    const alertContainer = document.getElementById('alert-container');
    if (!alertContainer) return;

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-custom fade-in`;
    alertDiv.innerHTML = `
        <div>
            <span>${message}</span>
        </div>
        <div class="flex-none">
            <button class="btn btn-sm btn-ghost" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;

    alertContainer.appendChild(alertDiv);

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertDiv.parentElement) {
            alertDiv.remove();
        }
    }, 5000);
}

function showLoading(show = true) {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        loadingElement.style.display = show ? 'flex' : 'none';
    }
}

// Dashboard functions
function getDashboardStats() {
    const products = getProducts();
    const sales = getSales();
    const stockMovements = getStockMovements();

    const totalProducts = products.length;
    const lowStockProducts = products.filter(p => p.quantity < 10).length;
    const totalSales = sales.reduce((sum, sale) => {
        const product = products.find(p => p.id === sale.product_id);
        return sum + (product ? product.price * sale.quantity_sold : 0);
    }, 0);
    const todaySales = sales.filter(sale => {
        const today = new Date().toDateString();
        return new Date(sale.sale_date).toDateString() === today;
    }).length;

    return {
        totalProducts,
        lowStockProducts,
        totalSales,
        todaySales
    };
}

// Initialize app
function initApp() {
    // Load demo data if localStorage is empty
    if (!loadFromLocalStorage("users") || loadFromLocalStorage("users").length === 0) {
        saveToLocalStorage("users", demoUsers);
    }
    if (!loadFromLocalStorage("products") || loadFromLocalStorage("products").length === 0) {
        saveToLocalStorage("products", demoProducts);
    }
    if (!loadFromLocalStorage("sales") || loadFromLocalStorage("sales").length === 0) {
        saveToLocalStorage("sales", demoSales);
    }

    // Initialize demo categories
    initDemoCategories();

    // Add fade-in animation to page elements
    document.querySelectorAll(".card, .stat, .table").forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
        el.classList.add("fade-in");
    });

    // Initialize tooltips
    document.querySelectorAll("[data-tip]").forEach(el => {
        el.addEventListener("mouseenter", function () {
            this.classList.add("tooltip-open");
        });
        el.addEventListener("mouseleave", function () {
            this.classList.remove("tooltip-open");
        });
    });
}

// Theme management functions
function changeTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pharmstock-theme', theme);
    showAlert(`Thème changé vers ${theme}`, 'success');
}

function loadTheme() {
    const savedTheme = localStorage.getItem('pharmstock-theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    return savedTheme;
}

function getAvailableThemes() {
    return [
        {name: 'light', label: 'Clair', icon: 'fas fa-sun'},
        {name: 'dark', label: 'Sombre', icon: 'fas fa-moon'},
        {name: 'cupcake', label: 'Cupcake', icon: 'fas fa-heart'},
        {name: 'bumblebee', label: 'Bumblebee', icon: 'fas fa-star'},
        {name: 'emerald', label: 'Emerald', icon: 'fas fa-leaf'},
        {name: 'corporate', label: 'Corporate', icon: 'fas fa-building'},
        {name: 'synthwave', label: 'Synthwave', icon: 'fas fa-music'},
        {name: 'retro', label: 'Retro', icon: 'fas fa-tv'},
        {name: 'cyberpunk', label: 'Cyberpunk', icon: 'fas fa-robot'},
        {name: 'valentine', label: 'Valentine', icon: 'fas fa-heart'},
        {name: 'halloween', label: 'Halloween', icon: 'fas fa-ghost'},
        {name: 'garden', label: 'Garden', icon: 'fas fa-seedling'},
        {name: 'forest', label: 'Forest', icon: 'fas fa-tree'},
        {name: 'aqua', label: 'Aqua', icon: 'fas fa-water'},
        {name: 'lofi', label: 'Lofi', icon: 'fas fa-headphones'},
        {name: 'pastel', label: 'Pastel', icon: 'fas fa-rainbow'},
        {name: 'fantasy', label: 'Fantasy', icon: 'fas fa-magic'},
        {name: 'wireframe', label: 'Wireframe', icon: 'fas fa-border-all'},
        {name: 'black', label: 'Black', icon: 'fas fa-circle'},
        {name: 'luxury', label: 'Luxury', icon: 'fas fa-gem'},
        {name: 'dracula', label: 'Dracula', icon: 'fas fa-bat'},
        {name: 'cmyk', label: 'CMYK', icon: 'fas fa-print'},
        {name: 'autumn', label: 'Autumn', icon: 'fas fa-maple-leaf'},
        {name: 'business', label: 'Business', icon: 'fas fa-briefcase'},
        {name: 'acid', label: 'Acid', icon: 'fas fa-flask'},
        {name: 'lemonade', label: 'Lemonade', icon: 'fas fa-lemon'},
        {name: 'night', label: 'Night', icon: 'fas fa-moon'},
        {name: 'coffee', label: 'Coffee', icon: 'fas fa-coffee'},
        {name: 'winter', label: 'Winter', icon: 'fas fa-snowflake'}
    ];
}

// Event listeners
document.addEventListener('DOMContentLoaded', function () {
    initApp();

    // Load saved theme
    loadTheme();
});

// Initialize demo categories if none exist
function initDemoCategories() {
    const categories = getCategories();
    if (categories.length === 0) {
        const demoCategories = [
            {
                id: 1,
                name: 'Analgésique',
                description: 'Médicaments contre la douleur et la fièvre',
                color: '#3b82f6',
                icon: 'fas fa-pills',
                created_date: new Date().toISOString()
            },
            {
                id: 2,
                name: 'Toux et rhume',
                description: 'Produits pour traiter la toux et les symptômes du rhume',
                color: '#10b981',
                icon: 'fas fa-leaf',
                created_date: new Date().toISOString()
            },
            {
                id: 3,
                name: 'Premiers secours',
                description: 'Matériel de premiers secours et soins des plaies',
                color: '#ef4444',
                icon: 'fas fa-band-aid',
                created_date: new Date().toISOString()
            },
            {
                id: 4,
                name: 'Dermatologie',
                description: 'Soins de la peau et protection solaire',
                color: '#f59e0b',
                icon: 'fas fa-sun',
                created_date: new Date().toISOString()
            },
            {
                id: 5,
                name: 'Compléments alimentaires',
                description: 'Vitamines et suppléments nutritionnels',
                color: '#8b5cf6',
                icon: 'fas fa-dumbbell',
                created_date: new Date().toISOString()
            },
            {
                id: 6,
                name: 'Hygiène',
                description: 'Produits d\'hygiène et de désinfection',
                color: '#06b6d4',
                icon: 'fas fa-spa',
                created_date: new Date().toISOString()
            },
            {
                id: 7,
                name: 'Matériel médical',
                description: 'Instruments et équipements médicaux',
                color: '#64748b',
                icon: 'fas fa-thermometer',
                created_date: new Date().toISOString()
            },
            {
                id: 8,
                name: 'Orthopédie',
                description: 'Matériel orthopédique et de rééducation',
                color: '#dc2626',
                icon: 'fas fa-shield-alt',
                created_date: new Date().toISOString()
            }
        ];

        saveToLocalStorage('categories', demoCategories);
    }
}

// Export functions for use in other files
window.PharmStock = {
    showAlert,
    showLoading,
    getDashboardStats,
    changeTheme,
    loadTheme,
    getAvailableThemes
};


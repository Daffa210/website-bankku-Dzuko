// Check if user is logged in
window.addEventListener('load', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const userName = localStorage.getItem('userName');
    
    if (!isLoggedIn) {
        window.location.href = 'login.html';
        return;
    }
    
    // Set user name
    if (userName) {
        const userNameElement = document.getElementById('userName');
        if (userNameElement) {
            userNameElement.textContent = userName;
        }
    }
});

// Logout functionality
document.getElementById('logoutBtn').addEventListener('click', (e) => {
    e.preventDefault();
    
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userName');
        window.location.href = 'login.html';
    }
});

// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const sidebar = document.querySelector('.sidebar');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
}

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});

// Sidebar navigation active state
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function(e) {
        // Don't prevent default for logout button
        if (this.id !== 'logoutBtn') {
            e.preventDefault();
            
            document.querySelectorAll('.nav-item').forEach(nav => {
                nav.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Quick action buttons
document.querySelectorAll('.action-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const action = this.querySelector('span').textContent;
        alert(`Fitur ${action} akan segera tersedia!`);
    });
});

// Chart bar hover effect
document.querySelectorAll('.chart-bar').forEach(bar => {
    bar.addEventListener('mouseenter', function() {
        const category = this.getAttribute('data-category');
        const tooltip = document.createElement('div');
        tooltip.className = 'chart-tooltip';
        tooltip.textContent = category;
        tooltip.style.cssText = `
            position: absolute;
            background: var(--dark-color);
            color: white;
            padding: 0.5rem 1rem;
            border-radius: 5px;
            font-size: 0.9rem;
            pointer-events: none;
            z-index: 1000;
        `;
        this.parentElement.style.position = 'relative';
        this.parentElement.appendChild(tooltip);
    });
    
    bar.addEventListener('mouseleave', function() {
        const tooltip = this.parentElement.querySelector('.chart-tooltip');
        if (tooltip) {
            tooltip.remove();
        }
    });
});

// Animate numbers on load
const animateValue = (element, start, end, duration, prefix = 'Rp ', suffix = '') => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = prefix + value.toLocaleString('id-ID') + suffix;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

// Animate account balances
setTimeout(() => {
    const balances = document.querySelectorAll('.card-balance');
    balances.forEach((balance, index) => {
        const text = balance.textContent;
        const value = parseInt(text.replace(/\D/g, ''));
        if (value) {
            balance.textContent = 'Rp 0';
            setTimeout(() => {
                animateValue(balance, 0, value, 1500);
            }, index * 200);
        }
    });
}, 500);

// Progress bar animation
const animateProgress = () => {
    const progressBars = document.querySelectorAll('.progress-fill');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.transition = 'width 1s ease-out';
            bar.style.width = width;
        }, 100);
    });
};

// Trigger progress animation on load
setTimeout(animateProgress, 1000);

// Add card button
document.querySelector('.add-card-btn').addEventListener('click', () => {
    alert('Fitur tambah kartu akan segera tersedia!');
});

// Search functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const transactions = document.querySelectorAll('.transaction-item');
        
        transactions.forEach(transaction => {
            const text = transaction.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                transaction.style.display = 'flex';
            } else {
                transaction.style.display = 'none';
            }
        });
    });
}

// Notification button
document.querySelector('.notification-btn').addEventListener('click', () => {
    alert('Anda memiliki 3 notifikasi baru:\n\n1. Transfer berhasil\n2. Tagihan kartu kredit\n3. Promo spesial untuk Anda!');
});

// Month selector
const monthSelect = document.querySelector('.month-select');
if (monthSelect) {
    monthSelect.addEventListener('change', function() {
        alert(`Memuat data untuk ${this.value}...`);
    });
}

// Real-time clock
function updateClock() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    const timeString = now.toLocaleDateString('id-ID', options);
    
    // Add clock to topbar if not exists
    const topbarLeft = document.querySelector('.topbar-left');
    let clockElement = document.getElementById('clock');
    
    if (!clockElement && topbarLeft) {
        clockElement = document.createElement('div');
        clockElement.id = 'clock';
        clockElement.style.cssText = `
            font-size: 0.9rem;
            color: #666;
            margin-left: 2rem;
        `;
        topbarLeft.appendChild(clockElement);
    }
    
    if (clockElement) {
        clockElement.textContent = timeString;
    }
}

// Update clock every minute
updateClock();
setInterval(updateClock, 60000);

// Add smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Transaction hover effect
document.querySelectorAll('.transaction-item').forEach(item => {
    item.addEventListener('click', function() {
        const details = this.querySelector('.transaction-details h4').textContent;
        const amount = this.querySelector('.transaction-amount').textContent;
        const date = this.querySelector('.transaction-date').textContent;
        
        alert(`Detail Transaksi:\n\n${details}\n${amount}\n${date}\n\nStatus: Berhasil`);
    });
});

// Auto-save preferences
const savePreference = (key, value) => {
    localStorage.setItem(`pref_${key}`, value);
};

const loadPreference = (key, defaultValue) => {
    return localStorage.getItem(`pref_${key}`) || defaultValue;
};

// Welcome message
if (!sessionStorage.getItem('welcomed')) {
    setTimeout(() => {
        const userName = localStorage.getItem('userName') || 'Pengguna';
        console.log(`Selamat datang, ${userName}! 👋`);
        sessionStorage.setItem('welcomed', 'true');
    }, 1000);
}

console.log('Dashboard loaded successfully! 🎉');

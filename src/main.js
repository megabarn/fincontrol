// ======================================
// FinControl — Main Entry Point
// SPA Router + App Shell Logic
// ======================================
import './style.css';

// Page modules
import { renderDashboard, initDashboard } from './pages/dashboard.js';
import { renderExpenses, initExpenses } from './pages/expenses.js';
import { renderReconciliation, initReconciliation } from './pages/reconciliation.js';
import { renderCheques, initCheques } from './pages/cheques.js';
import { renderPayroll, initPayroll } from './pages/payroll.js';
import { renderMonthEnd, initMonthEnd } from './pages/monthend.js';
import { renderAuditLog, initAuditLog } from './pages/auditlog.js';
import { renderInvoices, initInvoices } from './pages/invoices.js';

// --- Page Registry ---
const PAGES = {
    dashboard: { title: 'Dashboard', render: renderDashboard, init: initDashboard },
    expenses: { title: 'Expense Processing', render: renderExpenses, init: initExpenses },
    reconciliation: { title: 'Reconciliation', render: renderReconciliation, init: initReconciliation },
    cheques: { title: 'Cheque Register', render: renderCheques, init: initCheques },
    payroll: { title: 'Payroll Entries', render: renderPayroll, init: initPayroll },
    monthend: { title: 'Month-End', render: renderMonthEnd, init: initMonthEnd },
    auditlog: { title: 'Audit Log', render: renderAuditLog, init: initAuditLog },
    invoices: { title: 'Invoice Tracker', render: renderInvoices, init: initInvoices },
};

// --- DOM Elements ---
const loginScreen = document.getElementById('login-screen');
const appShell = document.getElementById('app-shell');
const pageContent = document.getElementById('page-content');
const pageTitle = document.getElementById('page-title');
const sidebar = document.getElementById('sidebar');
const topBarDate = document.getElementById('top-bar-date');

// --- Login ---
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('login-btn');
    btn.innerHTML = '<span class="spinner"></span> Signing in...';
    btn.disabled = true;
    setTimeout(() => {
        loginScreen.classList.add('fade-out');
        setTimeout(() => {
            loginScreen.classList.add('hidden');
            appShell.classList.remove('hidden');
            navigateTo(getHash());
        }, 500);
    }, 800);
});

// --- Logout ---
document.getElementById('logout-btn').addEventListener('click', () => {
    appShell.classList.add('hidden');
    loginScreen.classList.remove('hidden', 'fade-out');
    const btn = document.getElementById('login-btn');
    btn.innerHTML = '<span>Sign In</span><i class="fas fa-arrow-right"></i>';
    btn.disabled = false;
});

// --- Sidebar Toggle ---
document.getElementById('sidebar-toggle')?.addEventListener('click', () => {
    sidebar.classList.toggle('collapsed');
});
document.getElementById('mobile-menu-btn')?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
});

// --- Router ---
function getHash() {
    return window.location.hash.replace('#', '') || 'dashboard';
}

function navigateTo(page) {
    if (!PAGES[page]) page = 'dashboard';
    const { title, render, init } = PAGES[page];

    // Update title
    pageTitle.textContent = title;

    // Update sidebar active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.toggle('active', item.dataset.page === page);
    });

    // Animate page transition
    pageContent.style.animation = 'none';
    pageContent.offsetHeight; // Force reflow
    pageContent.style.animation = 'pageIn .35s ease both';

    // Render page
    pageContent.innerHTML = render();

    // Initialize page interactions
    if (init) setTimeout(() => init(), 50);

    // Close mobile sidebar
    sidebar.classList.remove('open');

    // Update URL
    window.location.hash = page;
}

// --- Hash Change Listener ---
window.addEventListener('hashchange', () => navigateTo(getHash()));

// --- Click handler for nav items ---
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateTo(item.dataset.page);
    });
});

// --- Set date in topbar ---
function updateTopBarDate() {
    const now = new Date();
    topBarDate.textContent = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}
updateTopBarDate();

// --- Notification bell (demo) ---
document.getElementById('notification-btn')?.addEventListener('click', () => {
    import('./utils.js').then(({ showToast }) => {
        showToast('3 new invoices detected from email inbox', 'info');
    });
});

// --- Close modal on Escape ---
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.getElementById('modal-overlay')?.classList.add('hidden');
    }
});

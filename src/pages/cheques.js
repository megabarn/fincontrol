// ======================================
// FinControl — Cheque Register Page
// ======================================
import { MOCK_CHEQUES } from '../data/mockData.js';
import { formatCurrency, formatDate, statusBadge, renderTable, showToast, addAuditEntry } from '../utils.js';

export function renderCheques() {
    const cleared = MOCK_CHEQUES.filter(c => c.status === 'Cleared').length;
    const pending = MOCK_CHEQUES.filter(c => c.status === 'Pending').length;
    const overdue = MOCK_CHEQUES.filter(c => c.status === 'Overdue').length;
    const totalOutstanding = MOCK_CHEQUES.filter(c => c.status !== 'Cleared').reduce((s, c) => s + c.amount, 0);

    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Cheque Register</h3>
        <p class="section-desc">Track issued cheques — pulled from Sercle and synced to Excel Online</p>
      </div>
      <div style="display:flex;gap:var(--sp-3);">
        <button class="btn btn-primary" id="cheque-sync-btn"><i class="fas fa-rotate"></i> Sync from Sercle</button>
        <span class="badge badge-success" style="padding:8px 12px;"><i class="fas fa-link"></i> Excel Online Connected</span>
      </div>
    </div>

    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon green"><i class="fas fa-circle-check"></i></div>
        <div><div class="stat-value">${cleared}</div><div class="stat-label">Cleared</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amber"><i class="fas fa-clock"></i></div>
        <div><div class="stat-value">${pending}</div><div class="stat-label">Pending</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon red"><i class="fas fa-exclamation-triangle"></i></div>
        <div><div class="stat-value">${overdue}</div><div class="stat-label">Overdue</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue"><i class="fas fa-sterling-sign"></i></div>
        <div><div class="stat-value">${formatCurrency(totalOutstanding)}</div><div class="stat-label">Outstanding Total</div></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Cheque Details</h3>
        <div style="display:flex;gap:var(--sp-3);">
          <button class="btn btn-ghost btn-sm" id="cheque-export-btn"><i class="fas fa-file-csv"></i> Export CSV</button>
        </div>
      </div>
      ${renderTable([
        { key: 'number', label: 'Cheque No.' },
        { key: 'payee', label: 'Payee' },
        { key: 'amount', label: 'Amount', render: r => `<span style="font-weight:600;">${formatCurrency(r.amount)}</span>` },
        { key: 'issuedDate', label: 'Issued', render: r => formatDate(r.issuedDate) },
        { key: 'clearedDate', label: 'Cleared', render: r => r.clearedDate ? formatDate(r.clearedDate) : '<span style="color:var(--text-dim);">—</span>' },
        { key: 'status', label: 'Status', render: r => statusBadge(r.status) },
    ], MOCK_CHEQUES)}
    </div>
  `;
}

export function initCheques() {
    document.getElementById('cheque-sync-btn')?.addEventListener('click', async () => {
        const btn = document.getElementById('cheque-sync-btn');
        btn.innerHTML = '<span class="spinner"></span> Syncing...'; btn.disabled = true;
        await new Promise(r => setTimeout(r, 1500));
        btn.innerHTML = '<i class="fas fa-circle-check"></i> Synced'; btn.disabled = false;
        addAuditEntry({ action: 'Cheque Sync', nominal: '2100', description: 'Cheque register synced from Sercle', amount: 0 });
        showToast('Cheque register synced from Sercle and updated in Excel Online', 'success');
    });

    document.getElementById('cheque-export-btn')?.addEventListener('click', () => {
        showToast('Cheque register exported as CSV', 'success');
    });
}

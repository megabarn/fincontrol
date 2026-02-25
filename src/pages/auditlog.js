// ======================================
// FinControl — Audit Log Page
// ======================================
import { MOCK_AUDIT_LOG } from '../data/mockData.js';
import { statusBadge, formatCurrency, renderTable, downloadCSV, downloadPDF, showToast, getCustomAuditEntries } from '../utils.js';

export function renderAuditLog() {
    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Audit Log</h3>
        <p class="section-desc">Complete traceability — every action recorded with operator, timestamp, and details</p>
      </div>
      <div style="display:flex;gap:var(--sp-3);">
        <button class="btn btn-secondary" id="audit-csv-btn"><i class="fas fa-file-csv"></i> Export CSV</button>
        <button class="btn btn-secondary" id="audit-pdf-btn"><i class="fas fa-file-pdf"></i> Export PDF</button>
      </div>
    </div>

    <div class="card">
      <div class="filter-bar">
        <div class="filter-group">
          <label>Date From</label>
          <input type="date" id="audit-date-from" value="2026-02-20" />
        </div>
        <div class="filter-group">
          <label>Date To</label>
          <input type="date" id="audit-date-to" value="2026-02-25" />
        </div>
        <div class="filter-group">
          <label>User / Operator</label>
          <select id="audit-user-filter">
            <option value="">All Users</option>
            <option value="James Bradford">James Bradford</option>
            <option value="Sarah Mitchell">Sarah Mitchell</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Action Type</label>
          <select id="audit-action-filter">
            <option value="">All Actions</option>
            <option value="Expense Posted">Expense Posted</option>
            <option value="Reconciliation">Reconciliation</option>
            <option value="Invoice Uploaded">Invoice Uploaded</option>
            <option value="Cheque Cleared">Cheque Cleared</option>
            <option value="Payroll Posted">Payroll Posted</option>
            <option value="Report Generated">Report Generated</option>
            <option value="Month-End">Month-End</option>
            <option value="Accrual Posted">Accrual Posted</option>
            <option value="CSV Upload">CSV Upload</option>
          </select>
        </div>
        <div class="filter-group">
          <label>Nominal Code</label>
          <input type="text" id="audit-nominal-filter" placeholder="e.g. 6000" style="min-width:100px;" />
        </div>
        <button class="btn btn-primary" id="audit-apply-btn" style="align-self:flex-end;">
          <i class="fas fa-filter"></i> Apply
        </button>
      </div>

      <div style="margin-bottom:var(--sp-3);font-size:var(--text-sm);color:var(--text-muted);" id="audit-count"></div>

      <div id="audit-table-wrapper"></div>
    </div>
  `;
}

function getAllEntries() {
    return [...getCustomAuditEntries(), ...MOCK_AUDIT_LOG];
}

function getFilteredEntries() {
    const user = document.getElementById('audit-user-filter')?.value || '';
    const action = document.getElementById('audit-action-filter')?.value || '';
    const nominal = document.getElementById('audit-nominal-filter')?.value || '';
    let entries = getAllEntries();
    if (user) entries = entries.filter(e => e.user === user);
    if (action) entries = entries.filter(e => e.action === action);
    if (nominal) entries = entries.filter(e => e.nominal && e.nominal.includes(nominal));
    return entries;
}

function renderAuditTable() {
    const entries = getFilteredEntries();
    document.getElementById('audit-count').textContent = `Showing ${entries.length} entries`;
    document.getElementById('audit-table-wrapper').innerHTML = renderTable([
        { key: 'timestamp', label: 'Timestamp', render: r => `<span style="font-size:var(--text-xs);white-space:nowrap;">${r.timestamp}</span>` },
        { key: 'user', label: 'Operator', render: r => `<span style="font-weight:600;">${r.user}</span>` },
        {
            key: 'action', label: 'Action', render: r => {
                const colors = {
                    'Expense Posted': 'badge-success', 'Reconciliation': 'badge-info', 'Invoice Uploaded': 'badge-warning',
                    'Cheque Cleared': 'badge-success', 'Payroll Posted': 'badge-info', 'Report Generated': 'badge-neutral',
                    'Month-End': 'badge-info', 'Accrual Posted': 'badge-info', 'CSV Upload': 'badge-neutral',
                    'Expense Rejected': 'badge-danger', 'Cheque Sync': 'badge-neutral', 'Misc Entry': 'badge-warning',
                };
                return `<span class="badge ${colors[r.action] || 'badge-neutral'}">${r.action}</span>`;
            }
        },
        { key: 'nominal', label: 'Nominal', render: r => r.nominal && r.nominal !== '-' ? `<span class="badge badge-neutral">${r.nominal}</span>` : '<span style="color:var(--text-dim);">—</span>' },
        { key: 'description', label: 'Description', render: r => `<span style="max-width:300px;display:inline-block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${r.description}</span>` },
        { key: 'amount', label: 'Amount', render: r => r.amount ? `<span style="font-weight:600;">${formatCurrency(r.amount)}</span>` : '<span style="color:var(--text-dim);">—</span>' },
        { key: 'status', label: 'Status', render: r => statusBadge(r.status) },
    ], entries, { emptyMessage: 'No audit entries match your filters' });
}

export function initAuditLog() {
    renderAuditTable();

    document.getElementById('audit-apply-btn')?.addEventListener('click', renderAuditTable);

    document.getElementById('audit-csv-btn')?.addEventListener('click', () => {
        const entries = getFilteredEntries();
        downloadCSV('fincontrol_audit_log.csv',
            ['Timestamp', 'Operator', 'Action', 'Nominal', 'Description', 'Amount', 'Status'],
            entries.map(e => [e.timestamp, e.user, e.action, e.nominal, `"${e.description}"`, e.amount || '', e.status])
        );
        showToast('Audit log exported as CSV', 'success');
    });

    document.getElementById('audit-pdf-btn')?.addEventListener('click', () => {
        const entries = getFilteredEntries();
        const content = entries.map(e =>
            `${e.timestamp} | ${e.user} | ${e.action} | ${e.nominal} | ${e.description} | £${e.amount || 0} | ${e.status}`
        ).join('\n');
        downloadPDF('fincontrol_audit_log.pdf', 'FinControl Audit Log', content);
        showToast('Audit log exported as PDF', 'success');
    });
}

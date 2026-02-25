// ======================================
// FinControl — Invoice Tracker Page
// ======================================
import { MOCK_INVOICES } from '../data/mockData.js';
import { statusBadge, formatCurrency, showToast, addAuditEntry } from '../utils.js';

export function renderInvoices() {
    const pending = MOCK_INVOICES.filter(i => i.status === 'Pending Review');
    const reviewed = MOCK_INVOICES.filter(i => i.status === 'Reviewed');

    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Invoice Tracker</h3>
        <p class="section-desc">AI-detected invoices from email — automatically classified and saved to SharePoint</p>
      </div>
      <div style="display:flex;gap:var(--sp-3);align-items:center;">
        <span class="badge badge-success" style="padding:8px 14px;"><i class="fas fa-envelope"></i> Email Scanner Active</span>
      </div>
    </div>

    ${pending.length ? `
    <div class="card" style="border-color:rgba(245,158,11,.3);margin-bottom:var(--sp-6);">
      <div class="card-header">
        <h3 class="card-title" style="color:var(--warning);"><i class="fas fa-bell"></i> New Invoices (${pending.length})</h3>
      </div>
      <div style="display:flex;flex-direction:column;gap:var(--sp-3);">
        ${pending.map(inv => `
          <div class="invoice-alert" style="display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-4);background:var(--warning-light);border-radius:var(--radius);border:1px solid rgba(245,158,11,.2);">
            <div class="stat-icon amber" style="width:44px;height:44px;flex-shrink:0;">
              <i class="fas fa-file-invoice"></i>
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;font-size:var(--text-sm);">Invoice received from <strong>${inv.sender}</strong></div>
              <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:2px;">
                <i class="fas fa-envelope" style="margin-right:4px;"></i>${inv.email}
                <span style="margin:0 8px;">•</span>
                <i class="fas fa-clock" style="margin-right:4px;"></i>${inv.received}
              </div>
              <div style="font-size:var(--text-xs);color:var(--text-dim);margin-top:2px;">
                <i class="fas fa-folder" style="margin-right:4px;"></i>Saved to: ${inv.savedTo}
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700;font-size:var(--text-lg);">${formatCurrency(inv.amount)}</div>
              <span class="badge badge-neutral" style="margin-top:4px;">${inv.type}</span>
            </div>
            <button class="btn btn-primary btn-sm review-invoice-btn" data-id="${inv.id}">
              <i class="fas fa-check"></i> Review
            </button>
          </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">All Invoices</h3>
        <div class="filter-bar" style="margin-bottom:0;">
          <div class="filter-group">
            <select id="invoice-status-filter" style="min-width:130px;">
              <option value="">All Statuses</option>
              <option value="Pending Review">Pending Review</option>
              <option value="Reviewed">Reviewed</option>
            </select>
          </div>
        </div>
      </div>
      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Sender</th>
              <th>Email</th>
              <th>Received</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Saved To</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody id="invoice-tbody">
            ${MOCK_INVOICES.map(inv => `
              <tr>
                <td style="font-weight:600;">${inv.sender}</td>
                <td style="font-size:var(--text-xs);color:var(--text-muted);">${inv.email}</td>
                <td style="font-size:var(--text-xs);white-space:nowrap;">${inv.received}</td>
                <td><span class="badge badge-neutral">${inv.type}</span></td>
                <td style="font-weight:600;">${formatCurrency(inv.amount)}</td>
                <td style="font-size:var(--text-xs);color:var(--text-dim);max-width:180px;overflow:hidden;text-overflow:ellipsis;">${inv.savedTo}</td>
                <td>${statusBadge(inv.status)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card" style="margin-top:var(--sp-6);">
      <div class="card-header">
        <h3 class="card-title"><i class="fas fa-robot" style="color:var(--info);margin-right:var(--sp-2);"></i> Email Automation Status</h3>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--sp-4);">
        <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3);">
          <div style="width:10px;height:10px;background:var(--success);border-radius:50%;animation:pulse 2s infinite;"></div>
          <div>
            <div style="font-size:var(--text-sm);font-weight:600;">Scanner</div>
            <div style="font-size:var(--text-xs);color:var(--text-dim);">Running — checking every 5 min</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3);">
          <div style="width:10px;height:10px;background:var(--success);border-radius:50%;"></div>
          <div>
            <div style="font-size:var(--text-sm);font-weight:600;">Classifier</div>
            <div style="font-size:var(--text-xs);color:var(--text-dim);">AI model active</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3);">
          <div style="width:10px;height:10px;background:var(--success);border-radius:50%;"></div>
          <div>
            <div style="font-size:var(--text-sm);font-weight:600;">SharePoint</div>
            <div style="font-size:var(--text-xs);color:var(--text-dim);">Connected — auto-filing</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3);">
          <div style="width:10px;height:10px;background:var(--accent);border-radius:50%;"></div>
          <div>
            <div style="font-size:var(--text-sm);font-weight:600;">Last Scan</div>
            <div style="font-size:var(--text-xs);color:var(--text-dim);">2 minutes ago</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initInvoices() {
    document.querySelectorAll('.review-invoice-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.currentTarget.dataset.id;
            const inv = MOCK_INVOICES.find(i => i.id === id);
            if (inv) {
                inv.status = 'Reviewed';
                addAuditEntry({ action: 'Invoice Reviewed', nominal: '-', description: `Invoice from ${inv.sender} reviewed (${formatCurrency(inv.amount)})`, amount: inv.amount });
                showToast(`Invoice from ${inv.sender} marked as reviewed`, 'success');
                // Re-render
                document.getElementById('page-content').innerHTML = renderInvoices();
                initInvoices();
                // Update badge
                const badge = document.getElementById('invoice-badge');
                const pendingCount = MOCK_INVOICES.filter(i => i.status === 'Pending Review').length;
                if (badge) { badge.textContent = pendingCount; if (!pendingCount) badge.style.display = 'none'; }
            }
        });
    });

    document.getElementById('invoice-status-filter')?.addEventListener('change', (e) => {
        const val = e.target.value;
        const rows = document.querySelectorAll('#invoice-tbody tr');
        rows.forEach(row => {
            if (!val) { row.style.display = ''; return; }
            const statusCell = row.querySelector('td:last-child');
            row.style.display = statusCell?.textContent?.includes(val.replace('Pending Review', 'Pending')) ? '' : 'none';
        });
    });
}

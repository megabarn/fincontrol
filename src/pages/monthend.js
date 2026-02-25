// ======================================
// FinControl — Month-End Page
// ======================================
import { MONTH_END_REPORTS, NOMINAL_CODES } from '../data/mockData.js';
import { showToast, simulateAPI, addAuditEntry, formatCurrency, statusBadge } from '../utils.js';

let reportStatuses = {};

export function renderMonthEnd() {
    reportStatuses = {};
    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Month-End</h3>
        <p class="section-desc">Accruals, prepayments, miscellaneous entries, and report generation</p>
      </div>
    </div>

    <div class="tabs">
      <button class="tab-btn active" data-tab="accruals">Accruals & Prepayments</button>
      <button class="tab-btn" data-tab="misc">Misc Entries</button>
      <button class="tab-btn" data-tab="reports">Reports</button>
    </div>

    <!-- Accruals Tab -->
    <div class="tab-content active" id="tab-accruals">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Accruals & Prepayments</h3>
            <p class="card-subtitle">Auto-generated from expense data captured this month</p>
          </div>
          <button class="btn btn-success" id="accruals-post-btn"><i class="fas fa-paper-plane"></i> Post All</button>
        </div>
        <table>
          <thead><tr><th>Type</th><th>Nominal</th><th>Description</th><th>Amount</th><th>Period</th><th>Status</th></tr></thead>
          <tbody>
            <tr>
              <td><span class="badge badge-info">Accrual</span></td>
              <td>6700</td><td>Legal Fees - Smith & Partners Q1</td>
              <td style="font-weight:600;">${formatCurrency(2000)}</td>
              <td>Jan-Mar 2026</td><td>${statusBadge('Pending')}</td>
            </tr>
            <tr>
              <td><span class="badge badge-info">Accrual</span></td>
              <td>6100</td><td>Electricity - Estimated Feb usage</td>
              <td style="font-weight:600;">${formatCurrency(320)}</td>
              <td>Feb 2026</td><td>${statusBadge('Pending')}</td>
            </tr>
            <tr>
              <td><span class="badge badge-warning">Prepayment</span></td>
              <td>6200</td><td>Aviva Insurance - Annual Premium</td>
              <td style="font-weight:600;">${formatCurrency(5100)}</td>
              <td>Jan 2026 - Dec 2026</td><td>${statusBadge('Pending')}</td>
            </tr>
            <tr>
              <td><span class="badge badge-warning">Prepayment</span></td>
              <td>8100</td><td>Microsoft 365 - Annual License</td>
              <td style="font-weight:600;">${formatCurrency(3168)}</td>
              <td>Mar 2026 - Feb 2027</td><td>${statusBadge('Pending')}</td>
            </tr>
            <tr>
              <td><span class="badge badge-info">Accrual</span></td>
              <td>6700</td><td>Audit Fees - Year End Provision</td>
              <td style="font-weight:600;">${formatCurrency(4500)}</td>
              <td>Apr 2025 - Mar 2026</td><td>${statusBadge('Pending')}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Misc Entries Tab -->
    <div class="tab-content" id="tab-misc">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Miscellaneous Journal Entries</h3>
        </div>
        <div class="grid-2">
          <div>
            <div class="form-group">
              <label>Entry Type</label>
              <select id="misc-type">
                <option value="MYS Funding">MYS Funding</option>
                <option value="Depreciation">Depreciation</option>
                <option value="Bad Debt Write-Off">Bad Debt Write-Off</option>
                <option value="Intercompany Transfer">Intercompany Transfer</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Nominal Code</label>
              <select id="misc-nominal">
                ${NOMINAL_CODES.map(n => `<option value="${n.code}">${n.code} - ${n.name}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label>Description</label>
              <input type="text" id="misc-desc" placeholder="e.g., MYS Funding allocation Feb 2026" />
            </div>
          </div>
          <div>
            <div class="form-group">
              <label>Amount (£)</label>
              <input type="number" id="misc-amount" step="0.01" placeholder="0.00" />
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" id="misc-date" value="2026-02-28" />
            </div>
            <div class="form-group">
              <label>Debit / Credit</label>
              <select id="misc-drcr">
                <option value="DR">Debit</option>
                <option value="CR">Credit</option>
              </select>
            </div>
          </div>
        </div>
        <button class="btn btn-primary" id="misc-post-btn" style="margin-top:var(--sp-4);">
          <i class="fas fa-paper-plane"></i> Post Entry
        </button>
      </div>
    </div>

    <!-- Reports Tab -->
    <div class="tab-content" id="tab-reports">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Month-End Reports</h3>
            <p class="card-subtitle">Generate and download all Sercle reports</p>
          </div>
          <button class="btn btn-primary" id="generate-all-reports-btn">
            <i class="fas fa-download"></i> Generate All Reports
          </button>
        </div>
        <div id="reports-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:var(--sp-4);">
          ${MONTH_END_REPORTS.map((r, i) => `
            <div class="card" style="padding:var(--sp-4);cursor:pointer;transition:all var(--t-fast);" id="report-card-${i}">
              <div style="display:flex;align-items:center;gap:var(--sp-3);">
                <div class="stat-icon blue" style="width:40px;height:40px;font-size:var(--text-base);">
                  <i class="fas ${r.icon}"></i>
                </div>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;font-size:var(--text-sm);">${r.name}</div>
                  <div style="font-size:var(--text-xs);color:var(--text-dim);">${r.description}</div>
                </div>
                <span class="badge badge-neutral" id="report-status-${i}">Ready</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

export function initMonthEnd() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
        });
    });

    // Accruals post
    document.getElementById('accruals-post-btn')?.addEventListener('click', async () => {
        const btn = document.getElementById('accruals-post-btn');
        btn.innerHTML = '<span class="spinner"></span> Posting...'; btn.disabled = true;
        await simulateAPI(2000);
        addAuditEntry({ action: 'Accrual Posted', nominal: '6700', description: 'Month-end accruals and prepayments (5 entries)', amount: 15088 });
        btn.innerHTML = '<i class="fas fa-circle-check"></i> All Posted';
        showToast('5 accruals and prepayments posted to Sercle!', 'success');
    });

    // Misc post
    document.getElementById('misc-post-btn')?.addEventListener('click', async () => {
        const desc = document.getElementById('misc-desc').value || 'Misc entry';
        const amount = parseFloat(document.getElementById('misc-amount').value) || 0;
        const nominal = document.getElementById('misc-nominal').value;
        if (!amount) { showToast('Please enter an amount', 'warning'); return; }
        const btn = document.getElementById('misc-post-btn');
        btn.innerHTML = '<span class="spinner"></span> Posting...'; btn.disabled = true;
        await simulateAPI(1200);
        addAuditEntry({ action: 'Misc Entry', nominal, description: desc, amount });
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Post Entry'; btn.disabled = false;
        showToast(`Misc entry posted: ${desc} (${formatCurrency(amount)})`, 'success');
    });

    // Generate all reports
    document.getElementById('generate-all-reports-btn')?.addEventListener('click', async () => {
        const btn = document.getElementById('generate-all-reports-btn');
        btn.innerHTML = '<span class="spinner"></span> Generating...'; btn.disabled = true;

        for (let i = 0; i < MONTH_END_REPORTS.length; i++) {
            await simulateAPI(500);
            const badge = document.getElementById(`report-status-${i}`);
            badge.className = 'badge badge-success';
            badge.innerHTML = '<i class="fas fa-check"></i> Generated';
            const card = document.getElementById(`report-card-${i}`);
            card.style.borderColor = 'rgba(16,185,129,.3)';
        }

        addAuditEntry({ action: 'Report Generated', nominal: '-', description: `All ${MONTH_END_REPORTS.length} month-end reports generated`, amount: 0 });
        btn.innerHTML = '<i class="fas fa-circle-check"></i> All Generated';
        showToast(`${MONTH_END_REPORTS.length} reports generated and saved to SharePoint!`, 'success');
    });
}

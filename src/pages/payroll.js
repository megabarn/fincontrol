// ======================================
// FinControl — Payroll Entries Page
// ======================================
import { showToast, simulateAPI, addAuditEntry, formatCurrency, statusBadge } from '../utils.js';

export function renderPayroll() {
    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Payroll Entries</h3>
        <p class="section-desc">Input payroll figures to auto-generate and post journal entries to Sercle</p>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h4 class="card-title" style="font-size:var(--text-base);margin-bottom:var(--sp-5);">
          <i class="fas fa-keyboard" style="color:var(--accent);margin-right:var(--sp-2);"></i> Payroll Figures
        </h4>
        <div class="form-group">
          <label>Pay Period</label>
          <div style="display:flex;gap:var(--sp-3);">
            <input type="date" id="payroll-from" value="2026-02-01" />
            <input type="date" id="payroll-to" value="2026-02-28" />
          </div>
        </div>
        <div class="form-group">
          <label>Number of Employees</label>
          <input type="number" id="payroll-employees" value="12" />
        </div>
        <div class="form-group">
          <label>Gross Salaries (£)</label>
          <input type="number" id="payroll-gross" value="48500.00" step="0.01" />
        </div>
        <div class="form-group">
          <label>PAYE Tax (£)</label>
          <input type="number" id="payroll-tax" value="9250.00" step="0.01" />
        </div>
        <div class="form-group">
          <label>Employee NI (£)</label>
          <input type="number" id="payroll-eni" value="4820.00" step="0.01" />
        </div>
        <div class="form-group">
          <label>Employer NI (£)</label>
          <input type="number" id="payroll-erni" value="5340.00" step="0.01" />
        </div>
        <div class="form-group">
          <label>Pension (Employee + Employer) (£)</label>
          <input type="number" id="payroll-pension" value="3880.00" step="0.01" />
        </div>
        <div class="form-group">
          <label>Net Pay (£)</label>
          <input type="number" id="payroll-net" value="30550.00" step="0.01" />
        </div>
        <button class="btn btn-primary btn-full" id="payroll-generate-btn">
          <i class="fas fa-calculator"></i> Generate Journal Entries
        </button>
      </div>

      <div class="card" id="payroll-preview">
        <h4 class="card-title" style="font-size:var(--text-base);margin-bottom:var(--sp-5);">
          <i class="fas fa-list-check" style="color:var(--success);margin-right:var(--sp-2);"></i> Generated Journal Entries
        </h4>
        <div id="payroll-entries-list">
          <div class="empty-state">
            <i class="fas fa-calculator"></i>
            <h3>Enter payroll figures</h3>
            <p>Journal entries will be generated automatically</p>
          </div>
        </div>
        <div id="payroll-post-section" class="hidden" style="margin-top:var(--sp-5);border-top:1px solid var(--border);padding-top:var(--sp-5);">
          <button class="btn btn-success btn-full" id="payroll-post-btn">
            <i class="fas fa-paper-plane"></i> Post All to Sercle
          </button>
        </div>
      </div>
    </div>
  `;
}

export function initPayroll() {
    document.getElementById('payroll-generate-btn')?.addEventListener('click', generateEntries);
}

function generateEntries() {
    const gross = parseFloat(document.getElementById('payroll-gross').value) || 0;
    const tax = parseFloat(document.getElementById('payroll-tax').value) || 0;
    const eni = parseFloat(document.getElementById('payroll-eni').value) || 0;
    const erni = parseFloat(document.getElementById('payroll-erni').value) || 0;
    const pension = parseFloat(document.getElementById('payroll-pension').value) || 0;
    const net = parseFloat(document.getElementById('payroll-net').value) || 0;
    const from = document.getElementById('payroll-from').value;
    const to = document.getElementById('payroll-to').value;

    const entries = [
        { nominal: '7000', name: 'Staff Salaries', dr: gross, cr: 0, type: 'Debit' },
        { nominal: '7100', name: 'Employer NI', dr: erni, cr: 0, type: 'Debit' },
        { nominal: '7200', name: 'Pension Contributions', dr: pension, cr: 0, type: 'Debit' },
        { nominal: '2210', name: 'PAYE Control', dr: 0, cr: tax, type: 'Credit' },
        { nominal: '2220', name: 'NI Control (Employee)', dr: 0, cr: eni, type: 'Credit' },
        { nominal: '2230', name: 'NI Control (Employer)', dr: 0, cr: erni, type: 'Credit' },
        { nominal: '2240', name: 'Pension Control', dr: 0, cr: pension, type: 'Credit' },
        { nominal: '1200', name: 'Bank Account (Net Pay)', dr: 0, cr: net, type: 'Credit' },
    ];

    const totalDr = entries.reduce((s, e) => s + e.dr, 0);
    const totalCr = entries.reduce((s, e) => s + e.cr, 0);
    const balanced = Math.abs(totalDr - totalCr) < 0.01;

    const list = document.getElementById('payroll-entries-list');
    list.innerHTML = `
    <div style="margin-bottom:var(--sp-4);display:flex;align-items:center;justify-content:space-between;">
      <span style="font-size:var(--text-sm);color:var(--text-muted);">Period: ${from} to ${to}</span>
      ${balanced
            ? '<span class="badge badge-success"><i class="fas fa-check"></i> Balanced</span>'
            : '<span class="badge badge-danger"><i class="fas fa-xmark"></i> Unbalanced</span>'
        }
    </div>
    <table>
      <thead><tr><th>Nominal</th><th>Account</th><th>Debit (£)</th><th>Credit (£)</th></tr></thead>
      <tbody>
        ${entries.map(e => `
          <tr>
            <td><span class="badge badge-neutral">${e.nominal}</span></td>
            <td>${e.name}</td>
            <td style="font-weight:600;${e.dr > 0 ? 'color:var(--success)' : ''}">${e.dr > 0 ? formatCurrency(e.dr) : ''}</td>
            <td style="font-weight:600;${e.cr > 0 ? 'color:var(--danger)' : ''}">${e.cr > 0 ? formatCurrency(e.cr) : ''}</td>
          </tr>
        `).join('')}
        <tr style="border-top:2px solid var(--border);font-weight:800;">
          <td colspan="2">TOTALS</td>
          <td style="color:var(--success);">${formatCurrency(totalDr)}</td>
          <td style="color:var(--danger);">${formatCurrency(totalCr)}</td>
        </tr>
      </tbody>
    </table>
  `;

    document.getElementById('payroll-post-section').classList.remove('hidden');
    document.getElementById('payroll-post-btn')?.addEventListener('click', async () => {
        const btn = document.getElementById('payroll-post-btn');
        btn.innerHTML = '<span class="spinner"></span> Posting to Sercle...'; btn.disabled = true;
        await simulateAPI(2000);
        entries.forEach(e => {
            addAuditEntry({
                action: 'Payroll Posted',
                nominal: e.nominal,
                description: `${e.name}: ${e.dr > 0 ? 'DR ' + formatCurrency(e.dr) : 'CR ' + formatCurrency(e.cr)}`,
                amount: e.dr || e.cr,
            });
        });
        btn.innerHTML = '<i class="fas fa-circle-check"></i> Posted Successfully';
        showToast(`${entries.length} payroll journal entries posted to Sercle! Audit log updated.`, 'success');
    });

    showToast(`${entries.length} journal entries generated — ${balanced ? 'balanced' : 'UNBALANCED!'}`, balanced ? 'success' : 'warning');
}

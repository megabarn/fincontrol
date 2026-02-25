// ======================================
// FinControl — Reconciliation Page
// ======================================
import { MOCK_RECON_BANK, MOCK_RECON_LEDGER, NOMINAL_CODES } from '../data/mockData.js';
import { showToast, showModal, hideModal, formatCurrency, setupDropzone, simulateAPI, addAuditEntry, statusBadge } from '../utils.js';

let bankData = [];
let ledgerData = [];
let reconComplete = false;

export function renderReconciliation() {
    bankData = []; ledgerData = []; reconComplete = false;
    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Daily Reconciliation</h3>
        <p class="section-desc">Upload bank statement CSV and reconcile against Sercle ledger data</p>
      </div>
      <button class="btn btn-secondary" id="recon-demo-btn"><i class="fas fa-wand-magic-sparkles"></i> Load Demo Data</button>
    </div>

    <div class="grid-2">
      <div class="card">
        <h4 class="card-title" style="font-size:var(--text-base);margin-bottom:var(--sp-4);">
          <i class="fas fa-landmark" style="color:var(--accent);margin-right:var(--sp-2);"></i> Bank Statement
        </h4>
        <div class="dropzone" id="recon-bank-dropzone" style="padding:var(--sp-6);">
          <i class="fas fa-cloud-arrow-up" style="font-size:1.5rem;"></i>
          <p><span class="highlight">Upload bank CSV</span></p>
        </div>
        <div id="recon-bank-status" style="margin-top:var(--sp-3);font-size:var(--text-sm);color:var(--text-dim);"></div>
      </div>
      <div class="card">
        <h4 class="card-title" style="font-size:var(--text-base);margin-bottom:var(--sp-4);">
          <i class="fas fa-database" style="color:var(--info);margin-right:var(--sp-2);"></i> Sercle Ledger
        </h4>
        <div class="form-group">
          <label>Date Range</label>
          <div style="display:flex;gap:var(--sp-2);">
            <input type="date" id="recon-date-from" value="2026-02-24" />
            <input type="date" id="recon-date-to" value="2026-02-24" />
          </div>
        </div>
        <div class="form-group">
          <label>Nominal Code</label>
          <select id="recon-nominal">
            <option value="1200">1200 - Bank Current Account</option>
            ${NOMINAL_CODES.map(n => `<option value="${n.code}">${n.code} - ${n.name}</option>`).join('')}
          </select>
        </div>
        <button class="btn btn-primary btn-full" id="recon-pull-btn"><i class="fas fa-download"></i> Pull from Sercle</button>
      </div>
    </div>

    <div id="recon-results" class="hidden" style="margin-top:var(--sp-6);">
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Reconciliation Template</h3>
          <div style="display:flex;gap:var(--sp-3);">
            <button class="btn btn-success" id="recon-complete-btn"><i class="fas fa-check"></i> Complete Reconciliation</button>
            <button class="btn btn-secondary" id="recon-download-btn"><i class="fas fa-download"></i> Download</button>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:var(--sp-5);">
          <div>
            <h4 style="font-size:var(--text-sm);color:var(--text-muted);margin-bottom:var(--sp-3);">BANK STATEMENT</h4>
            <div class="table-wrapper" id="recon-bank-table"></div>
            <div id="recon-bank-total" style="text-align:right;padding:var(--sp-3);font-weight:700;font-size:var(--text-sm);"></div>
          </div>
          <div>
            <h4 style="font-size:var(--text-sm);color:var(--text-muted);margin-bottom:var(--sp-3);">SERCLE LEDGER</h4>
            <div class="table-wrapper" id="recon-ledger-table"></div>
            <div id="recon-ledger-total" style="text-align:right;padding:var(--sp-3);font-weight:700;font-size:var(--text-sm);"></div>
          </div>
        </div>

        <div id="recon-discrepancies" class="hidden" style="border-top:1px solid var(--border);padding-top:var(--sp-5);">
          <h4 style="font-size:var(--text-base);margin-bottom:var(--sp-3);color:var(--warning);">
            <i class="fas fa-triangle-exclamation"></i> Discrepancies Found
          </h4>
          <div id="recon-discrepancy-list"></div>
        </div>
      </div>
    </div>
  `;
}

export function initReconciliation() {
    setupDropzone(document.getElementById('recon-bank-dropzone'), (file) => {
        Papa.parse(file, {
            header: true, skipEmptyLines: true,
            complete: (results) => {
                bankData = results.data.map(r => ({
                    date: r.Date || Object.values(r)[0],
                    ref: r.Reference || r.Ref || Object.values(r)[1] || '',
                    narrative: r.Narrative || r.Description || Object.values(r)[2] || '',
                    amount: parseFloat(r.Amount || Object.values(r)[3] || 0),
                }));
                document.getElementById('recon-bank-status').innerHTML = `<span class="badge badge-success"><i class="fas fa-check"></i> ${bankData.length} items loaded</span>`;
                showToast(`Loaded ${bankData.length} bank transactions`, 'success');
                if (ledgerData.length) renderReconResults();
            }
        });
    });

    document.getElementById('recon-pull-btn')?.addEventListener('click', async () => {
        const btn = document.getElementById('recon-pull-btn');
        btn.innerHTML = '<span class="spinner"></span> Pulling...'; btn.disabled = true;
        await simulateAPI(1500);
        ledgerData = [...MOCK_RECON_LEDGER];
        btn.innerHTML = '<i class="fas fa-circle-check"></i> Pulled'; btn.disabled = false;
        showToast(`Pulled ${ledgerData.length} ledger entries from Sercle`, 'success');
        if (bankData.length) renderReconResults();
    });

    document.getElementById('recon-demo-btn')?.addEventListener('click', async () => {
        bankData = [...MOCK_RECON_BANK];
        ledgerData = [...MOCK_RECON_LEDGER];
        document.getElementById('recon-bank-status').innerHTML = `<span class="badge badge-success"><i class="fas fa-check"></i> ${bankData.length} items loaded</span>`;
        showToast('Demo reconciliation data loaded', 'info');
        renderReconResults();
    });
}

function renderReconResults() {
    const results = document.getElementById('recon-results');
    results.classList.remove('hidden');

    const bankTable = document.getElementById('recon-bank-table');
    const ledgerTable = document.getElementById('recon-ledger-table');
    const bankTotal = bankData.reduce((s, r) => s + r.amount, 0);
    const ledgerTotal = ledgerData.reduce((s, r) => s + r.amount, 0);

    bankTable.innerHTML = `<table>
    <thead><tr><th>Ref</th><th>Narrative</th><th>Amount</th></tr></thead>
    <tbody>${bankData.map(r => `<tr><td style="font-size:var(--text-xs);">${r.ref}</td><td>${r.narrative}</td><td style="font-weight:600;${r.amount < 0 ? 'color:var(--danger)' : 'color:var(--success)'}">${formatCurrency(r.amount)}</td></tr>`).join('')}</tbody>
  </table>`;
    document.getElementById('recon-bank-total').innerHTML = `Total: <span style="color:${bankTotal < 0 ? 'var(--danger)' : 'var(--success)'}">${formatCurrency(bankTotal)}</span>`;

    ledgerTable.innerHTML = `<table>
    <thead><tr><th>Ref</th><th>Narrative</th><th>Amount</th></tr></thead>
    <tbody>${ledgerData.map(r => `<tr><td style="font-size:var(--text-xs);">${r.ref}</td><td>${r.narrative}</td><td style="font-weight:600;${r.amount < 0 ? 'color:var(--danger)' : 'color:var(--success)'}">${formatCurrency(r.amount)}</td></tr>`).join('')}</tbody>
  </table>`;
    document.getElementById('recon-ledger-total').innerHTML = `Total: <span style="color:${ledgerTotal < 0 ? 'var(--danger)' : 'var(--success)'}">${formatCurrency(ledgerTotal)}</span>`;

    // Find discrepancies
    const discrepancies = [];
    const diff = bankTotal - ledgerTotal;
    if (Math.abs(diff) > 0.01) {
        discrepancies.push({ type: 'Balance Difference', detail: `Bank total (${formatCurrency(bankTotal)}) differs from ledger (${formatCurrency(ledgerTotal)}) by ${formatCurrency(diff)}` });
    }
    // Check for unmatched bank items
    bankData.forEach(b => {
        const match = ledgerData.find(l => Math.abs(l.amount - b.amount) < 0.01);
        if (!match) discrepancies.push({ type: 'Unmatched Bank Item', detail: `${b.narrative}: ${formatCurrency(b.amount)} — not found in ledger` });
    });

    if (discrepancies.length) {
        document.getElementById('recon-discrepancies').classList.remove('hidden');
        document.getElementById('recon-discrepancy-list').innerHTML = discrepancies.map(d => `
      <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3);background:var(--warning-light);border-radius:var(--radius);margin-bottom:var(--sp-2);">
        <i class="fas fa-exclamation-circle" style="color:var(--warning);"></i>
        <div>
          <strong style="font-size:var(--text-sm);">${d.type}</strong>
          <p style="font-size:var(--text-xs);color:var(--text-secondary);">${d.detail}</p>
        </div>
      </div>
    `).join('');
    }

    document.getElementById('recon-complete-btn')?.addEventListener('click', async () => {
        // Show cheque reconciliation prompt
        const card = showModal('Reconcile Cheques?', `
      <p style="color:var(--text-secondary);margin-bottom:var(--sp-4);">
        Would you like to reconcile cheques from the bank statement before completing?
      </p>
      <p style="font-size:var(--text-sm);color:var(--text-muted);">
        This will detect cleared cheques, update the Excel Online register, and flag any late or uncleared items.
      </p>
    `, [
            { id: 'recon-cheque-no', label: 'Skip — Complete Now', class: 'btn-secondary' },
            { id: 'recon-cheque-yes', label: 'Yes — Reconcile Cheques', class: 'btn-primary' },
        ]);

        card.querySelector('#recon-cheque-no').onclick = async () => {
            hideModal();
            await completeReconciliation(false);
        };
        card.querySelector('#recon-cheque-yes').onclick = async () => {
            hideModal();
            await completeReconciliation(true);
        };
    });

    document.getElementById('recon-download-btn')?.addEventListener('click', () => {
        showToast('Reconciliation template downloaded', 'success');
    });
}

async function completeReconciliation(withCheques) {
    const btn = document.getElementById('recon-complete-btn');
    btn.innerHTML = '<span class="spinner"></span> Processing...'; btn.disabled = true;
    await simulateAPI(2000);

    if (withCheques) {
        showToast('2 cheques matched and cleared in Excel Online register', 'success');
        addAuditEntry({ action: 'Cheque Reconciled', nominal: '1200', description: 'CHQ-100234, CHQ-100235 cleared', amount: 0 });
    }

    addAuditEntry({ action: 'Reconciliation', nominal: '1200', description: 'Daily bank reconciliation completed', amount: 0 });
    btn.innerHTML = '<i class="fas fa-circle-check"></i> Completed';
    showToast('Reconciliation complete! Audit log updated.', 'success');
}

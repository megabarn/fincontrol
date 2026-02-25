// ======================================
// FinControl — Expense Processing Page
// ======================================
import { NOMINAL_CODES, MOCK_EXPENSES, classifyNarrative } from '../data/mockData.js';
import { showToast, showModal, hideModal, formatCurrency, setupDropzone, simulateAPI, addAuditEntry, statusBadge } from '../utils.js';

let parsedTransactions = [];
let processedRows = [];

export function renderExpenses() {
    parsedTransactions = [];
    processedRows = [];
    return `
    <div class="section-header">
      <div>
        <h3 class="section-title">Expense Processing</h3>
        <p class="section-desc">Upload bank statements (CSV) to auto-classify and post expenses to Sercle</p>
      </div>
      <div style="display:flex;gap:var(--sp-3);">
        <button class="btn btn-secondary" id="expenses-demo-btn"><i class="fas fa-wand-magic-sparkles"></i> Load Demo Data</button>
      </div>
    </div>

    <div class="card" id="upload-section">
      <div class="dropzone" id="expense-dropzone">
        <i class="fas fa-cloud-arrow-up"></i>
        <p><span class="highlight">Click to upload</span> or drag & drop your CSV statement</p>
        <p style="margin-top:var(--sp-2);font-size:var(--text-xs);color:var(--text-dim);">Supports Expenses and Metro Bank statements</p>
      </div>
    </div>

    <div id="expense-results" class="hidden" style="margin-top:var(--sp-6);">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Parsed Transactions</h3>
            <p class="card-subtitle" id="expense-count"></p>
          </div>
          <div style="display:flex;gap:var(--sp-3);">
            <button class="btn btn-success" id="post-all-btn"><i class="fas fa-paper-plane"></i> Post All to Sercle</button>
          </div>
        </div>
        <div class="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Narrative</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Nominal Code</th>
                <th>Invoice</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="expense-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div id="expense-posted" class="hidden" style="margin-top:var(--sp-6);">
      <div class="card" style="border-color: rgba(16,185,129,.3);">
        <div class="card-header">
          <div>
            <h3 class="card-title" style="color:var(--success);"><i class="fas fa-circle-check"></i> Posting Complete</h3>
            <p class="card-subtitle" id="posted-summary"></p>
          </div>
        </div>
        <div class="table-wrapper" id="posted-results"></div>
      </div>
    </div>
  `;
}

export function initExpenses() {
    const dropzone = document.getElementById('expense-dropzone');
    setupDropzone(dropzone, handleCSVUpload);

    document.getElementById('expenses-demo-btn')?.addEventListener('click', () => {
        loadDemoData();
    });
}

function loadDemoData() {
    parsedTransactions = MOCK_EXPENSES.map((t, i) => {
        const nominal = classifyNarrative(t.narrative);
        return {
            ...t,
            id: i,
            nominalCode: nominal ? nominal.code : '',
            nominalName: nominal ? nominal.name : 'Unclassified',
            hasInvoice: false,
            invoiceDate: '',
            invoiceForDate: '',
            posted: false,
        };
    });
    renderTransactionTable();
    showToast('Demo data loaded — 15 transactions classified by AI', 'info');
}

function handleCSVUpload(file) {
    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
            parsedTransactions = results.data.map((row, i) => {
                const narrative = row.Narrative || row.Description || row.narrative || row.description || Object.values(row)[1] || '';
                const amount = parseFloat(row.Amount || row.amount || row.Debit || Object.values(row)[2] || 0);
                const date = row.Date || row.date || row['Transaction Date'] || Object.values(row)[0] || '';
                const nominal = classifyNarrative(narrative);
                return {
                    date, narrative, amount,
                    type: row.Type || row.type || 'TXN',
                    id: i,
                    nominalCode: nominal ? nominal.code : '',
                    nominalName: nominal ? nominal.name : 'Unclassified',
                    hasInvoice: false,
                    invoiceDate: '',
                    invoiceForDate: '',
                    posted: false,
                };
            });
            renderTransactionTable();
            showToast(`Parsed ${parsedTransactions.length} transactions from CSV`, 'success');
        },
        error: () => showToast('Failed to parse CSV file', 'error'),
    });
}

function renderTransactionTable() {
    const results = document.getElementById('expense-results');
    const tbody = document.getElementById('expense-tbody');
    const count = document.getElementById('expense-count');
    results.classList.remove('hidden');
    count.textContent = `${parsedTransactions.length} transactions found • ${parsedTransactions.filter(t => t.nominalCode).length} auto-classified`;

    tbody.innerHTML = parsedTransactions.map(t => `
    <tr id="exp-row-${t.id}" class="${t.posted ? 'recon-match' : ''}">
      <td>${t.date}</td>
      <td style="max-width:250px;">${t.narrative}</td>
      <td style="font-weight:600;${t.amount < 0 ? 'color:var(--danger)' : 'color:var(--success)'}">${formatCurrency(t.amount)}</td>
      <td><span class="badge badge-neutral">${t.type}</span></td>
      <td>
        <select class="nom-select" data-id="${t.id}" style="padding:6px 8px;font-size:var(--text-xs);min-width:140px;">
          <option value="">Select...</option>
          ${NOMINAL_CODES.map(n => `<option value="${n.code}" ${n.code === t.nominalCode ? 'selected' : ''}>${n.code} - ${n.name}</option>`).join('')}
        </select>
      </td>
      <td>
        <button class="btn btn-ghost btn-sm invoice-btn" data-id="${t.id}">
          ${t.hasInvoice ? '<i class="fas fa-file-circle-check text-success"></i>' : '<i class="fas fa-plus"></i> Add'}
        </button>
      </td>
      <td>${t.posted ? statusBadge('Posted') : statusBadge('Pending')}</td>
      <td>
        ${t.posted ? '<span style="color:var(--text-dim);">Done</span>' : `<button class="btn btn-primary btn-sm post-single-btn" data-id="${t.id}"><i class="fas fa-paper-plane"></i></button>`}
      </td>
    </tr>
  `).join('');

    // Attach event listeners
    tbody.querySelectorAll('.nom-select').forEach(sel => {
        sel.addEventListener('change', (e) => {
            const id = parseInt(e.target.dataset.id);
            const t = parsedTransactions.find(x => x.id === id);
            const nom = NOMINAL_CODES.find(n => n.code === e.target.value);
            t.nominalCode = e.target.value;
            t.nominalName = nom ? nom.name : 'Unclassified';
        });
    });

    tbody.querySelectorAll('.invoice-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            showInvoiceModal(id);
        });
    });

    tbody.querySelectorAll('.post-single-btn').forEach(btn => {
        btn.addEventListener('click', async (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            await postSingleTransaction(id);
        });
    });

    document.getElementById('post-all-btn')?.addEventListener('click', postAllTransactions);
}

function showInvoiceModal(id) {
    const t = parsedTransactions.find(x => x.id === id);
    const card = showModal('Upload Invoice', `
    <p style="margin-bottom:var(--sp-4);color:var(--text-secondary);font-size:var(--text-sm);">
      <strong>${t.narrative}</strong> — ${formatCurrency(t.amount)}
    </p>
    <div class="form-group">
      <label>Invoice Date</label>
      <input type="date" id="modal-inv-date" value="${t.invoiceDate}" />
    </div>
    <div class="form-group">
      <label>Invoice For Date (Period)</label>
      <input type="date" id="modal-inv-for-date" value="${t.invoiceForDate}" />
    </div>
    <div class="form-group">
      <label>Upload Invoice Document</label>
      <div class="dropzone" style="padding:var(--sp-6);" id="modal-inv-dropzone">
        <i class="fas fa-file-arrow-up" style="font-size:1.5rem;"></i>
        <p style="margin-top:var(--sp-2);">Drop invoice file here</p>
      </div>
    </div>
    <p style="font-size:var(--text-xs);color:var(--text-dim);">
      The system will determine accrual vs prepayment based on the invoice date and period.
    </p>
  `, [
        { id: 'modal-inv-cancel', label: 'Cancel', class: 'btn-secondary' },
        { id: 'modal-inv-save', label: 'Save Invoice', class: 'btn-primary' },
    ]);

    card.querySelector('#modal-inv-cancel').onclick = hideModal;
    card.querySelector('#modal-inv-save').onclick = () => {
        t.invoiceDate = card.querySelector('#modal-inv-date').value;
        t.invoiceForDate = card.querySelector('#modal-inv-for-date').value;
        t.hasInvoice = true;
        hideModal();
        renderTransactionTable();
        showToast('Invoice attached successfully', 'success');
    };
}

async function postSingleTransaction(id) {
    const t = parsedTransactions.find(x => x.id === id);
    if (!t.nominalCode) { showToast('Please select a nominal code first', 'warning'); return; }
    const row = document.getElementById(`exp-row-${id}`);
    const btn = row.querySelector('.post-single-btn');
    btn.innerHTML = '<span class="spinner"></span>';
    btn.disabled = true;
    await simulateAPI(1200);
    t.posted = true;
    addAuditEntry({ action: 'Expense Posted', nominal: t.nominalCode, description: `${t.narrative} — ${formatCurrency(t.amount)}`, amount: Math.abs(t.amount) });
    renderTransactionTable();
    showToast(`Posted: ${t.narrative} → ${t.nominalCode}`, 'success');
}

async function postAllTransactions() {
    const unposted = parsedTransactions.filter(t => !t.posted && t.nominalCode);
    if (!unposted.length) { showToast('No transactions to post', 'warning'); return; }

    const btn = document.getElementById('post-all-btn');
    btn.innerHTML = '<span class="spinner"></span> Posting...';
    btn.disabled = true;

    for (const t of unposted) {
        await simulateAPI(400);
        t.posted = true;
        addAuditEntry({ action: 'Expense Posted', nominal: t.nominalCode, description: `${t.narrative} — ${formatCurrency(t.amount)}`, amount: Math.abs(t.amount) });
    }

    renderTransactionTable();
    btn.innerHTML = '<i class="fas fa-circle-check"></i> All Posted';

    const posted = document.getElementById('expense-posted');
    posted.classList.remove('hidden');
    document.getElementById('posted-summary').textContent = `${unposted.length} entries posted to Sercle successfully`;
    document.getElementById('posted-results').innerHTML = `
    <table>
      <thead><tr><th>Narrative</th><th>Nominal</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody>${unposted.map(t => `
        <tr>
          <td>${t.narrative}</td>
          <td>${t.nominalCode} - ${t.nominalName}</td>
          <td style="font-weight:600;">${formatCurrency(t.amount)}</td>
          <td>${statusBadge('Success')}</td>
        </tr>
      `).join('')}</tbody>
    </table>
  `;
    showToast(`${unposted.length} transactions posted to Sercle! Audit log updated.`, 'success');
}

// ======================================
// FinControl — Shared Utilities
// Toast, Modal, Table helpers
// ======================================

// --- Toast Notifications ---
export function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const icons = { success: 'fa-circle-check', error: 'fa-circle-xmark', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
    <i class="fas ${icons[type]} toast-icon"></i>
    <span class="toast-msg">${message}</span>
    <button class="toast-close" onclick="this.parentElement.classList.add('toast-out'); setTimeout(()=>this.parentElement.remove(),300)">
      <i class="fas fa-xmark"></i>
    </button>
  `;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add('toast-out'); setTimeout(() => toast.remove(), 300); }, 4000);
}

// --- Modal System ---
export function showModal(title, bodyHtml, actions = []) {
    const overlay = document.getElementById('modal-overlay');
    const card = document.getElementById('modal-card');
    let actionsHtml = '';
    if (actions.length) {
        actionsHtml = `<div class="modal-actions">${actions.map(a =>
            `<button class="btn ${a.class || 'btn-secondary'}" id="${a.id}">${a.label}</button>`
        ).join('')}</div>`;
    }
    card.innerHTML = `
    <div class="modal-header">
      <h3 class="modal-title">${title}</h3>
      <button class="modal-close" id="modal-close-btn"><i class="fas fa-xmark"></i></button>
    </div>
    <div class="modal-body">${bodyHtml}</div>
    ${actionsHtml}
  `;
    overlay.classList.remove('hidden');
    document.getElementById('modal-close-btn').onclick = () => hideModal();
    overlay.onclick = (e) => { if (e.target === overlay) hideModal(); };
    // Return card for attaching event listeners
    return card;
}

export function hideModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
}

// --- Render HTML Table ---
export function renderTable(columns, rows, options = {}) {
    const { id = '', emptyMessage = 'No data available' } = options;
    if (!rows.length) {
        return `<div class="empty-state"><i class="fas fa-inbox"></i><h3>${emptyMessage}</h3></div>`;
    }
    return `
    <div class="table-wrapper" ${id ? `id="${id}"` : ''}>
      <table>
        <thead><tr>${columns.map(c => `<th>${c.label}</th>`).join('')}</tr></thead>
        <tbody>${rows.map(row => `<tr>${columns.map(c => `<td>${c.render ? c.render(row) : (row[c.key] ?? '')}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  `;
}

// --- Format Currency ---
export function formatCurrency(amount) {
    const abs = Math.abs(amount);
    const formatted = '£' + abs.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return amount < 0 ? `-${formatted}` : formatted;
}

// --- Format Date ---
export function formatDate(dateStr) {
    if (!dateStr) return '-';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// --- Status Badge ---
export function statusBadge(status) {
    const map = {
        'Success': 'badge-success', 'Cleared': 'badge-success', 'Reviewed': 'badge-success', 'Complete': 'badge-success', 'Posted': 'badge-success',
        'Pending': 'badge-warning', 'Pending Review': 'badge-warning', 'In Progress': 'badge-warning',
        'Error': 'badge-danger', 'Overdue': 'badge-danger', 'Rejected': 'badge-danger',
        'Warning': 'badge-info',
    };
    return `<span class="badge ${map[status] || 'badge-neutral'}">${status}</span>`;
}

// --- Simulate API Call ---
export function simulateAPI(ms = 1500) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// --- Download CSV ---
export function downloadCSV(filename, headers, rows) {
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
}

// --- Download PDF (simple text-based) ---
export function downloadPDF(filename, title, content) {
    // For demo, we generate a simple text file as PDF placeholder
    const text = `${title}\n${'='.repeat(title.length)}\n\nGenerated: ${new Date().toLocaleString()}\n\n${content}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename.replace('.pdf', '.txt'); a.click();
    URL.revokeObjectURL(url);
}

// --- Dropzone Setup ---
export function setupDropzone(dropzoneEl, onFile) {
    if (!dropzoneEl) return;
    dropzoneEl.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file'; input.accept = '.csv';
        input.onchange = (e) => { if (e.target.files[0]) onFile(e.target.files[0]); };
        input.click();
    });
    dropzoneEl.addEventListener('dragover', (e) => { e.preventDefault(); dropzoneEl.classList.add('drag-over'); });
    dropzoneEl.addEventListener('dragleave', () => dropzoneEl.classList.remove('drag-over'));
    dropzoneEl.addEventListener('drop', (e) => {
        e.preventDefault(); dropzoneEl.classList.remove('drag-over');
        const file = e.dataTransfer.files[0];
        if (file && file.name.endsWith('.csv')) onFile(file);
    });
}

// --- Add to Audit Log (in-memory) ---
let _auditEntries = [];
export function addAuditEntry(entry) {
    _auditEntries.unshift({
        id: `AUD-${String(100 + _auditEntries.length).padStart(3, '0')}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        user: 'James Bradford',
        status: 'Success',
        ...entry,
    });
}
export function getCustomAuditEntries() { return _auditEntries; }

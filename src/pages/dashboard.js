// ======================================
// FinControl — Dashboard Page
// ======================================
import { DASHBOARD_STATS, MOCK_AUDIT_LOG } from '../data/mockData.js';
import { formatCurrency, statusBadge } from '../utils.js';

export function renderDashboard() {
    const stats = DASHBOARD_STATS;
    const recentActivity = MOCK_AUDIT_LOG.slice(0, 6);

    return `
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon blue"><i class="fas fa-file-lines"></i></div>
        <div>
          <div class="stat-value">${stats.todayEntries}</div>
          <div class="stat-label">Entries Today</div>
          <div class="stat-change up"><i class="fas fa-arrow-up"></i> 12% vs yesterday</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amber"><i class="fas fa-file-invoice"></i></div>
        <div>
          <div class="stat-value">${stats.pendingInvoices}</div>
          <div class="stat-label">Pending Invoices</div>
          <div class="stat-change down"><i class="fas fa-arrow-down"></i> 2 new today</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green"><i class="fas fa-scale-balanced"></i></div>
        <div>
          <div class="stat-value">${stats.reconStatus}</div>
          <div class="stat-label">Reconciliation Status</div>
          <div class="stat-change up"><i class="fas fa-check"></i> Up to date</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon red"><i class="fas fa-money-check"></i></div>
        <div>
          <div class="stat-value">${stats.outstandingCheques}</div>
          <div class="stat-label">Outstanding Cheques</div>
          <div class="stat-change down"><i class="fas fa-clock"></i> 1 overdue</div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Today's Summary</h3>
            <p class="card-subtitle">Total posted: ${formatCurrency(stats.totalPostedToday)}</p>
          </div>
          <span class="badge badge-success"><i class="fas fa-circle-check"></i> All synced</span>
        </div>
        <div class="chart-container">
          <canvas id="dashboard-chart"></canvas>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Month-End Progress</h3>
          <span class="badge badge-warning">${stats.monthEndProgress}%</span>
        </div>
        <div style="margin-bottom: var(--sp-4);">
          <div class="progress-bar"><div class="progress-fill" style="width:${stats.monthEndProgress}%"></div></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-3);margin-top:var(--sp-4);">
          <div style="display:flex;align-items:center;gap:var(--sp-2);">
            <i class="fas fa-circle-check text-success" style="font-size:var(--text-sm)"></i>
            <span style="font-size:var(--text-sm);">Accruals posted</span>
          </div>
          <div style="display:flex;align-items:center;gap:var(--sp-2);">
            <i class="fas fa-circle-check text-success" style="font-size:var(--text-sm)"></i>
            <span style="font-size:var(--text-sm);">Prepayments done</span>
          </div>
          <div style="display:flex;align-items:center;gap:var(--sp-2);">
            <i class="fas fa-spinner fa-spin text-warning" style="font-size:var(--text-sm)"></i>
            <span style="font-size:var(--text-sm);">Misc entries</span>
          </div>
          <div style="display:flex;align-items:center;gap:var(--sp-2);">
            <i class="fas fa-circle text-muted" style="font-size:var(--text-xs)"></i>
            <span style="font-size:var(--text-sm);color:var(--text-muted);">Reports pending</span>
          </div>
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:var(--sp-6);">
      <div class="card-header">
        <h3 class="card-title">Recent Activity</h3>
        <a href="#auditlog" class="btn btn-ghost btn-sm">View All <i class="fas fa-arrow-right"></i></a>
      </div>
      <div class="activity-feed">
        ${recentActivity.map(a => `
          <div class="activity-item">
            <div class="activity-dot ${a.status === 'Success' ? 'green' : a.status === 'Warning' ? 'amber' : 'red'}"></div>
            <div>
              <div class="activity-text"><strong>${a.user}</strong> — ${a.action}: ${a.description}</div>
              <div class="activity-time">${a.timestamp}</div>
            </div>
            <div style="margin-left:auto;">${statusBadge(a.status)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function initDashboard() {
    const ctx = document.getElementById('dashboard-chart');
    if (!ctx) return;
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            datasets: [
                {
                    label: 'Expenses',
                    data: [4200, 3800, 5100, 2900, 6200],
                    backgroundColor: 'rgba(59,130,246,.6)',
                    borderRadius: 6,
                    borderSkipped: false,
                },
                {
                    label: 'Income',
                    data: [8500, 12000, 6700, 9200, 15000],
                    backgroundColor: 'rgba(16,185,129,.6)',
                    borderRadius: 6,
                    borderSkipped: false,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { position: 'top', labels: { color: '#94a3b8', font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle' } },
            },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#64748b', font: { family: 'Inter' } } },
                y: { grid: { color: 'rgba(255,255,255,.04)' }, ticks: { color: '#64748b', font: { family: 'Inter' }, callback: v => '£' + (v / 1000) + 'k' } },
            },
        },
    });
}

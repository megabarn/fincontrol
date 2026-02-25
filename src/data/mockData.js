// ======================================
// FinControl — Mock Data
// Realistic finance data for demo
// ======================================

// --- Nominal Code Mapping ---
export const NOMINAL_CODES = [
    { code: '4000', name: 'Sales Revenue', category: 'Income' },
    { code: '4100', name: 'Commission Income', category: 'Income' },
    { code: '5000', name: 'Cost of Sales', category: 'Direct Costs' },
    { code: '6000', name: 'Rent & Rates', category: 'Overheads' },
    { code: '6100', name: 'Utilities', category: 'Overheads' },
    { code: '6200', name: 'Insurance', category: 'Overheads' },
    { code: '6300', name: 'Office Supplies', category: 'Overheads' },
    { code: '6400', name: 'Telephone & Internet', category: 'Overheads' },
    { code: '6500', name: 'Travel & Subsistence', category: 'Overheads' },
    { code: '6600', name: 'Printing & Stationery', category: 'Overheads' },
    { code: '6700', name: 'Professional Fees', category: 'Overheads' },
    { code: '6800', name: 'Bank Charges', category: 'Overheads' },
    { code: '6900', name: 'Subscriptions', category: 'Overheads' },
    { code: '7000', name: 'Staff Salaries', category: 'Payroll' },
    { code: '7100', name: 'Employer NI', category: 'Payroll' },
    { code: '7200', name: 'Pension Contributions', category: 'Payroll' },
    { code: '7300', name: 'Staff Training', category: 'Payroll' },
    { code: '7500', name: 'Depreciation', category: 'Adjustments' },
    { code: '7600', name: 'Bad Debts', category: 'Adjustments' },
    { code: '7700', name: 'MYS Funding', category: 'Adjustments' },
    { code: '8000', name: 'Repairs & Maintenance', category: 'Overheads' },
    { code: '8100', name: 'IT & Software', category: 'Overheads' },
    { code: '8200', name: 'Marketing', category: 'Overheads' },
    { code: '9000', name: 'Suspense Account', category: 'Control' },
    { code: '9100', name: 'VAT Control', category: 'Control' },
];

// Narrative → Nominal code auto-mapping rules
export const NARRATIVE_RULES = [
    { keywords: ['rent', 'lease', 'property'], code: '6000' },
    { keywords: ['electric', 'gas', 'water', 'utility', 'energy'], code: '6100' },
    { keywords: ['insurance', 'premium', 'cover'], code: '6200' },
    { keywords: ['office', 'supplies', 'stationery', 'paper'], code: '6300' },
    { keywords: ['phone', 'telecom', 'internet', 'broadband', 'bt', 'vodafone'], code: '6400' },
    { keywords: ['travel', 'train', 'uber', 'taxi', 'fuel', 'mileage', 'hotel'], code: '6500' },
    { keywords: ['printing', 'post', 'royal mail', 'courier'], code: '6600' },
    { keywords: ['legal', 'solicitor', 'accountant', 'audit', 'consultant'], code: '6700' },
    { keywords: ['bank charge', 'transaction fee', 'overdraft', 'interest'], code: '6800' },
    { keywords: ['subscription', 'membership', 'license', 'saas'], code: '6900' },
    { keywords: ['salary', 'wages', 'payroll', 'paye'], code: '7000' },
    { keywords: ['national insurance', 'ni contribution', 'employer ni'], code: '7100' },
    { keywords: ['pension', 'nest', 'retirement'], code: '7200' },
    { keywords: ['training', 'course', 'seminar', 'cpd'], code: '7300' },
    { keywords: ['repair', 'maintenance', 'cleaning', 'plumber'], code: '8000' },
    { keywords: ['software', 'microsoft', 'adobe', 'cloud', 'hosting', 'aws'], code: '8100' },
    { keywords: ['marketing', 'advertising', 'google ads', 'social media'], code: '8200' },
    { keywords: ['mys', 'funding', 'grant'], code: '7700' },
];

// Auto-classify narrative to nominal code
export function classifyNarrative(narrative) {
    const lower = narrative.toLowerCase();
    for (const rule of NARRATIVE_RULES) {
        if (rule.keywords.some(k => lower.includes(k))) {
            const nom = NOMINAL_CODES.find(n => n.code === rule.code);
            return nom || null;
        }
    }
    return null;
}

// --- Mock Expense Transactions ---
export const MOCK_EXPENSES = [
    { date: '2026-02-24', narrative: 'BT Business Broadband - Feb', amount: -89.99, type: 'DD' },
    { date: '2026-02-24', narrative: 'Office Depot - A4 Paper & Toner', amount: -156.30, type: 'CARD' },
    { date: '2026-02-24', narrative: 'Thames Water - Quarterly', amount: -234.50, type: 'DD' },
    { date: '2026-02-24', narrative: 'Uber - Client Meeting Transport', amount: -18.50, type: 'CARD' },
    { date: '2026-02-24', narrative: 'Microsoft 365 Business Premium', amount: -264.00, type: 'DD' },
    { date: '2026-02-24', narrative: 'Landlord - Office Rent Feb', amount: -3500.00, type: 'BACS' },
    { date: '2026-02-24', narrative: 'HMRC - PAYE Month 11', amount: -8450.00, type: 'BACS' },
    { date: '2026-02-24', narrative: 'Aviva Insurance Premium', amount: -425.00, type: 'DD' },
    { date: '2026-02-24', narrative: 'Royal Mail - Parcel Postage', amount: -12.85, type: 'CARD' },
    { date: '2026-02-24', narrative: 'AWS Cloud Hosting - Feb', amount: -187.40, type: 'DD' },
    { date: '2026-02-24', narrative: 'Google Ads Campaign', amount: -500.00, type: 'CARD' },
    { date: '2026-02-24', narrative: 'Transaction Fee - BACS Payment', amount: -5.50, type: 'FEE' },
    { date: '2026-02-24', narrative: 'NEST Pension Contributions', amount: -1200.00, type: 'DD' },
    { date: '2026-02-24', narrative: 'Premier Inn - Conference Stay', amount: -129.00, type: 'CARD' },
    { date: '2026-02-24', narrative: 'Smith & Partners Legal Fees', amount: -750.00, type: 'BACS' },
];

// --- Mock Cheques ---
export const MOCK_CHEQUES = [
    { id: 'CHQ-001', number: '100234', payee: 'ABC Contractors Ltd', amount: 2400.00, issuedDate: '2026-02-10', status: 'Cleared', clearedDate: '2026-02-14' },
    { id: 'CHQ-002', number: '100235', payee: 'Johnson & Co Solicitors', amount: 1850.00, issuedDate: '2026-02-12', status: 'Cleared', clearedDate: '2026-02-16' },
    { id: 'CHQ-003', number: '100236', payee: 'City Council - Rates', amount: 3200.00, issuedDate: '2026-02-14', status: 'Pending', clearedDate: null },
    { id: 'CHQ-004', number: '100237', payee: 'Office World Supplies', amount: 487.50, issuedDate: '2026-02-15', status: 'Cleared', clearedDate: '2026-02-19' },
    { id: 'CHQ-005', number: '100238', payee: 'Premier Insurance Group', amount: 5600.00, issuedDate: '2026-02-17', status: 'Pending', clearedDate: null },
    { id: 'CHQ-006', number: '100239', payee: 'Metro Cleaning Services', amount: 320.00, issuedDate: '2026-02-18', status: 'Overdue', clearedDate: null },
    { id: 'CHQ-007', number: '100240', payee: 'TechServe IT Support', amount: 1150.00, issuedDate: '2026-02-20', status: 'Pending', clearedDate: null },
    { id: 'CHQ-008', number: '100241', payee: 'Green Energy Solutions', amount: 890.00, issuedDate: '2026-02-21', status: 'Cleared', clearedDate: '2026-02-24' },
];

// --- Mock Audit Log ---
export const MOCK_AUDIT_LOG = [
    { id: 'AUD-001', timestamp: '2026-02-24 09:15:32', user: 'James Bradford', action: 'Expense Posted', nominal: '6000', description: 'Office Rent Feb - £3,500.00', amount: 3500.00, status: 'Success' },
    { id: 'AUD-002', timestamp: '2026-02-24 09:16:01', user: 'James Bradford', action: 'Expense Posted', nominal: '6400', description: 'BT Broadband - £89.99', amount: 89.99, status: 'Success' },
    { id: 'AUD-003', timestamp: '2026-02-24 09:18:45', user: 'James Bradford', action: 'Invoice Uploaded', nominal: '-', description: 'Invoice from Thames Water uploaded', amount: 234.50, status: 'Success' },
    { id: 'AUD-004', timestamp: '2026-02-24 09:22:10', user: 'James Bradford', action: 'Reconciliation', nominal: '1200', description: 'Daily bank reconciliation completed', amount: 0, status: 'Success' },
    { id: 'AUD-005', timestamp: '2026-02-24 09:30:55', user: 'James Bradford', action: 'Cheque Cleared', nominal: '2100', description: 'CHQ-100234 cleared - ABC Contractors', amount: 2400.00, status: 'Success' },
    { id: 'AUD-006', timestamp: '2026-02-23 16:45:20', user: 'Sarah Mitchell', action: 'Payroll Posted', nominal: '7000', description: 'February Payroll - 12 employees', amount: 48500.00, status: 'Success' },
    { id: 'AUD-007', timestamp: '2026-02-23 16:50:33', user: 'Sarah Mitchell', action: 'Expense Posted', nominal: '6100', description: 'EDF Energy - £312.40', amount: 312.40, status: 'Success' },
    { id: 'AUD-008', timestamp: '2026-02-23 14:10:15', user: 'James Bradford', action: 'Report Generated', nominal: '-', description: 'Trial Balance - Feb 2026', amount: 0, status: 'Success' },
    { id: 'AUD-009', timestamp: '2026-02-22 11:20:40', user: 'James Bradford', action: 'Expense Posted', nominal: '6500', description: 'Travel - London meeting £245.00', amount: 245.00, status: 'Success' },
    { id: 'AUD-010', timestamp: '2026-02-22 10:05:18', user: 'Sarah Mitchell', action: 'CSV Upload', nominal: '-', description: 'Metro Bank statement uploaded', amount: 0, status: 'Success' },
    { id: 'AUD-011', timestamp: '2026-02-21 17:30:00', user: 'James Bradford', action: 'Month-End', nominal: '7500', description: 'Depreciation entry posted', amount: 1250.00, status: 'Success' },
    { id: 'AUD-012', timestamp: '2026-02-21 15:40:22', user: 'James Bradford', action: 'Accrual Posted', nominal: '6700', description: 'Legal fees accrual - Q1', amount: 2000.00, status: 'Success' },
    { id: 'AUD-013', timestamp: '2026-02-20 09:15:00', user: 'James Bradford', action: 'Reconciliation', nominal: '1200', description: 'Daily bank reconciliation completed', amount: 0, status: 'Warning' },
    { id: 'AUD-014', timestamp: '2026-02-20 09:10:00', user: 'Sarah Mitchell', action: 'Expense Rejected', nominal: '6300', description: 'Missing invoice - Office supplies £78.50', amount: 78.50, status: 'Error' },
];

// --- Mock Invoices ---
export const MOCK_INVOICES = [
    { id: 'INV-001', sender: 'Thames Water PLC', email: 'invoices@thameswater.co.uk', received: '2026-02-24 08:30:12', type: 'Utility Invoice', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Pending Review', amount: 234.50 },
    { id: 'INV-002', sender: 'Aviva Insurance', email: 'billing@aviva.co.uk', received: '2026-02-24 09:15:44', type: 'Insurance Premium', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Pending Review', amount: 425.00 },
    { id: 'INV-003', sender: 'Smith & Partners', email: 'accounts@smithpartners.co.uk', received: '2026-02-24 11:02:30', type: 'Legal Fees', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Pending Review', amount: 750.00 },
    { id: 'INV-004', sender: 'BT Business', email: 'billing@bt.com', received: '2026-02-23 14:20:10', type: 'Telecom Invoice', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Reviewed', amount: 89.99 },
    { id: 'INV-005', sender: 'AWS', email: 'noreply@amazon.com', received: '2026-02-23 06:00:00', type: 'Cloud Services', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Reviewed', amount: 187.40 },
    { id: 'INV-006', sender: 'Office Depot', email: 'statements@officedepot.co.uk', received: '2026-02-22 15:45:22', type: 'Office Supplies', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Reviewed', amount: 156.30 },
    { id: 'INV-007', sender: 'Metro Cleaning', email: 'billing@metrocleaning.co.uk', received: '2026-02-21 10:30:00', type: 'Cleaning Services', savedTo: 'SharePoint/Invoices/Feb-2026/', status: 'Reviewed', amount: 320.00 },
];

// --- Mock Reconciliation Data ---
export const MOCK_RECON_BANK = [
    { date: '2026-02-24', ref: 'DD-001', narrative: 'BT Business', amount: -89.99 },
    { date: '2026-02-24', ref: 'CARD-002', narrative: 'Office Depot', amount: -156.30 },
    { date: '2026-02-24', ref: 'DD-003', narrative: 'Thames Water', amount: -234.50 },
    { date: '2026-02-24', ref: 'BACS-004', narrative: 'Landlord Rent', amount: -3500.00 },
    { date: '2026-02-24', ref: 'DD-005', narrative: 'Microsoft 365', amount: -264.00 },
    { date: '2026-02-24', ref: 'BACS-006', narrative: 'HMRC PAYE', amount: -8450.00 },
    { date: '2026-02-24', ref: 'CHQ-100234', narrative: 'ABC Contractors', amount: -2400.00 },
    { date: '2026-02-24', ref: 'DEP-001', narrative: 'Client Payment - Acme Corp', amount: 15000.00 },
    { date: '2026-02-24', ref: 'DEP-002', narrative: 'Client Payment - Beta Ltd', amount: 7500.00 },
];

export const MOCK_RECON_LEDGER = [
    { date: '2026-02-24', ref: 'JNL-001', narrative: 'BT Business Broadband', amount: -89.99, nominal: '6400' },
    { date: '2026-02-24', ref: 'JNL-002', narrative: 'Office Depot Supplies', amount: -156.30, nominal: '6300' },
    { date: '2026-02-24', ref: 'JNL-003', narrative: 'Thames Water Quarterly', amount: -234.50, nominal: '6100' },
    { date: '2026-02-24', ref: 'JNL-004', narrative: 'Office Rent February', amount: -3500.00, nominal: '6000' },
    { date: '2026-02-24', ref: 'JNL-005', narrative: 'Microsoft 365 Premium', amount: -264.00, nominal: '8100' },
    { date: '2026-02-24', ref: 'JNL-006', narrative: 'HMRC PAYE Month 11', amount: -8450.00, nominal: '7000' },
    { date: '2026-02-24', ref: 'JNL-008', narrative: 'Client Payment - Acme Corp', amount: 15000.00, nominal: '1200' },
    { date: '2026-02-24', ref: 'JNL-009', narrative: 'Client Payment - Beta Ltd', amount: 7200.00, nominal: '1200' },
    // Intentionally missing CHQ to show as discrepancy, and Beta Ltd amount differs by 300
];

// --- Month-End Reports ---
export const MONTH_END_REPORTS = [
    { name: 'Trial Balance', description: 'Full trial balance report', icon: 'fa-scale-balanced' },
    { name: 'Profit & Loss', description: 'Income and expenditure statement', icon: 'fa-chart-pie' },
    { name: 'Balance Sheet', description: 'Assets, liabilities, and equity', icon: 'fa-building-columns' },
    { name: 'Aged Debtors', description: 'Outstanding receivables by age', icon: 'fa-clock' },
    { name: 'Aged Creditors', description: 'Outstanding payables by age', icon: 'fa-hourglass' },
    { name: 'Bank Summary', description: 'Bank account balances and transactions', icon: 'fa-landmark' },
    { name: 'VAT Return', description: 'VAT input/output summary', icon: 'fa-percent' },
    { name: 'Nominal Activity', description: 'Detailed nominal code transactions', icon: 'fa-list-check' },
    { name: 'Cash Flow Statement', description: 'Cash inflows and outflows', icon: 'fa-money-bill-wave' },
    { name: 'Management Accounts', description: 'Summary management report', icon: 'fa-briefcase' },
];

// --- Dashboard Stats ---
export const DASHBOARD_STATS = {
    todayEntries: 15,
    pendingInvoices: 3,
    reconStatus: 'Complete',
    outstandingCheques: 3,
    monthEndProgress: 72,
    totalPostedToday: 16892.54,
};

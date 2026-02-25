(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function a(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(s){if(s.ep)return;s.ep=!0;const i=a(s);fetch(s.href,i)}})();const te="modulepreload",ae=function(t){return"/fincontrol/"+t},H={},ne=function(e,a,n){let s=Promise.resolve();if(a&&a.length>0){let x=function(p){return Promise.all(p.map(f=>Promise.resolve(f).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};var d=x;document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=x(a.map(p=>{if(p=ae(p),p in H)return;H[p]=!0;const f=p.endsWith(".css"),w=f?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${w}`))return;const u=document.createElement("link");if(u.rel=f?"stylesheet":te,f||(u.as="script"),u.crossOrigin="",u.href=p,c&&u.setAttribute("nonce",c),document.head.appendChild(u),f)return new Promise((m,ee)=>{u.addEventListener("load",m),u.addEventListener("error",()=>ee(new Error(`Unable to preload CSS for ${p}`)))})}))}function i(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return s.then(o=>{for(const c of o||[])c.status==="rejected"&&i(c.reason);return e().catch(i)})},I=[{code:"4000",name:"Sales Revenue",category:"Income"},{code:"4100",name:"Commission Income",category:"Income"},{code:"5000",name:"Cost of Sales",category:"Direct Costs"},{code:"6000",name:"Rent & Rates",category:"Overheads"},{code:"6100",name:"Utilities",category:"Overheads"},{code:"6200",name:"Insurance",category:"Overheads"},{code:"6300",name:"Office Supplies",category:"Overheads"},{code:"6400",name:"Telephone & Internet",category:"Overheads"},{code:"6500",name:"Travel & Subsistence",category:"Overheads"},{code:"6600",name:"Printing & Stationery",category:"Overheads"},{code:"6700",name:"Professional Fees",category:"Overheads"},{code:"6800",name:"Bank Charges",category:"Overheads"},{code:"6900",name:"Subscriptions",category:"Overheads"},{code:"7000",name:"Staff Salaries",category:"Payroll"},{code:"7100",name:"Employer NI",category:"Payroll"},{code:"7200",name:"Pension Contributions",category:"Payroll"},{code:"7300",name:"Staff Training",category:"Payroll"},{code:"7500",name:"Depreciation",category:"Adjustments"},{code:"7600",name:"Bad Debts",category:"Adjustments"},{code:"7700",name:"MYS Funding",category:"Adjustments"},{code:"8000",name:"Repairs & Maintenance",category:"Overheads"},{code:"8100",name:"IT & Software",category:"Overheads"},{code:"8200",name:"Marketing",category:"Overheads"},{code:"9000",name:"Suspense Account",category:"Control"},{code:"9100",name:"VAT Control",category:"Control"}],se=[{keywords:["rent","lease","property"],code:"6000"},{keywords:["electric","gas","water","utility","energy"],code:"6100"},{keywords:["insurance","premium","cover"],code:"6200"},{keywords:["office","supplies","stationery","paper"],code:"6300"},{keywords:["phone","telecom","internet","broadband","bt","vodafone"],code:"6400"},{keywords:["travel","train","uber","taxi","fuel","mileage","hotel"],code:"6500"},{keywords:["printing","post","royal mail","courier"],code:"6600"},{keywords:["legal","solicitor","accountant","audit","consultant"],code:"6700"},{keywords:["bank charge","transaction fee","overdraft","interest"],code:"6800"},{keywords:["subscription","membership","license","saas"],code:"6900"},{keywords:["salary","wages","payroll","paye"],code:"7000"},{keywords:["national insurance","ni contribution","employer ni"],code:"7100"},{keywords:["pension","nest","retirement"],code:"7200"},{keywords:["training","course","seminar","cpd"],code:"7300"},{keywords:["repair","maintenance","cleaning","plumber"],code:"8000"},{keywords:["software","microsoft","adobe","cloud","hosting","aws"],code:"8100"},{keywords:["marketing","advertising","google ads","social media"],code:"8200"},{keywords:["mys","funding","grant"],code:"7700"}];function _(t){const e=t.toLowerCase();for(const a of se)if(a.keywords.some(n=>e.includes(n)))return I.find(s=>s.code===a.code)||null;return null}const ie=[{date:"2026-02-24",narrative:"BT Business Broadband - Feb",amount:-89.99,type:"DD"},{date:"2026-02-24",narrative:"Office Depot - A4 Paper & Toner",amount:-156.3,type:"CARD"},{date:"2026-02-24",narrative:"Thames Water - Quarterly",amount:-234.5,type:"DD"},{date:"2026-02-24",narrative:"Uber - Client Meeting Transport",amount:-18.5,type:"CARD"},{date:"2026-02-24",narrative:"Microsoft 365 Business Premium",amount:-264,type:"DD"},{date:"2026-02-24",narrative:"Landlord - Office Rent Feb",amount:-3500,type:"BACS"},{date:"2026-02-24",narrative:"HMRC - PAYE Month 11",amount:-8450,type:"BACS"},{date:"2026-02-24",narrative:"Aviva Insurance Premium",amount:-425,type:"DD"},{date:"2026-02-24",narrative:"Royal Mail - Parcel Postage",amount:-12.85,type:"CARD"},{date:"2026-02-24",narrative:"AWS Cloud Hosting - Feb",amount:-187.4,type:"DD"},{date:"2026-02-24",narrative:"Google Ads Campaign",amount:-500,type:"CARD"},{date:"2026-02-24",narrative:"Transaction Fee - BACS Payment",amount:-5.5,type:"FEE"},{date:"2026-02-24",narrative:"NEST Pension Contributions",amount:-1200,type:"DD"},{date:"2026-02-24",narrative:"Premier Inn - Conference Stay",amount:-129,type:"CARD"},{date:"2026-02-24",narrative:"Smith & Partners Legal Fees",amount:-750,type:"BACS"}],S=[{id:"CHQ-001",number:"100234",payee:"ABC Contractors Ltd",amount:2400,issuedDate:"2026-02-10",status:"Cleared",clearedDate:"2026-02-14"},{id:"CHQ-002",number:"100235",payee:"Johnson & Co Solicitors",amount:1850,issuedDate:"2026-02-12",status:"Cleared",clearedDate:"2026-02-16"},{id:"CHQ-003",number:"100236",payee:"City Council - Rates",amount:3200,issuedDate:"2026-02-14",status:"Pending",clearedDate:null},{id:"CHQ-004",number:"100237",payee:"Office World Supplies",amount:487.5,issuedDate:"2026-02-15",status:"Cleared",clearedDate:"2026-02-19"},{id:"CHQ-005",number:"100238",payee:"Premier Insurance Group",amount:5600,issuedDate:"2026-02-17",status:"Pending",clearedDate:null},{id:"CHQ-006",number:"100239",payee:"Metro Cleaning Services",amount:320,issuedDate:"2026-02-18",status:"Overdue",clearedDate:null},{id:"CHQ-007",number:"100240",payee:"TechServe IT Support",amount:1150,issuedDate:"2026-02-20",status:"Pending",clearedDate:null},{id:"CHQ-008",number:"100241",payee:"Green Energy Solutions",amount:890,issuedDate:"2026-02-21",status:"Cleared",clearedDate:"2026-02-24"}],J=[{id:"AUD-001",timestamp:"2026-02-24 09:15:32",user:"James Bradford",action:"Expense Posted",nominal:"6000",description:"Office Rent Feb - £3,500.00",amount:3500,status:"Success"},{id:"AUD-002",timestamp:"2026-02-24 09:16:01",user:"James Bradford",action:"Expense Posted",nominal:"6400",description:"BT Broadband - £89.99",amount:89.99,status:"Success"},{id:"AUD-003",timestamp:"2026-02-24 09:18:45",user:"James Bradford",action:"Invoice Uploaded",nominal:"-",description:"Invoice from Thames Water uploaded",amount:234.5,status:"Success"},{id:"AUD-004",timestamp:"2026-02-24 09:22:10",user:"James Bradford",action:"Reconciliation",nominal:"1200",description:"Daily bank reconciliation completed",amount:0,status:"Success"},{id:"AUD-005",timestamp:"2026-02-24 09:30:55",user:"James Bradford",action:"Cheque Cleared",nominal:"2100",description:"CHQ-100234 cleared - ABC Contractors",amount:2400,status:"Success"},{id:"AUD-006",timestamp:"2026-02-23 16:45:20",user:"Sarah Mitchell",action:"Payroll Posted",nominal:"7000",description:"February Payroll - 12 employees",amount:48500,status:"Success"},{id:"AUD-007",timestamp:"2026-02-23 16:50:33",user:"Sarah Mitchell",action:"Expense Posted",nominal:"6100",description:"EDF Energy - £312.40",amount:312.4,status:"Success"},{id:"AUD-008",timestamp:"2026-02-23 14:10:15",user:"James Bradford",action:"Report Generated",nominal:"-",description:"Trial Balance - Feb 2026",amount:0,status:"Success"},{id:"AUD-009",timestamp:"2026-02-22 11:20:40",user:"James Bradford",action:"Expense Posted",nominal:"6500",description:"Travel - London meeting £245.00",amount:245,status:"Success"},{id:"AUD-010",timestamp:"2026-02-22 10:05:18",user:"Sarah Mitchell",action:"CSV Upload",nominal:"-",description:"Metro Bank statement uploaded",amount:0,status:"Success"},{id:"AUD-011",timestamp:"2026-02-21 17:30:00",user:"James Bradford",action:"Month-End",nominal:"7500",description:"Depreciation entry posted",amount:1250,status:"Success"},{id:"AUD-012",timestamp:"2026-02-21 15:40:22",user:"James Bradford",action:"Accrual Posted",nominal:"6700",description:"Legal fees accrual - Q1",amount:2e3,status:"Success"},{id:"AUD-013",timestamp:"2026-02-20 09:15:00",user:"James Bradford",action:"Reconciliation",nominal:"1200",description:"Daily bank reconciliation completed",amount:0,status:"Warning"},{id:"AUD-014",timestamp:"2026-02-20 09:10:00",user:"Sarah Mitchell",action:"Expense Rejected",nominal:"6300",description:"Missing invoice - Office supplies £78.50",amount:78.5,status:"Error"}],C=[{id:"INV-001",sender:"Thames Water PLC",email:"invoices@thameswater.co.uk",received:"2026-02-24 08:30:12",type:"Utility Invoice",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Pending Review",amount:234.5},{id:"INV-002",sender:"Aviva Insurance",email:"billing@aviva.co.uk",received:"2026-02-24 09:15:44",type:"Insurance Premium",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Pending Review",amount:425},{id:"INV-003",sender:"Smith & Partners",email:"accounts@smithpartners.co.uk",received:"2026-02-24 11:02:30",type:"Legal Fees",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Pending Review",amount:750},{id:"INV-004",sender:"BT Business",email:"billing@bt.com",received:"2026-02-23 14:20:10",type:"Telecom Invoice",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Reviewed",amount:89.99},{id:"INV-005",sender:"AWS",email:"noreply@amazon.com",received:"2026-02-23 06:00:00",type:"Cloud Services",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Reviewed",amount:187.4},{id:"INV-006",sender:"Office Depot",email:"statements@officedepot.co.uk",received:"2026-02-22 15:45:22",type:"Office Supplies",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Reviewed",amount:156.3},{id:"INV-007",sender:"Metro Cleaning",email:"billing@metrocleaning.co.uk",received:"2026-02-21 10:30:00",type:"Cleaning Services",savedTo:"SharePoint/Invoices/Feb-2026/",status:"Reviewed",amount:320}],oe=[{date:"2026-02-24",ref:"DD-001",narrative:"BT Business",amount:-89.99},{date:"2026-02-24",ref:"CARD-002",narrative:"Office Depot",amount:-156.3},{date:"2026-02-24",ref:"DD-003",narrative:"Thames Water",amount:-234.5},{date:"2026-02-24",ref:"BACS-004",narrative:"Landlord Rent",amount:-3500},{date:"2026-02-24",ref:"DD-005",narrative:"Microsoft 365",amount:-264},{date:"2026-02-24",ref:"BACS-006",narrative:"HMRC PAYE",amount:-8450},{date:"2026-02-24",ref:"CHQ-100234",narrative:"ABC Contractors",amount:-2400},{date:"2026-02-24",ref:"DEP-001",narrative:"Client Payment - Acme Corp",amount:15e3},{date:"2026-02-24",ref:"DEP-002",narrative:"Client Payment - Beta Ltd",amount:7500}],z=[{date:"2026-02-24",ref:"JNL-001",narrative:"BT Business Broadband",amount:-89.99,nominal:"6400"},{date:"2026-02-24",ref:"JNL-002",narrative:"Office Depot Supplies",amount:-156.3,nominal:"6300"},{date:"2026-02-24",ref:"JNL-003",narrative:"Thames Water Quarterly",amount:-234.5,nominal:"6100"},{date:"2026-02-24",ref:"JNL-004",narrative:"Office Rent February",amount:-3500,nominal:"6000"},{date:"2026-02-24",ref:"JNL-005",narrative:"Microsoft 365 Premium",amount:-264,nominal:"8100"},{date:"2026-02-24",ref:"JNL-006",narrative:"HMRC PAYE Month 11",amount:-8450,nominal:"7000"},{date:"2026-02-24",ref:"JNL-008",narrative:"Client Payment - Acme Corp",amount:15e3,nominal:"1200"},{date:"2026-02-24",ref:"JNL-009",narrative:"Client Payment - Beta Ltd",amount:7200,nominal:"1200"}],D=[{name:"Trial Balance",description:"Full trial balance report",icon:"fa-scale-balanced"},{name:"Profit & Loss",description:"Income and expenditure statement",icon:"fa-chart-pie"},{name:"Balance Sheet",description:"Assets, liabilities, and equity",icon:"fa-building-columns"},{name:"Aged Debtors",description:"Outstanding receivables by age",icon:"fa-clock"},{name:"Aged Creditors",description:"Outstanding payables by age",icon:"fa-hourglass"},{name:"Bank Summary",description:"Bank account balances and transactions",icon:"fa-landmark"},{name:"VAT Return",description:"VAT input/output summary",icon:"fa-percent"},{name:"Nominal Activity",description:"Detailed nominal code transactions",icon:"fa-list-check"},{name:"Cash Flow Statement",description:"Cash inflows and outflows",icon:"fa-money-bill-wave"},{name:"Management Accounts",description:"Summary management report",icon:"fa-briefcase"}],de={todayEntries:15,pendingInvoices:3,reconStatus:"Complete",outstandingCheques:3,monthEndProgress:72,totalPostedToday:16892.54};function l(t,e="success"){const a=document.getElementById("toast-container"),n={success:"fa-circle-check",error:"fa-circle-xmark",warning:"fa-triangle-exclamation",info:"fa-circle-info"},s=document.createElement("div");s.className=`toast toast-${e}`,s.innerHTML=`
    <i class="fas ${n[e]} toast-icon"></i>
    <span class="toast-msg">${t}</span>
    <button class="toast-close" onclick="this.parentElement.classList.add('toast-out'); setTimeout(()=>this.parentElement.remove(),300)">
      <i class="fas fa-xmark"></i>
    </button>
  `,a.appendChild(s),setTimeout(()=>{s.classList.add("toast-out"),setTimeout(()=>s.remove(),300)},4e3)}function M(t,e,a=[]){const n=document.getElementById("modal-overlay"),s=document.getElementById("modal-card");let i="";return a.length&&(i=`<div class="modal-actions">${a.map(d=>`<button class="btn ${d.class||"btn-secondary"}" id="${d.id}">${d.label}</button>`).join("")}</div>`),s.innerHTML=`
    <div class="modal-header">
      <h3 class="modal-title">${t}</h3>
      <button class="modal-close" id="modal-close-btn"><i class="fas fa-xmark"></i></button>
    </div>
    <div class="modal-body">${e}</div>
    ${i}
  `,n.classList.remove("hidden"),document.getElementById("modal-close-btn").onclick=()=>$(),n.onclick=d=>{d.target===n&&$()},s}function $(){document.getElementById("modal-overlay").classList.add("hidden")}function O(t,e,a={}){const{id:n="",emptyMessage:s="No data available"}=a;return e.length?`
    <div class="table-wrapper" ${n?`id="${n}"`:""}>
      <table>
        <thead><tr>${t.map(i=>`<th>${i.label}</th>`).join("")}</tr></thead>
        <tbody>${e.map(i=>`<tr>${t.map(d=>`<td>${d.render?d.render(i):i[d.key]??""}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
  `:`<div class="empty-state"><i class="fas fa-inbox"></i><h3>${s}</h3></div>`}function r(t){const a="£"+Math.abs(t).toLocaleString("en-GB",{minimumFractionDigits:2,maximumFractionDigits:2});return t<0?`-${a}`:a}function L(t){return t?new Date(t).toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}):"-"}function v(t){return`<span class="badge ${{Success:"badge-success",Cleared:"badge-success",Reviewed:"badge-success",Complete:"badge-success",Posted:"badge-success",Pending:"badge-warning","Pending Review":"badge-warning","In Progress":"badge-warning",Error:"badge-danger",Overdue:"badge-danger",Rejected:"badge-danger",Warning:"badge-info"}[t]||"badge-neutral"}">${t}</span>`}function h(t=1500){return new Promise(e=>setTimeout(e,t))}function G(t,e,a){const n=[e.join(","),...a.map(o=>o.join(","))].join(`
`),s=new Blob([n],{type:"text/csv"}),i=URL.createObjectURL(s),d=document.createElement("a");d.href=i,d.download=t,d.click(),URL.revokeObjectURL(i)}function Q(t,e,a){const n=`${e}
${"=".repeat(e.length)}

Generated: ${new Date().toLocaleString()}

${a}`,s=new Blob([n],{type:"text/plain"}),i=URL.createObjectURL(s),d=document.createElement("a");d.href=i,d.download=t.replace(".pdf",".txt"),d.click(),URL.revokeObjectURL(i)}function N(t,e){t&&(t.addEventListener("click",()=>{const a=document.createElement("input");a.type="file",a.accept=".csv",a.onchange=n=>{n.target.files[0]&&e(n.target.files[0])},a.click()}),t.addEventListener("dragover",a=>{a.preventDefault(),t.classList.add("drag-over")}),t.addEventListener("dragleave",()=>t.classList.remove("drag-over")),t.addEventListener("drop",a=>{a.preventDefault(),t.classList.remove("drag-over");const n=a.dataTransfer.files[0];n&&n.name.endsWith(".csv")&&e(n)}))}let B=[];function y(t){B.unshift({id:`AUD-${String(100+B.length).padStart(3,"0")}`,timestamp:new Date().toISOString().replace("T"," ").slice(0,19),user:"James Bradford",status:"Success",...t})}function W(){return B}const re=Object.freeze(Object.defineProperty({__proto__:null,addAuditEntry:y,downloadCSV:G,downloadPDF:Q,formatCurrency:r,formatDate:L,getCustomAuditEntries:W,hideModal:$,renderTable:O,setupDropzone:N,showModal:M,showToast:l,simulateAPI:h,statusBadge:v},Symbol.toStringTag,{value:"Module"}));function le(){const t=de,e=J.slice(0,6);return`
    <div class="stat-grid">
      <div class="stat-card">
        <div class="stat-icon blue"><i class="fas fa-file-lines"></i></div>
        <div>
          <div class="stat-value">${t.todayEntries}</div>
          <div class="stat-label">Entries Today</div>
          <div class="stat-change up"><i class="fas fa-arrow-up"></i> 12% vs yesterday</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amber"><i class="fas fa-file-invoice"></i></div>
        <div>
          <div class="stat-value">${t.pendingInvoices}</div>
          <div class="stat-label">Pending Invoices</div>
          <div class="stat-change down"><i class="fas fa-arrow-down"></i> 2 new today</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon green"><i class="fas fa-scale-balanced"></i></div>
        <div>
          <div class="stat-value">${t.reconStatus}</div>
          <div class="stat-label">Reconciliation Status</div>
          <div class="stat-change up"><i class="fas fa-check"></i> Up to date</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon red"><i class="fas fa-money-check"></i></div>
        <div>
          <div class="stat-value">${t.outstandingCheques}</div>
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
            <p class="card-subtitle">Total posted: ${r(t.totalPostedToday)}</p>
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
          <span class="badge badge-warning">${t.monthEndProgress}%</span>
        </div>
        <div style="margin-bottom: var(--sp-4);">
          <div class="progress-bar"><div class="progress-fill" style="width:${t.monthEndProgress}%"></div></div>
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
        ${e.map(a=>`
          <div class="activity-item">
            <div class="activity-dot ${a.status==="Success"?"green":a.status==="Warning"?"amber":"red"}"></div>
            <div>
              <div class="activity-text"><strong>${a.user}</strong> — ${a.action}: ${a.description}</div>
              <div class="activity-time">${a.timestamp}</div>
            </div>
            <div style="margin-left:auto;">${v(a.status)}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `}function ce(){const t=document.getElementById("dashboard-chart");t&&new Chart(t,{type:"bar",data:{labels:["Mon","Tue","Wed","Thu","Fri"],datasets:[{label:"Expenses",data:[4200,3800,5100,2900,6200],backgroundColor:"rgba(59,130,246,.6)",borderRadius:6,borderSkipped:!1},{label:"Income",data:[8500,12e3,6700,9200,15e3],backgroundColor:"rgba(16,185,129,.6)",borderRadius:6,borderSkipped:!1}]},options:{responsive:!0,maintainAspectRatio:!1,plugins:{legend:{position:"top",labels:{color:"#94a3b8",font:{family:"Inter",size:12},usePointStyle:!0,pointStyle:"circle"}}},scales:{x:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#64748b",font:{family:"Inter"}}},y:{grid:{color:"rgba(255,255,255,.04)"},ticks:{color:"#64748b",font:{family:"Inter"},callback:e=>"£"+e/1e3+"k"}}}}})}let g=[];function ue(){return g=[],`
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
  `}function pe(){const t=document.getElementById("expense-dropzone");N(t,ve),document.getElementById("expenses-demo-btn")?.addEventListener("click",()=>{me()})}function me(){g=ie.map((t,e)=>{const a=_(t.narrative);return{...t,id:e,nominalCode:a?a.code:"",nominalName:a?a.name:"Unclassified",hasInvoice:!1,invoiceDate:"",invoiceForDate:"",posted:!1}}),k(),l("Demo data loaded — 15 transactions classified by AI","info")}function ve(t){Papa.parse(t,{header:!0,skipEmptyLines:!0,complete:e=>{g=e.data.map((a,n)=>{const s=a.Narrative||a.Description||a.narrative||a.description||Object.values(a)[1]||"",i=parseFloat(a.Amount||a.amount||a.Debit||Object.values(a)[2]||0),d=a.Date||a.date||a["Transaction Date"]||Object.values(a)[0]||"",o=_(s);return{date:d,narrative:s,amount:i,type:a.Type||a.type||"TXN",id:n,nominalCode:o?o.code:"",nominalName:o?o.name:"Unclassified",hasInvoice:!1,invoiceDate:"",invoiceForDate:"",posted:!1}}),k(),l(`Parsed ${g.length} transactions from CSV`,"success")},error:()=>l("Failed to parse CSV file","error")})}function k(){const t=document.getElementById("expense-results"),e=document.getElementById("expense-tbody"),a=document.getElementById("expense-count");t.classList.remove("hidden"),a.textContent=`${g.length} transactions found • ${g.filter(n=>n.nominalCode).length} auto-classified`,e.innerHTML=g.map(n=>`
    <tr id="exp-row-${n.id}" class="${n.posted?"recon-match":""}">
      <td>${n.date}</td>
      <td style="max-width:250px;">${n.narrative}</td>
      <td style="font-weight:600;${n.amount<0?"color:var(--danger)":"color:var(--success)"}">${r(n.amount)}</td>
      <td><span class="badge badge-neutral">${n.type}</span></td>
      <td>
        <select class="nom-select" data-id="${n.id}" style="padding:6px 8px;font-size:var(--text-xs);min-width:140px;">
          <option value="">Select...</option>
          ${I.map(s=>`<option value="${s.code}" ${s.code===n.nominalCode?"selected":""}>${s.code} - ${s.name}</option>`).join("")}
        </select>
      </td>
      <td>
        <button class="btn btn-ghost btn-sm invoice-btn" data-id="${n.id}">
          ${n.hasInvoice?'<i class="fas fa-file-circle-check text-success"></i>':'<i class="fas fa-plus"></i> Add'}
        </button>
      </td>
      <td>${n.posted?v("Posted"):v("Pending")}</td>
      <td>
        ${n.posted?'<span style="color:var(--text-dim);">Done</span>':`<button class="btn btn-primary btn-sm post-single-btn" data-id="${n.id}"><i class="fas fa-paper-plane"></i></button>`}
      </td>
    </tr>
  `).join(""),e.querySelectorAll(".nom-select").forEach(n=>{n.addEventListener("change",s=>{const i=parseInt(s.target.dataset.id),d=g.find(c=>c.id===i),o=I.find(c=>c.code===s.target.value);d.nominalCode=s.target.value,d.nominalName=o?o.name:"Unclassified"})}),e.querySelectorAll(".invoice-btn").forEach(n=>{n.addEventListener("click",s=>{const i=parseInt(s.currentTarget.dataset.id);ge(i)})}),e.querySelectorAll(".post-single-btn").forEach(n=>{n.addEventListener("click",async s=>{const i=parseInt(s.currentTarget.dataset.id);await ye(i)})}),document.getElementById("post-all-btn")?.addEventListener("click",fe)}function ge(t){const e=g.find(n=>n.id===t),a=M("Upload Invoice",`
    <p style="margin-bottom:var(--sp-4);color:var(--text-secondary);font-size:var(--text-sm);">
      <strong>${e.narrative}</strong> — ${r(e.amount)}
    </p>
    <div class="form-group">
      <label>Invoice Date</label>
      <input type="date" id="modal-inv-date" value="${e.invoiceDate}" />
    </div>
    <div class="form-group">
      <label>Invoice For Date (Period)</label>
      <input type="date" id="modal-inv-for-date" value="${e.invoiceForDate}" />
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
  `,[{id:"modal-inv-cancel",label:"Cancel",class:"btn-secondary"},{id:"modal-inv-save",label:"Save Invoice",class:"btn-primary"}]);a.querySelector("#modal-inv-cancel").onclick=$,a.querySelector("#modal-inv-save").onclick=()=>{e.invoiceDate=a.querySelector("#modal-inv-date").value,e.invoiceForDate=a.querySelector("#modal-inv-for-date").value,e.hasInvoice=!0,$(),k(),l("Invoice attached successfully","success")}}async function ye(t){const e=g.find(s=>s.id===t);if(!e.nominalCode){l("Please select a nominal code first","warning");return}const n=document.getElementById(`exp-row-${t}`).querySelector(".post-single-btn");n.innerHTML='<span class="spinner"></span>',n.disabled=!0,await h(1200),e.posted=!0,y({action:"Expense Posted",nominal:e.nominalCode,description:`${e.narrative} — ${r(e.amount)}`,amount:Math.abs(e.amount)}),k(),l(`Posted: ${e.narrative} → ${e.nominalCode}`,"success")}async function fe(){const t=g.filter(n=>!n.posted&&n.nominalCode);if(!t.length){l("No transactions to post","warning");return}const e=document.getElementById("post-all-btn");e.innerHTML='<span class="spinner"></span> Posting...',e.disabled=!0;for(const n of t)await h(400),n.posted=!0,y({action:"Expense Posted",nominal:n.nominalCode,description:`${n.narrative} — ${r(n.amount)}`,amount:Math.abs(n.amount)});k(),e.innerHTML='<i class="fas fa-circle-check"></i> All Posted',document.getElementById("expense-posted").classList.remove("hidden"),document.getElementById("posted-summary").textContent=`${t.length} entries posted to Sercle successfully`,document.getElementById("posted-results").innerHTML=`
    <table>
      <thead><tr><th>Narrative</th><th>Nominal</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody>${t.map(n=>`
        <tr>
          <td>${n.narrative}</td>
          <td>${n.nominalCode} - ${n.nominalName}</td>
          <td style="font-weight:600;">${r(n.amount)}</td>
          <td>${v("Success")}</td>
        </tr>
      `).join("")}</tbody>
    </table>
  `,l(`${t.length} transactions posted to Sercle! Audit log updated.`,"success")}let b=[],E=[];function be(){return b=[],E=[],`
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
            ${I.map(t=>`<option value="${t.code}">${t.code} - ${t.name}</option>`).join("")}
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
  `}function he(){N(document.getElementById("recon-bank-dropzone"),t=>{Papa.parse(t,{header:!0,skipEmptyLines:!0,complete:e=>{b=e.data.map(a=>({date:a.Date||Object.values(a)[0],ref:a.Reference||a.Ref||Object.values(a)[1]||"",narrative:a.Narrative||a.Description||Object.values(a)[2]||"",amount:parseFloat(a.Amount||Object.values(a)[3]||0)})),document.getElementById("recon-bank-status").innerHTML=`<span class="badge badge-success"><i class="fas fa-check"></i> ${b.length} items loaded</span>`,l(`Loaded ${b.length} bank transactions`,"success"),E.length&&A()}})}),document.getElementById("recon-pull-btn")?.addEventListener("click",async()=>{const t=document.getElementById("recon-pull-btn");t.innerHTML='<span class="spinner"></span> Pulling...',t.disabled=!0,await h(1500),E=[...z],t.innerHTML='<i class="fas fa-circle-check"></i> Pulled',t.disabled=!1,l(`Pulled ${E.length} ledger entries from Sercle`,"success"),b.length&&A()}),document.getElementById("recon-demo-btn")?.addEventListener("click",async()=>{b=[...oe],E=[...z],document.getElementById("recon-bank-status").innerHTML=`<span class="badge badge-success"><i class="fas fa-check"></i> ${b.length} items loaded</span>`,l("Demo reconciliation data loaded","info"),A()})}function A(){document.getElementById("recon-results").classList.remove("hidden");const e=document.getElementById("recon-bank-table"),a=document.getElementById("recon-ledger-table"),n=b.reduce((o,c)=>o+c.amount,0),s=E.reduce((o,c)=>o+c.amount,0);e.innerHTML=`<table>
    <thead><tr><th>Ref</th><th>Narrative</th><th>Amount</th></tr></thead>
    <tbody>${b.map(o=>`<tr><td style="font-size:var(--text-xs);">${o.ref}</td><td>${o.narrative}</td><td style="font-weight:600;${o.amount<0?"color:var(--danger)":"color:var(--success)"}">${r(o.amount)}</td></tr>`).join("")}</tbody>
  </table>`,document.getElementById("recon-bank-total").innerHTML=`Total: <span style="color:${n<0?"var(--danger)":"var(--success)"}">${r(n)}</span>`,a.innerHTML=`<table>
    <thead><tr><th>Ref</th><th>Narrative</th><th>Amount</th></tr></thead>
    <tbody>${E.map(o=>`<tr><td style="font-size:var(--text-xs);">${o.ref}</td><td>${o.narrative}</td><td style="font-weight:600;${o.amount<0?"color:var(--danger)":"color:var(--success)"}">${r(o.amount)}</td></tr>`).join("")}</tbody>
  </table>`,document.getElementById("recon-ledger-total").innerHTML=`Total: <span style="color:${s<0?"var(--danger)":"var(--success)"}">${r(s)}</span>`;const i=[],d=n-s;Math.abs(d)>.01&&i.push({type:"Balance Difference",detail:`Bank total (${r(n)}) differs from ledger (${r(s)}) by ${r(d)}`}),b.forEach(o=>{E.find(x=>Math.abs(x.amount-o.amount)<.01)||i.push({type:"Unmatched Bank Item",detail:`${o.narrative}: ${r(o.amount)} — not found in ledger`})}),i.length&&(document.getElementById("recon-discrepancies").classList.remove("hidden"),document.getElementById("recon-discrepancy-list").innerHTML=i.map(o=>`
      <div style="display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-3);background:var(--warning-light);border-radius:var(--radius);margin-bottom:var(--sp-2);">
        <i class="fas fa-exclamation-circle" style="color:var(--warning);"></i>
        <div>
          <strong style="font-size:var(--text-sm);">${o.type}</strong>
          <p style="font-size:var(--text-xs);color:var(--text-secondary);">${o.detail}</p>
        </div>
      </div>
    `).join("")),document.getElementById("recon-complete-btn")?.addEventListener("click",async()=>{const o=M("Reconcile Cheques?",`
      <p style="color:var(--text-secondary);margin-bottom:var(--sp-4);">
        Would you like to reconcile cheques from the bank statement before completing?
      </p>
      <p style="font-size:var(--text-sm);color:var(--text-muted);">
        This will detect cleared cheques, update the Excel Online register, and flag any late or uncleared items.
      </p>
    `,[{id:"recon-cheque-no",label:"Skip — Complete Now",class:"btn-secondary"},{id:"recon-cheque-yes",label:"Yes — Reconcile Cheques",class:"btn-primary"}]);o.querySelector("#recon-cheque-no").onclick=async()=>{$(),await U(!1)},o.querySelector("#recon-cheque-yes").onclick=async()=>{$(),await U(!0)}}),document.getElementById("recon-download-btn")?.addEventListener("click",()=>{l("Reconciliation template downloaded","success")})}async function U(t){const e=document.getElementById("recon-complete-btn");e.innerHTML='<span class="spinner"></span> Processing...',e.disabled=!0,await h(2e3),t&&(l("2 cheques matched and cleared in Excel Online register","success"),y({action:"Cheque Reconciled",nominal:"1200",description:"CHQ-100234, CHQ-100235 cleared",amount:0})),y({action:"Reconciliation",nominal:"1200",description:"Daily bank reconciliation completed",amount:0}),e.innerHTML='<i class="fas fa-circle-check"></i> Completed',l("Reconciliation complete! Audit log updated.","success")}function Ee(){const t=S.filter(s=>s.status==="Cleared").length,e=S.filter(s=>s.status==="Pending").length,a=S.filter(s=>s.status==="Overdue").length,n=S.filter(s=>s.status!=="Cleared").reduce((s,i)=>s+i.amount,0);return`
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
        <div><div class="stat-value">${t}</div><div class="stat-label">Cleared</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon amber"><i class="fas fa-clock"></i></div>
        <div><div class="stat-value">${e}</div><div class="stat-label">Pending</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon red"><i class="fas fa-exclamation-triangle"></i></div>
        <div><div class="stat-value">${a}</div><div class="stat-label">Overdue</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon blue"><i class="fas fa-sterling-sign"></i></div>
        <div><div class="stat-value">${r(n)}</div><div class="stat-label">Outstanding Total</div></div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <h3 class="card-title">Cheque Details</h3>
        <div style="display:flex;gap:var(--sp-3);">
          <button class="btn btn-ghost btn-sm" id="cheque-export-btn"><i class="fas fa-file-csv"></i> Export CSV</button>
        </div>
      </div>
      ${O([{key:"number",label:"Cheque No."},{key:"payee",label:"Payee"},{key:"amount",label:"Amount",render:s=>`<span style="font-weight:600;">${r(s.amount)}</span>`},{key:"issuedDate",label:"Issued",render:s=>L(s.issuedDate)},{key:"clearedDate",label:"Cleared",render:s=>s.clearedDate?L(s.clearedDate):'<span style="color:var(--text-dim);">—</span>'},{key:"status",label:"Status",render:s=>v(s.status)}],S)}
    </div>
  `}function xe(){document.getElementById("cheque-sync-btn")?.addEventListener("click",async()=>{const t=document.getElementById("cheque-sync-btn");t.innerHTML='<span class="spinner"></span> Syncing...',t.disabled=!0,await new Promise(e=>setTimeout(e,1500)),t.innerHTML='<i class="fas fa-circle-check"></i> Synced',t.disabled=!1,y({action:"Cheque Sync",nominal:"2100",description:"Cheque register synced from Sercle",amount:0}),l("Cheque register synced from Sercle and updated in Excel Online","success")}),document.getElementById("cheque-export-btn")?.addEventListener("click",()=>{l("Cheque register exported as CSV","success")})}function we(){return`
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
  `}function $e(){document.getElementById("payroll-generate-btn")?.addEventListener("click",Se)}function Se(){const t=parseFloat(document.getElementById("payroll-gross").value)||0,e=parseFloat(document.getElementById("payroll-tax").value)||0,a=parseFloat(document.getElementById("payroll-eni").value)||0,n=parseFloat(document.getElementById("payroll-erni").value)||0,s=parseFloat(document.getElementById("payroll-pension").value)||0,i=parseFloat(document.getElementById("payroll-net").value)||0,d=document.getElementById("payroll-from").value,o=document.getElementById("payroll-to").value,c=[{nominal:"7000",name:"Staff Salaries",dr:t,cr:0,type:"Debit"},{nominal:"7100",name:"Employer NI",dr:n,cr:0,type:"Debit"},{nominal:"7200",name:"Pension Contributions",dr:s,cr:0,type:"Debit"},{nominal:"2210",name:"PAYE Control",dr:0,cr:e,type:"Credit"},{nominal:"2220",name:"NI Control (Employee)",dr:0,cr:a,type:"Credit"},{nominal:"2230",name:"NI Control (Employer)",dr:0,cr:n,type:"Credit"},{nominal:"2240",name:"Pension Control",dr:0,cr:s,type:"Credit"},{nominal:"1200",name:"Bank Account (Net Pay)",dr:0,cr:i,type:"Credit"}],x=c.reduce((u,m)=>u+m.dr,0),p=c.reduce((u,m)=>u+m.cr,0),f=Math.abs(x-p)<.01,w=document.getElementById("payroll-entries-list");w.innerHTML=`
    <div style="margin-bottom:var(--sp-4);display:flex;align-items:center;justify-content:space-between;">
      <span style="font-size:var(--text-sm);color:var(--text-muted);">Period: ${d} to ${o}</span>
      ${f?'<span class="badge badge-success"><i class="fas fa-check"></i> Balanced</span>':'<span class="badge badge-danger"><i class="fas fa-xmark"></i> Unbalanced</span>'}
    </div>
    <table>
      <thead><tr><th>Nominal</th><th>Account</th><th>Debit (£)</th><th>Credit (£)</th></tr></thead>
      <tbody>
        ${c.map(u=>`
          <tr>
            <td><span class="badge badge-neutral">${u.nominal}</span></td>
            <td>${u.name}</td>
            <td style="font-weight:600;${u.dr>0?"color:var(--success)":""}">${u.dr>0?r(u.dr):""}</td>
            <td style="font-weight:600;${u.cr>0?"color:var(--danger)":""}">${u.cr>0?r(u.cr):""}</td>
          </tr>
        `).join("")}
        <tr style="border-top:2px solid var(--border);font-weight:800;">
          <td colspan="2">TOTALS</td>
          <td style="color:var(--success);">${r(x)}</td>
          <td style="color:var(--danger);">${r(p)}</td>
        </tr>
      </tbody>
    </table>
  `,document.getElementById("payroll-post-section").classList.remove("hidden"),document.getElementById("payroll-post-btn")?.addEventListener("click",async()=>{const u=document.getElementById("payroll-post-btn");u.innerHTML='<span class="spinner"></span> Posting to Sercle...',u.disabled=!0,await h(2e3),c.forEach(m=>{y({action:"Payroll Posted",nominal:m.nominal,description:`${m.name}: ${m.dr>0?"DR "+r(m.dr):"CR "+r(m.cr)}`,amount:m.dr||m.cr})}),u.innerHTML='<i class="fas fa-circle-check"></i> Posted Successfully',l(`${c.length} payroll journal entries posted to Sercle! Audit log updated.`,"success")}),l(`${c.length} journal entries generated — ${f?"balanced":"UNBALANCED!"}`,f?"success":"warning")}function Ce(){return`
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
              <td style="font-weight:600;">${r(2e3)}</td>
              <td>Jan-Mar 2026</td><td>${v("Pending")}</td>
            </tr>
            <tr>
              <td><span class="badge badge-info">Accrual</span></td>
              <td>6100</td><td>Electricity - Estimated Feb usage</td>
              <td style="font-weight:600;">${r(320)}</td>
              <td>Feb 2026</td><td>${v("Pending")}</td>
            </tr>
            <tr>
              <td><span class="badge badge-warning">Prepayment</span></td>
              <td>6200</td><td>Aviva Insurance - Annual Premium</td>
              <td style="font-weight:600;">${r(5100)}</td>
              <td>Jan 2026 - Dec 2026</td><td>${v("Pending")}</td>
            </tr>
            <tr>
              <td><span class="badge badge-warning">Prepayment</span></td>
              <td>8100</td><td>Microsoft 365 - Annual License</td>
              <td style="font-weight:600;">${r(3168)}</td>
              <td>Mar 2026 - Feb 2027</td><td>${v("Pending")}</td>
            </tr>
            <tr>
              <td><span class="badge badge-info">Accrual</span></td>
              <td>6700</td><td>Audit Fees - Year End Provision</td>
              <td style="font-weight:600;">${r(4500)}</td>
              <td>Apr 2025 - Mar 2026</td><td>${v("Pending")}</td>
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
                ${I.map(t=>`<option value="${t.code}">${t.code} - ${t.name}</option>`).join("")}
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
          ${D.map((t,e)=>`
            <div class="card" style="padding:var(--sp-4);cursor:pointer;transition:all var(--t-fast);" id="report-card-${e}">
              <div style="display:flex;align-items:center;gap:var(--sp-3);">
                <div class="stat-icon blue" style="width:40px;height:40px;font-size:var(--text-base);">
                  <i class="fas ${t.icon}"></i>
                </div>
                <div style="flex:1;min-width:0;">
                  <div style="font-weight:600;font-size:var(--text-sm);">${t.name}</div>
                  <div style="font-size:var(--text-xs);color:var(--text-dim);">${t.description}</div>
                </div>
                <span class="badge badge-neutral" id="report-status-${e}">Ready</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `}function Ie(){document.querySelectorAll(".tab-btn").forEach(t=>{t.addEventListener("click",()=>{document.querySelectorAll(".tab-btn").forEach(e=>e.classList.remove("active")),document.querySelectorAll(".tab-content").forEach(e=>e.classList.remove("active")),t.classList.add("active"),document.getElementById(`tab-${t.dataset.tab}`).classList.add("active")})}),document.getElementById("accruals-post-btn")?.addEventListener("click",async()=>{const t=document.getElementById("accruals-post-btn");t.innerHTML='<span class="spinner"></span> Posting...',t.disabled=!0,await h(2e3),y({action:"Accrual Posted",nominal:"6700",description:"Month-end accruals and prepayments (5 entries)",amount:15088}),t.innerHTML='<i class="fas fa-circle-check"></i> All Posted',l("5 accruals and prepayments posted to Sercle!","success")}),document.getElementById("misc-post-btn")?.addEventListener("click",async()=>{const t=document.getElementById("misc-desc").value||"Misc entry",e=parseFloat(document.getElementById("misc-amount").value)||0,a=document.getElementById("misc-nominal").value;if(!e){l("Please enter an amount","warning");return}const n=document.getElementById("misc-post-btn");n.innerHTML='<span class="spinner"></span> Posting...',n.disabled=!0,await h(1200),y({action:"Misc Entry",nominal:a,description:t,amount:e}),n.innerHTML='<i class="fas fa-paper-plane"></i> Post Entry',n.disabled=!1,l(`Misc entry posted: ${t} (${r(e)})`,"success")}),document.getElementById("generate-all-reports-btn")?.addEventListener("click",async()=>{const t=document.getElementById("generate-all-reports-btn");t.innerHTML='<span class="spinner"></span> Generating...',t.disabled=!0;for(let e=0;e<D.length;e++){await h(500);const a=document.getElementById(`report-status-${e}`);a.className="badge badge-success",a.innerHTML='<i class="fas fa-check"></i> Generated';const n=document.getElementById(`report-card-${e}`);n.style.borderColor="rgba(16,185,129,.3)"}y({action:"Report Generated",nominal:"-",description:`All ${D.length} month-end reports generated`,amount:0}),t.innerHTML='<i class="fas fa-circle-check"></i> All Generated',l(`${D.length} reports generated and saved to SharePoint!`,"success")})}function ke(){return`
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
  `}function Pe(){return[...W(),...J]}function T(){const t=document.getElementById("audit-user-filter")?.value||"",e=document.getElementById("audit-action-filter")?.value||"",a=document.getElementById("audit-nominal-filter")?.value||"";let n=Pe();return t&&(n=n.filter(s=>s.user===t)),e&&(n=n.filter(s=>s.action===e)),a&&(n=n.filter(s=>s.nominal&&s.nominal.includes(a))),n}function j(){const t=T();document.getElementById("audit-count").textContent=`Showing ${t.length} entries`,document.getElementById("audit-table-wrapper").innerHTML=O([{key:"timestamp",label:"Timestamp",render:e=>`<span style="font-size:var(--text-xs);white-space:nowrap;">${e.timestamp}</span>`},{key:"user",label:"Operator",render:e=>`<span style="font-weight:600;">${e.user}</span>`},{key:"action",label:"Action",render:e=>`<span class="badge ${{"Expense Posted":"badge-success",Reconciliation:"badge-info","Invoice Uploaded":"badge-warning","Cheque Cleared":"badge-success","Payroll Posted":"badge-info","Report Generated":"badge-neutral","Month-End":"badge-info","Accrual Posted":"badge-info","CSV Upload":"badge-neutral","Expense Rejected":"badge-danger","Cheque Sync":"badge-neutral","Misc Entry":"badge-warning"}[e.action]||"badge-neutral"}">${e.action}</span>`},{key:"nominal",label:"Nominal",render:e=>e.nominal&&e.nominal!=="-"?`<span class="badge badge-neutral">${e.nominal}</span>`:'<span style="color:var(--text-dim);">—</span>'},{key:"description",label:"Description",render:e=>`<span style="max-width:300px;display:inline-block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${e.description}</span>`},{key:"amount",label:"Amount",render:e=>e.amount?`<span style="font-weight:600;">${r(e.amount)}</span>`:'<span style="color:var(--text-dim);">—</span>'},{key:"status",label:"Status",render:e=>v(e.status)}],t,{emptyMessage:"No audit entries match your filters"})}function De(){j(),document.getElementById("audit-apply-btn")?.addEventListener("click",j),document.getElementById("audit-csv-btn")?.addEventListener("click",()=>{const t=T();G("fincontrol_audit_log.csv",["Timestamp","Operator","Action","Nominal","Description","Amount","Status"],t.map(e=>[e.timestamp,e.user,e.action,e.nominal,`"${e.description}"`,e.amount||"",e.status])),l("Audit log exported as CSV","success")}),document.getElementById("audit-pdf-btn")?.addEventListener("click",()=>{const e=T().map(a=>`${a.timestamp} | ${a.user} | ${a.action} | ${a.nominal} | ${a.description} | £${a.amount||0} | ${a.status}`).join(`
`);Q("fincontrol_audit_log.pdf","FinControl Audit Log",e),l("Audit log exported as PDF","success")})}function Y(){const t=C.filter(e=>e.status==="Pending Review");return C.filter(e=>e.status==="Reviewed"),`
    <div class="section-header">
      <div>
        <h3 class="section-title">Invoice Tracker</h3>
        <p class="section-desc">AI-detected invoices from email — automatically classified and saved to SharePoint</p>
      </div>
      <div style="display:flex;gap:var(--sp-3);align-items:center;">
        <span class="badge badge-success" style="padding:8px 14px;"><i class="fas fa-envelope"></i> Email Scanner Active</span>
      </div>
    </div>

    ${t.length?`
    <div class="card" style="border-color:rgba(245,158,11,.3);margin-bottom:var(--sp-6);">
      <div class="card-header">
        <h3 class="card-title" style="color:var(--warning);"><i class="fas fa-bell"></i> New Invoices (${t.length})</h3>
      </div>
      <div style="display:flex;flex-direction:column;gap:var(--sp-3);">
        ${t.map(e=>`
          <div class="invoice-alert" style="display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-4);background:var(--warning-light);border-radius:var(--radius);border:1px solid rgba(245,158,11,.2);">
            <div class="stat-icon amber" style="width:44px;height:44px;flex-shrink:0;">
              <i class="fas fa-file-invoice"></i>
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-weight:600;font-size:var(--text-sm);">Invoice received from <strong>${e.sender}</strong></div>
              <div style="font-size:var(--text-xs);color:var(--text-muted);margin-top:2px;">
                <i class="fas fa-envelope" style="margin-right:4px;"></i>${e.email}
                <span style="margin:0 8px;">•</span>
                <i class="fas fa-clock" style="margin-right:4px;"></i>${e.received}
              </div>
              <div style="font-size:var(--text-xs);color:var(--text-dim);margin-top:2px;">
                <i class="fas fa-folder" style="margin-right:4px;"></i>Saved to: ${e.savedTo}
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-weight:700;font-size:var(--text-lg);">${r(e.amount)}</div>
              <span class="badge badge-neutral" style="margin-top:4px;">${e.type}</span>
            </div>
            <button class="btn btn-primary btn-sm review-invoice-btn" data-id="${e.id}">
              <i class="fas fa-check"></i> Review
            </button>
          </div>
        `).join("")}
      </div>
    </div>
    `:""}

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
            ${C.map(e=>`
              <tr>
                <td style="font-weight:600;">${e.sender}</td>
                <td style="font-size:var(--text-xs);color:var(--text-muted);">${e.email}</td>
                <td style="font-size:var(--text-xs);white-space:nowrap;">${e.received}</td>
                <td><span class="badge badge-neutral">${e.type}</span></td>
                <td style="font-weight:600;">${r(e.amount)}</td>
                <td style="font-size:var(--text-xs);color:var(--text-dim);max-width:180px;overflow:hidden;text-overflow:ellipsis;">${e.savedTo}</td>
                <td>${v(e.status)}</td>
              </tr>
            `).join("")}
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
  `}function K(){document.querySelectorAll(".review-invoice-btn").forEach(t=>{t.addEventListener("click",e=>{const a=e.currentTarget.dataset.id,n=C.find(s=>s.id===a);if(n){n.status="Reviewed",y({action:"Invoice Reviewed",nominal:"-",description:`Invoice from ${n.sender} reviewed (${r(n.amount)})`,amount:n.amount}),l(`Invoice from ${n.sender} marked as reviewed`,"success"),document.getElementById("page-content").innerHTML=Y(),K();const s=document.getElementById("invoice-badge"),i=C.filter(d=>d.status==="Pending Review").length;s&&(s.textContent=i,i||(s.style.display="none"))}})}),document.getElementById("invoice-status-filter")?.addEventListener("change",t=>{const e=t.target.value;document.querySelectorAll("#invoice-tbody tr").forEach(n=>{if(!e){n.style.display="";return}const s=n.querySelector("td:last-child");n.style.display=s?.textContent?.includes(e.replace("Pending Review","Pending"))?"":"none"})})}const V={dashboard:{title:"Dashboard",render:le,init:ce},expenses:{title:"Expense Processing",render:ue,init:pe},reconciliation:{title:"Reconciliation",render:be,init:he},cheques:{title:"Cheque Register",render:Ee,init:xe},payroll:{title:"Payroll Entries",render:we,init:$e},monthend:{title:"Month-End",render:Ce,init:Ie},auditlog:{title:"Audit Log",render:ke,init:De},invoices:{title:"Invoice Tracker",render:Y,init:K}},R=document.getElementById("login-screen"),X=document.getElementById("app-shell"),P=document.getElementById("page-content"),Ae=document.getElementById("page-title"),F=document.getElementById("sidebar"),Le=document.getElementById("top-bar-date");document.getElementById("login-form").addEventListener("submit",t=>{t.preventDefault();const e=document.getElementById("login-btn");e.innerHTML='<span class="spinner"></span> Signing in...',e.disabled=!0,setTimeout(()=>{R.classList.add("fade-out"),setTimeout(()=>{R.classList.add("hidden"),X.classList.remove("hidden"),q(Z())},500)},800)});document.getElementById("logout-btn").addEventListener("click",()=>{X.classList.add("hidden"),R.classList.remove("hidden","fade-out");const t=document.getElementById("login-btn");t.innerHTML='<span>Sign In</span><i class="fas fa-arrow-right"></i>',t.disabled=!1});document.getElementById("sidebar-toggle")?.addEventListener("click",()=>{F.classList.toggle("collapsed")});document.getElementById("mobile-menu-btn")?.addEventListener("click",()=>{F.classList.toggle("open")});function Z(){return window.location.hash.replace("#","")||"dashboard"}function q(t){V[t]||(t="dashboard");const{title:e,render:a,init:n}=V[t];Ae.textContent=e,document.querySelectorAll(".nav-item").forEach(s=>{s.classList.toggle("active",s.dataset.page===t)}),P.style.animation="none",P.offsetHeight,P.style.animation="pageIn .35s ease both",P.innerHTML=a(),n&&setTimeout(()=>n(),50),F.classList.remove("open"),window.location.hash=t}window.addEventListener("hashchange",()=>q(Z()));document.querySelectorAll(".nav-item").forEach(t=>{t.addEventListener("click",e=>{e.preventDefault(),q(t.dataset.page)})});function Be(){const t=new Date;Le.textContent=t.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"})}Be();document.getElementById("notification-btn")?.addEventListener("click",()=>{ne(async()=>{const{showToast:t}=await Promise.resolve().then(()=>re);return{showToast:t}},void 0).then(({showToast:t})=>{t("3 new invoices detected from email inbox","info")})});document.addEventListener("keydown",t=>{t.key==="Escape"&&document.getElementById("modal-overlay")?.classList.add("hidden")});

const models = [
  { name: "Customer Support Copilot", kind: "Large language model", owner: "Customer Experience", risk: "Medium", status: "Active", icon: "CS", tone: "green", updated: "Today" },
  { name: "Demand Forecast Engine", kind: "Predictive analytics", owner: "Supply Chain", risk: "Low", status: "Active", icon: "DF", tone: "blue", updated: "Yesterday" },
  { name: "Talent Match v2", kind: "Recommendation system", owner: "People & Culture", risk: "High", status: "In review", icon: "TM", tone: "purple", updated: "Oct 24, 2025" },
  { name: "Invoice Extraction", kind: "Document intelligence", owner: "Finance", risk: "Medium", status: "Active", icon: "IE", tone: "orange", updated: "Oct 21, 2025" },
  { name: "Fraud Signal Monitor", kind: "Anomaly detection", owner: "Risk & Compliance", risk: "High", status: "In review", icon: "FS", tone: "blue", updated: "Oct 19, 2025" },
  { name: "Internal Knowledge Search", kind: "Retrieval augmented generation", owner: "IT Operations", risk: "Low", status: "Active", icon: "IK", tone: "green", updated: "Oct 17, 2025" },
  { name: "Contract Clause Reader", kind: "Document intelligence", owner: "Legal", risk: "Medium", status: "Pending", icon: "CC", tone: "purple", updated: "Oct 16, 2025" },
];

const assessments = [
  { name: "Talent Match v2", type: "Employment · Impact assessment", risk: "High", status: "In review", date: "Due Oct 30" },
  { name: "Fraud Signal Monitor", type: "Financial services · Fairness review", risk: "High", status: "In review", date: "Due Nov 02" },
  { name: "Contract Clause Reader", type: "Legal operations · Initial screening", risk: "Medium", status: "Pending", date: "Due Nov 06" },
  { name: "Customer Support Copilot", type: "Customer service · Annual review", risk: "Medium", status: "Approved", date: "Reviewed Oct 18" },
  { name: "Demand Forecast Engine", type: "Operations · Initial screening", risk: "Low", status: "Approved", date: "Reviewed Oct 12" },
];

const policies = [
  { name: "Responsible AI Principles", description: "Core principles for safe, fair, and accountable AI use across the organization.", status: "Published", progress: 100, updated: "Updated Oct 18, 2025", owner: "Legal & Compliance" },
  { name: "Model Risk Management", description: "Requirements for model classification, validation, monitoring, and retirement.", status: "Published", progress: 100, updated: "Updated Oct 12, 2025", owner: "Risk & Compliance" },
  { name: "Generative AI Usage", description: "Guidance for employees using generative AI tools and handling sensitive data.", status: "In review", progress: 72, updated: "Review due Nov 03, 2025", owner: "Security" },
  { name: "Third-party AI Procurement", description: "Due diligence checklist and approval workflow for external AI services.", status: "Draft", progress: 35, updated: "Edited Oct 21, 2025", owner: "Procurement" },
];

const auditEvents = [
  { time: "Today, 10:42 AM", description: "<strong>Jordan Davis</strong> updated the risk tier for Customer Support Copilot", actor: "Jordan Davis", type: "Inventory", className: "" },
  { time: "Today, 9:18 AM", description: "<strong>Priya Sharma</strong> submitted the Talent Match v2 assessment", actor: "Priya Sharma", type: "Risk review", className: "risk" },
  { time: "Yesterday", description: "<strong>Alex Chen</strong> approved the Responsible AI Principles policy", actor: "Alex Chen", type: "Policy", className: "policy" },
  { time: "Oct 24, 2025", description: "<strong>Jordan Davis</strong> added Talent Match v2 to the model inventory", actor: "Jordan Davis", type: "Inventory", className: "" },
  { time: "Oct 22, 2025", description: "<strong>Sam Rivera</strong> completed a fairness review for Fraud Signal Monitor", actor: "Sam Rivera", type: "Risk review", className: "risk" },
  { time: "Oct 21, 2025", description: "<strong>Alex Chen</strong> edited the Third-party AI Procurement policy", actor: "Alex Chen", type: "Policy", className: "policy" },
  { time: "Oct 18, 2025", description: "<strong>Priya Sharma</strong> approved the Customer Support Copilot assessment", actor: "Priya Sharma", type: "Risk review", className: "risk" },
];

const pageContent = document.querySelector("#page-content");
const navItems = [...document.querySelectorAll(".nav-item")];
let currentPage = "Overview";
let toastTimer;

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]));

function icon(name) {
  const paths = {
    plus: '<path d="M10 4v12M4 10h12"/>',
    export: '<path d="M10 3v9m0 0 3-3m-3 3-3-3M4 13v4h12v-4"/>',
    spark: '<path d="m10 2 1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8L10 2Z"/>',
    search: '<circle cx="8.5" cy="8.5" r="5.5"/><path d="m13 13 4 4"/>',
  };
  return `<svg viewBox="0 0 20 20" aria-hidden="true">${paths[name]}</svg>`;
}

function heading(kicker, title, subtitle, actions = "") {
  return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p class="page-subtitle">${subtitle}</p></div>${actions ? `<div class="heading-actions">${actions}</div>` : ""}</div>`;
}

function modelRows(rows) {
  if (!rows.length) return '<tr><td colspan="5"><div class="empty-state"><strong>No models found</strong>Try adjusting your search or filters.</div></td></tr>';
  return rows.map((model) => `<tr>
    <td><div class="model-name-cell"><span class="model-avatar ${model.tone}">${escapeHtml(model.icon)}</span><span>${escapeHtml(model.name)}<small class="model-subtitle">${escapeHtml(model.kind)}</small></span></div></td>
    <td>${escapeHtml(model.owner)}</td>
    <td><span class="risk-badge ${model.risk.toLowerCase()}">${escapeHtml(model.risk)}</span></td>
    <td><span class="status ${statusClass(model.status)}">${escapeHtml(model.status)}</span></td>
    <td>${escapeHtml(model.updated)}</td>
  </tr>`).join("");
}

function overviewModelRows(rows) {
  return rows.map((model) => `<tr>
    <td><div class="model-name-cell"><span class="model-avatar ${model.tone}">${escapeHtml(model.icon)}</span><span>${escapeHtml(model.name)}<small class="model-subtitle">${escapeHtml(model.kind)}</small></span></div></td>
    <td>${escapeHtml(model.owner)}</td>
    <td><span class="risk-badge ${model.risk.toLowerCase()}">${escapeHtml(model.risk)}</span></td>
    <td><span class="status ${statusClass(model.status)}">${escapeHtml(model.status)}</span></td>
  </tr>`).join("");
}

function statusClass(status) {
  return status.toLowerCase().replaceAll(" ", "-");
}

function panelHeader(title, note, action = "") {
  return `<div class="panel-header"><div><h2 class="panel-title">${title}</h2>${note ? `<p class="panel-note">${note}</p>` : ""}</div>${action}</div>`;
}

function overviewPage() {
  const months = [
    { month: "Jun", low: 29, medium: 27, high: 6, critical: 0 },
    { month: "Jul", low: 35, medium: 30, high: 12, critical: 3 },
    { month: "Aug", low: 35, medium: 25, high: 22, critical: 10 },
    { month: "Sep", low: 35, medium: 27, high: 12, critical: 4 },
    { month: "Nov", low: 40, medium: 22, high: 19, critical: 12 },
  ];
  return `<div class="dashboard-title"><h1>AI Governance Program</h1><p>Monitor · Assess · Govern · Ensure Responsible AI</p></div>
    <section class="dashboard-top">
      <div class="dashboard-kpis">
        <article class="panel kpi-card systems-card"><div class="kpi-icon blue-icon"><svg viewBox="0 0 32 32"><path d="M5 26 12 6l7 20M8 18h8M21 11h7M24.5 7.5v17"/></svg></div><div class="kpi-copy"><span>AI Systems</span><strong>${models.length.toString().padStart(2, "0")}</strong><small><b>↑ 12%</b> vs last month</small></div><svg class="sparkline" viewBox="0 0 100 42" preserveAspectRatio="none"><path d="M2 32 C15 30 18 12 30 19 S48 37 58 22 73 18 81 13 90 18 98 7"/></svg></article>
        <article class="panel kpi-card compliance-card"><div class="kpi-icon purple-icon"><svg viewBox="0 0 32 32"><path d="m16 3 12 5v8c0 7-5 11-12 14C9 27 4 23 4 16V8l12-5Z"/><path d="m10 16 4 4 8-9"/></svg></div><div class="kpi-copy"><span>Compliance Rate</span><strong>82%</strong><small><b>↑ 6%</b> vs last month</small></div><div class="kpi-ring"><span>82%</span></div></article>
      </div>
      <article class="panel chart-panel">${panelHeader("Risk Overview", "", '<select class="period-select" aria-label="Risk chart period"><option>Last 6 Months</option><option>Last 30 Days</option><option>This Year</option></select>')}<div class="chart-legend"><span><i class="dot low-dot"></i>Low</span><span><i class="dot medium-dot"></i>Medium</span><span><i class="dot high-dot"></i>High</span><span><i class="dot critical-dot"></i>Critical</span></div><div class="bar-chart"><div class="chart-axis"><span>100</span><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span></div><div class="chart-plot">${months.map((month) => `<div class="bar-column" title="${month.month}: risk distribution"><div class="stacked-bar"><i class="bar-low" style="height:${month.low}%"></i><i class="bar-medium" style="height:${month.medium}%"></i><i class="bar-high" style="height:${month.high}%"></i><i class="bar-critical" style="height:${month.critical}%"></i></div><span>${month.month}</span></div>`).join("")}<div class="chart-grid-lines"><i></i><i></i><i></i><i></i><i></i></div></div></div></article>
    </section>
    <section class="dashboard-middle">
      <article class="panel risk-type-panel"><div class="panel-heading"><span class="heading-icon cyan-icon">◔</span><h2>System Risk by Type</h2></div><div class="risk-type-content"><div class="donut-chart"><div class="donut-hole"><span>Overall Risk</span><strong>Moderate</strong></div></div><div class="risk-type-legend"><div><i class="dot model-dot"></i><span>Model Bias</span><b>35%</b></div><div><i class="dot privacy-dot"></i><span>Data Privacy</span><b>25%</b></div><div><i class="dot security-dot"></i><span>Security Risk</span><b>20%</b></div><div><i class="dot compliance-dot"></i><span>Compliance Risk</span><b>20%</b></div></div></div></article>
      <article class="panel recent-panel"><div class="panel-heading"><span class="heading-icon shield-icon">✓</span><h2>Recent Activity</h2><button class="text-button" data-navigate="Audit log">View all →</button></div><div class="recent-events"><div><i class="dot privacy-dot"></i><span>Risk assessment completed</span><time>2m ago</time></div><div><i class="dot model-dot"></i><span>New AI system registered</span><time>5m ago</time></div><div><i class="dot medium-dot"></i><span>Compliance check passed</span><time>10m ago</time></div><div><i class="dot critical-dot"></i><span>High risk detected in model</span><time>15m ago</time></div><div><i class="dot model-dot"></i><span>User admin logged in</span><time>1h ago</time></div></div></article>
      <article class="panel compliance-status-panel"><div class="panel-heading"><span class="heading-icon warning-icon">!</span><h2>Compliance Status</h2></div><div class="compliance-status-body"><div class="status-ring"><div><strong>87%</strong></div></div><div class="status-copy"><strong>On Track</strong><span>+2% from last month</span></div></div><div class="mini-chart"><svg viewBox="0 0 220 54" preserveAspectRatio="none"><path class="mini-area" d="M0 42 36 34 68 37 100 28 130 23 160 26 190 17 220 8v46H0Z"/><path class="mini-line" d="M0 42 36 34 68 37 100 28 130 23 160 26 190 17 220 8"/></svg></div><div class="critical-policy"><span>✓</span>All critical policies met</div></article>
    </section>
    <section class="panel security-panel"><div class="security-title"><span class="heading-icon lock-icon">♙</span><h2>Security &amp; Privacy</h2></div><div class="security-metrics"><article><span class="security-icon threat-icon">⬟</span><div><span>Active Threats</span><strong>0</strong><small>No active threats</small></div></article><article><span class="security-icon privacy-lock">▣</span><div><span>Data Compliance</span><strong>100%</strong><small>GDPR Ready</small></div></article><article><span class="security-icon eye-icon">◉</span><div><span>Privacy Score</span><strong>95%</strong><small>Excellent</small></div></article><article><span class="security-icon uptime-icon">ϟ</span><div><span>System Uptime</span><strong>99.9%</strong><small>Last 30 days</small></div></article></div></section>`;
}

function inventoryPage() {
  const actions = `<button class="button button-quiet" data-action="export">${icon("export")} Export CSV</button><button class="button button-primary" data-action="add-model">${icon("plus")} Add model</button>`;
  return `${heading("GOVERNANCE", "Model inventory", "A central register of AI systems across your organization.", actions)}
    <div class="toolbar"><label class="search-box">${icon("search")}<input id="model-search" type="search" placeholder="Search models, owners, or use cases..." aria-label="Search model inventory" /></label><select id="risk-filter" aria-label="Filter by risk"><option value="">All risk tiers</option><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select><select id="status-filter" aria-label="Filter by status"><option value="">All statuses</option><option>Active</option><option>In review</option><option>Pending</option></select></div>
    <section class="panel table-panel">${panelHeader("All registered models", `${models.length} systems in your inventory`)}<div class="table-wrap"><table><thead><tr><th>MODEL</th><th>BUSINESS OWNER</th><th>RISK TIER</th><th>STATUS</th><th>LAST UPDATED</th></tr></thead><tbody id="model-rows">${modelRows(models)}</tbody></table></div></section>`;
}

function risksPage() {
  return `${heading("GOVERNANCE", "Risk assessments", "Track impact assessments and review decisions across your AI systems.", `<button class="button button-primary" data-action="start-assessment">${icon("plus")} Start assessment</button>`)}
    <section class="panel">${panelHeader("Assessment register", "Review status, impact area, and risk tier for each assessment")}<div class="assessment-list">${assessments.map((assessment) => `<div class="assessment-item"><div><strong>${escapeHtml(assessment.name)}</strong><small>${escapeHtml(assessment.type)}</small></div><span class="risk-badge ${assessment.risk.toLowerCase()}">${escapeHtml(assessment.risk)} risk</span><time>${escapeHtml(assessment.date)}</time><span class="status ${statusClass(assessment.status)}">${escapeHtml(assessment.status)}</span></div>`).join("")}</div></section>
    <div class="metric-grid" style="margin-top:14px"><article class="metric-card"><div class="metric-top">Completed this quarter<span class="metric-icon">${icon("spark")}</span></div><div class="metric-value">12</div><div class="metric-foot">Across all business units</div></article><article class="metric-card"><div class="metric-top">Average review time<span class="metric-icon blue">${icon("spark")}</span></div><div class="metric-value">4.2<span style="font-size:14px"> days</span></div><div class="metric-foot">From submission to decision</div></article><article class="metric-card"><div class="metric-top">High impact systems<span class="metric-icon amber">${icon("spark")}</span></div><div class="metric-value">${models.filter((model) => model.risk === "High" || model.risk === "Critical").length.toString().padStart(2, "0")}</div><div class="metric-foot">Enhanced review required</div></article><article class="metric-card"><div class="metric-top">Overdue reviews<span class="metric-icon">${icon("spark")}</span></div><div class="metric-value">00</div><div class="metric-foot">All reviews are on track</div></article></div>`;
}

function policiesPage() {
  return `${heading("GOVERNANCE", "Policies", "The standards and procedures that guide responsible AI use.", `<button class="button button-primary" data-action="new-policy">${icon("plus")} New policy</button>`)}
    <section class="policy-grid">${policies.map((policy) => `<article class="policy-card"><div class="policy-card-top"><div><h3>${escapeHtml(policy.name)}</h3><span class="policy-badge ${policy.status === "Draft" ? "draft" : ""}">${escapeHtml(policy.status)}</span></div><button class="text-button" data-action="policy-detail" data-policy="${escapeHtml(policy.name)}" aria-label="View ${escapeHtml(policy.name)}">···</button></div><p>${escapeHtml(policy.description)}</p><div class="policy-meta"><span>${escapeHtml(policy.updated)}</span><strong>${policy.progress}% complete</strong></div><div class="policy-progress" aria-label="${policy.progress}% complete"><span style="width:${policy.progress}%"></span></div><div class="policy-meta" style="margin-top:13px"><span>Policy owner</span><strong>${escapeHtml(policy.owner)}</strong></div></article>`).join("")}</section>`;
}

function auditPage() {
  return `${heading("GOVERNANCE", "Audit log", "A chronological record of changes and decisions in your workspace.", `<button class="button button-quiet" data-action="export">${icon("export")} Export log</button>`)}
    <section class="panel">${panelHeader("Workspace activity", "Recent governance events")}<div class="log-list">${auditEvents.map((event) => `<div class="log-row"><time class="log-time">${escapeHtml(event.time)}</time><div class="log-description">${event.description}</div><span class="log-actor">${escapeHtml(event.actor)}</span><span class="log-type ${event.className}">${escapeHtml(event.type)}</span></div>`).join("")}</div></section>`;
}

function render(page = currentPage) {
  currentPage = page;
  const renderers = {
    Overview: overviewPage,
    "Model inventory": inventoryPage,
    "Risk assessments": risksPage,
    Policies: policiesPage,
    "Audit log": auditPage,
    "Bias Analyzer": risksPage,
    "Data Privacy": policiesPage,
    Settings: policiesPage,
  };
  pageContent.innerHTML = (renderers[page] || overviewPage)();
  navItems.forEach((item) => {
    const active = item.dataset.page === page;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  document.querySelector("#assessment-nav-count").textContent = assessments.filter((assessment) => assessment.status !== "Approved").length;
  bindPageControls();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

function exportModels() {
  const rows = [
    ["Model", "Type", "Business owner", "Risk tier", "Status", "Last updated"],
    ...models.map((model) => [model.name, model.kind, model.owner, model.risk, model.status, model.updated]),
  ];
  const csv = rows.map((row) => row.map((field) => `"${String(field).replaceAll('"', '""')}"`).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "aegis-model-inventory.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Model inventory exported as CSV.");
}

function filterModels() {
  const query = document.querySelector("#model-search")?.value.trim().toLowerCase() || "";
  const risk = document.querySelector("#risk-filter")?.value || "";
  const status = document.querySelector("#status-filter")?.value || "";
  const filtered = models.filter((model) => {
    const text = `${model.name} ${model.kind} ${model.owner}`.toLowerCase();
    return text.includes(query) && (!risk || model.risk === risk) && (!status || model.status === status);
  });
  document.querySelector("#model-rows").innerHTML = modelRows(filtered);
}

function bindPageControls() {
  document.querySelector("#model-search")?.addEventListener("input", filterModels);
  document.querySelector("#risk-filter")?.addEventListener("change", filterModels);
  document.querySelector("#status-filter")?.addEventListener("change", filterModels);
}

function openAssessmentForm() {
  const form = document.querySelector("#assessment-form");
  const modelSelect = form.elements.model;
  modelSelect.innerHTML = models.map((model) => `<option value="${escapeHtml(model.name)}">${escapeHtml(model.name)}</option>`).join("");
  const defaultDueDate = new Date();
  defaultDueDate.setDate(defaultDueDate.getDate() + 7);
  const dueDateField = form.elements.dueDate;
  dueDateField.min = new Date().toISOString().slice(0, 10);
  dueDateField.value = defaultDueDate.toISOString().slice(0, 10);
  const selectedModel = models.find((model) => model.name === modelSelect.value);
  if (selectedModel) form.elements.risk.value = selectedModel.risk;
  document.querySelector("#assessment-modal").showModal();
}

document.querySelector("#assessment-model").addEventListener("change", (event) => {
  const selectedModel = models.find((model) => model.name === event.currentTarget.value);
  if (selectedModel) document.querySelector("#assessment-risk").value = selectedModel.risk;
});

document.querySelector("#assessment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const dueDate = new Date(`${values.get("dueDate")}T00:00:00`);
  const formattedDueDate = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(dueDate);
  const assessment = {
    name: values.get("model"),
    type: values.get("type"),
    risk: values.get("risk"),
    status: "Pending",
    date: `Due ${formattedDueDate}`,
    reviewer: values.get("reviewer").trim(),
    notes: values.get("notes").trim(),
  };
  assessments.unshift(assessment);
  auditEvents.unshift({
    time: "Just now",
    description: `<strong>Jordan Davis</strong> created a ${escapeHtml(assessment.type)} for ${escapeHtml(assessment.name)}`,
    actor: "Jordan Davis",
    type: "Risk review",
    className: "risk",
  });
  document.querySelector("#assessment-modal").close();
  form.reset();
  render(currentPage);
  showToast(`Assessment started for ${assessment.name}.`);
});

document.querySelector(".global-search").addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  const query = event.currentTarget.querySelector("input").value.trim();
  render("Model inventory");
  document.querySelector("#model-search").value = query;
  filterModels();
});

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-page], [data-navigate]");
  if (nav) {
    event.preventDefault();
    render(nav.dataset.page || nav.dataset.navigate);
    return;
  }
  const action = event.target.closest("[data-action]");
  if (!action) return;
  if (action.dataset.action === "open-account") document.querySelector("#account-modal").showModal();
  if (action.dataset.action === "close-account") document.querySelector("#account-modal").close();
  if (action.dataset.action === "open-notifications") document.querySelector("#notifications-modal").showModal();
  if (action.dataset.action === "close-notifications") document.querySelector("#notifications-modal").close();
  if (action.dataset.action === "mark-notifications-read") {
    const notificationButton = document.querySelector(".notification-button");
    notificationButton.querySelector(".notification-count").hidden = true;
    notificationButton.setAttribute("aria-label", "Notifications, no unread");
    document.querySelector("#notifications-modal .notification-list").classList.add("all-read");
    showToast("All notifications marked as read.");
  }
  if (action.dataset.action === "add-model") document.querySelector("#model-modal").showModal();
  if (action.dataset.action === "export") exportModels();
  if (action.dataset.action === "start-assessment") openAssessmentForm();
  if (action.dataset.action === "new-policy") document.querySelector("#policy-modal").showModal();
  if (action.dataset.action === "policy-detail") showToast(`${action.dataset.policy}: policy details are up to date.`);
});

document.querySelector("#policy-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const name = values.get("name").trim();
  if (policies.some((policy) => policy.name.toLowerCase() === name.toLowerCase())) {
    form.elements.name.setCustomValidity("A policy with this name already exists.");
    form.elements.name.reportValidity();
    return;
  }
  form.elements.name.setCustomValidity("");
  const policy = {
    name,
    description: values.get("description").trim(),
    status: values.get("status"),
    progress: 0,
    updated: "Created today",
    owner: values.get("owner").trim(),
  };
  policies.unshift(policy);
  auditEvents.unshift({
    time: "Just now",
    description: `<strong>Jordan Davis</strong> created the ${escapeHtml(policy.name)} policy`,
    actor: "Jordan Davis",
    type: "Policy",
    className: "policy",
  });
  document.querySelector("#policy-modal").close();
  form.reset();
  render(currentPage);
  showToast(`${policy.name} added to policies.`);
});

document.querySelector("#policy-form").elements.name.addEventListener("input", (event) => event.currentTarget.setCustomValidity(""));

document.querySelector("#model-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const name = values.get("name").trim();
  if (models.some((model) => model.name.toLowerCase() === name.toLowerCase())) {
    form.elements.name.setCustomValidity("A model with this name is already registered.");
    form.elements.name.reportValidity();
    return;
  }
  form.elements.name.setCustomValidity("");
  const owner = values.get("owner").trim();
  models.unshift({
    name,
    kind: values.get("useCase").trim(),
    owner,
    risk: values.get("risk"),
    status: "Pending",
    icon: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
    tone: "green",
    updated: "Today",
  });
  document.querySelector("#model-modal").close();
  form.reset();
  render(currentPage);
  showToast(`${name} added to the model inventory.`);
});

document.querySelector("#model-form").elements.name.addEventListener("input", (event) => event.currentTarget.setCustomValidity(""));
render();

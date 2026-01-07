// reports.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

export function render(container) {
    const settings = db.settings.get();

    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="reports">Rapports & Analytique</h2>
            <button class="btn btn-outline-danger" id="exportReportBtn">
                <i class="fas fa-file-pdf"></i> <span data-i18n="export_pdf">Exporter PDF</span>
            </button>
        </div>
        
        <div id="reportContent">
            <!-- Summary Core Cards -->
            <div class="row mb-4">
                <div class="col-md-6">
                    <div class="card border-0 shadow-sm bg-primary text-white">
                        <div class="card-body">
                            <h5 class="card-title" data-i18n="total_revenue_title">Chiffre d'Affaires Total</h5>
                            <h2 class="display-4 fw-bold mb-0" id="totalRevDisplay">0 ${settings.currency}</h2>
                        </div>
                    </div>
                </div>
                <div class="col-md-6">
                     <div class="card border-0 shadow-sm bg-success text-white">
                        <div class="card-body">
                            <h5 class="card-title" data-i18n="paid_invoices_total">Total Factures Payées</h5>
                            <h2 class="display-4 fw-bold mb-0" id="paidCountDisplay">0</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div class="row mb-4">
                <div class="col-lg-8">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-header bg-transparent fw-bold" data-i18n="revenue_by_month">Revenus par Mois</div>
                        <div class="card-body" style="height: 300px;">
                            <canvas id="revenueChart"></canvas>
                        </div>
                    </div>
                </div>
                <div class="col-lg-4">
                    <div class="card border-0 shadow-sm h-100">
                        <div class="card-header bg-transparent fw-bold" data-i18n="service_performance">Performance des Services</div>
                        <div class="card-body" style="height: 300px;">
                            <canvas id="servicesPerfChart"></canvas>
                        </div>
                    </div>
                </div>
            </div>

             <div class="card border-0 shadow-sm">
                <div class="card-header bg-transparent fw-bold" data-i18n="last_transactions">Dernières Transactions</div>
                <div class="card-body p-0">
                    <div class="table-responsive">
                        <table class="table table-striped mb-0">
                            <thead>
                                <tr>
                                    <th data-i18n="date">Date</th>
                                    <th data-i18n="patient">Patient</th>
                                    <th data-i18n="service">Service</th>
                                    <th data-i18n="amount">Montant</th>
                                    <th data-i18n="status">Statut</th>
                                </tr>
                            </thead>
                            <tbody id="transactionsBody"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;

    renderCharts(settings.currency);
    renderTransactions(settings.currency);
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');

    document.getElementById('exportReportBtn').addEventListener('click', () => {
        const element = document.getElementById('reportContent');
        const opt = {
            margin: 0.5,
            filename: `Rapport_Financier_${new Date().toISOString().split('T')[0]}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    });
}

function renderCharts(currency) {
    const invoices = db.invoices.getAll().filter(i => i.status === 'Payée');

    // Revenue per Month (Mock data aggregation for demo)
    // In a real app we'd parse dates properly. Assuming 'YYYY-MM-DD'
    const monthlyRev = new Array(12).fill(0);
    invoices.forEach(inv => {
        const month = new Date(inv.date).getMonth(); // 0-11
        if (!isNaN(month)) monthlyRev[month] += inv.amount;
    });

    // KPI Update
    const totalRev = invoices.reduce((sum, inv) => sum + inv.amount, 0);
    document.getElementById('totalRevDisplay').innerText = `${totalRev} ${currency}`;
    document.getElementById('paidCountDisplay').innerText = invoices.length;

    // Services Performance
    const services = db.services.getAll();
    const serviceRev = {};
    services.forEach(s => serviceRev[s.name] = 0);

    invoices.forEach(inv => {
        const s = db.services.getById(inv.serviceId);
        if (s) serviceRev[s.name] = (serviceRev[s.name] || 0) + inv.amount;
    });

    // Chart 1: Revenue Line
    new Chart(document.getElementById('revenueChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
            datasets: [{
                label: `Revenus (${currency})`,
                data: monthlyRev,
                borderColor: '#008080',
                backgroundColor: 'rgba(0, 128, 128, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    // Chart 2: Services doughnut
    new Chart(document.getElementById('servicesPerfChart'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(serviceRev),
            datasets: [{
                data: Object.values(serviceRev),
                backgroundColor: ['#008080', '#20B2AA', '#40E0D0', '#ff7f50', '#f59e0b']
            }]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });
}

function renderTransactions(currency) {
    const tbody = document.getElementById('transactionsBody');
    // Last 5 invoices
    const lastInvoices = db.invoices.getAll().sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

    lastInvoices.forEach(inv => {
        const p = db.patients.getById(inv.patientId);
        const s = db.services.getById(inv.serviceId);
        tbody.innerHTML += `
            <tr>
                <td>${inv.date}</td>
                <td>${p ? p.lastName : 'N/A'}</td>
                <td>${s ? s.name : 'N/A'}</td>
                <td class="fw-bold">${inv.amount} ${currency}</td>
                <td><span class="badge bg-${inv.status === 'Payée' ? 'success' : 'danger'}">${inv.status}</span></td>
            </tr>
        `;
    });
}

import { db } from './data.js';
import { I18nService } from './i18n.js';


export function render(container) {
    const stats = calculateStats();

    container.innerHTML = `
        <h2 class="mb-4" data-i18n="dashboard">Tableau de Bord</h2>
        
        <!-- KPI Cards -->
        <div class="row mb-4">
            <div class="col-md-4 col-xl-2">
                <div class="card-counter text-primary">
                    <i class="fas fa-users"></i>
                    <span class="count-numbers">${stats.patients}</span>
                    <span class="count-name" data-i18n="patients">Patients</span>
                </div>
            </div>
            <div class="col-md-4 col-xl-2">
                <div class="card-counter text-success">
                    <i class="fas fa-user-md"></i>
                    <span class="count-numbers">${stats.doctors}</span>
                    <span class="count-name" data-i18n="doctors">Médecins</span>
                </div>
            </div>
            <div class="col-md-4 col-xl-2">
                <div class="card-counter text-info">
                    <i class="fas fa-calendar-check"></i>
                    <span class="count-numbers">${stats.todayAppts}</span>
                    <span class="count-name" data-i18n="today_appointments">Rdv Aujourd'hui</span>
                </div>
            </div>
            <div class="col-md-4 col-xl-2">
                <div class="card-counter text-warning">
                    <i class="fas fa-clinic-medical"></i>
                    <span class="count-numbers">${stats.services}</span>
                    <span class="count-name" data-i18n="services">Services</span>
                </div>
            </div>
            <div class="col-md-4 col-xl-2">
                <div class="card-counter text-danger">
                    <i class="fas fa-file-invoice-dollar"></i>
                    <span class="count-numbers">${stats.unpaid}</span>
                    <span class="count-name" data-i18n="unpaid_invoices">Impayés</span>
                </div>
            </div>
            <div class="col-md-4 col-xl-2">
                <div class="card-counter text-secondary">
                    <i class="fas fa-dollar-sign"></i>
                    <span class="count-numbers">${stats.revenue}DH</span>
                    <span class="count-name" data-i18n="total_revenue">Revenus</span>
                </div>
            </div>
        </div>

        <!-- Charts Row 1 -->
        <div class="row mb-4">
            <div class="col-md-6">
                <div class="card shadow-sm h-100">
                    <div class="card-header bg-white font-weight-bold" data-i18n="patients_by_sex">
                        Patients par Sexe
                    </div>
                    <div class="card-body">
                         <canvas id="patientsPieChart"></canvas>
                    </div>
                </div>
            </div>
            <div class="col-md-6">
                <div class="card shadow-sm h-100">
                    <div class="card-header bg-white font-weight-bold" data-i18n="appointments_by_status">
                        Rendez-vous par Statut
                    </div>
                    <div class="card-body">
                        <canvas id="appointmentsDonutChart"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <!-- Charts Row 2 -->
        <div class="row mb-4">
            <div class="col-md-12">
                <div class="card shadow-sm h-100">
                    <div class="card-header bg-white font-weight-bold" data-i18n="doctors_by_specialty">
                        Médecins par Spécialité
                    </div>
                    <div class="card-body">
                         <canvas id="doctorsBarChart"></canvas>
                    </div>
                </div>
            </div>
        </div>
    `;

    setTimeout(() => initCharts(stats), 100);
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function calculateStats() {
    const patients = db.patients.getAll();
    const doctors = db.doctors.getAll();
    const services = db.services.getAll();
    const appointments = db.appointments.getAll();
    const invoices = db.invoices.getAll();

    const today = new Date().toISOString().split('T')[0];
    const todayAppts = appointments.filter(a => a.date === today).length;
    const unpaid = invoices.filter(i => i.status === 'Impayée').length;
    const revenue = invoices.filter(i => i.status === 'Payée').reduce((acc, curr) => acc + curr.amount, 0);

    return {
        patients: patients.length,
        doctors: doctors.length,
        services: services.length,
        todayAppts: todayAppts,
        unpaid: unpaid,
        revenue: revenue,
        raw: { patients, doctors, appointments, invoices }
    };
}

function initCharts(stats) {
    // Pie: Patients by Sex
    const sexCounts = { M: 0, F: 0 };
    stats.raw.patients.forEach(p => sexCounts[p.sex] = (sexCounts[p.sex] || 0) + 1);

    new Chart(document.getElementById('patientsPieChart'), {
        type: 'pie',
        data: {
            labels: [I18nService.t('Homme'), I18nService.t('Femme')],
            datasets: [{
                data: [sexCounts.M, sexCounts.F],
                backgroundColor: ['#36a2eb', '#ff6384']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // Donut: Appt Status
    const statusCounts = {};
    stats.raw.appointments.forEach(a => statusCounts[a.status] = (statusCounts[a.status] || 0) + 1);

    new Chart(document.getElementById('appointmentsDonutChart'), {
        type: 'doughnut',
        data: {
            labels: Object.keys(statusCounts).map(s => I18nService.t(s)),
            datasets: [{
                data: Object.values(statusCounts),
                backgroundColor: ['#4bc0c0', '#ffcd56', '#ff9f40']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    // Bar: Doctors by Specialty
    const specCounts = {};
    stats.raw.doctors.forEach(d => specCounts[d.specialty] = (specCounts[d.specialty] || 0) + 1);

    new Chart(document.getElementById('doctorsBarChart'), {
        type: 'bar',
        data: {
            labels: Object.keys(specCounts).map(s => I18nService.t(s)),
            datasets: [{
                label: I18nService.t('Médecins'),
                data: Object.values(specCounts),
                backgroundColor: '#9966ff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: { beginAtZero: true, ticks: { stepSize: 1 } }
            }
        }
    });
}

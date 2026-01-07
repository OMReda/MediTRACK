// appointments.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

export function render(container) {
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="appointments">Rendez-vous</h2>
            <button class="btn btn-primary" id="addApptBtn" data-bs-toggle="modal" data-bs-target="#apptModal">
                <i class="fas fa-plus"></i> <span data-i18n="add_new">Ajouter</span>
            </button>
        </div>

        <!-- Filters -->
         <div class="card glass mb-4 p-3">
            <div class="row g-3">
                <div class="col-md-5">
                    <input type="date" class="form-control" id="dateFilter">
                </div>
                <div class="col-md-5">
                    <select class="form-select" id="statusFilter">
                        <option value="" data-i18n="status_all">Statut: Tous</option>
                        <option value="Confirmé" data-i18n="status_confirmed">Confirmé</option>
                        <option value="En attente" data-i18n="status_pending">En attente</option>
                        <option value="Annulé" data-i18n="status_cancelled">Annulé</option>
                    </select>
                </div>
                 <div class="col-md-2">
                    <button class="btn btn-outline-secondary w-100" id="resetFilters" data-i18n="reset">Reset</button>
                </div>
            </div>
        </div>

        <div class="table-responsive card glass p-0">
            <table class="table table-hover mb-0">
                <thead class="table-light">
                    <tr>
                        <th data-i18n="id">ID</th>
                        <th data-i18n="patient">Patient</th>
                        <th data-i18n="doctor">Médecin</th>
                        <th data-i18n="date">Date</th>
                        <th data-i18n="time">Heure</th>
                        <th data-i18n="status">Statut</th>
                        <th class="text-end" data-i18n="actions">Actions</th>
                    </tr>
                </thead>
                <tbody id="apptTableBody"></tbody>
            </table>
        </div>

        <!-- Modal -->
        <div class="modal fade" id="apptModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="apptModalTitle" data-i18n="new_appointment">Nouveau Rendez-vous</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="apptForm">
                            <input type="hidden" id="apptId">
                            <div class="mb-3">
                                <label data-i18n="patient">Patient</label>
                                <select class="form-select" id="aPatient" required></select>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="doctor">Médecin</label>
                                <select class="form-select" id="aDoctor" required></select>
                            </div>
                            <div class="row mb-3">
                                <div class="col">
                                    <label data-i18n="date">Date</label>
                                    <input type="date" class="form-control" id="aDate" required>
                                </div>
                                <div class="col">
                                    <label data-i18n="time">Heure</label>
                                    <input type="time" class="form-control" id="aTime" required>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="status">Statut</label>
                                <select class="form-select" id="aStatus">
                                    <option value="En attente" data-i18n="status_pending">En attente</option>
                                    <option value="Confirmé" data-i18n="status_confirmed">Confirmé</option>
                                    <option value="Annulé" data-i18n="status_cancelled">Annulé</option>
                                </select>
                            </div>
                            <button type="submit" class="btn btn-primary w-100" data-i18n="save">Enregistrer</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    populateSelects();
    renderTable(db.appointments.getAll());
    bindEvents();
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function populateSelects() {
    const pSelect = document.getElementById('aPatient');
    const dSelect = document.getElementById('aDoctor');

    db.patients.getAll().forEach(p => {
        pSelect.innerHTML += `<option value="${p.id}">${p.firstName} ${p.lastName}</option>`;
    });

    db.doctors.getAll().forEach(d => {
        dSelect.innerHTML += `<option value="${d.id}">${d.name} (${d.specialty})</option>`;
    });
}

function renderTable(appts) {
    const tbody = document.getElementById('apptTableBody');
    tbody.innerHTML = '';

    if (appts.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4" data-i18n="no_appointment">Aucun rendez-vous</td></tr>`;
        I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
        return;
    }

    appts.forEach(a => {
        const patient = db.patients.getById(a.patientId);
        const doctor = db.doctors.getById(a.doctorId);

        let badgeClass = 'secondary';
        let statusKey = 'status_pending'; // Default

        if (a.status === 'Confirmé') { badgeClass = 'success'; statusKey = 'status_confirmed'; }
        if (a.status === 'Annulé') { badgeClass = 'danger'; statusKey = 'status_cancelled'; }
        if (a.status === 'En attente') { badgeClass = 'warning'; statusKey = 'status_pending'; }

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${a.id}</td>
            <td>${patient ? patient.firstName + ' ' + patient.lastName : '<span data-i18n="unknown">Inconnu</span>'}</td>
            <td>${doctor ? doctor.name : '<span data-i18n="unknown">Inconnu</span>'}</td>
            <td>${a.date}</td>
            <td>${a.time}</td>
            <td><span class="badge bg-${badgeClass}" data-i18n="${statusKey}">${a.status}</span></td>
            <td class="text-end">
                <button class="btn btn-sm btn-info text-white me-1 edit-appt-btn" data-id="${a.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-danger delete-appt-btn" data-id="${a.id}"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });

    document.querySelectorAll('.edit-appt-btn').forEach(btn => btn.addEventListener('click', () => openEditModal(btn.dataset.id)));
    document.querySelectorAll('.delete-appt-btn').forEach(btn => btn.addEventListener('click', () => confirmDelete(btn.dataset.id)));

    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function bindEvents() {
    const dateFilter = document.getElementById('dateFilter');
    const statusFilter = document.getElementById('statusFilter');

    const filter = () => {
        let appts = db.appointments.getAll();
        if (dateFilter.value) appts = appts.filter(a => a.date === dateFilter.value);
        if (statusFilter.value) appts = appts.filter(a => a.status === statusFilter.value);
        renderTable(appts);
    };

    dateFilter.addEventListener('change', filter);
    statusFilter.addEventListener('change', filter);

    document.getElementById('resetFilters').addEventListener('click', () => {
        dateFilter.value = '';
        statusFilter.value = '';
        renderTable(db.appointments.getAll());
    });

    document.getElementById('apptForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('apptModal').addEventListener('hidden.bs.modal', resetForm);
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('apptId').value;
    const data = {
        patientId: parseInt(document.getElementById('aPatient').value),
        doctorId: parseInt(document.getElementById('aDoctor').value),
        date: document.getElementById('aDate').value,
        time: document.getElementById('aTime').value,
        status: document.getElementById('aStatus').value
    };

    if (id) {
        db.appointments.update(id, data);
        Swal.fire({ icon: 'success', title: 'Modifié', timer: 1000, showConfirmButton: false });
    } else {
        db.appointments.add(data);
        Swal.fire({ icon: 'success', title: 'Ajouté', timer: 1000, showConfirmButton: false });
    }
    bootstrap.Modal.getInstance(document.getElementById('apptModal')).hide();
    renderTable(db.appointments.getAll());
}

function openEditModal(id) {
    const apt = db.appointments.getById(id);
    if (!apt) return;

    document.getElementById('apptId').value = apt.id;
    document.getElementById('aPatient').value = apt.patientId;
    document.getElementById('aDoctor').value = apt.doctorId;
    document.getElementById('aDate').value = apt.date;
    document.getElementById('aTime').value = apt.time;
    document.getElementById('aStatus').value = apt.status;

    document.getElementById('apptModalTitle').innerText = 'Modifier Rendez-vous';
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('apptModal'));
    modal.show();
}

function resetForm() {
    document.getElementById('apptForm').reset();
    document.getElementById('apptId').value = '';
    document.getElementById('apptModalTitle').innerText = 'Nouveau Rendez-vous';
}

function confirmDelete(id) {
    Swal.fire({
        title: I18nService.t('confirm_delete'),
        icon: 'warning',
        showCancelButton: true
    }).then((res) => {
        if (res.isConfirmed) {
            db.appointments.delete(id);
            renderTable(db.appointments.getAll());
            Swal.fire('Supprimé!', '', 'success');
        }
    });
}

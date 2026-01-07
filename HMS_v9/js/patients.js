// patients.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

let currentPatients = [];

export function render(container) {
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="patients">Patients</h2>
            <div>
                <button class="btn btn-outline-danger me-2" id="exportPdfBtn"><i class="fas fa-file-pdf"></i> PDF</button>
                <button class="btn btn-primary" id="addPatientBtn" data-bs-toggle="modal" data-bs-target="#patientModal">
                    <i class="fas fa-plus"></i> <span data-i18n="add_new">Ajouter</span>
                </button>
            </div>
        </div>

        <!-- Filters -->
        <div class="card glass mb-4 p-3">
            <div class="row g-3">
                <div class="col-md-4">
                    <input type="text" class="form-control" id="searchInput" placeholder="Rechercher..." data-i18n-placeholder="search">
                </div>
                <div class="col-md-3">
                    <select class="form-select" id="sexFilter">
                        <option value="" data-i18n="sex_all">Sexe: Tous</option>
                        <option value="M" data-i18n="male">Homme</option>
                        <option value="F" data-i18n="female">Femme</option>
                    </select>
                </div>
                <div class="col-md-3">
                    <select class="form-select" id="bloodFilter">
                        <option value="" data-i18n="blood_group_all">Groupe Sanguin: Tous</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                    </select>
                </div>
            </div>
        </div>

        <!-- Table -->
        <div class="table-responsive card glass p-0">
            <table class="table table-hover mb-0" id="patientsTable">
                <thead class="table-light">
                    <tr>
                        <th data-i18n="id">ID</th>
                        <th data-i18n="full_name">Nom Complet</th>
                        <th data-i18n="sex">Sexe</th>
                        <th data-i18n="birth_date">Date Naissance</th>
                        <th data-i18n="phone">Téléphone</th>
                        <th data-i18n="blood_group">Groupe Sang.</th>
                        <th class="text-end" data-i18n="actions">Actions</th>
                    </tr>
                </thead>
                <tbody id="patientsTableBody">
                    <!-- Rows rendered here -->
                </tbody>
            </table>
        </div>

        <!-- Add/Edit Modal -->
        <div class="modal fade" id="patientModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="modalTitle" data-i18n="add_patient">Ajouter Patient</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="patientForm">
                            <input type="hidden" id="patientId">
                            <div class="row mb-3">
                                <div class="col">
                                    <label data-i18n="first_name">Prénom</label>
                                    <input type="text" class="form-control" id="pFirstName" required>
                                </div>
                                <div class="col">
                                    <label data-i18n="last_name">Nom</label>
                                    <input type="text" class="form-control" id="pLastName" required>
                                </div>
                            </div>
                            <div class="row mb-3">
                                <div class="col">
                                    <label data-i18n="sex">Sexe</label>
                                    <select class="form-select" id="pSex" required>
                                        <option value="M" data-i18n="male">Homme</option>
                                        <option value="F" data-i18n="female">Femme</option>
                                    </select>
                                </div>
                                <div class="col">
                                    <label data-i18n="birth_date">Date Naissance</label>
                                    <input type="date" class="form-control" id="pBirthDate" required>
                                </div>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="phone">Téléphone</label>
                                <input type="tel" class="form-control" id="pPhone" required>
                            </div>
                             <div class="mb-3">
                                <label data-i18n="email">Email</label>
                                <input type="email" class="form-control" id="pEmail">
                            </div>
                            <div class="row mb-3">
                                <div class="col">
                                    <label data-i18n="blood_group">Groupe Sanguin</label>
                                     <select class="form-select" id="pBloodGroup">
                                        <option value="O+">O+</option>
                                        <option value="O-">O-</option>
                                        <option value="A+">A+</option>
                                        <option value="A-">A-</option>
                                        <option value="B+">B+</option>
                                        <option value="B-">B-</option>
                                        <option value="AB+">AB+</option>
                                        <option value="AB-">AB-</option>
                                    </select>
                                </div>
                                <div class="col">
                                    <label data-i18n="city">Ville</label>
                                    <input type="text" class="form-control" id="pAddress">
                                </div>
                            </div>
                            <button type="submit" class="btn btn-primary w-100" data-i18n="save">Enregistrer</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    currentPatients = db.patients.getAll();
    renderTable(currentPatients);
    bindEvents();
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function renderTable(patients) {
    const tbody = document.getElementById('patientsTableBody');
    tbody.innerHTML = '';

    if (patients.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4" data-i18n="no_patient_found">Aucun patient trouvé</td></tr>`;
        I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr'); // Translate the 'No found' message
        return;
    }

    patients.forEach(p => {
        const row = document.createElement('tr');
        // Translate Sex
        const sexIcon = p.sex === 'M' ? '<i class="fas fa-mars text-primary"></i>' : '<i class="fas fa-venus text-pink"></i>';

        row.innerHTML = `
            <td>#${p.id}</td>
            <td>
                <div class="d-flex align-items-center gap-2">
                    <div class="avatar-circle bg-primary text-white" style="width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;">
                        ${p.firstName[0]}${p.lastName[0]}
                    </div>
                    ${p.firstName} ${p.lastName}
                </div>
            </td>
            <td>${sexIcon}</td>
            <td>${p.birthDate}</td>
            <td>${p.phone}</td>
            <td><span class="badge bg-secondary">${p.bloodGroup}</span></td>
            <td class="text-end">
                <button class="btn btn-sm btn-info text-white me-1 edit-btn" data-id="${p.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-danger delete-btn" data-id="${p.id}"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Re-bind Action Buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => openEditModal(btn.dataset.id));
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => confirmDelete(btn.dataset.id));
    });

    // Ensure translations are applied to any new elements (if we added any data-i18n inside rows in future)
}

function bindEvents() {
    // Search & Filter
    const searchInput = document.getElementById('searchInput');
    const sexFilter = document.getElementById('sexFilter');
    const bloodFilter = document.getElementById('bloodFilter');

    const filterData = () => {
        let filtered = db.patients.getAll();
        const term = searchInput.value.toLowerCase();
        const sex = sexFilter.value;
        const blood = bloodFilter.value;

        if (term) {
            filtered = filtered.filter(p =>
                p.firstName.toLowerCase().includes(term) ||
                p.lastName.toLowerCase().includes(term) ||
                p.phone.includes(term)
            );
        }
        if (sex) filtered = filtered.filter(p => p.sex === sex);
        if (blood) filtered = filtered.filter(p => p.bloodGroup === blood);

        currentPatients = filtered;
        renderTable(filtered);
    };

    searchInput.addEventListener('keyup', filterData);
    sexFilter.addEventListener('change', filterData);
    bloodFilter.addEventListener('change', filterData);

    // Form Submit
    document.getElementById('patientForm').addEventListener('submit', handleFormSubmit);

    // Reset Form on Modal Close
    document.getElementById('patientModal').addEventListener('hidden.bs.modal', resetForm);

    // Export PDF
    document.getElementById('exportPdfBtn').addEventListener('click', exportToPDF);
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('patientId').value;

    const patientData = {
        firstName: document.getElementById('pFirstName').value,
        lastName: document.getElementById('pLastName').value,
        sex: document.getElementById('pSex').value,
        birthDate: document.getElementById('pBirthDate').value,
        phone: document.getElementById('pPhone').value,
        email: document.getElementById('pEmail').value,
        bloodGroup: document.getElementById('pBloodGroup').value,
        address: document.getElementById('pAddress').value,
    };

    if (id) {
        db.patients.update(id, patientData);
        Swal.fire({ icon: 'success', title: 'Modifié', timer: 1500, showConfirmButton: false });
    } else {
        patientData.regDate = new Date().toISOString().split('T')[0];
        db.patients.add(patientData);
        Swal.fire({ icon: 'success', title: 'Ajouté', timer: 1500, showConfirmButton: false });
    }

    // Close Modal
    const modalEl = document.getElementById('patientModal');
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();

    // Refresh
    currentPatients = db.patients.getAll();
    renderTable(currentPatients);
}

function openEditModal(id) {
    const patient = db.patients.getById(id);
    if (!patient) return;

    document.getElementById('patientId').value = patient.id;
    document.getElementById('pFirstName').value = patient.firstName;
    document.getElementById('pLastName').value = patient.lastName;
    document.getElementById('pSex').value = patient.sex;
    document.getElementById('pBirthDate').value = patient.birthDate;
    document.getElementById('pPhone').value = patient.phone;
    document.getElementById('pEmail').value = patient.email;
    document.getElementById('pBloodGroup').value = patient.bloodGroup;
    document.getElementById('pAddress').value = patient.address;

    document.getElementById('modalTitle').innerText = 'Modifier Patient';

    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('patientModal'));
    modal.show();
}

function resetForm() {
    document.getElementById('patientForm').reset();
    document.getElementById('patientId').value = '';
    document.getElementById('modalTitle').innerText = I18nService.t('add_new');
}

function confirmDelete(id) {
    Swal.fire({
        title: I18nService.t('confirm_delete'),
        text: I18nService.t('delete_text'),
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: I18nService.t('yes_delete'),
        cancelButtonText: I18nService.t('no_cancel')
    }).then((result) => {
        if (result.isConfirmed) {
            db.patients.delete(id);
            currentPatients = db.patients.getAll();
            renderTable(currentPatients);
            Swal.fire('Supprimé!', 'Le patient a été supprimé.', 'success');
        }
    });
}

function exportToPDF() {
    // Determine language/direction
    const currentLang = localStorage.getItem('hms_lang') || 'fr';
    const isRtl = currentLang === 'ar';
    const direction = isRtl ? 'rtl' : 'ltr';
    const textAlign = isRtl ? 'right' : 'left';
    const fontFamily = isRtl ? "'Cairo', sans-serif" : "'Outfit', sans-serif";

    // Build Table Rows from currentPatients data
    const rows = currentPatients.map(p => `
        <tr>
            <td>#${p.id}</td>
            <td>${p.firstName} ${p.lastName}</td>
            <td>${p.sex === 'M' ? (isRtl ? 'ذكر' : 'Homme') : (isRtl ? 'أنثى' : 'Femme')}</td>
            <td>${p.birthDate}</td>
            <td>${p.phone}</td>
            <td>${p.bloodGroup}</td>
            <td>${p.address || ''}</td>
        </tr>
    `).join('');

    // Headers based on lang
    const headers = {
        fr: ['ID', 'Nom Complet', 'Sexe', 'Date Naissance', 'Téléphone', 'Groupe', 'Ville'],
        en: ['ID', 'Full Name', 'Sex', 'Birth Date', 'Phone', 'Blood Group', 'City'],
        ar: ['المعرف', 'الاسم الكامل', 'الجنس', 'تاريخ الميلاد', 'الهاتف', 'فصيلة الدم', 'المدينة']
    };
    const h = headers[currentLang] || headers.fr;

    const htmlContent = `
        <!DOCTYPE html>
        <html lang="${currentLang}" dir="${direction}">
        <head>
            <meta charset="UTF-8">
            <title>Liste des Patients</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Cairo:wght@400;600;700&display=swap');
                body { font-family: ${fontFamily}; margin: 20px; color: #1f2937; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #e5e7eb; padding: 10px; text-align: ${textAlign}; }
                th { background-color: #f3f4f6; font-weight: 600; }
                h1 { text-align: center; color: #57cc99; }
                @media print {
                    @page { margin: 0.5in; }
                    .no-print { display: none; }
                }
            </style>
        </head>
        <body>
            <h1>${isRtl ? 'قائمة المرضى' : 'Patients List'}</h1>
            <table>
                <thead>
                    <tr>
                        ${h.map(text => `<th>${text}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${rows}
                </tbody>
            </table>
            <script>
                window.onload = function() { window.print(); }
            </script>
        </body>
        </html>
    `;

    const printWin = window.open('', '_blank');
    if (printWin) {
        printWin.document.open();
        printWin.document.write(htmlContent);
        printWin.document.close();
    } else {
        alert('Popups blocked');
    }
}

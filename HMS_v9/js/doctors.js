// doctors.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

let currentDoctors = [];

export function render(container) {
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="doctors">Médecins</h2>
            <button class="btn btn-primary" id="addDoctorBtn" data-bs-toggle="modal" data-bs-target="#doctorModal">
                <i class="fas fa-plus"></i> <span data-i18n="add_new">Ajouter</span>
            </button>
        </div>

        <!-- Filters -->
         <div class="card mb-4 p-3 border-0">
            <div class="row g-3">
                <div class="col-md-6">
                    <input type="text" class="form-control" id="searchDocInput" placeholder="Rechercher..." data-i18n-placeholder="search">
                </div>
                <div class="col-md-6">
                    <select class="form-select" id="specialtyFilter">
                        <option value="" data-i18n="specialty_all">Spécialité: Toutes</option>
                        <option value="Cardiologie" data-i18n="Cardiologie">Cardiologie</option>
                        <option value="Urgences" data-i18n="Urgences">Urgences</option>
                        <option value="Pédiatrie" data-i18n="Pédiatrie">Pédiatrie</option>
                        <option value="Radiologie" data-i18n="Radiologie">Radiologie</option>
                        <option value="Chirurgie" data-i18n="Chirurgie">Chirurgie</option>
                    </select>
                </div>
            </div>
        </div>

        <div class="row" id="doctorsGrid">
            <!-- Cards rendered here -->
        </div>

        <!-- Add/Edit Modal -->
        <div class="modal fade" id="doctorModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="docModalTitle" data-i18n="add_doctor">Ajouter Médecin</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="doctorForm">
                            <input type="hidden" id="doctorId">
                            <div class="mb-3">
                                <label data-i18n="full_name">Nom Complet</label>
                                <input type="text" class="form-control" id="dName" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="specialty">Spécialité</label>
                                <select class="form-select" id="dSpecialty" required>
                                    <option value="Cardiologie" data-i18n="Cardiologie">Cardiologie</option>
                                    <option value="Urgences" data-i18n="Urgences">Urgences</option>
                                    <option value="Pédiatrie" data-i18n="Pédiatrie">Pédiatrie</option>
                                    <option value="Radiologie" data-i18n="Radiologie">Radiologie</option>
                                    <option value="Chirurgie" data-i18n="Chirurgie">Chirurgie</option>
                                    <option value="Généraliste" data-i18n="Généraliste">Généraliste</option>
                                </select>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="phone">Téléphone</label>
                                <input type="tel" class="form-control" id="dPhone" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="email">Email</label>
                                <input type="email" class="form-control" id="dEmail" required>
                            </div>
                             <div class="mb-3">
                                <label data-i18n="department">Service (Département)</label>
                                <select class="form-select" id="dServiceId" required>
                                    <!-- Populated by JS -->
                                </select>
                            </div>
                            <button type="submit" class="btn btn-primary w-100" data-i18n="save">Enregistrer</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    populateServiceDropdown();
    currentDoctors = db.doctors.getAll();
    renderGrid(currentDoctors);
    bindEvents();
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function populateServiceDropdown() {
    const sSelect = document.getElementById('dServiceId');
    const services = db.services.getAll();
    sSelect.innerHTML = '<option value="">Sélectionner un service</option>';
    services.forEach(s => {
        sSelect.innerHTML += `<option value="${s.id}" data-i18n="${s.name}">${I18nService.t(s.name)}</option>`;
    });
}

function renderGrid(doctors) {
    const grid = document.getElementById('doctorsGrid');
    grid.innerHTML = '';

    if (doctors.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center text-muted" data-i18n="no_doctor_found">Aucun médecin trouvé</div>`;
        I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
        return;
    }

    doctors.forEach(d => {
        const service = db.services.getById(d.serviceId);
        // Translate Service Name if possible (e.g. key 'cardiology' etc)
        // Since we don't have a direct map key in DB, we'll try to match name to key or fallback
        const sKey = service ? service.name.toLowerCase() : 'not_assigned';
        // Simple mapping attempt: if service.name is 'Cardiologie' -> try 'cardiology'? 
        // Better: check if valid key exists, else show name.
        // For this task, we added keys: cardiology, emergency, pediatrics... 
        let serviceDisplay = service ? service.name : I18nService.t('not_assigned');

        // Translate Specialty
        let specialtyDisplay = I18nService.t(d.specialty);

        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.innerHTML = `
            <div class="card h-100 border-0 shadow-sm">
                <div class="card-body text-center">
                    <div class="avatar-circle bg-light text-primary mx-auto mb-3" style="width:80px;height:80px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;">
                        <i class="fas fa-user-md"></i>
                    </div>
                    <h5 class="card-title mb-1">${d.name}</h5>
                    <p class="badge bg-info text-white mb-2" data-i18n="${d.specialty}">${I18nService.t(d.specialty)}</p>
                    <p class="small text-muted mb-1"><i class="fas fa-clinic-medical"></i> <span data-i18n="${service ? service.name : 'not_assigned'}">${service ? I18nService.t(service.name) : I18nService.t('not_assigned')}</span></p>
                    <p class="small text-muted"><i class="fas fa-phone"></i> ${d.phone}</p>
                    
                    <div class="mt-3">
                        <button class="btn btn-sm btn-outline-info edit-doc-btn" data-id="${d.id}"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-sm btn-outline-danger delete-doc-btn" data-id="${d.id}"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });

    document.querySelectorAll('.edit-doc-btn').forEach(btn => btn.addEventListener('click', () => openEditModal(btn.dataset.id)));
    document.querySelectorAll('.delete-doc-btn').forEach(btn => btn.addEventListener('click', () => confirmDelete(btn.dataset.id)));

    // Refresh for new data-i18n spans
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function bindEvents() {
    const searchInput = document.getElementById('searchDocInput');
    const specFilter = document.getElementById('specialtyFilter');

    const filterData = () => {
        let filtered = db.doctors.getAll();
        const term = searchInput.value.toLowerCase();
        const spec = specFilter.value;

        if (term) filtered = filtered.filter(d => d.name.toLowerCase().includes(term));
        if (spec) filtered = filtered.filter(d => d.specialty === spec);

        renderGrid(filtered);
    };

    searchInput.addEventListener('keyup', filterData);
    specFilter.addEventListener('change', filterData);

    document.getElementById('doctorForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('doctorModal').addEventListener('hidden.bs.modal', resetForm);
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('doctorId').value;

    const docData = {
        name: document.getElementById('dName').value,
        specialty: document.getElementById('dSpecialty').value,
        phone: document.getElementById('dPhone').value,
        email: document.getElementById('dEmail').value,
        serviceId: document.getElementById('dServiceId').value
    };

    if (id) {
        db.doctors.update(id, docData);
        Swal.fire({ icon: 'success', title: 'Modifié', timer: 1500, showConfirmButton: false });
    } else {
        db.doctors.add(docData);
        Swal.fire({ icon: 'success', title: 'Ajouté', timer: 1500, showConfirmButton: false });
    }

    const modal = bootstrap.Modal.getInstance(document.getElementById('doctorModal'));
    modal.hide();

    currentDoctors = db.doctors.getAll();
    renderGrid(currentDoctors);
}

function openEditModal(id) {
    const doc = db.doctors.getById(id);
    if (!doc) return;

    document.getElementById('doctorId').value = doc.id;
    document.getElementById('dName').value = doc.name;
    document.getElementById('dSpecialty').value = doc.specialty;
    document.getElementById('dPhone').value = doc.phone;
    document.getElementById('dEmail').value = doc.email;
    document.getElementById('dServiceId').value = doc.serviceId || '';

    document.getElementById('docModalTitle').innerText = 'Modifier Médecin';
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('doctorModal'));
    modal.show();
}

function resetForm() {
    document.getElementById('doctorForm').reset();
    document.getElementById('doctorId').value = '';
    document.getElementById('docModalTitle').innerText = I18nService.t('add_new');
}

function confirmDelete(id) {
    Swal.fire({
        title: I18nService.t('confirm_delete'),
        text: I18nService.t('delete_text'),
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: I18nService.t('yes_delete')
    }).then((result) => {
        if (result.isConfirmed) {
            db.doctors.delete(id);
            renderGrid(db.doctors.getAll());
            Swal.fire('Supprimé!', 'Médecin supprimé.', 'success');
        }
    });
}

// services.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

export function render(container) {
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="services">Services</h2>
            <button class="btn btn-primary" id="addServiceBtn" data-bs-toggle="modal" data-bs-target="#serviceModal">
                <i class="fas fa-plus"></i> <span data-i18n="add_new">Ajouter</span>
            </button>
        </div>

        <div class="row" id="servicesGrid">
            <!-- Cards rendered here -->
        </div>

        <!-- Add/Edit Modal -->
        <div class="modal fade" id="serviceModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="srvModalTitle" data-i18n="add_service">Ajouter Service</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="serviceForm">
                            <input type="hidden" id="serviceId">
                            <div class="mb-3">
                                <label data-i18n="service_name">Nom du Service</label>
                                <input type="text" class="form-control" id="sName" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="service_head">Chef de Service</label>
                                <input type="text" class="form-control" id="sHead">
                            </div>
                            <div class="mb-3">
                                <label data-i18n="description">Description</label>
                                <textarea class="form-control" id="sDesc" rows="3"></textarea>
                            </div>
                            <button type="submit" class="btn btn-primary w-100" data-i18n="save">Enregistrer</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    renderServices();

    // Bind Events
    document.getElementById('serviceForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('serviceModal').addEventListener('hidden.bs.modal', resetForm);
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function renderServices() {
    const services = db.services.getAll();
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = '';

    if (services.length === 0) {
        grid.innerHTML = `<div class="col-12 text-center" data-i18n="no_service_found">Aucun service trouvé</div>`;
        I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
        return;
    }

    services.forEach(s => {
        // Attempt translation of Name and Description
        // Map common names/descriptions to keys if they exist
        const nameMap = {
            'Cardiologie': 'cardiology', 'Pédiatrie': 'pediatrics', 'Urgences': 'emergency',
            'Médecine Générale': 'general', 'Neurologie': 'neurology', 'Dentisterie': 'dentistry', 'Orthopédie': 'orthopedics'
        };
        const descMap = {
            'Soins des enfants': 'child_care', 'Soins immédiats': 'immediate_care',
            'Soins du cœur': 'heart_care', 'Soins du cerveau': 'brain_care', 'Soins dentaires': 'teeth_care', 'Soins des os': 'bone_care'
        };

        const nameDisplay = nameMap[s.name] ? `<span data-i18n="${nameMap[s.name]}">${s.name}</span>` : s.name;
        const descDisplay = descMap[s.description] ? `<span data-i18n="${descMap[s.description]}">${s.description}</span>` : (s.description || `<span data-i18n="no_description">Aucune description</span>`);

        const col = document.createElement('div');
        col.className = 'col-md-4 mb-4';
        col.innerHTML = `
            <div class="card h-100 shadow-sm service-card glass">
                <div class="card-body">
                    <div class="d-flex justify-content-between align-items-start mb-2">
                         <h5 class="card-title text-primary"><i class="fas fa-clinic-medical"></i> ${nameDisplay}</h5>
                         <span class="badge bg-secondary">ID: ${s.id}</span>
                    </div>
                    <h6 class="card-subtitle mb-2 text-muted"><span data-i18n="head">Chef</span>: ${s.head || 'N/A'}</h6>
                    <p class="card-text small">${descDisplay}</p>
                    <div class="d-flex justify-content-end mt-3">
                        <button class="btn btn-sm btn-info text-white me-2 edit-srv-btn" data-id="${s.id}"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-sm btn-danger delete-srv-btn" data-id="${s.id}"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(col);
    });

    document.querySelectorAll('.edit-srv-btn').forEach(btn => btn.addEventListener('click', () => openEditModal(btn.dataset.id)));
    document.querySelectorAll('.delete-srv-btn').forEach(btn => btn.addEventListener('click', () => confirmDelete(btn.dataset.id)));

    // Refresh for new data-i18n spans
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('serviceId').value;
    const data = {
        name: document.getElementById('sName').value,
        head: document.getElementById('sHead').value,
        description: document.getElementById('sDesc').value
    };

    if (id) {
        db.services.update(id, data);
        Swal.fire({ icon: 'success', title: 'Modifié', timer: 1500, showConfirmButton: false });
    } else {
        db.services.add(data);
        Swal.fire({ icon: 'success', title: 'Ajouté', timer: 1500, showConfirmButton: false });
    }

    bootstrap.Modal.getInstance(document.getElementById('serviceModal')).hide();
    renderServices();
}

function openEditModal(id) {
    const s = db.services.getById(id);
    if (!s) return;

    document.getElementById('serviceId').value = s.id;
    document.getElementById('sName').value = s.name;
    document.getElementById('sHead').value = s.head;
    document.getElementById('sDesc').value = s.description;

    document.getElementById('srvModalTitle').innerText = 'Modifier Service';
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('serviceModal'));
    modal.show();
}

function resetForm() {
    document.getElementById('serviceForm').reset();
    document.getElementById('serviceId').value = '';
    document.getElementById('srvModalTitle').innerText = I18nService.t('add_new');
}

function confirmDelete(id) {
    Swal.fire({
        title: I18nService.t('confirm_delete'),
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: I18nService.t('yes_delete')
    }).then((res) => {
        if (res.isConfirmed) {
            db.services.delete(id);
            renderServices();
            Swal.fire('Supprimé!', '', 'success');
        }
    });
}

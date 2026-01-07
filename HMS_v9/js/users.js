// users.js
import { db } from './data.js';
import { I18nService } from './i18n.js';
import { AuthService } from './auth.js';

export function render(container) {
    // Security check
    const currentUser = AuthService.getCurrentUser();
    if (currentUser.role !== 'admin') {
        container.innerHTML = `<div class="alert alert-danger" data-i18n="access_denied">Accès refusé. Réservé aux administrateurs.</div>`;
        I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
        return;
    }

    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="users">Utilisateurs</h2>
            <button class="btn btn-primary" id="addUserBtn" data-bs-toggle="modal" data-bs-target="#userModal">
                <i class="fas fa-plus"></i> <span data-i18n="add_new">Ajouter</span>
            </button>
        </div>

        <div class="table-responsive card glass p-0">
            <table class="table table-hover mb-0">
                <thead class="table-light">
                    <tr>
                        <th data-i18n="id">ID</th>
                        <th data-i18n="full_name">Nom</th>
                        <th data-i18n="email">Email</th>
                        <th data-i18n="role">Role</th>
                        <th class="text-end" data-i18n="actions">Actions</th>
                    </tr>
                </thead>
                <tbody id="usersTableBody"></tbody>
            </table>
        </div>

        <!-- Modal -->
        <div class="modal fade" id="userModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="userModalTitle" data-i18n="add_user">Ajouter Utilisateur</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="userForm">
                            <input type="hidden" id="userId">
                            <div class="mb-3">
                                <label data-i18n="full_name">Nom Complet</label>
                                <input type="text" class="form-control" id="uName" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="email">Email</label>
                                <input type="email" class="form-control" id="uEmail" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="password">Mot de passe</label>
                                <input type="password" class="form-control" id="uPassword" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="role">Rôle</label>
                                <select class="form-select" id="uRole">
                                    <option value="user" data-i18n="role_user">Utilisateur</option>
                                    <option value="admin" data-i18n="role_admin">Administrateur</option>
                                </select>
                            </div>
                            <button type="submit" class="btn btn-primary w-100" data-i18n="save">Enregistrer</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    `;

    renderTable(db.users.getAll());

    document.getElementById('userForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('userModal').addEventListener('hidden.bs.modal', resetForm);
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function renderTable(users) {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';

    users.forEach(u => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${u.id}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td><span class="badge ${u.role === 'admin' ? 'bg-danger' : 'bg-primary'}">${u.role}</span></td>
            <td class="text-end">
                <button class="btn btn-sm btn-info text-white me-1 edit-usr-btn" data-id="${u.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-danger delete-usr-btn" data-id="${u.id}"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });

    document.querySelectorAll('.edit-usr-btn').forEach(btn => btn.addEventListener('click', () => openEditModal(btn.dataset.id)));
    document.querySelectorAll('.delete-usr-btn').forEach(btn => btn.addEventListener('click', () => confirmDelete(btn.dataset.id)));
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('userId').value;
    const data = {
        name: document.getElementById('uName').value,
        email: document.getElementById('uEmail').value,
        password: document.getElementById('uPassword').value,
        role: document.getElementById('uRole').value
    };

    if (id) {
        db.users.update(id, data);
        Swal.fire({ icon: 'success', title: 'Modifié', timer: 1500, showConfirmButton: false });
    } else {
        db.users.add(data);
        Swal.fire({ icon: 'success', title: 'Ajouté', timer: 1500, showConfirmButton: false });
    }
    bootstrap.Modal.getInstance(document.getElementById('userModal')).hide();
    renderTable(db.users.getAll());
}

function openEditModal(id) {
    const u = db.users.getById(id);
    if (!u) return;

    document.getElementById('userId').value = u.id;
    document.getElementById('uName').value = u.name;
    document.getElementById('uEmail').value = u.email;
    document.getElementById('uPassword').value = u.password;
    document.getElementById('uRole').value = u.role;

    document.getElementById('userModalTitle').innerText = 'Modifier Utilisateur';
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('userModal'));
    modal.show();
}

function resetForm() {
    document.getElementById('userForm').reset();
    document.getElementById('userId').value = '';
    document.getElementById('userModalTitle').innerText = 'Ajouter Utilisateur';
}

function confirmDelete(id) {
    // Prevent deleting self (simple check)
    const currentUser = AuthService.getCurrentUser();
    if (id == currentUser.id) {
        Swal.fire('Erreur', 'Vous ne pouvez pas supprimer votre propre compte.', 'error');
        return;
    }

    Swal.fire({
        title: I18nService.t('confirm_delete'),
        icon: 'warning',
        showCancelButton: true
    }).then(res => {
        if (res.isConfirmed) {
            db.users.delete(id);
            renderTable(db.users.getAll());
            Swal.fire('Supprimé!', '', 'success');
        }
    });
}

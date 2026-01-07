// settings.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

export function render(container) {
    const settings = db.settings.get();

    container.innerHTML = `
        <h2 class="mb-4">Configuration</h2>
        
        <div class="row">
            <div class="col-md-8 col-lg-6">
                <div class="card border-0 shadow-sm">
                    <div class="card-body p-4">
                        <form id="settingsForm">
                            <h5 class="card-title mb-4 text-primary">Paramètres Généraux</h5>
                            
                            <div class="mb-3">
                                <label class="form-label">Nom de l'Hôpital / Clinique</label>
                                <div class="input-group">
                                    <span class="input-group-text"><i class="fas fa-hospital"></i></span>
                                    <input type="text" class="form-control" id="sName" value="${settings.hospitalName}" required>
                                </div>
                            </div>
                            
                            <div class="mb-3">
                                <label class="form-label">Devise (Symbole)</label>
                                <div class="input-group">
                                    <span class="input-group-text"><i class="fas fa-coins"></i></span>
                                    <input type="text" class="form-control" id="sCurrency" value="${settings.currency}" required>
                                </div>
                            </div>

                            <div class="mb-3">
                                <label class="form-label">Email de Contact</label>
                                <div class="input-group">
                                    <span class="input-group-text"><i class="fas fa-envelope"></i></span>
                                    <input type="email" class="form-control" id="sEmail" value="${settings.email || ''}">
                                </div>
                            </div>

                            <div class="mb-4">
                                <label class="form-label">Téléphone</label>
                                <div class="input-group">
                                    <span class="input-group-text"><i class="fas fa-phone"></i></span>
                                    <input type="tel" class="form-control" id="sPhone" value="${settings.phone || ''}">
                                </div>
                            </div>

                            <div class="d-grid">
                                <button type="submit" class="btn btn-primary">
                                    <i class="fas fa-save me-2"></i> Enregistrer les modifications
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div class="col-md-4">
                <div class="card border-0 shadow-sm bg-primary text-white">
                    <div class="card-body p-4">
                        <h5 class="card-title"><i class="fas fa-info-circle"></i> Info</h5>
                        <p class="card-text opacity-75">
                            Ces paramètres affectent l'ensemble de l'application, y compris les en-têtes de factures et le nom affiché dans la barre latérale.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    `;

    document.getElementById('settingsForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const newSettings = {
            hospitalName: document.getElementById('sName').value,
            currency: document.getElementById('sCurrency').value,
            email: document.getElementById('sEmail').value,
            phone: document.getElementById('sPhone').value
        };

        db.settings.save(newSettings);

        Swal.fire({
            icon: 'success',
            title: 'Sauvegardé',
            text: 'Les paramètres ont été mis à jour.',
            timer: 1500,
            showConfirmButton: false
        }).then(() => {
            // Reload to apply global changes (like Sidebar name)
            location.reload();
        });
    });
}

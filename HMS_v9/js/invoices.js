// invoices.js
import { db } from './data.js';
import { I18nService } from './i18n.js';

export function render(container) {
    container.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2 data-i18n="invoices">Factures</h2>
            <button class="btn btn-primary" id="addInvBtn" data-bs-toggle="modal" data-bs-target="#invModal">
                <i class="fas fa-plus"></i> <span data-i18n="add_new">Ajouter</span>
            </button>
        </div>

        <div class="table-responsive card glass p-0">
            <table class="table table-hover mb-0">
                <thead class="table-light">
                    <tr>
                        <th data-i18n="id">ID</th>
                        <th data-i18n="patient">Patient</th>
                        <th data-i18n="service">Service</th>
                        <th data-i18n="date">Date</th>
                        <th data-i18n="amount_dh">Montant (DH)</th>
                        <th data-i18n="status">Statut</th>
                        <th class="text-end" data-i18n="actions">Actions</th>
                    </tr>
                </thead>
                <tbody id="invTableBody"></tbody>
            </table>
        </div>

        <!-- Modal -->
        <div class="modal fade" id="invModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="invModalTitle" data-i18n="new_invoice">Nouvelle Facture</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <form id="invForm">
                            <input type="hidden" id="invId">
                            <div class="mb-3">
                                <label data-i18n="patient">Patient</label>
                                <select class="form-select" id="iPatient" required></select>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="service">Service</label>
                                <select class="form-select" id="iService" required></select>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="date">Date</label>
                                <input type="date" class="form-control" id="iDate" required>
                            </div>
                            <div class="mb-3">
                                <label data-i18n="amount_dh">Montant (DH)</label>
                                <input type="number" class="form-control" id="iAmount" required min="0">
                            </div>
                            <div class="mb-3">
                                <label data-i18n="status">Statut</label>
                                <select class="form-select" id="iStatus">
                                    <option value="Payée" data-i18n="status_paid">Payée</option>
                                    <option value="Impayée" data-i18n="status_unpaid">Impayée</option>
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
    renderTable(db.invoices.getAll());

    document.getElementById('invForm').addEventListener('submit', handleFormSubmit);
    document.getElementById('invModal').addEventListener('hidden.bs.modal', resetForm);
    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function populateSelects() {
    const pSelect = document.getElementById('iPatient');
    const sSelect = document.getElementById('iService');

    db.patients.getAll().forEach(p => pSelect.innerHTML += `<option value="${p.id}">${p.firstName} ${p.lastName}</option>`);
    db.services.getAll().forEach(s => sSelect.innerHTML += `<option value="${s.id}" data-i18n="${s.name}">${I18nService.t(s.name)}</option>`);
}

function renderTable(invoices) {
    const tbody = document.getElementById('invTableBody'); // Kept original ID as per existing HTML
    tbody.innerHTML = '';

    if (invoices.length === 0) {
        tbody.innerHTML = `<tr><td colspan="7" class="text-center py-4" data-i18n="no_invoice">Aucune facture</td></tr>`;
        I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
        return;
    }

    invoices.forEach(inv => {
        const patient = db.patients.getById(inv.patientId);
        const service = db.services.getById(inv.serviceId);

        let badgeClass = 'secondary';
        let statusKey = 'status_unpaid';

        if (inv.status === 'Payée') { badgeClass = 'success'; statusKey = 'status_paid'; }
        if (inv.status === 'Impayée') { badgeClass = 'danger'; statusKey = 'status_unpaid'; }

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${inv.id}</td>
            <td>${patient ? patient.firstName + ' ' + patient.lastName : '<span data-i18n="unknown">Inconnu</span>'}</td>
            <td>${service ? `<span data-i18n="${service.name}">${I18nService.t(service.name)}</span>` : '<span data-i18n="unknown">Inconnu</span>'}</td>
            <td>${inv.date}</td>
            <td class="fw-bold">${inv.amount} DH</td>
            <td><span class="badge bg-${badgeClass}" data-i18n="${statusKey}">${inv.status}</span></td>
            <td class="text-end">
                <button class="btn btn-sm btn-outline-dark me-1 print-btn" data-id="${inv.id}"><i class="fas fa-print"></i></button>
                <button class="btn btn-sm btn-info text-white me-1 edit-inv-btn" data-id="${inv.id}"><i class="fas fa-edit"></i></button>
                <button class="btn btn-sm btn-danger delete-inv-btn" data-id="${inv.id}"><i class="fas fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(row);
    });

    document.querySelectorAll('.edit-inv-btn').forEach(btn => btn.addEventListener('click', () => openEditModal(btn.dataset.id)));
    document.querySelectorAll('.delete-inv-btn').forEach(btn => btn.addEventListener('click', () => confirmDelete(btn.dataset.id)));
    document.querySelectorAll('.print-btn').forEach(btn => btn.addEventListener('click', () => printInvoice(btn.dataset.id)));

    I18nService.setLanguage(localStorage.getItem('hms_lang') || 'fr');
}

function handleFormSubmit(e) {
    e.preventDefault();
    const id = document.getElementById('invId').value;
    const data = {
        patientId: parseInt(document.getElementById('iPatient').value),
        serviceId: parseInt(document.getElementById('iService').value),
        date: document.getElementById('iDate').value,
        amount: parseFloat(document.getElementById('iAmount').value),
        status: document.getElementById('iStatus').value
    };

    if (id) {
        db.invoices.update(id, data);
        Swal.fire({ icon: 'success', title: 'Modifiée', timer: 1000, showConfirmButton: false });
    } else {
        db.invoices.add(data);
        Swal.fire({ icon: 'success', title: 'Ajoutée', timer: 1000, showConfirmButton: false });
    }
    bootstrap.Modal.getInstance(document.getElementById('invModal')).hide();
    renderTable(db.invoices.getAll());
}

function openEditModal(id) {
    const inv = db.invoices.getById(id);
    if (!inv) return;

    document.getElementById('invId').value = inv.id;
    document.getElementById('iPatient').value = inv.patientId;
    document.getElementById('iService').value = inv.serviceId;
    document.getElementById('iDate').value = inv.date;
    document.getElementById('iAmount').value = inv.amount;
    document.getElementById('iStatus').value = inv.status;

    document.getElementById('invModalTitle').innerText = 'Modifier Facture';
    const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('invModal'));
    modal.show();
}

function resetForm() {
    document.getElementById('invForm').reset();
    document.getElementById('invId').value = '';
    document.getElementById('invModalTitle').innerText = 'Nouvelle Facture';
}

function confirmDelete(id) {
    Swal.fire({
        title: I18nService.t('confirm_delete'),
        icon: 'warning',
        showCancelButton: true
    }).then(res => {
        if (res.isConfirmed) {
            db.invoices.delete(id);
            renderTable(db.invoices.getAll());
            Swal.fire('Supprimée!', '', 'success');
        }
    });
}

function printInvoice(id) {
    const inv = db.invoices.getById(id);
    const patient = db.patients.getById(inv.patientId);
    const service = db.services.getById(inv.serviceId);
    
    // Determine Language and Direction
    const currentLang = localStorage.getItem('hms_lang') || 'fr';
    const isRtl = currentLang === 'ar';
    const direction = isRtl ? 'rtl' : 'ltr';
    const itemsAlign = isRtl ? 'right' : 'left';
    
    // Fonts: Use Cairo for Arabic, Outfit for others to match app theme
    const fontFamily = isRtl ? "'Cairo', sans-serif" : "'Outfit', sans-serif";

    const htmlContent = `
        <!DOCTYPE html>
        <html lang="${currentLang}" dir="${direction}">
        <head>
            <meta charset="UTF-8">
            <title>Facture #${inv.id}</title>
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Cairo:wght@400;600;700&display=swap');
                
                body {
                    font-family: ${fontFamily};
                    padding: 40px;
                    margin: 0;
                    color: #1f2937;
                    -webkit-print-color-adjust: exact;
                }
                .invoice-container {
                    max-width: 800px;
                    margin: 0 auto;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                }
                .header h1 {
                    color: #57cc99;
                    margin: 0;
                    font-size: 2rem;
                }
                hr {
                    border: 0;
                    border-top: 1px solid #e5e7eb;
                    margin: 20px 0;
                }
                .details {
                    text-align: ${itemsAlign};
                    font-size: 1.1rem;
                    line-height: 1.8;
                }
                .details p {
                    margin: 5px 0;
                }
                .amount {
                    font-size: 1.8rem;
                    font-weight: 700;
                    margin: 25px 0;
                    color: #1f2937;
                }
                .footer {
                    text-align: center;
                    margin-top: 60px;
                    font-size: 0.9rem;
                    color: #6b7280;
                }
                @media print {
                    @page { margin: 0; }
                    body { padding: 40px; }
                }
            </style>
        </head>
        <body>
            <div class="invoice-container">
                <div class="header">
                    <h1>HMS - Facture #${inv.id}</h1>
                </div>
                <hr>
                <div class="details">
                    <p><strong>Date:</strong> ${inv.date}</p>
                    <p><strong>Patient:</strong> ${patient ? patient.firstName + ' ' + patient.lastName : 'N/A'}</p>
                    <p><strong>Service:</strong> ${service ? I18nService.t(service.name) : 'N/A'}</p>
                    <div class="amount">Montant: ${inv.amount} DH</div>
                    <p><strong>Statut:</strong> ${inv.status}</p>
                </div>
                <hr>
                <div class="footer">
                    <p>Merci de votre confiance.</p>
                </div>
            </div>
            <script>
                window.onload = function() {
                    window.print();
                    // Optional: window.close() after print dialog closes? 
                    // Browsers don't support event for print completion reliably.
                    // User can close the tab manually.
                };
            </script>
        </body>
        </html>
    `;

    // Open print window
    const printWin = window.open('', '_blank');
    if (printWin) {
        printWin.document.open();
        printWin.document.write(htmlContent);
        printWin.document.close();
    } else {
        alert('Veuillez autoriser les popups pour imprimer.');
    }
}

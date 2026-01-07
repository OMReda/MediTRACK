// data.js
// Handles Data Persistence and Seeding

const DATA_KEYS = {
    PATIENTS: 'hms_patients',
    DOCTORS: 'hms_doctors',
    SERVICES: 'hms_services',
    APPOINTMENTS: 'hms_appointments',
    INVOICES: 'hms_invoices',
    USERS: 'hms_users',
    SETTINGS: 'hms_settings'
};

const SEED_DATA = {
    users: [
        { id: 1, name: 'Admin User', email: 'admin@app.com', password: 'admin123', role: 'admin' },
        { id: 2, name: 'Normal User', email: 'user@app.com', password: 'user123', role: 'user' }
    ],
    services: [
        { id: 1, name: 'Cardiologie', head: 'Dr. House', count: 5, description: 'Soins du cœur' },
        { id: 2, name: 'Urgences', head: 'Dr. Strange', count: 10, description: 'Soins immédiats' },
        { id: 3, name: 'Pédiatrie', head: 'Dr. Ross', count: 4, description: 'Soins des enfants' }
    ],
    doctors: [
        { id: 1, name: 'Dr. House', specialty: 'Cardiologie', phone: '0600000001', email: 'house@hms.com', serviceId: 1 },
        { id: 2, name: 'Dr. Strange', specialty: 'Urgences', phone: '0600000002', email: 'strange@hms.com', serviceId: 2 }
    ],
    patients: [
        { id: 1, firstName: 'John', lastName: 'Doe', sex: 'M', birthDate: '1990-01-01', phone: '0611111111', email: 'john@gmail.com', address: 'Casablanca', bloodGroup: 'O+', regDate: '2023-01-01' },
        { id: 2, firstName: 'Jane', lastName: 'Smith', sex: 'F', birthDate: '1995-05-05', phone: '0622222222', email: 'jane@gmail.com', address: 'Rabat', bloodGroup: 'A-', regDate: '2023-02-15' }
    ],
    appointments: [
        { id: 1, patientId: 1, doctorId: 1, date: '2023-12-25', time: '10:00', status: 'Confirmé' },
        { id: 2, patientId: 2, doctorId: 2, date: '2023-12-26', time: '14:00', status: 'En attente' }
    ],
    invoices: [
        { id: 1, patientId: 1, serviceId: 1, amount: 500, date: '2023-12-25', status: 'Payée' },
        { id: 2, patientId: 2, serviceId: 2, amount: 300, date: '2023-12-26', status: 'Impayée' }
    ],
    settings: {
        hospitalName: 'MediTRACK V3',
        currency: 'DH',
        email: 'contact@hms-v3.com',
        phone: '+212 600 000 000'
    }
};

// Initialize Data if empty
export function initData() {
    if (!localStorage.getItem(DATA_KEYS.USERS)) {
        console.log('Seeding initial data...');
        Object.keys(SEED_DATA).forEach(key => {
            localStorage.setItem(`hms_${key}`, JSON.stringify(SEED_DATA[key]));
        });
    }
    // Ensure settings exist even if other data does (for migration)
    if (!localStorage.getItem(DATA_KEYS.SETTINGS)) {
        localStorage.setItem(DATA_KEYS.SETTINGS, JSON.stringify(SEED_DATA.settings));
    }
}

// Generic Repository
export class Repository {
    constructor(key) {
        this.key = `hms_${key}`;
    }

    getAll() {
        return JSON.parse(localStorage.getItem(this.key)) || [];
    }

    getById(id) {
        const items = this.getAll();
        return items.find(i => i.id == id);
    }

    add(item) {
        const items = this.getAll();
        item.id = Date.now(); // Simple ID generation
        items.push(item);
        this.save(items);
        return item;
    }

    update(id, updates) {
        let items = this.getAll();
        const index = items.findIndex(i => i.id == id);
        if (index !== -1) {
            items[index] = { ...items[index], ...updates };
            this.save(items);
            return items[index];
        }
        return null;
    }

    delete(id) {
        let items = this.getAll();
        items = items.filter(i => i.id != id);
        this.save(items);
    }

    save(items) {
        localStorage.setItem(this.key, JSON.stringify(items));
    }

    // For resetting data
    static resetAll() {
        localStorage.clear();
        location.reload();
    }
}

// Settings Repository (Singleton-like)
class SettingsRepository {
    constructor() {
        this.key = DATA_KEYS.SETTINGS;
    }

    get() {
        return JSON.parse(localStorage.getItem(this.key)) || SEED_DATA.settings;
    }

    save(settings) {
        localStorage.setItem(this.key, JSON.stringify(settings));
    }
}

export const db = {
    users: new Repository('users'),
    patients: new Repository('patients'),
    doctors: new Repository('doctors'),
    services: new Repository('services'),
    appointments: new Repository('appointments'),
    invoices: new Repository('invoices'),
    settings: new SettingsRepository()
};

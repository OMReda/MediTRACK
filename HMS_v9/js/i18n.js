// i18n.js

const translations = {
    fr: {
        // Navigation & Core
        dashboard: "Tableau de Bord",
        patients: "Patients",
        doctors: "Médecins",
        appointments: "Rendez-vous",
        services: "Services",
        invoices: "Factures",
        users: "Utilisateurs",
        logout: "Déconnexion",
        reports: "Rapports & Analytique",

        // Dashboard Stats
        total_patients: "Total Patients",
        total_doctors: "Total Médecins",
        today_appointments: "Rdv Aujourd'hui",
        active_services: "Services Actifs",
        total_revenue: "Revenu Total",
        unpaid_invoices: "Factures Impayées",

        // Chart Titles
        patients_by_sex: "Patients par Sexe",
        appointments_by_status: "Rendez-vous par Statut",
        doctors_by_specialty: "Médecins par Spécialité",

        // Common Actions
        actions: "Actions",
        search: "Rechercher...",
        add_new: "Ajouter",
        edit: "Modifier",
        delete: "Supprimer",
        save: "Enregistrer",
        cancel: "Annuler",
        reset: "Réinitialiser",
        export_pdf: "Exporter PDF",

        // Confirmations
        confirm_delete: "Êtes-vous sûr ?",
        delete_text: "Cette action est irréversible !",
        yes_delete: "Oui, supprimer !",
        no_cancel: "Annuler",
        deleted: "Supprimé!",
        modified: "Modifié",
        added: "Ajouté",

        // Form Labels
        login_subtitle: "Gestion Hospitalière",
        first_name: "Prénom",
        last_name: "Nom",
        full_name: "Nom Complet",
        phone: "Téléphone",
        email: "Email",
        password: "Mot de passe",
        birth_date: "Date de Naissance",
        address: "Adresse",
        city: "Ville",
        date: "Date",
        time: "Heure",
        amount: "Montant",
        amount_dh: "Montant (DH)",
        description: "Description",

        // Sex/Gender
        sex: "Sexe",
        sex_all: "Sexe: Tous",
        male: "Homme",
        female: "Femme",

        // Blood Group
        blood_group: "Groupe Sanguin",
        blood_group_all: "Groupe Sanguin: Tous",

        // Specialty
        specialty: "Spécialité",
        specialty_all: "Spécialité: Toutes",

        // Status
        status: "Statut",
        status_all: "Statut: Tous",
        status_confirmed: "Confirmé",
        status_pending: "En attente",
        status_cancelled: "Annulé",
        status_paid: "Payée",
        status_unpaid: "Impayée",

        // Table Headers
        id: "ID",
        patient: "Patient",
        doctor: "Médecin",
        service: "Service",

        // Modal Titles
        add_patient: "Ajouter Patient",
        edit_patient: "Modifier Patient",
        add_doctor: "Ajouter Médecin",
        edit_doctor: "Modifier Médecin",
        new_appointment: "Nouveau Rendez-vous",
        edit_appointment: "Modifier Rendez-vous",
        new_invoice: "Nouvelle Facture",
        edit_invoice: "Modifier Facture",
        add_service: "Ajouter Service",
        edit_service: "Modifier Service",
        add_user: "Ajouter Utilisateur",
        edit_user: "Modifier Utilisateur",

        // Service Form
        service_name: "Nom du Service",
        service_head: "Chef de Service",
        head: "Chef",
        department: "Service (Département)",
        select_service: "Sélectionner un service",

        // User Form
        role: "Rôle",
        role_user: "Utilisateur",
        role_admin: "Administrateur",

        // Messages
        no_patient_found: "Aucun patient trouvé",
        no_doctor_found: "Aucun médecin trouvé",
        no_appointment: "Aucun rendez-vous",
        no_invoice: "Aucune facture",
        no_service_found: "Aucun service trouvé",
        no_description: "Aucune description",
        unknown: "Inconnu",
        not_assigned: "Non assigné",
        access_denied: "Accès refusé. Réservé aux administrateurs.",
        cannot_delete_self: "Vous ne pouvez pas supprimer votre propre compte.",
        error: "Erreur",
        patient_deleted: "Le patient a été supprimé.",
        doctor_deleted: "Médecin supprimé.",
        thank_you: "Merci de votre confiance.",

        // Reports
        total_revenue_title: "Chiffre d'Affaires Total",
        paid_invoices_total: "Total Factures Payées",
        revenue_by_month: "Revenus par Mois",
        service_performance: "Performance des Services",
        last_transactions: "Dernières Transactions",

        // Data Translations (Common DB values)
        cardiology: "Cardiologie",
        pediatrics: "Pédiatrie",
        emergency: "Urgences",
        general: "Médecine Générale",
        neurology: "Neurologie",
        dentistry: "Dentisterie",
        orthopedics: "Orthopédie",

        child_care: "Soins des enfants",
        immediate_care: "Soins immédiats",
        heart_care: "Soins du cœur",
        brain_care: "Soins du cerveau",
        teeth_care: "Soins dentaires",
        bone_care: "Soins des os",

        // Literal DB value mappings
        "Cardiologie": "Cardiologie",
        "Urgences": "Urgences",
        "Pédiatrie": "Pédiatrie",
        "Radiologie": "Radiologie",
        "Chirurgie": "Chirurgie",
        "Généraliste": "Généraliste",
        "Confirmé": "Confirmé",
        "En attente": "En attente",
        "Impayée": "Impayée",
        "Payée": "Payée",
        "Homme": "Homme",
        "Femme": "Femme",
        "Médecins": "Médecins"
    },
    en: {
        // Navigation & Core
        dashboard: "Dashboard",
        patients: "Patients",
        doctors: "Doctors",
        appointments: "Appointments",
        services: "Services",
        invoices: "Invoices",
        users: "Users",
        logout: "Logout",
        reports: "Reports & Analytics",

        // Dashboard Stats
        total_patients: "Total Patients",
        total_doctors: "Total Doctors",
        today_appointments: "Today's Appts",
        active_services: "Active Services",
        total_revenue: "Total Revenue",
        unpaid_invoices: "Unpaid Invoices",

        // Chart Titles
        patients_by_sex: "Patients by Gender",
        appointments_by_status: "Appointments by Status",
        doctors_by_specialty: "Doctors by Specialty",

        // Common Actions
        actions: "Actions",
        search: "Search...",
        add_new: "Add New",
        edit: "Edit",
        delete: "Delete",
        save: "Save",
        cancel: "Cancel",
        reset: "Reset",
        export_pdf: "Export PDF",

        // Confirmations
        confirm_delete: "Are you sure?",
        delete_text: "You won't be able to revert this!",
        yes_delete: "Yes, delete it!",
        no_cancel: "Cancel",
        deleted: "Deleted!",
        modified: "Modified",
        added: "Added",

        // Form Labels
        login_subtitle: "Hospital Management",
        first_name: "First Name",
        last_name: "Last Name",
        full_name: "Full Name",
        phone: "Phone",
        email: "Email",
        password: "Password",
        birth_date: "Birth Date",
        address: "Address",
        city: "City",
        date: "Date",
        time: "Time",
        amount: "Amount",
        amount_dh: "Amount (DH)",
        description: "Description",

        // Sex/Gender
        sex: "Sex",
        sex_all: "Sex: All",
        male: "Male",
        female: "Female",

        // Blood Group
        blood_group: "Blood Group",
        blood_group_all: "Blood Group: All",

        // Specialty
        specialty: "Specialty",
        specialty_all: "Specialty: All",

        // Status
        status: "Status",
        status_all: "Status: All",
        status_confirmed: "Confirmed",
        status_pending: "Pending",
        status_cancelled: "Cancelled",
        status_paid: "Paid",
        status_unpaid: "Unpaid",

        // Table Headers
        id: "ID",
        patient: "Patient",
        doctor: "Doctor",
        service: "Service",

        // Modal Titles
        add_patient: "Add Patient",
        edit_patient: "Edit Patient",
        add_doctor: "Add Doctor",
        edit_doctor: "Edit Doctor",
        new_appointment: "New Appointment",
        edit_appointment: "Edit Appointment",
        new_invoice: "New Invoice",
        edit_invoice: "Edit Invoice",
        add_service: "Add Service",
        edit_service: "Edit Service",
        add_user: "Add User",
        edit_user: "Edit User",

        // Service Form
        service_name: "Service Name",
        service_head: "Service Head",
        head: "Head",
        department: "Department",
        select_service: "Select a service",

        // User Form
        role: "Role",
        role_user: "User",
        role_admin: "Administrator",

        // Messages
        no_patient_found: "No patient found",
        no_doctor_found: "No doctor found",
        no_appointment: "No appointment",
        no_invoice: "No invoice",
        no_service_found: "No service found",
        no_description: "No description",
        unknown: "Unknown",
        not_assigned: "Not assigned",
        access_denied: "Access denied. Administrators only.",
        cannot_delete_self: "You cannot delete your own account.",
        error: "Error",
        patient_deleted: "Patient has been deleted.",
        doctor_deleted: "Doctor deleted.",
        thank_you: "Thank you for your trust.",

        // Reports
        total_revenue_title: "Total Revenue",
        paid_invoices_total: "Total Paid Invoices",
        revenue_by_month: "Revenue by Month",
        service_performance: "Service Performance",
        last_transactions: "Latest Transactions",

        // Data Translations
        cardiology: "Cardiology",
        pediatrics: "Pediatrics",
        emergency: "Emergency",
        general: "General Medicine",
        neurology: "Neurology",
        dentistry: "Dentistry",
        orthopedics: "Orthopedics",

        child_care: "Child Care",
        immediate_care: "Immediate Care",
        heart_care: "Heart Care",
        brain_care: "Brain Care",
        teeth_care: "Dental Care",
        bone_care: "Bone Care",

        // Literal DB value mappings
        "Cardiologie": "Cardiology",
        "Urgences": "Emergency",
        "Pédiatrie": "Pediatrics",
        "Radiologie": "Radiology",
        "Chirurgie": "Surgery",
        "Généraliste": "General Practitioner",
        "Confirmé": "Confirmed",
        "En attente": "Pending",
        "Impayée": "Unpaid",
        "Payée": "Paid",
        "Homme": "Male",
        "Femme": "Female",
        "Médecins": "Doctors"
    },
    ar: {
        // Navigation & Core
        dashboard: "لوحة التحكم",
        patients: "المرضى",
        doctors: "الأطباء",
        appointments: "المواعيد",
        services: "الخدمات",
        invoices: "الفواتير",
        users: "المستخدمين",
        logout: "تسجيل خروج",
        reports: "التقارير والتحليلات",

        // Dashboard Stats
        total_patients: "إجمالي المرضى",
        total_doctors: "إجمالي الأطباء",
        today_appointments: "مواعيد اليوم",
        active_services: "الخدمات النشطة",
        total_revenue: "إجمالي الدخل",
        unpaid_invoices: "فواتير غير مدفوعة",

        // Chart Titles
        patients_by_sex: "المرضى حسب الجنس",
        appointments_by_status: "المواعيد حسب الحالة",
        doctors_by_specialty: "الأطباء حسب التخصص",

        // Common Actions
        actions: "إجراءات",
        search: "بحث...",
        add_new: "إضافة جديد",
        edit: "تعديل",
        delete: "حذف",
        save: "حفظ",
        cancel: "إلغاء",
        reset: "إعادة تعيين",
        export_pdf: "تصدير PDF",

        // Confirmations
        confirm_delete: "هل أنت متأكد؟",
        delete_text: "لا يمكن التراجع عن هذا!",
        yes_delete: "نعم، احذف!",
        no_cancel: "إلغاء",
        deleted: "تم الحذف!",
        modified: "تم التعديل",
        added: "تمت الإضافة",

        // Form Labels
        login_subtitle: "إدارة المستشفى",
        first_name: "الاسم الأول",
        last_name: "اسم العائلة",
        full_name: "الاسم الكامل",
        phone: "الهاتف",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        birth_date: "تاريخ الميلاد",
        address: "العنوان",
        city: "المدينة",
        date: "التاريخ",
        time: "الوقت",
        amount: "المبلغ",
        amount_dh: "المبلغ (درهم)",
        description: "الوصف",

        // Sex/Gender
        sex: "الجنس",
        sex_all: "الجنس: الكل",
        male: "ذكر",
        female: "أنثى",

        // Blood Group
        blood_group: "فصيلة الدم",
        blood_group_all: "فصيلة الدم: الكل",

        // Specialty
        specialty: "التخصص",
        specialty_all: "التخصص: الكل",

        // Status
        status: "الحالة",
        status_all: "الحالة: الكل",
        status_confirmed: "مؤكد",
        status_pending: "قيد الانتظار",
        status_cancelled: "ملغى",
        status_paid: "مدفوعة",
        status_unpaid: "غير مدفوعة",

        // Table Headers
        id: "المعرف",
        patient: "المريض",
        doctor: "الطبيب",
        service: "الخدمة",

        // Modal Titles
        add_patient: "إضافة مريض",
        edit_patient: "تعديل مريض",
        add_doctor: "إضافة طبيب",
        edit_doctor: "تعديل طبيب",
        new_appointment: "موعد جديد",
        edit_appointment: "تعديل موعد",
        new_invoice: "فاتورة جديدة",
        edit_invoice: "تعديل فاتورة",
        add_service: "إضافة خدمة",
        edit_service: "تعديل خدمة",
        add_user: "إضافة مستخدم",
        edit_user: "تعديل مستخدم",

        // Service Form
        service_name: "اسم الخدمة",
        service_head: "رئيس القسم",
        head: "الرئيس",
        department: "القسم",
        select_service: "اختر خدمة",

        // User Form
        role: "الدور",
        role_user: "مستخدم",
        role_admin: "مسؤول",

        // Messages
        no_patient_found: "لا يوجد مريض",
        no_doctor_found: "لا يوجد طبيب",
        no_appointment: "لا يوجد موعد",
        no_invoice: "لا توجد فاتورة",
        no_service_found: "لا توجد خدمة",
        no_description: "لا يوجد وصف",
        unknown: "غير معروف",
        not_assigned: "غير معين",
        access_denied: "تم رفض الوصول. للمسؤولين فقط.",
        cannot_delete_self: "لا يمكنك حذف حسابك الخاص.",
        error: "خطأ",
        patient_deleted: "تم حذف المريض.",
        doctor_deleted: "تم حذف الطبيب.",
        thank_you: "شكراً لثقتكم.",

        // Reports
        total_revenue_title: "إجمالي الإيرادات",
        paid_invoices_total: "إجمالي الفواتير المدفوعة",
        revenue_by_month: "الإيرادات حسب الشهر",
        service_performance: "أداء الخدمات",
        last_transactions: "آخر المعاملات",

        // Data Translations
        cardiology: "طب القلب",
        pediatrics: "طب الأطفال",
        emergency: "الطوارئ",
        general: "الطب العام",
        neurology: "طب الأعصاب",
        dentistry: "طب الأسنان",
        orthopedics: "جراحة العظام",

        child_care: "رعاية الأطفال",
        immediate_care: "رعاية فورية",
        heart_care: "رعاية القلب",
        brain_care: "رعاية الدماغ",
        teeth_care: "رعاية الأسنان",
        bone_care: "رعاية العظام",

        // Literal DB value mappings
        "Cardiologie": "طب القلب",
        "Urgences": "الطوارئ",
        "Pédiatrie": "طب الأطفال",
        "Radiologie": "الأشعة",
        "Chirurgie": "الجراحة",
        "Généraliste": "طب عام",
        "Confirmé": "مؤكد",
        "En attente": "قيد الانتظار",
        "Impayée": "غير مدفوعة",
        "Payée": "مدفوعة",
        "Homme": "ذكر",
        "Femme": "أنثى",
        "Médecins": "الأطباء"
    }
};

export class I18nService {
    static init() {
        const lang = localStorage.getItem('hms_lang') || 'fr';
        this.setLanguage(lang);
        this.bindEvents();
    }

    static setLanguage(lang) {
        localStorage.setItem('hms_lang', lang);
        document.documentElement.lang = lang;

        // Handle RTL
        if (lang === 'ar') {
            document.body.classList.add('rtl');
            document.documentElement.setAttribute('dir', 'rtl');
        } else {
            document.body.classList.remove('rtl');
            document.documentElement.setAttribute('dir', 'ltr');
        }

        // Update Text
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update Placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        // Update dropdown text
        const langNames = { 'fr': '🇫🇷 Français', 'en': '🇬🇧 English', 'ar': '🇲🇦 العربية' };
        const currentLangSpan = document.getElementById('currentLang');
        if (currentLangSpan) currentLangSpan.innerText = lang.toUpperCase();
    }

    static bindEvents() {
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const lang = e.target.closest('a').getAttribute('data-lang');
                this.setLanguage(lang);
                document.dispatchEvent(new CustomEvent('hms:language-changed', { detail: { lang } }));
            });
        });
    }

    static t(key) {
        const lang = localStorage.getItem('hms_lang') || 'fr';
        return translations[lang][key] || key;
    }
}

// app.js
import { AuthService } from './auth.js';
import { I18nService } from './i18n.js';
import * as Dashboard from './dashboard.js';
import * as Patients from './patients.js';
import * as Doctors from './doctors.js';
import * as Services from './services.js';
import * as Appointments from './appointments.js';
import * as Invoices from './invoices.js';
import * as Users from './users.js';
import { db } from './data.js';
// We'll import other modules as we create them

// Global App Controller
class App {
    static init() {
        // Check Auth
        const user = AuthService.checkAuth();
        if (!user) return; // Redirecting...

        // Init i18n
        I18nService.init();

        // Init Theme
        this.initTheme();

        // Display User Name
        const userNameDisplay = document.getElementById('userNameDisplay');
        if (userNameDisplay) userNameDisplay.innerText = user.name;

        // Show Admin Links if Admin
        if (user.role === 'admin') {
            document.getElementById('nav-users').classList.remove('d-none');
        }

        // Add Reset & Dark Mode Buttons to Navbar if not already there
        // this.injectGlobalTools(); // Removed

        // Bind Theme Toggle
        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => this.toggleTheme());
        }

        // Bind Reset Data
        const resetBtn = document.getElementById('resetDataBtn');
        if (resetBtn) {
            resetBtn.addEventListener('click', (e) => {
                e.preventDefault();
                Swal.fire({
                    title: 'Reset Data?',
                    text: 'Cela effacera toutes les données et rechargera la page.',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#d33',
                    confirmButtonText: 'Oui, Reset'
                }).then((res) => {
                    if (res.isConfirmed) {
                        db.users.constructor.resetAll();
                    }
                });
            });
        }

        // Bind Navigation
        this.bindNavigation();

        // Bind Sidebar Toggle
        document.getElementById('sidebarCollapse')?.addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('active');
        });

        // Bind Logout
        document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
            e.preventDefault();
            AuthService.logout();
        });

        // Load Last Visited Page or Default (Dashboard)
        const lastPage = localStorage.getItem('hms_last_page') || 'dashboard';
        this.currentPage = lastPage;

        // Set Active Link based on restored page
        document.querySelectorAll('.nav-link').forEach(l => {
            l.classList.remove('active');
            if (l.getAttribute('data-page') === lastPage) {
                l.classList.add('active');
            }
        });

        this.loadPage(lastPage);

        // Listen for Language Change => Re-render current page
        document.addEventListener('hms:language-changed', () => {
            if (this.currentPage) {
                this.loadPage(this.currentPage);
            }
        });
    }

    // static injectGlobalTools() { ... } Removed - now in HTML

    static initTheme() {
        const theme = localStorage.getItem('hms_theme') || 'light';
        document.body.setAttribute('data-theme', theme);
        const icon = document.querySelector('#themeToggle i');
        if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    static toggleTheme() {
        const current = document.body.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', next);
        localStorage.setItem('hms_theme', next);
        this.initTheme(); // Update icon
    }

    static bindNavigation() {
        document.querySelectorAll('.nav-link[data-page]').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.target.closest('a').getAttribute('data-page');

                // Update Active State
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                e.target.closest('a').classList.add('active');

                this.loadPage(page);
            });
        });
    }

    static loadPage(page) {
        this.currentPage = page;
        localStorage.setItem('hms_last_page', page); // Persist Page State
        const contentDiv = document.getElementById('main-content');
        contentDiv.innerHTML = '<div class="text-center mt-5"><i class="fas fa-spinner fa-spin fa-3x text-primary"></i></div>';

        // Lazy load modules (simulated router)
        setTimeout(() => {
            switch (page) {
                case 'dashboard':
                    Dashboard.render(contentDiv);
                    break;
                case 'patients':
                    Patients.render(contentDiv);
                    break;
                case 'doctors':
                    Doctors.render(contentDiv);
                    break;
                case 'appointments':
                    Appointments.render(contentDiv);
                    break;
                case 'services':
                    Services.render(contentDiv);
                    break;
                case 'invoices':
                    Invoices.render(contentDiv);
                    break;
                case 'users':
                    Users.render(contentDiv);
                    break;
                default:
                    contentDiv.innerHTML = '<h2>404 Not Found</h2>';
            }
            // Re-apply translation to new content
            const lang = localStorage.getItem('hms_lang') || 'fr';
            I18nService.setLanguage(lang);
        }, 300); // Small delay for UX transition
    }
}

// Start App
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

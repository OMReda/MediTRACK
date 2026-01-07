// auth.js
import { initData, db } from './data.js';

// Initialize data whenever auth is loaded (entry point for both login and index)
initData();

const CURRENT_USER_KEY = 'hms_current_user';

export class AuthService {
    static login(email, password) {
        const users = db.users.getAll();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
            return { success: true, user };
        } else {
            return { success: false, message: 'Email ou mot de passe incorrect' };
        }
    }

    static logout() {
        localStorage.removeItem(CURRENT_USER_KEY);
        window.location.href = 'login_v9.html';
    }

    static getCurrentUser() {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    }

    static checkAuth() {
        const user = this.getCurrentUser();
        const isListPage = window.location.pathname.includes('login_v9.html');

        if (!user && !isListPage) {
            window.location.href = 'login_v9.html';
        } else if (user && isListPage) {
            window.location.href = 'index_v9.html';
        }
        return user;
    }
}

// Handle Login Form if on login page
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        const result = AuthService.login(email, password);

        if (result.success) {
            const Toast = Swal.mixin({
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 1500,
                timerProgressBar: true,
                heightAuto: false,
                scrollbarPadding: false,
                didOpen: (toast) => {
                    toast.addEventListener('mouseenter', Swal.stopTimer)
                    toast.addEventListener('mouseleave', Swal.resumeTimer)
                }
            });

            Toast.fire({
                icon: 'success',
                title: 'Connexion réussie'
            }).then(() => {
                window.location.href = 'index_v9.html';
            });
        } else {
            Swal.fire({
                icon: 'error',
                title: 'Erreur',
                text: result.message,
                heightAuto: false,
                scrollbarPadding: false
            });
        }
    });
}

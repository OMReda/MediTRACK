import { Guard } from './v9_modules/guard.js';
import './v9_modules/ai.js';
import { initUI } from './v9_modules/ui.js';
import { AuthService } from './js/auth.js';

console.log('🚀 V9 System Online (Global)');

const guard = new Guard();
initUI();

// INJECT AI (Only if NOT on Login Page)
if (!location.pathname.includes('login') && !document.querySelector('v8-assist')) {
    const ai = document.createElement('v8-assist');
    document.body.appendChild(ai);
}

// Intercept Login (Login Page Only)
if (location.pathname.includes('login')) {
    const initLogin = () => {
        const btn = document.getElementById('v8_login_btn');
        const inputs = document.querySelectorAll('#loginForm input');

        if (btn) {
            // Define Login Handler
            const handleLogin = (e) => {
                if (e) e.preventDefault();

                guard.play('success');

                const em = document.getElementById('email').value;
                const pw = document.getElementById('password').value;
                const res = AuthService.login(em, pw);

                if (res.success) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Access Granted',
                        showConfirmButton: false,
                        timer: 1000,
                        heightAuto: false, // Prevent layout shift
                        scrollbarPadding: false // Prevent horizontal shift
                    }).then(() => location.href = 'index_v9.html');
                } else {
                    guard.play('error');
                    Swal.fire({
                        title: 'Error',
                        text: res.message,
                        icon: 'error',
                        heightAuto: false, // Prevent layout shift
                        scrollbarPadding: false // Prevent horizontal shift
                    });
                }
            };

            // Attach Click Listener
            btn.addEventListener('click', handleLogin);

            // Attach Enter Key Listener
            inputs.forEach(input => {
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') handleLogin(e);
                });
            });
        }
    };

    if (document.readyState === 'loading') {
        window.addEventListener('DOMContentLoaded', initLogin);
    } else {
        initLogin();
    }
}

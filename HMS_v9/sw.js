const CACHE_NAME = 'hms-v1';
const ASSETS = [
    './',
    './index_v9.html',
    './login_v9.html',
    './css/style.css',
    './js/app.js',
    './js/auth.js',
    './js/appointments.js',
    './js/dashboard.js',
    './js/data.js',
    './js/doctors.js',
    './js/i18n.js',
    './js/invoices.js',
    './js/patients.js',
    './js/reports.js',
    './js/services.js',
    './js/settings.js',
    './js/users.js',
    './lib/bootstrap.min.css',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
    './lib/bootstrap.bundle.min.js',
    './lib/chart.min.js',
    './lib/sweetalert2.all.min.js',
    './lib/jspdf.umd.min.js',
    './lib/html2pdf.bundle.min.js',
    './assets/img/logo.png'
];

self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});

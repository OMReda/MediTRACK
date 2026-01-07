# Explication de l'Implémentation Technique (HMS v9)

Ce document détaille l'implémentation interne des fichiers clés du système.

## 1. 🌍 `i18n.js` (L'Internationalisation)
**Implémentation :**
Ce fichier utilise un objet JavaScript géant (`translations`) pour mapper des clés de texte (ex: `dashboard`) à des valeurs dans 3 langues.
*   **La Logique :** Une classe `I18nService` est instanciée (Singleton).
*   **Le Changement :** La méthode `setLanguage(lang)` cherche tous les éléments du DOM ayant l'attribut `data-i18n` et remplace leur `innerText` par la valeur du dictionnaire.
*   **RTL :** Si la langue est `ar` (Arabe), elle ajoute la classe CSS `rtl` au `body` et change l'attribut `dir="rtl"`.

## 2. 💾 `data.js` (La Persistance)
**Implémentation :**
C'est une couche d'abstraction (Wrapper) autour de `localStorage`.
*   **Repository Pattern :** Au lieu d'appeler `localStorage.getItem` partout, on utilise une classe générique `Repository`.
*   **Méthodes CRUD :** Cette classe fournit `add`, `getById`, `update`, `delete` qui gèrent la sérialisation (JSON.stringify) et la désérialisation (JSON.parse) automatiquement.

## 3. 🛡️ `auth.js` (L'Authentification)
**Implémentation :**
Gère l'état de la session utilisateur.
*   **Session :** Stocke l'objet utilisateur complet dans `localStorage` sous la clé `hms_current_user`.
*   **Protection :** Une fonction `checkAuth()` est appelée au chargement de chaque page. Si `localStorage` ne contient pas l'utilisateur, elle force une redirection `window.location.href = 'login_v9.html'`.

## 4. 👔 `app.js` (Le Contrôleur Principal)
**Implémentation :**
Sert de routeur client (Client-side Router).
*   **SPA (Single Page Application) :** L'application ne recharge pas vraiment. La fonction `loadPage(pageName)` vide la `div#main-content` et injecte le nouveau contenu dynamiquement.
*   **Initialisation :** Au démarrage (`DOMContentLoaded`), il lance `AuthService.checkAuth()`, `I18nService.init()`, et charge la page par défaut.

## 5. 📊 `dashboard.js` (La Visualisation)
**Implémentation :**
Combine l'agrégation de données et le rendu graphique.
*   **Calculs :** `calculateStats()` itère sur tous les tableaux de données (patients, factures) pour produire des scalaires (Total Patients, Chiffre d'Affaires).
*   **Graphiques :** Instancie la librairie `Chart.js` sur des éléments `<canvas>`. Le rendu est réactif aux changements de données.

## 6. 🏗️ Les Départements Logiques (CRUD Modules)
Chaque fichier métier (`patients.js`, `services.js`, `invoices.js`, `reports.js`, `settings.js`) suit la même architecture modulaire :

### A. Le Rendu (`render`)
Injecte le HTML de base (Tableaux, Modals) dans le conteneur principal. Utilise des Template Literals pour la propreté.

### B. La Table (`renderTable`)
Boucle (`forEach`) sur les données pour créer les lignes `<tr>`.
*   **Jointures :** Dans `invoices.js`, le script fait des "jointures" manuelles : `const patient = db.patients.getById(inv.patientId)` pour afficher le nom du patient au lieu de son ID.

### C. Les Événements (`bindEvents`)
Attache les écouteurs `addEventListener` aux boutons après le rendu.
*   **Délégation :** Pour les boutons dans le tableau (Modifier/Supprimer), on attache souvent l'événement à chaque rafraîchissement de la table.

### D. L'Export (`html2pdf`)
Pour `invoices.js` et `reports.js`, on utilise `html2pdf.js` pour capturer le DOM d'une div spécifique et le télécharger en PDF.

## 7. 🔑 `users.js` (Gestion des Rôles)
**Implémentation :**
Ajoute une couche de sécurité applicative.
*   **Guard Clause :** `if (currentUser.role !== 'admin') return`. Cette ligne empêche l'exécution du rendu si l'utilisateur n'est pas admin.
*   **Logique Métier :** Empêche la suppression de soi-même (`if (id === currentUser.id) alert(...)`) pour éviter de se bloquer hors du système.

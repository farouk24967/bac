// ===== COOKIE CONSENT MANAGER =====
// Gestion du consentement RGPD - Bac Tracker

(function() {
    const STORAGE_KEY = 'bactracker_cookie_consent';
    const CONSENT_VERSION = '1.0';

    // État par défaut
    const defaultPreferences = {
        version: CONSENT_VERSION,
        timestamp: null,
        necessary: true, // toujours actif
        analytics: false,
        marketing: false
    };

    // Récupère les préférences sauvegardées
    function getPreferences() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) return null;
            const parsed = JSON.parse(saved);
            if (parsed.version !== CONSENT_VERSION) return null;
            return parsed;
        } catch (e) {
            return null;
        }
    }

    // Sauvegarde les préférences
    function savePreferences(prefs) {
        const data = {
            ...defaultPreferences,
            ...prefs,
            version: CONSENT_VERSION,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        applyPreferences(data);
        return data;
    }

    // Applique les préférences (active/désactive les scripts)
    function applyPreferences(prefs) {
        // Analytics
        if (prefs.analytics) {
            console.log('✅ Cookies analytics activés');
            // Ici on pourrait injecter Google Analytics, Plausible, etc.
        } else {
            console.log('❌ Cookies analytics désactivés');
        }
        // Marketing
        if (prefs.marketing) {
            console.log('✅ Cookies marketing activés');
        } else {
            console.log('❌ Cookies marketing désactivés');
        }
        // Émet un event pour les autres scripts
        window.dispatchEvent(new CustomEvent('cookieConsentChanged', { detail: prefs }));
    }

    // Crée la bannière
    function createBanner() {
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-labelledby', 'cookie-banner-title');
        banner.setAttribute('aria-describedby', 'cookie-banner-desc');
        banner.innerHTML = `
            <div class="cookie-banner-inner">
                <div class="cookie-banner-icon">🍪</div>
                <div class="cookie-banner-content">
                    <h3 id="cookie-banner-title">On respecte ta vie privée</h3>
                    <p id="cookie-banner-desc">
                        On utilise des cookies pour améliorer ton expérience, analyser le trafic et personnaliser le contenu.
                        Tu peux accepter, refuser ou personnaliser tes choix à tout moment.
                        <a href="cookies.html">En savoir plus</a>
                    </p>
                </div>
                <div class="cookie-banner-actions">
                    <button class="btn btn-ghost btn-sm" id="cookieRefuse">Refuser</button>
                    <button class="btn btn-ghost btn-sm" id="cookieCustomize">Personnaliser</button>
                    <button class="btn btn-primary btn-sm" id="cookieAccept">Tout accepter</button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);
        requestAnimationFrame(() => banner.classList.add('show'));
        return banner;
    }

    // Crée le panneau de personnalisation
    function createModal() {
        const current = getPreferences() || defaultPreferences;
        const modal = document.createElement('div');
        modal.className = 'cookie-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.innerHTML = `
            <div class="cookie-modal-backdrop"></div>
            <div class="cookie-modal-content" role="document">
                <button class="cookie-modal-close" aria-label="Fermer">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                <h2><i class="fa-solid fa-shield-halved"></i> Préférences cookies</h2>
                <p class="cookie-modal-intro">
                    Choisis les catégories de cookies que tu acceptes. Les cookies nécessaires
                    sont indispensables au fonctionnement du site.
                </p>

                <div class="cookie-category">
                    <div class="cookie-cat-head">
                        <div>
                            <h3>🔒 Cookies nécessaires</h3>
                            <p>Indispensables au fonctionnement du site (session, sécurité, préférences).</p>
                        </div>
                        <label class="cookie-switch disabled">
                            <input type="checkbox" checked disabled>
                            <span class="cookie-slider"></span>
                        </label>
                    </div>
                </div>

                <div class="cookie-category">
                    <div class="cookie-cat-head">
                        <div>
                            <h3>📊 Cookies analytiques</h3>
                            <p>Nous aident à comprendre comment tu utilises le site pour l'améliorer (statistiques anonymes).</p>
                        </div>
                        <label class="cookie-switch">
                            <input type="checkbox" id="prefAnalytics" ${current.analytics ? 'checked' : ''}>
                            <span class="cookie-slider"></span>
                        </label>
                    </div>
                </div>

                <div class="cookie-category">
                    <div class="cookie-cat-head">
                        <div>
                            <h3>📣 Cookies marketing</h3>
                            <p>Permettent de te proposer du contenu et des publicités personnalisés.</p>
                        </div>
                        <label class="cookie-switch">
                            <input type="checkbox" id="prefMarketing" ${current.marketing ? 'checked' : ''}>
                            <span class="cookie-slider"></span>
                        </label>
                    </div>
                </div>

                <div class="cookie-modal-actions">
                    <button class="btn btn-ghost" id="modalRefuseAll">Tout refuser</button>
                    <button class="btn btn-primary" id="modalSave">Enregistrer mes choix</button>
                </div>

                <p class="cookie-modal-footer">
                    En savoir plus :
                    <a href="cookies.html">Politique cookies</a> ·
                    <a href="privacy.html">Confidentialité</a>
                </p>
            </div>
        `;
        document.body.appendChild(modal);
        requestAnimationFrame(() => modal.classList.add('show'));

        // Events
        const close = () => {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 300);
        };
        modal.querySelector('.cookie-modal-close').addEventListener('click', close);
        modal.querySelector('.cookie-modal-backdrop').addEventListener('click', close);

        modal.querySelector('#modalRefuseAll').addEventListener('click', () => {
            savePreferences({ analytics: false, marketing: false });
            removeBanner();
            close();
            showToast('Préférences enregistrées : seuls les cookies nécessaires sont actifs.');
        });

        modal.querySelector('#modalSave').addEventListener('click', () => {
            const analytics = modal.querySelector('#prefAnalytics').checked;
            const marketing = modal.querySelector('#prefMarketing').checked;
            savePreferences({ analytics, marketing });
            removeBanner();
            close();
            showToast('Tes préférences ont bien été enregistrées ✅');
        });

        return modal;
    }

    function removeBanner() {
        const banner = document.querySelector('.cookie-banner');
        if (banner) {
            banner.classList.remove('show');
            setTimeout(() => banner.remove(), 300);
        }
    }

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'cookie-toast';
        toast.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
        document.body.appendChild(toast);
        requestAnimationFrame(() => toast.classList.add('show'));
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3500);
    }

    // Init
    function init() {
        const saved = getPreferences();

        if (saved) {
            // Applique les prefs sauvegardées
            applyPreferences(saved);
        } else {
            // Affiche la bannière
            const banner = createBanner();

            banner.querySelector('#cookieAccept').addEventListener('click', () => {
                savePreferences({ analytics: true, marketing: true });
                removeBanner();
                showToast('Merci ! Tous les cookies sont activés ✅');
            });

            banner.querySelector('#cookieRefuse').addEventListener('click', () => {
                savePreferences({ analytics: false, marketing: false });
                removeBanner();
                showToast('Seuls les cookies nécessaires sont actifs.');
            });

            banner.querySelector('#cookieCustomize').addEventListener('click', () => {
                createModal();
            });
        }

        // Bouton "Gérer mes cookies" dans le footer (toutes pages)
        document.querySelectorAll('[data-cookie-settings]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                createModal();
            });
        });
    }

    // API publique
    window.BacTrackerCookies = {
        open: () => createModal(),
        reset: () => {
            localStorage.removeItem(STORAGE_KEY);
            location.reload();
        },
        getPreferences
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

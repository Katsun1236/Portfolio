(function () {
  var STORAGE_KEY = 'bf-cookie-consent';
  var VERSION = '2026-12';

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  function applyConsentMode(consent) {
    var analyticsGranted = consent && consent.analytics ? 'granted' : 'denied';
    var prefsGranted = consent && consent.preferences ? 'granted' : 'denied';
    gtag('consent', 'update', {
      analytics_storage: analyticsGranted,
      functionality_storage: prefsGranted,
      personalization_storage: prefsGranted,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }

  gtag('consent', 'default', {
    analytics_storage: 'denied',
    functionality_storage: 'denied',
    personalization_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });

  function readConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== VERSION) return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function saveConsent(analytics, preferences) {
    var payload = {
      version: VERSION,
      necessary: true,
      preferences: Boolean(preferences),
      analytics: Boolean(analytics),
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
    applyConsentMode(payload);
    window.dispatchEvent(new CustomEvent('bf:cookie-consent', { detail: payload }));
    return payload;
  }

  var existing = readConsent();
  if (existing) {
    applyConsentMode(existing);
  }

  function removeBanner() {
    var el = document.getElementById('bf-cookie-banner');
    if (el) el.remove();
  }

  function removeModal() {
    var el = document.getElementById('bf-cookie-modal');
    if (el) el.remove();
  }

  function showBanner() {
    if (document.getElementById('bf-cookie-banner')) return;
    var banner = document.createElement('aside');
    banner.id = 'bf-cookie-banner';
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Gestion des cookies');
    banner.innerHTML =
      '<div class="cookie-banner__body">' +
        '<p class="cookie-banner__title">Respect de votre vie privée (RGPD)</p>' +
        '<p class="cookie-banner__text">Ce portfolio utilise des cookies techniques pour mémoriser votre thème et, uniquement avec votre accord, des statistiques anonymes. <a href="/confidentialite.html">En savoir plus</a>.</p>' +
      '</div>' +
      '<div class="cookie-banner__actions">' +
        '<button type="button" class="cookie-btn cookie-btn--ghost" data-cookie-action="reject">Tout refuser</button>' +
        '<button type="button" class="cookie-btn cookie-btn--ghost" data-cookie-action="customize">Personnaliser</button>' +
        '<button type="button" class="cookie-btn cookie-btn--primary" data-cookie-action="accept">Tout accepter</button>' +
      '</div>';

    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cookie-action]');
      if (!btn) return;
      var action = btn.getAttribute('data-cookie-action');
      if (action === 'accept') {
        saveConsent(true, true);
        removeBanner();
      } else if (action === 'reject') {
        saveConsent(false, false);
        removeBanner();
      } else if (action === 'customize') {
        openModal();
      }
    });

    document.body.appendChild(banner);
  }

  function openModal() {
    removeModal();
    var current = readConsent() || { preferences: true, analytics: false };
    var modal = document.createElement('div');
    modal.id = 'bf-cookie-modal';
    modal.className = 'cookie-modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'bf-cookie-modal-title');
    modal.innerHTML =
      '<div class="cookie-modal">' +
        '<div class="cookie-modal__head">' +
          '<h2 id="bf-cookie-modal-title">Préférences de cookies</h2>' +
          '<button type="button" class="cookie-modal__close" data-cookie-modal="close" aria-label="Fermer">&times;</button>' +
        '</div>' +
        '<p class="cookie-modal__intro">Choisissez les catégories de traceurs autorisées sur <strong>www.b-impact.be</strong>. Aucun cookie analytique n’est activé sans votre consentement.</p>' +
        '<div class="cookie-modal__options">' +
          '<label class="cookie-option">' +
            '<div>' +
              '<strong>Essentiels (obligatoires)</strong>' +
              '<span>Sécurité, navigation et mémorisation de votre choix de consentement.</span>' +
            '</div>' +
            '<input type="checkbox" checked disabled />' +
          '</label>' +
          '<label class="cookie-option">' +
            '<div>' +
              '<strong>Préférences d’interface</strong>' +
              '<span>Mémorisation du mode clair ou sombre.</span>' +
            '</div>' +
            '<input type="checkbox" id="bf-cookie-pref" ' + (current.preferences ? 'checked' : '') + ' />' +
          '</label>' +
          '<label class="cookie-option">' +
            '<div>' +
              '<strong>Mesure d’audience</strong>' +
              '<span>Statistiques de fréquentation anonymisées pour améliorer le site.</span>' +
            '</div>' +
            '<input type="checkbox" id="bf-cookie-analytics" ' + (current.analytics ? 'checked' : '') + ' />' +
          '</label>' +
        '</div>' +
        '<div class="cookie-modal__foot">' +
          '<a href="/confidentialite.html" class="cookie-modal__policy">Politique de confidentialité</a>' +
          '<div class="cookie-modal__btns">' +
            '<button type="button" class="cookie-btn cookie-btn--ghost" data-cookie-modal="reject">Tout refuser</button>' +
            '<button type="button" class="cookie-btn cookie-btn--primary" data-cookie-modal="save">Enregistrer</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        removeModal();
        return;
      }
      var btn = e.target.closest('[data-cookie-modal]');
      if (!btn) return;
      var action = btn.getAttribute('data-cookie-modal');
      if (action === 'close') {
        removeModal();
      } else if (action === 'reject') {
        saveConsent(false, false);
        removeModal();
        removeBanner();
      } else if (action === 'save') {
        var prefChecked = Boolean(document.getElementById('bf-cookie-pref').checked);
        var analyticsChecked = Boolean(document.getElementById('bf-cookie-analytics').checked);
        saveConsent(analyticsChecked, prefChecked);
        removeModal();
        removeBanner();
      }
    });

    document.body.appendChild(modal);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!readConsent()) {
      showBanner();
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-open-cookie-settings]')) {
        e.preventDefault();
        openModal();
      }
    });
  });
})();

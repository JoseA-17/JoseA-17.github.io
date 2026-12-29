'use strict';

(function initBodycamPage() {
  const cfg = window.SITE_CONFIG || {};
  const rawUrl = typeof cfg.bodycamDownloadUrl === 'string' ? cfg.bodycamDownloadUrl.trim() : '';
  const hasDownloadUrl = /^https?:\/\//i.test(rawUrl);

  const checkbox = document.getElementById('eulaAcceptCheckbox');
  const downloadBtn = document.getElementById('bodycamDownloadAction');
  const helperText = document.getElementById('downloadHelperText');

  const btnEs = document.getElementById('langBtnEs');
  const btnEn = document.getElementById('langBtnEn');
  const contentEs = document.getElementById('eulaContentEs');
  const contentEn = document.getElementById('eulaContentEn');

  function syncDownloadState() {
    if (!downloadBtn || !checkbox) return;

    if (!hasDownloadUrl) {
      downloadBtn.href = '#descarga';
      downloadBtn.removeAttribute('target');
      downloadBtn.removeAttribute('rel');
      downloadBtn.textContent = 'Disponible hoy en la noche (Gratis hasta el 1 de enero)';
      downloadBtn.classList.remove('is-active');
      downloadBtn.classList.add('is-disabled');
      downloadBtn.setAttribute('aria-disabled', 'true');
      downloadBtn.setAttribute('tabindex', '-1');
      if (helperText) {
        helperText.classList.remove('is-ready');
        helperText.textContent = checkbox.checked
          ? 'Licencia aceptada. El botón se activará automáticamente en cuanto se publique el enlace en itch.io hoy en la noche.'
          : 'El enlace oficial en itch.io se activa hoy en la noche. Puedes revisar el EULA completo aquí.';
      }
      return;
    }

    downloadBtn.textContent = '⬇️ Descargar gratis en itch.io';

    if (checkbox.checked) {
      downloadBtn.href = rawUrl;
      downloadBtn.target = '_blank';
      downloadBtn.rel = 'noopener noreferrer';
      downloadBtn.classList.remove('is-disabled');
      downloadBtn.classList.add('is-active');
      downloadBtn.removeAttribute('aria-disabled');
      downloadBtn.removeAttribute('tabindex');
      if (helperText) {
        helperText.classList.add('is-ready');
        helperText.textContent = 'Licencia aceptada · Enlace oficial de descarga en itch.io habilitado.';
      }
    } else {
      downloadBtn.href = '#descarga';
      downloadBtn.removeAttribute('target');
      downloadBtn.removeAttribute('rel');
      downloadBtn.classList.remove('is-active');
      downloadBtn.classList.add('is-disabled');
      downloadBtn.setAttribute('aria-disabled', 'true');
      downloadBtn.setAttribute('tabindex', '-1');
      if (helperText) {
        helperText.classList.remove('is-ready');
        helperText.textContent = 'Marca la casilla de aceptación del EULA para habilitar la descarga en itch.io.';
      }
    }
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', (ev) => {
      if (downloadBtn.getAttribute('aria-disabled') === 'true') {
        ev.preventDefault();
      }
    });
  }

  if (checkbox) {
    checkbox.addEventListener('change', syncDownloadState);
  }

  function setEulaLanguage(lang) {
    const isEs = lang === 'es';
    if (contentEs) contentEs.hidden = !isEs;
    if (contentEn) contentEn.hidden = isEs;
    if (btnEs) {
      btnEs.classList.toggle('is-active', isEs);
      btnEs.setAttribute('aria-pressed', String(isEs));
    }
    if (btnEn) {
      btnEn.classList.toggle('is-active', !isEs);
      btnEn.setAttribute('aria-pressed', String(!isEs));
    }
  }

  if (btnEs) btnEs.addEventListener('click', () => setEulaLanguage('es'));
  if (btnEn) btnEn.addEventListener('click', () => setEulaLanguage('en'));

  syncDownloadState();
  setEulaLanguage('es');
})();

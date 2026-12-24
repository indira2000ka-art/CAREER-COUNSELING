/* ================= APPLICATION BOOTSTRAP & LANGUAGE SWITCHER ================= */
(function (PUT) {
  function syncLangButtons() {
    const isKz = PUT.state.lang === 'kz';
    document.getElementById('langBtnRu')?.classList.toggle('active', !isKz);
    document.getElementById('langBtnKz')?.classList.toggle('active', isKz);
    document.documentElement.lang = isKz ? 'kk' : 'ru';
  }

  PUT.setLang = function (lang) {
    PUT.state.lang = lang === 'kz' ? 'kz' : 'ru';
    PUT.state.langChosen = true;
    PUT.saveState();

    const modal = document.getElementById('langModal');
    if (modal) modal.style.display = 'none';

    syncLangButtons();
    if (PUT.diagnostic) PUT.diagnostic.onLanguageChanged();
    if (PUT.ai) PUT.ai.runNavigator();
  };

  function bootstrap() {
    PUT.loadState();
    syncLangButtons();

    const modal = document.getElementById('langModal');
    if (modal && PUT.state.langChosen) {
      modal.style.display = 'none';
    }

    PUT.initCatalog();
    PUT.initIelts();
    PUT.initSat();
    PUT.initHsk();
    PUT.initCsca();
    PUT.initDiagnostic();
    PUT.ai.runNavigator();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window.PUT);

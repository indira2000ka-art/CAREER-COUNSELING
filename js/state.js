/* ================= GLOBAL NAMESPACE & STATE ================= */
window.PUT = window.PUT || {};

(function (PUT) {
  const STORAGE_KEY = 'put_platform_state_v2';

  function createDefaultState() {
    return {
      lang: 'ru',
      langChosen: false,
      topField: null,
      grade: '9–11 класс',
      ieltsBand: null,
      ieltsScores: { listening: null, reading: null, writing: null, speaking: null },
      satTotal: null,
      satParts: { rw: null, math: null },
      hskScore: null,
      hskParts: { listen: null, read: null, write: null, speak: null, trans: null },
      cscaScore: null,
      cscaScores: { math: null, chem: null, bio: null, chin: null },
      nextTarget: '#diagnostic',
      diagCompleted: false,
      scores: { tech: 0, med: 0, biz: 0, art: 0, hum: 0, prac: 0 },
      meta: {
        sat: null, csca: null, ielts: null, english: null, dpa: null, gpa: null, math: null,
        geo: null, budget: null, lang: null, relocation: null, olympiad: null, project: null,
        pace: null, persist: null, weakness: null, foreign: null, camps: null, retake: null,
        writing: null, scholarship: null, city: null, priority: null, work: null, family: null,
        planB: null, housing: null, longStudy: null, studentLife: null, visa: null, stayWork: null,
        programTrack: null, prepBudget: null, decision: null, foundation: null, outcome: null,
        satScore: null, ieltsScore: null, china: null
      }
    };
  }

  PUT.state = createDefaultState();

  PUT.fieldNames = {
    tech: 'IT и инженерия',
    biz: 'Бизнес и финансы',
    med: 'Медицина / ХимБио',
    art: 'Дизайн и архитектура',
    hum: 'Право и гум. науки',
    prac: 'Энергетика и логистика'
  };

  PUT.fieldNamesKz = {
    tech: 'IT және инженерия',
    biz: 'Бизнес және қаржы',
    med: 'Медицина / ХимБио',
    art: 'Дизайн және сәулет',
    hum: 'Құқық және гуманитарлық',
    prac: 'Энергетика және логистика'
  };

  PUT.getFieldName = function (key) {
    const map = PUT.state.lang === 'kz' ? PUT.fieldNamesKz : PUT.fieldNames;
    return map[key] || key || '—';
  };

  PUT.escapeHtml = function (str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  /**
   * Deterministically shuffles options so the correct answer is NOT always at index 0.
   * Returns a new array of { ...item, opts, a }.
   */
  PUT.prepareBank = function (items, seedOffset) {
    const base = seedOffset || 17;
    return items.map((item, idx) => {
      const pairs = item.opts.map((text, oi) => ({ text, isCorrect: oi === item.a }));
      for (let i = pairs.length - 1; i > 0; i--) {
        const j = ((idx + 1) * 31 + (i + 1) * 17 + base * 13) % (i + 1);
        const tmp = pairs[i];
        pairs[i] = pairs[j];
        pairs[j] = tmp;
      }
      return Object.assign({}, item, {
        opts: pairs.map(p => p.text),
        a: pairs.findIndex(p => p.isCorrect)
      });
    });
  };

  PUT.getEffectiveSat = function () {
    if (PUT.state.satTotal !== null && !Number.isNaN(Number(PUT.state.satTotal))) {
      return Number(PUT.state.satTotal);
    }
    const raw = PUT.state.meta.satScore;
    if (raw !== null && raw !== '' && !Number.isNaN(Number(raw))) {
      const n = Number(raw);
      if (n >= 400 && n <= 1600) return n;
    }
    return null;
  };

  PUT.getEffectiveIelts = function () {
    if (PUT.state.ieltsBand !== null && !Number.isNaN(Number(PUT.state.ieltsBand))) {
      return Number(PUT.state.ieltsBand);
    }
    const raw = PUT.state.meta.ieltsScore;
    if (raw !== null && raw !== '' && !Number.isNaN(Number(raw))) {
      const n = Number(raw);
      if (n >= 0 && n <= 9) return n;
    }
    return null;
  };

  PUT.saveState = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(PUT.state));
    } catch (_) {
      /* ignore quota/private mode errors */
    }
  };

  PUT.loadState = function () {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return false;
      const def = createDefaultState();
      PUT.state = Object.assign(def, saved, {
        scores: Object.assign(def.scores, saved.scores || {}),
        meta: Object.assign(def.meta, saved.meta || {}),
        ieltsScores: Object.assign(def.ieltsScores, saved.ieltsScores || {}),
        satParts: Object.assign(def.satParts, saved.satParts || {}),
        hskParts: Object.assign(def.hskParts, saved.hskParts || {}),
        cscaScores: Object.assign(def.cscaScores, saved.cscaScores || {})
      });
      return true;
    } catch (_) {
      return false;
    }
  };

  PUT.resetAll = function () {
    const msg = PUT.state.lang === 'kz'
      ? 'Барлық тест нәтижелерін өшіру керек пе?'
      : 'Сбросить весь прогресс и результаты всех тестов?';
    if (!confirm(msg)) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (_) { /* ignore */ }
    location.reload();
  };

  PUT.data = PUT.data || {};
})(window.PUT);

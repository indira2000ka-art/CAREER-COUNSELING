/* ================= CSCA 4×48 MODULE ================= */
(function (PUT) {
  const cscaPicked = {
    math: Array(48).fill(null),
    chem: Array(48).fill(null),
    bio: Array(48).fill(null),
    chin: Array(48).fill(null)
  };
  const cscaLeft = { math: 60 * 60, chem: 60 * 60, bio: 60 * 60, chin: 60 * 60 };
  let cscaTab = 'math';
  let cscaInt = null;
  let cscaRunning = false;

  function formatMmSs(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerUI() {
    const cd = document.getElementById('cscaCountdown');
    const nameEl = document.getElementById('cscaSubjectName');
    if (cd) cd.textContent = formatMmSs(cscaLeft[cscaTab]);
    if (nameEl) nameEl.textContent = PUT.data.csca.subjectNames[cscaTab];
  }

  function updateProgressBadge() {
    const el = document.getElementById('cscaProgressBadge');
    if (!el) return;
    const answered = cscaPicked[cscaTab].filter(v => v !== null).length;
    el.textContent = `Отвечено: ${answered}/48`;
  }

  function stopTimer() {
    cscaRunning = false;
    if (cscaInt) {
      clearInterval(cscaInt);
      cscaInt = null;
    }
  }

  function startTimer() {
    if (cscaRunning) return;
    cscaRunning = true;
    cscaInt = setInterval(() => {
      if (cscaLeft[cscaTab] > 0) {
        cscaLeft[cscaTab]--;
        updateTimerUI();
      } else {
        stopTimer();
        finish();
      }
    }, 1000);
  }

  function toggleTimer() {
    if (cscaRunning) stopTimer();
    else startTimer();
  }

  function switchTab(t) {
    stopTimer();
    cscaTab = t;
    document.querySelectorAll('#cscaTabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.ctab === t);
    });
    updateTimerUI();
    renderCsca();
    const revBox = document.getElementById('cscaReviewBox');
    if (revBox) revBox.style.display = 'none';
  }

  function pick(tab, qIdx, optIdx) {
    startTimer();
    cscaPicked[tab][qIdx] = optIdx;
    renderCsca();
  }

  function renderCsca() {
    const container = document.getElementById('cscaFullList');
    if (!container) return;
    const bank = PUT.data.csca.banks[cscaTab];
    container.innerHTML = bank.map((it, i) => `
      <div class="q-sat">
        <strong>${PUT.escapeHtml(it.q)}</strong>
        <div class="opts">
          ${it.opts.map((o, oi) => `
            <button type="button" class="opt-btn ${cscaPicked[cscaTab][i] === oi ? 'selected' : ''}"
              onclick="PUT.csca.pick('${cscaTab}', ${i}, ${oi})">${PUT.escapeHtml(o)}</button>
          `).join('')}
        </div>
      </div>
    `).join('');
    updateProgressBadge();
  }

  function formatScoresLine() {
    const sc = PUT.state.cscaScores;
    return `Все: Мат:${sc.math ?? '—'} · Хим:${sc.chem ?? '—'} · Био:${sc.bio ?? '—'} · Кит:${sc.chin ?? '—'}`;
  }

  function finish() {
    stopTimer();
    const bank = PUT.data.csca.banks[cscaTab];
    const picked = cscaPicked[cscaTab];
    const ok = bank.filter((x, i) => picked[i] === x.a).length;
    const score = Math.round((ok / bank.length) * 100);

    PUT.state.cscaScores[cscaTab] = score;
    const nonNull = Object.values(PUT.state.cscaScores).filter(v => v !== null);
    PUT.state.cscaScore = nonNull.length ? Math.max(...nonNull) : null;
    PUT.saveState();

    document.getElementById('cscaFeedback').textContent =
      `${PUT.data.csca.subjectNames[cscaTab]}: ${score} / 100 (${ok}/${bank.length}) · ${formatScoresLine()}`;

    const mistakes = [];
    bank.forEach((q, i) => {
      if (picked[i] !== null && picked[i] !== q.a) {
        mistakes.push({ q: q.q, yours: q.opts[picked[i]], right: q.opts[q.a] });
      }
    });

    const revBox = document.getElementById('cscaReviewBox');
    if (revBox) {
      if (mistakes.length) {
        revBox.style.display = 'block';
        revBox.innerHTML = `
          <div class="review-box">
            <h4>Разбор ошибок CSCA — ${PUT.escapeHtml(PUT.data.csca.subjectNames[cscaTab])} (${mistakes.length})</h4>
            <div class="review-list">
              ${mistakes.map(m => `
                <div class="review-item">
                  <div><strong>${PUT.escapeHtml(m.q)}</strong></div>
                  <div>Твой ответ: <span class="review-wrong">${PUT.escapeHtml(m.yours)}</span> · Верно: <span class="review-right">${PUT.escapeHtml(m.right)}</span></div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      } else {
        revBox.style.display = 'none';
      }
    }

    if (PUT.ai) PUT.ai.runNavigator();
  }

  function initCsca() {
    updateTimerUI();
    renderCsca();
    if (PUT.state.cscaScore !== null) {
      document.getElementById('cscaFeedback').textContent = `Сохранённые баллы CSCA · ${formatScoresLine()}`;
    }
  }

  PUT.csca = {
    switchTab,
    pick,
    toggleTimer,
    finish,
    getActiveTab: () => cscaTab
  };
  PUT.initCsca = initCsca;
})(window.PUT);

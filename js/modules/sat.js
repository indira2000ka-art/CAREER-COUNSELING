/* ================= DIGITAL SAT (54 R&W + 54 Math) MODULE ================= */
(function (PUT) {
  const satPicked = { rw: Array(54).fill(null), math: Array(54).fill(null) };
  const satSecLeft = { rw: 64 * 60, math: 70 * 60 };
  let satTab = 'rw';
  let satInt = null;
  let satRunning = false;

  function formatMmSs(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateSatTimerUI() {
    const cd = document.getElementById('satCountdown');
    const lbl = document.getElementById('satTimerLabel');
    if (cd) cd.textContent = formatMmSs(satSecLeft[satTab]);
    if (lbl) lbl.textContent = satTab === 'rw' ? 'R&W' : 'Math';
  }

  function startTimer() {
    if (satRunning) return;
    satRunning = true;
    satInt = setInterval(() => {
      if (satSecLeft[satTab] > 0) {
        satSecLeft[satTab]--;
        updateSatTimerUI();
      } else {
        stopTimer();
        finish();
      }
    }, 1000);
  }

  function stopTimer() {
    satRunning = false;
    if (satInt) {
      clearInterval(satInt);
      satInt = null;
    }
  }

  function toggleTimer() {
    if (satRunning) stopTimer();
    else startTimer();
  }

  function updateProgressBadge() {
    const el = document.getElementById('satProgressBadge');
    if (!el) return;
    const answered = satPicked[satTab].filter(v => v !== null).length;
    el.textContent = `Отвечено (${satTab === 'rw' ? 'R&W' : 'Math'}): ${answered}/54`;
  }

  function renderSat() {
    const container = document.getElementById('satFullList');
    if (!container) return;
    const bank = PUT.data.sat[satTab];
    container.innerHTML = bank.map((it, i) => `
      <div class="q-sat">
        <div class="q-sat-head">
          <strong>${PUT.escapeHtml(it.q)}</strong>
          <span class="q-domain">${PUT.escapeHtml(it.level)} · ${PUT.escapeHtml(it.domain)}</span>
        </div>
        <div class="opts">
          ${it.opts.map((o, oi) => `
            <button type="button" class="opt-btn ${satPicked[satTab][i] === oi ? 'selected' : ''}"
              onclick="PUT.sat.pick('${satTab}', ${i}, ${oi})">${PUT.escapeHtml(o)}</button>
          `).join('')}
        </div>
      </div>
    `).join('');
    updateProgressBadge();
  }

  function pick(tab, qIdx, optIdx) {
    startTimer();
    satPicked[tab][qIdx] = optIdx;
    renderSat();
  }

  function switchTab(t) {
    satTab = t;
    document.getElementById('satTabRw')?.classList.toggle('active', t === 'rw');
    document.getElementById('satTabMath')?.classList.toggle('active', t === 'math');
    updateSatTimerUI();
    renderSat();
  }

  function buildDomainSummary(bank, picked) {
    const stats = {};
    bank.forEach((item, i) => {
      if (!stats[item.domain]) stats[item.domain] = { ok: 0, total: 0 };
      stats[item.domain].total++;
      if (picked[i] === item.a) stats[item.domain].ok++;
    });
    return Object.entries(stats)
      .map(([d, v]) => `${d}: ${v.ok}/${v.total}`)
      .join(' · ');
  }

  function finish() {
    stopTimer();
    const rwBank = PUT.data.sat.rw;
    const mathBank = PUT.data.sat.math;
    const r = rwBank.filter((x, i) => satPicked.rw[i] === x.a).length;
    const m = mathBank.filter((x, i) => satPicked.math[i] === x.a).length;
    const rwScore = Math.round(200 + (r / rwBank.length) * 600);
    const mathScore = Math.round(200 + (m / mathBank.length) * 600);
    const total = rwScore + mathScore;

    PUT.state.satTotal = total;
    PUT.state.satParts = { rw: rwScore, math: mathScore };
    PUT.saveState();

    const resBox = document.getElementById('satFullResult');
    if (resBox) {
      resBox.style.display = 'block';
      resBox.innerHTML = `
        <span class="kicker">Digital SAT Result</span>
        <h3>SAT: ${total} / 1600</h3>
        <p>Reading & Writing: ${rwScore}/800 (${r}/${rwBank.length}) · Math: ${mathScore}/800 (${m}/${mathBank.length})</p>
        <p style="font-size:12px;margin-top:6px;opacity:.85;">Math домены: ${PUT.escapeHtml(buildDomainSummary(mathBank, satPicked.math))}</p>
      `;
    }

    const mistakes = [];
    rwBank.forEach((q, i) => {
      if (satPicked.rw[i] !== null && satPicked.rw[i] !== q.a) {
        mistakes.push({ q: q.q, yours: q.opts[satPicked.rw[i]], right: q.opts[q.a] });
      }
    });
    mathBank.forEach((q, i) => {
      if (satPicked.math[i] !== null && satPicked.math[i] !== q.a) {
        mistakes.push({ q: q.q, yours: q.opts[satPicked.math[i]], right: q.opts[q.a] });
      }
    });

    const revBox = document.getElementById('satReviewBox');
    if (revBox) {
      if (mistakes.length) {
        revBox.style.display = 'block';
        revBox.innerHTML = `
          <div class="review-box">
            <h4>Разбор ошибок SAT (${mistakes.length})</h4>
            <div class="review-list">
              ${mistakes.map(ms => `
                <div class="review-item">
                  <div><strong>${PUT.escapeHtml(ms.q)}</strong></div>
                  <div>Твой ответ: <span class="review-wrong">${PUT.escapeHtml(ms.yours)}</span> · Верно: <span class="review-right">${PUT.escapeHtml(ms.right)}</span></div>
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

  function initSat() {
    updateSatTimerUI();
    renderSat();
    if (PUT.state.satTotal !== null) {
      const resBox = document.getElementById('satFullResult');
      if (resBox) {
        resBox.style.display = 'block';
        resBox.innerHTML = `
          <span class="kicker">Сохранённый результат SAT</span>
          <h3>SAT: ${PUT.state.satTotal} / 1600</h3>
          <p>R&W: ${PUT.state.satParts.rw ?? '—'} · Math: ${PUT.state.satParts.math ?? '—'}</p>
        `;
      }
    }
  }

  PUT.sat = { switchTab, pick, toggleTimer, finish };
  PUT.initSat = initSat;
})(window.PUT);

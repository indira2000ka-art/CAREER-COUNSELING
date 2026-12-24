/* ================= HSK 90 MODULE ================= */
(function (PUT) {
  const hskPicked = {
    listen: Array(30).fill(null),
    read: Array(30).fill(null),
    write: Array(15).fill(''),
    speak: Array(10).fill(''),
    trans: Array(5).fill('')
  };
  let hskTab = 'listen';

  function speakZh(chineseText, pinyinFallback) {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(chineseText);
      u.lang = 'zh-CN';
      u.rate = 0.82;
      const voices = speechSynthesis.getVoices();
      const zhVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('zh'));
      if (zhVoice) u.voice = zhVoice;
      speechSynthesis.speak(u);
    } else {
      alert(`Браузер не поддерживает озвучку. Слово: ${chineseText} (${pinyinFallback || ''})`);
    }
  }

  function switchTab(t) {
    hskTab = t;
    document.querySelectorAll('#hskTabs .tab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.htab === t);
    });
    renderHsk();
  }

  function pick(tab, idx, val) {
    hskPicked[tab][idx] = val;
    renderHsk();
  }

  function setInput(tab, idx, val) {
    hskPicked[tab][idx] = val;
  }

  function renderHsk() {
    const container = document.getElementById('hskFullList');
    if (!container) return;
    const bank = PUT.data.hsk.banks[hskTab];

    container.innerHTML = bank.map((it, i) => {
      if (it.t) {
        return `
          <div class="q-sat">
            <strong>${PUT.escapeHtml(it.q)}</strong>
            <input type="text" class="hsk-input"
              value="${PUT.escapeHtml(hskPicked[hskTab][i])}"
              placeholder="${PUT.escapeHtml(it.placeholder || '')}"
              oninput="PUT.hsk.setInput('${hskTab}', ${i}, this.value)">
          </div>
        `;
      }
      const audioBtn = it.audio
        ? `<button type="button" class="btn btn-outline btn-sm" style="margin-right:6px;" onclick="PUT.hsk.speakZh('${PUT.escapeHtml(it.audio)}','${PUT.escapeHtml(it.pinyin || '')}')">▶ Озвучить</button>`
        : '';
      return `
        <div class="q-sat">
          <strong>${PUT.escapeHtml(it.q)}</strong>
          <div class="opts">
            ${audioBtn}
            ${it.opts.map((o, oi) => `
              <button type="button" class="opt-btn ${hskPicked[hskTab][i] === oi ? 'selected' : ''}"
                onclick="PUT.hsk.pick('${hskTab}', ${i}, ${oi})">${PUT.escapeHtml(o)}</button>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');
  }

  function grade() {
    const banks = PUT.data.hsk.banks;
    const transData = PUT.data.hsk.transData;

    const l = banks.listen.filter((x, i) => hskPicked.listen[i] === x.a).length;
    const r = banks.read.filter((x, i) => hskPicked.read[i] === x.a).length;
    const w = hskPicked.write.filter(v => v.trim().length >= 8).length;
    const sp = hskPicked.speak.filter(v => v.trim().length >= 15).length;

    const transFeedback = [];
    const tr = hskPicked.trans.filter((v, i) => {
      const t = v.trim().toLowerCase();
      const item = transData[i];
      const ok = t.length >= 3 && item.keys.some(k => t.includes(k));
      if (!ok) {
        transFeedback.push({ cn: item.cn, yours: v.trim() || '(пусто)', right: item.ru });
      }
      return ok;
    }).length;

    const total = l + r + w + sp + tr;
    PUT.state.hskScore = total;
    PUT.state.hskParts = { listen: l, read: r, write: w, speak: sp, trans: tr };
    PUT.saveState();

    const estLevel = total >= 78 ? 'HSK 4 (готов к учёбе в Китае)'
      : total >= 60 ? 'HSK 3 (уверенная база)'
      : total >= 38 ? 'HSK 2 (начальный средний)'
      : 'HSK 1 (базовый старт)';

    document.getElementById('hskFeedback').textContent =
      `HSK: ${total}/90 (${estLevel}) · Аудир.: ${l}/30 · Чтение: ${r}/30 · Письмо: ${w}/15 · Говорение: ${sp}/10 · Перевод: ${tr}/5`;

    const revBox = document.getElementById('hskReviewBox');
    if (revBox) {
      const listenMiss = [];
      banks.listen.forEach((q, i) => {
        if (hskPicked.listen[i] !== null && hskPicked.listen[i] !== q.a) {
          listenMiss.push({ q: `${q.audio} (${q.pinyin})`, yours: q.opts[hskPicked.listen[i]], right: q.opts[q.a] });
        }
      });
      const readMiss = [];
      banks.read.forEach((q, i) => {
        if (hskPicked.read[i] !== null && hskPicked.read[i] !== q.a) {
          readMiss.push({ q: q.q, yours: q.opts[hskPicked.read[i]], right: q.opts[q.a] });
        }
      });

      const allItems = [
        ...listenMiss.map(m => `<div class="review-item"><strong>Аудирование: ${PUT.escapeHtml(m.q)}</strong><br>Твой ответ: <span class="review-wrong">${PUT.escapeHtml(m.yours)}</span> · Верно: <span class="review-right">${PUT.escapeHtml(m.right)}</span></div>`),
        ...readMiss.map(m => `<div class="review-item"><strong>${PUT.escapeHtml(m.q)}</strong><br>Твой ответ: <span class="review-wrong">${PUT.escapeHtml(m.yours)}</span> · Верно: <span class="review-right">${PUT.escapeHtml(m.right)}</span></div>`),
        ...transFeedback.map(m => `<div class="review-item"><strong>Перевод «${PUT.escapeHtml(m.cn)}»</strong><br>Твой ответ: <span class="review-wrong">${PUT.escapeHtml(m.yours)}</span> · Эталон: <span class="review-right">${PUT.escapeHtml(m.right)}</span></div>`)
      ];

      if (allItems.length) {
        revBox.style.display = 'block';
        revBox.innerHTML = `<div class="review-box"><h4>Разбор ошибок HSK (${allItems.length})</h4><div class="review-list">${allItems.join('')}</div></div>`;
      } else {
        revBox.style.display = 'none';
      }
    }

    if (PUT.ai) PUT.ai.runNavigator();
  }

  function initHsk() {
    renderHsk();
    if (PUT.state.hskScore !== null) {
      const p = PUT.state.hskParts;
      document.getElementById('hskFeedback').textContent =
        `Сохранённый HSK: ${PUT.state.hskScore}/90 · Аудир.: ${p.listen ?? '—'} · Чтение: ${p.read ?? '—'} · Письмо: ${p.write ?? '—'} · Говорение: ${p.speak ?? '—'} · Перевод: ${p.trans ?? '—'}`;
    }
  }

  PUT.hsk = { switchTab, pick, setInput, speakZh, grade };
  PUT.initHsk = initHsk;
})(window.PUT);

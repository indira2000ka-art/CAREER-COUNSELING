/* ================= IELTS ACADEMIC 2:45 MODULE ================= */
(function (PUT) {
  let ieltsLeft = 2 * 3600 + 45 * 60;
  let ieltsInt = null;
  let ieltsRunning = false;

  let listeningBank = [];
  let readingBank = [];
  let listeningPicked = [];
  let readingPicked = [];

  function formatHms(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateTimerDisplay() {
    const el = document.getElementById('ieltsTimer');
    if (el) el.textContent = formatHms(ieltsLeft);
  }

  function startTimer() {
    if (ieltsRunning) return;
    ieltsRunning = true;
    ieltsInt = setInterval(() => {
      if (ieltsLeft > 0) {
        ieltsLeft--;
        updateTimerDisplay();
      } else {
        stopTimer();
      }
    }, 1000);
  }

  function stopTimer() {
    ieltsRunning = false;
    if (ieltsInt) {
      clearInterval(ieltsInt);
      ieltsInt = null;
    }
  }

  function toggleTimer() {
    if (ieltsRunning) stopTimer();
    else startTimer();
  }

  function resetTimer() {
    stopTimer();
    ieltsLeft = 2 * 3600 + 45 * 60;
    updateTimerDisplay();
  }

  function roundHalfBand(val) {
    return Math.min(9, Math.max(0, Math.round(val * 2) / 2));
  }

  function ratioToBand(ok, total) {
    if (total === 0) return 0;
    const pct = ok / total;
    if (pct === 0) return 0;
    return roundHalfBand(3.5 + pct * 5.5);
  }

  function computeOverallBand() {
    const vals = Object.values(PUT.state.ieltsScores).filter(v => v !== null);
    if (!vals.length) return null;
    const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
    return roundHalfBand(avg);
  }

  function updateIeltsResult() {
    PUT.state.ieltsBand = computeOverallBand();
    PUT.saveState();
    const sc = PUT.state.ieltsScores;
    const box = document.getElementById('ieltsResult');
    if (!box) return;
    box.style.display = 'block';
    box.innerHTML = `
      <span class="kicker">IELTS Academic Result</span>
      <h3>Overall Band: ${PUT.state.ieltsBand !== null ? PUT.state.ieltsBand.toFixed(1) : '—'} / 9.0</h3>
      <div class="pills-row">
        <span class="pill-tag">Listening: ${sc.listening ?? '—'}</span>
        <span class="pill-tag">Reading: ${sc.reading ?? '—'}</span>
        <span class="pill-tag">Writing: ${sc.writing ?? '—'}</span>
        <span class="pill-tag">Speaking: ${sc.speaking ?? '—'}</span>
      </div>
    `;
    if (PUT.ai) PUT.ai.runNavigator();
  }

  function playAudio() {
    startTimer();
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(PUT.data.ielts.audioScript);
      u.lang = 'en-US';
      u.rate = 0.95;
      speechSynthesis.speak(u);
    } else {
      alert('Ваш браузер не поддерживает озвучку. Нажмите «Текст аудио», чтобы прочитать диалог.');
    }
  }

  function stopAudio() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }

  function toggleTranscript() {
    const el = document.getElementById('ieltsTranscript');
    if (!el) return;
    const visible = el.style.display !== 'none';
    el.style.display = visible ? 'none' : 'block';
  }

  function renderListening() {
    const container = document.getElementById('listeningQuestions');
    if (!container) return;
    container.innerHTML = listeningBank.map((it, i) => `
      <div class="q-sat">
        <strong>${PUT.escapeHtml(it.q)}</strong>
        <div class="opts">
          ${it.opts.map((o, oi) => `
            <button type="button" class="opt-btn ${listeningPicked[i] === oi ? 'selected' : ''}"
              onclick="PUT.ielts.pickL(${i}, ${oi})">${PUT.escapeHtml(o)}</button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function renderReading() {
    const container = document.getElementById('readingQuestions');
    if (!container) return;
    container.innerHTML = readingBank.map((it, i) => `
      <div class="q-sat">
        <strong>${PUT.escapeHtml(it.q)}</strong>
        <div class="opts">
          ${it.opts.map((o, oi) => `
            <button type="button" class="opt-btn ${readingPicked[i] === oi ? 'selected' : ''}"
              onclick="PUT.ielts.pickR(${i}, ${oi})">${PUT.escapeHtml(o)}</button>
          `).join('')}
        </div>
      </div>
    `).join('');
  }

  function pickL(qIdx, optIdx) {
    startTimer();
    listeningPicked[qIdx] = optIdx;
    renderListening();
  }

  function pickR(qIdx, optIdx) {
    startTimer();
    readingPicked[qIdx] = optIdx;
    renderReading();
  }

  function checkListening() {
    const ok = listeningBank.filter((x, i) => listeningPicked[i] === x.a).length;
    const band = ratioToBand(ok, listeningBank.length);
    PUT.state.ieltsScores.listening = band;
    document.getElementById('listeningFeedback').textContent = `Listening: ${ok}/${listeningBank.length} → Band ${band.toFixed(1)}`;
    updateIeltsResult();
  }

  function checkReading() {
    const ok = readingBank.filter((x, i) => readingPicked[i] === x.a).length;
    const band = ratioToBand(ok, readingBank.length);
    PUT.state.ieltsScores.reading = band;
    document.getElementById('readingFeedback').textContent = `Reading: ${ok}/${readingBank.length} → Band ${band.toFixed(1)}`;
    updateIeltsResult();
  }

  function evaluateEssayText(txt, keywords, targetWords) {
    const cleaned = txt.trim();
    const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
    const wordCount = words.length;
    if (wordCount < 15) {
      return { band: 0, wordCount, connectors: 0, kwMatches: 0, paragraphs: 0, uniqueRatio: 0, comment: 'Слишком короткий ответ — напишите полноценный текст.' };
    }

    const lower = cleaned.toLowerCase();
    const connRegex = /\b(however|therefore|moreover|furthermore|in addition|on the other hand|nevertheless|consequently|although|while|whereas|because|since|in conclusion|to sum up|firstly|secondly|finally|for example|for instance|as a result|despite)\b/gi;
    const connectors = (cleaned.match(connRegex) || []).length;
    const kwMatches = keywords.filter(k => lower.includes(k)).length;
    const paragraphs = cleaned.split(/\n\s*\n/).filter(p => p.trim().length > 20).length;
    const sentences = cleaned.split(/[.!?]+/).filter(s => s.trim().length > 5).length;
    const uniqueWords = new Set(words.map(w => w.toLowerCase().replace(/[^a-zа-яё0-9]/gi, '')).filter(Boolean));
    const uniqueRatio = uniqueWords.size / Math.max(1, wordCount);

    let band = 3.5;
    if (wordCount >= targetWords) band += 2.0;
    else if (wordCount >= targetWords * 0.75) band += 1.5;
    else if (wordCount >= targetWords * 0.45) band += 1.0;
    else band += 0.5;

    if (connectors >= 5) band += 1.0;
    else if (connectors >= 2) band += 0.5;

    if (kwMatches >= 5) band += 1.0;
    else if (kwMatches >= 3) band += 0.5;

    if (paragraphs >= 3 || sentences >= 8) band += 0.5;
    if (uniqueRatio >= 0.52 && wordCount >= 120) band += 0.5;
    if (wordCount >= targetWords + 40 && connectors >= 6 && kwMatches >= 6 && paragraphs >= 4) band += 0.5;

    band = roundHalfBand(band);
    const comment = band >= 7.5
      ? 'Отличный академический уровень (Band 7.5+): сильная структура, лексика и связность.'
      : band >= 6.5
        ? 'Хороший уровень (Band 6.5–7.0): добавьте больше конкретных примеров и сложных связок.'
        : band >= 5.5
          ? 'Средний уровень: расширьте объём, разделите текст на 4 абзаца и усильте аргументацию.'
          : 'Базовый уровень: используйте чёткий план (вступление → 2 аргумента → вывод) и 250+ слов.';

    return { band, wordCount, connectors, kwMatches, paragraphs, uniqueRatio, comment };
  }

  function checkWriting() {
    startTimer();
    const txt = document.getElementById('writingInput').value;
    const idx = parseInt(document.getElementById('writingTopic').value, 10) || 0;
    const topic = PUT.data.ielts.writingTopics[idx];
    const res = evaluateEssayText(txt, topic.keywords, 250);
    PUT.state.ieltsScores.writing = res.band;
    document.getElementById('writingFeedback').textContent =
      `Writing Band ${res.band.toFixed(1)} · слов: ${res.wordCount} · связок: ${res.connectors} · терминов: ${res.kwMatches} · абзацев: ${res.paragraphs} · ${res.comment}`;
    updateIeltsResult();
  }

  function checkSpeaking() {
    startTimer();
    const txt = document.getElementById('speakingInput').value;
    const idx = parseInt(document.getElementById('speakingTopic').value, 10) || 0;
    const topic = PUT.data.ielts.speakingTopics[idx];
    const res = evaluateEssayText(txt, topic.keywords, 180);
    PUT.state.ieltsScores.speaking = res.band;
    document.getElementById('speakingFeedback').textContent =
      `Speaking Band ${res.band.toFixed(1)} · слов: ${res.wordCount} · связок: ${res.connectors} · терминов: ${res.kwMatches} · ${res.comment}`;
    updateIeltsResult();
  }

  function initIelts() {
    listeningBank = PUT.prepareBank(PUT.data.ielts.listeningRaw, 11);
    readingBank = PUT.prepareBank(PUT.data.ielts.readingRaw, 22);
    listeningPicked = Array(listeningBank.length).fill(null);
    readingPicked = Array(readingBank.length).fill(null);

    const transcriptEl = document.getElementById('ieltsTranscript');
    if (transcriptEl) {
      transcriptEl.innerHTML = `<h3>Transcript (Listening Dialogue)</h3><p>${PUT.escapeHtml(PUT.data.ielts.audioScript)}</p>`;
    }

    const passageEl = document.getElementById('ieltsPassage');
    if (passageEl) {
      passageEl.innerHTML = `<h3>${PUT.escapeHtml(PUT.data.ielts.readingTitle)}</h3>` +
        PUT.data.ielts.readingParagraphs.map(p => `<p>${PUT.escapeHtml(p)}</p>`).join('');
    }

    const wSelect = document.getElementById('writingTopic');
    const wPrompt = document.getElementById('writingPromptBox');
    const wInput = document.getElementById('writingInput');
    const wCounter = document.getElementById('writingWordCount');
    if (wSelect && wPrompt) {
      wSelect.innerHTML = PUT.data.ielts.writingTopics
        .map((t, i) => `<option value="${i}">${PUT.escapeHtml(t.title)}</option>`).join('');
      const syncWPrompt = () => {
        wPrompt.textContent = PUT.data.ielts.writingTopics[parseInt(wSelect.value, 10) || 0].prompt;
      };
      wSelect.addEventListener('change', syncWPrompt);
      syncWPrompt();
    }
    if (wInput && wCounter) {
      wInput.addEventListener('input', () => {
        startTimer();
        const cnt = wInput.value.trim() ? wInput.value.trim().split(/\s+/).length : 0;
        wCounter.textContent = `Слов: ${cnt} (рекомендуется 250+)`;
      });
    }

    const sSelect = document.getElementById('speakingTopic');
    const sPrompt = document.getElementById('speakingPromptBox');
    const sInput = document.getElementById('speakingInput');
    const sCounter = document.getElementById('speakingWordCount');
    if (sSelect && sPrompt) {
      sSelect.innerHTML = PUT.data.ielts.speakingTopics
        .map((t, i) => `<option value="${i}">${PUT.escapeHtml(t.title)}</option>`).join('');
      const syncSPrompt = () => {
        sPrompt.textContent = PUT.data.ielts.speakingTopics[parseInt(sSelect.value, 10) || 0].prompt;
      };
      sSelect.addEventListener('change', syncSPrompt);
      syncSPrompt();
    }
    if (sInput && sCounter) {
      sInput.addEventListener('input', () => {
        startTimer();
        const cnt = sInput.value.trim() ? sInput.value.trim().split(/\s+/).length : 0;
        sCounter.textContent = `Слов: ${cnt} (рекомендуется 180+)`;
      });
    }

    document.querySelectorAll('#ieltsTabs [data-itab]').forEach(btn => {
      btn.addEventListener('click', () => {
        startTimer();
        document.querySelectorAll('#ieltsTabs [data-itab]').forEach(x => x.classList.remove('active'));
        btn.classList.add('active');
        ['listening', 'reading', 'writing', 'speaking'].forEach(t => {
          const pane = document.getElementById('itab-' + t);
          if (pane) pane.style.display = btn.dataset.itab === t ? 'block' : 'none';
        });
      });
    });

    renderListening();
    renderReading();
    updateTimerDisplay();

    if (PUT.state.ieltsBand !== null) {
      updateIeltsResult();
    }
  }

  PUT.ielts = {
    playAudio,
    stopAudio,
    toggleTranscript,
    toggleTimer,
    resetTimer,
    pickL,
    pickR,
    checkListening,
    checkReading,
    checkWriting,
    checkSpeaking
  };
  PUT.initIelts = initIelts;
})(window.PUT);

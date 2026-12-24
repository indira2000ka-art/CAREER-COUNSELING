/* ================= BILINGUAL 63-QUESTION DIAGNOSTIC ENGINE ================= */
(function (PUT) {
  let dIdx = 0;
  let dAns = [];

  function getQs() {
    return PUT.state.lang === 'kz' ? PUT.data.diagKz : PUT.data.diagRu;
  }

  function applyDiagLanguageLabels() {
    const isKz = PUT.state.lang === 'kz';
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('diagKicker', isKz ? 'Кәсіби бағдар · 3 тест · 63 сұрақ' : 'Профориентация · 3 теста · 63 вопроса');
    setText('diagHeading', isKz
      ? '1-тест: ойлау · 2-тест: академия · 3-тест: география және бюджет'
      : 'Тест 1: мышление · Тест 2: академия · Тест 3: география и бюджет');
    setText('diagSub', isKz
      ? 'Әр сұраққа ең көбі 2 жауап таңдауға болады. 2-тест соңында SAT және IELTS балдарын енгізуге болады.'
      : 'Можно выбрать до 2 вариантов ответа на каждый вопрос. В конце Теста 2 можно ввести свои баллы SAT и IELTS.');
    setText('pipe1Title', isKz ? '1-тест (21)' : 'Тест 1 (21)');
    setText('pipe1Sub', isKz ? 'Ойлау және құндылықтар' : 'Мышление и ценности');
    setText('pipe2Title', isKz ? '2-тест (22)' : 'Тест 2 (22)');
    setText('pipe2Sub', isKz ? 'Академия, SAT және IELTS' : 'Академия, SAT и IELTS');
    setText('pipe3Title', isKz ? '3-тест (20)' : 'Тест 3 (20)');
    setText('pipe3Sub', isKz ? 'География және қаржы' : 'География и финансы');
    setText('prevBtn', isKz ? '← Артқа' : '← Назад');
    setText('skipInputBtn', isKz ? 'Өткізу →' : 'Пропустить →');
    setText('chinaTitle', isKz ? 'Қытайда оқығың келе ме?' : 'Хочешь учиться в Китае?');
    setText('chinaDesc', isKz
      ? 'Иә болса — HSK (90 тапсырма) және CSCA-қытай тілі (48 сұрақ) ашылады. Жоқ болса — оларды өткізіп жібереміз.'
      : 'Если да — откроются экзамены HSK (90 заданий) и CSCA-китайский (48 вопросов). Если нет — мы их пропустим и сфокусируем маршрут на IELTS и SAT.');
    setText('chinaYesBtn', isKz ? 'Иә, Қытайға барғым келеді' : 'Да, хочу в Китай');
    setText('chinaNoBtn', isKz ? 'Жоқ, барғым келмейді' : 'Нет, не хочу');
    setText('finalKicker', isKz ? 'Профиль дайын · 63 жауап' : 'Профиль готов · 63 ответа');
    setText('changeChinaBtn', isKz ? 'Қытай таңдауын өзгерту' : 'Изменить выбор Китая');
    setText('restartDiagBtn', isKz ? 'Қайта өту' : 'Пройти заново');
  }

  function syncDiagPipeline(stage) {
    [1, 2, 3].forEach(n => {
      const el = document.getElementById('pipe' + n);
      if (!el) return;
      el.classList.remove('active', 'completed');
      if (n < stage) el.classList.add('completed');
      else if (n === stage) el.classList.add('active');
    });
  }

  function renderDiag() {
    applyDiagLanguageLabels();
    const qs = getQs();
    if (dAns.length !== qs.length) {
      dAns = qs.map(() => []);
    }
    const it = qs[dIdx];
    if (!it) return;

    const isKz = PUT.state.lang === 'kz';
    const stageTitle = document.getElementById('stageTitle');
    const stepCounter = document.getElementById('stepCounter');
    const progressBar = document.getElementById('progressBar');
    const qHint = document.getElementById('qHint');
    const qTitle = document.getElementById('qTitle');
    const optionsList = document.getElementById('optionsList');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const skipInputBtn = document.getElementById('skipInputBtn');
    const mf = document.getElementById('microFeedback');

    syncDiagPipeline(it.stage);
    stageTitle.textContent = isKz ? `${it.stage}-кезең (3-тен)` : `Этап ${it.stage} из 3`;
    stepCounter.textContent = `${dIdx + 1} / ${qs.length}`;
    progressBar.style.width = `${((dIdx + 1) / qs.length) * 100}%`;
    qHint.textContent = it.h;
    qTitle.textContent = it.q;

    if (it.input) {
      const curVal = PUT.state.meta[it.input] ?? '';
      optionsList.innerHTML = `
        <input type="number" id="scoreInput"
          min="${it.min ?? ''}" max="${it.max ?? ''}" step="${it.step ?? 0.5}"
          value="${PUT.escapeHtml(curVal)}"
          placeholder="${PUT.escapeHtml(it.placeholder || '')}"
          style="width:100%;padding:14px 16px;border-radius:12px;border:1.5px solid var(--border);background:var(--bg);font-size:15px;">
      `;
      const scoreInput = document.getElementById('scoreInput');
      scoreInput.addEventListener('input', () => {
        PUT.state.meta[it.input] = scoreInput.value.trim() === '' ? null : scoreInput.value.trim();
        PUT.saveState();
      });
      prevBtn.disabled = dIdx === 0;
      nextBtn.disabled = false;
      skipInputBtn.style.display = 'inline-flex';
      mf.style.display = 'none';
    } else {
      skipInputBtn.style.display = 'none';
      optionsList.innerHTML = it.o.map((o, i) => {
        const selected = dAns[dIdx].includes(i);
        return `
          <button type="button" class="opt-btn ${selected ? 'selected' : ''}" onclick="PUT.diagnostic.toggleAns(${i})">
            <span class="opt-box">${selected ? '✓' : ''}</span>
            <span>${PUT.escapeHtml(o[0])}</span>
          </button>
        `;
      }).join('');
      prevBtn.disabled = dIdx === 0;
      nextBtn.disabled = dAns[dIdx].length === 0;

      if (dAns[dIdx].length) {
        const tags = dAns[dIdx].map(oi => {
          const v = it.o[oi][1];
          if (v.startsWith('meta:')) return v.slice(5).split('=')[1];
          if (v.startsWith('neg:')) {
            const k = v.slice(4);
            return (isKz ? 'Қаламаймын: ' : 'Исключаем: ') + PUT.getFieldName(k);
          }
          return PUT.getFieldName(v);
        });
        mf.textContent = `→ ${tags.join(' · ')}`;
        mf.style.display = 'block';
      } else {
        mf.style.display = 'none';
      }
    }

    nextBtn.textContent = dIdx === qs.length - 1
      ? (isKz ? 'Аяқтау →' : 'Завершить →')
      : (isKz ? 'Келесі →' : 'Далее →');
  }

  function toggleAns(i) {
    const cur = dAns[dIdx] || [];
    if (cur.includes(i)) {
      dAns[dIdx] = cur.filter(x => x !== i);
    } else if (cur.length >= 2) {
      dAns[dIdx] = [cur[1], i];
    } else {
      dAns[dIdx] = [...cur, i];
    }
    renderDiag();
  }

  function finishQuestions() {
    const qs = getQs();
    const sc = { tech: 0, med: 0, biz: 0, art: 0, hum: 0, prac: 0 };

    qs.forEach((q, qi) => {
      if (q.input || !q.o) return;
      (dAns[qi] || []).forEach(oi => {
        const val = q.o[oi]?.[1];
        if (!val) return;
        if (val.startsWith('meta:')) {
          const [k, v] = val.slice(5).split('=');
          if (PUT.state.meta[k] !== undefined) PUT.state.meta[k] = v;
        } else if (val.startsWith('neg:')) {
          const k = val.slice(4);
          if (sc[k] !== undefined) sc[k] = Math.max(0, sc[k] - 1);
        } else if (sc[val] !== undefined) {
          sc[val] += 1;
        }
      });
    });

    PUT.state.scores = sc;
    PUT.state.topField = Object.entries(sc).sort((a, b) => b[1] - a[1])[0][0];
    PUT.state.diagCompleted = true;
    PUT.saveState();

    [1, 2, 3].forEach(n => {
      const el = document.getElementById('pipe' + n);
      if (el) {
        el.classList.remove('active');
        el.classList.add('completed');
      }
    });

    showChinaChoice();
  }

  function showChinaChoice() {
    applyDiagLanguageLabels();
    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('finalReport').style.display = 'none';
    document.getElementById('chinaScreen').style.display = 'block';
  }

  function applyChinaVisibility(ans) {
    const showChina = ans !== 'no';
    const hskSec = document.getElementById('hsk-full');
    const navHsk = document.getElementById('navHskLink');
    const heroHsk = document.getElementById('heroHskBtn');
    const chinTab = document.querySelector('[data-ctab="chin"]');

    if (hskSec) hskSec.style.display = showChina ? 'block' : 'none';
    if (navHsk) navHsk.style.display = showChina ? 'inline-block' : 'none';
    if (heroHsk) heroHsk.style.display = showChina ? 'inline-flex' : 'none';
    if (chinTab) chinTab.style.display = showChina ? 'inline-block' : 'none';

    if (!showChina && PUT.csca && PUT.csca.getActiveTab && PUT.csca.getActiveTab() === 'chin') {
      PUT.csca.switchTab('math');
    }
  }

  function chooseChina(ans) {
    PUT.state.meta.china = ans;
    PUT.saveState();
    applyChinaVisibility(ans);
    renderFinalReport();
  }

  function renderFinalReport() {
    applyDiagLanguageLabels();
    const isKz = PUT.state.lang === 'kz';
    const fieldName = PUT.getFieldName(PUT.state.topField);

    document.getElementById('quizScreen').style.display = 'none';
    document.getElementById('chinaScreen').style.display = 'none';
    document.getElementById('finalReport').style.display = 'block';

    document.getElementById('finalTitle').textContent = fieldName;
    document.getElementById('finalSummary').textContent = isKz
      ? `Сенің басты кәсіби бағытың: ${fieldName}.`
      : `Твоё ведущее профессиональное направление: ${fieldName}.`;
    document.getElementById('finalPills').innerHTML = `
      <span class="pill-tag">${PUT.escapeHtml(fieldName)}</span>
      <span class="pill-tag">${isKz ? 'Қытай' : 'Китай'}: ${PUT.state.meta.china === 'yes' ? (isKz ? 'Иә' : 'Да') : (isKz ? 'Жоқ' : 'Нет')}</span>
    `;

    bigAnalysis();
    if (PUT.ai) {
      PUT.ai.generateAdvice();
      PUT.ai.runNavigator();
    }
  }

  function getMatchedUniversities(limit) {
    const field = PUT.state.topField;
    const meta = PUT.state.meta;
    let recs = field ? PUT.data.unis.filter(u => u.field === field) : PUT.data.unis.slice();
    const reasons = [];

    if (meta.geo && meta.geo !== 'any') {
      if (meta.geo === 'na') {
        recs = recs.filter(u => u.region === 'na' || u.region === 'asia');
      } else {
        recs = recs.filter(u => u.region === meta.geo);
      }
      reasons.push(`География: ${meta.geo.toUpperCase()}`);
    }
    if (meta.china === 'yes') {
      const chinaUnis = PUT.data.unis.filter(u => u.field === field && u.country === 'Китай');
      if (chinaUnis.length) {
        const names = new Set(recs.map(u => u.name));
        chinaUnis.forEach(u => {
          if (!names.has(u.name)) recs.unshift(u);
        });
      }
    }
    if (meta.budget) {
      const filtered = recs.filter(u => u.budget <= parseInt(meta.budget, 10));
      if (filtered.length >= 3) recs = filtered;
      reasons.push(`Бюджет-уровень: ≤${meta.budget}`);
    }
    if (recs.length < 5 && field) {
      recs = PUT.data.unis.filter(u => u.field === field);
    }
    return { recs: recs.slice(0, limit || 15), reasons };
  }

  function bigAnalysis() {
    const field = PUT.state.topField;
    const meta = PUT.state.meta;
    const isKz = PUT.state.lang === 'kz';
    const sorted = Object.entries(PUT.state.scores).sort((a, b) => b[1] - a[1]);
    const { recs, reasons } = getMatchedUniversities(15);

    const effSat = PUT.getEffectiveSat();
    const effIelts = PUT.getEffectiveIelts();
    const missing = [];

    if (meta.sat !== 'yes' && effSat === null) {
      missing.push({ name: 'Digital SAT', target: '#sat-full', why: isKz ? 'халықаралық ЖОО үшін' : 'для международных вузов' });
    }
    if (meta.ielts !== 'yes' && effIelts === null) {
      missing.push({ name: 'IELTS Academic', target: '#ielts', why: isKz ? 'ағылшын тілін растау' : 'подтвердить английский язык' });
    }
    if (meta.china === 'yes' && meta.csca !== 'yes' && PUT.state.cscaScore === null) {
      missing.push({ name: 'CSCA (4×48)', target: '#csca-full', why: isKz ? 'Қытай инженерлік/мед бағдарламалары' : 'для инженерных и мед. программ Китая' });
    }
    if (meta.china === 'yes' && PUT.state.hskScore === null) {
      missing.push({ name: 'HSK 90', target: '#hsk-full', why: isKz ? 'қытай тілі деңгейі' : 'проверка китайского языка' });
    }

    const lblSat = effSat !== null ? ` (${effSat})` : '';
    const lblIelts = effIelts !== null ? ` (${effIelts})` : '';

    document.getElementById('bigRecBox').innerHTML = `
      <div class="banner-dark">
        <span class="kicker">${isKz ? 'Үлкен талдау · 63 жауап' : 'Большой разбор · 63 ответа'}</span>
        <h3>${PUT.escapeHtml(PUT.getFieldName(field))}</h3>
        <p>${PUT.escapeHtml(reasons.join(' · ') || (isKz ? 'Барлық аймақтар қарастырылды' : 'Подобрано по профилю без жёстких ограничений'))}</p>
        <div class="pills-row">
          <span class="pill-tag">English: ${PUT.escapeHtml(meta.english || '—')}</span>
          <span class="pill-tag">GPA: ${PUT.escapeHtml(meta.gpa || '—')}</span>
          <span class="pill-tag">SAT: ${PUT.escapeHtml((meta.sat || '—') + lblSat)}</span>
          <span class="pill-tag">IELTS: ${PUT.escapeHtml((meta.ielts || '—') + lblIelts)}</span>
          <span class="pill-tag">${isKz ? 'Қытай' : 'Китай'}: ${meta.china === 'yes' ? (isKz ? 'Иә' : 'Да') : (isKz ? 'Жоқ' : 'Нет')}</span>
        </div>
      </div>
      <div class="grid-3">
        <div class="info-box">
          <h4>${isKz ? 'Топ-3 сала' : 'Топ-3 сферы'}</h4>
          <ul>${sorted.slice(0, 3).map(f => `<li><strong>${PUT.escapeHtml(PUT.getFieldName(f[0]))}</strong>: ${f[1]} б.</li>`).join('')}</ul>
        </div>
        <div class="info-box">
          <h4>${isKz ? 'Академиялық дайындық' : 'Готовность'}</h4>
          <ul>
            <li>SAT: ${PUT.escapeHtml((meta.sat || '—') + lblSat)}</li>
            <li>CSCA: ${PUT.escapeHtml(meta.csca || '—')}</li>
            <li>IELTS: ${PUT.escapeHtml((meta.ielts || '—') + lblIelts)}</li>
            <li>${isKz ? 'Олимпиада' : 'Олимпиады'}: ${PUT.escapeHtml(meta.olympiad || '—')}</li>
            <li>${isKz ? 'Жоба' : 'Проект'}: ${PUT.escapeHtml(meta.project || '—')}</li>
          </ul>
        </div>
        <div class="info-box">
          <h4>${isKz ? 'Келесі қадам' : 'Рекомендованные тесты'}</h4>
          <ul>
            ${missing.length
              ? missing.map(m => `<li><a href="${m.target}" style="color:var(--accent);font-weight:700;">${m.name}</a> — ${PUT.escapeHtml(m.why)}</li>`).join('')
              : `<li>${isKz ? 'Барлық негізгі емтихандар жабылған!' : 'Все базовые экзамены закрыты!'}</li>`}
          </ul>
        </div>
      </div>
      <div class="info-box" style="margin-top:12px;">
        <h4>${isKz ? 'Ұсынылған университеттер' : 'Рекомендованные университеты'} (${recs.length})</h4>
        <ul style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px;">
          ${recs.map(u => `<li><strong>${PUT.escapeHtml(u.name)}</strong> <span style="color:var(--ink-soft);">(${PUT.escapeHtml(u.country)} · ${PUT.escapeHtml(u.label)})</span></li>`).join('')}
        </ul>
      </div>
    `;
  }

  function restart() {
    dIdx = 0;
    dAns = getQs().map(() => []);
    PUT.state.diagCompleted = false;
    PUT.state.topField = null;
    PUT.state.meta.china = null;
    PUT.state.scores = { tech: 0, med: 0, biz: 0, art: 0, hum: 0, prac: 0 };
    PUT.saveState();

    applyChinaVisibility('yes');
    document.getElementById('finalReport').style.display = 'none';
    document.getElementById('chinaScreen').style.display = 'none';
    document.getElementById('quizScreen').style.display = 'block';
    renderDiag();
    if (PUT.ai) PUT.ai.runNavigator();
  }

  function onLanguageChanged() {
    applyDiagLanguageLabels();
    if (PUT.state.diagCompleted && PUT.state.meta.china) {
      renderFinalReport();
    } else if (PUT.state.diagCompleted) {
      showChinaChoice();
    } else {
      renderDiag();
    }
  }

  function initDiagnostic() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const skipInputBtn = document.getElementById('skipInputBtn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (dIdx > 0) {
          dIdx--;
          renderDiag();
        }
      });
    }

    const goNext = () => {
      const qs = getQs();
      if (dIdx < qs.length - 1) {
        dIdx++;
        renderDiag();
      } else {
        finishQuestions();
      }
    };

    if (nextBtn) nextBtn.addEventListener('click', goNext);
    if (skipInputBtn) {
      skipInputBtn.addEventListener('click', () => {
        const it = getQs()[dIdx];
        if (it && it.input) PUT.state.meta[it.input] = null;
        goNext();
      });
    }

    dAns = getQs().map(() => []);

    if (PUT.state.diagCompleted && PUT.state.meta.china) {
      applyChinaVisibility(PUT.state.meta.china);
      renderFinalReport();
    } else if (PUT.state.diagCompleted) {
      showChinaChoice();
    } else {
      renderDiag();
    }
  }

  PUT.diagnostic = {
    toggleAns,
    chooseChina,
    showChinaChoice,
    restart,
    onLanguageChanged,
    getMatchedUniversities,
    renderDiag
  };
  PUT.initDiagnostic = initDiagnostic;
})(window.PUT);

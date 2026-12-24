/* ================= AI NAVIGATOR, PERSONAL CONSULTATION & SMART CHAT ================= */
(function (PUT) {
  function getNextRecommendation() {
    const st = PUT.state;
    const meta = st.meta;
    const isKz = st.lang === 'kz';
    const effSat = PUT.getEffectiveSat();
    const effIelts = PUT.getEffectiveIelts();

    if (!st.topField) {
      return {
        title: isKz ? 'Кәсіби бағдар тестін өт (63 сұрақ)' : 'Пройди профтест (63 вопроса)',
        reason: isKz
          ? 'Ол бағытыңды, ЖОО тізімін және емтихан маршрутын анықтайды.'
          : 'Он определит направление, подберёт университеты и выстроит маршрут экзаменов.',
        target: '#diagnostic'
      };
    }

    if (meta.china === 'yes' && meta.csca !== 'yes' && st.cscaScore === null && (st.topField === 'tech' || st.topField === 'med' || st.topField === 'prac')) {
      return {
        title: isKz ? 'CSCA (4×48 · 60 мин)' : 'CSCA (4×48 · 60 минут на предмет)',
        reason: isKz
          ? 'Қытайдағы техникалық/медициналық бағдарламалар үшін негізгі бейіндік тест.'
          : 'Профильный тест для инженерных, естественнонаучных и медицинских программ Китая.',
        target: '#csca-full'
      };
    }

    if (meta.sat !== 'yes' && effSat === null) {
      return {
        title: 'Digital SAT (54 R&W + 54 Math)',
        reason: isKz
          ? 'Халықаралық ЖОО мен гранттар үшін SAT балы қажет.'
          : 'Для международных вузов и грантов важно зафиксировать свой уровень по SAT (400–1600).',
        target: '#sat-full'
      };
    }

    if (meta.ielts !== 'yes' && effIelts === null) {
      return {
        title: 'IELTS Academic (2:45)',
        reason: isKz
          ? 'Ағылшын тілі деңгейін (Band 0–9) растау керек.'
          : 'Необходимо подтвердить академический английский (Listening, Reading, Writing, Speaking).',
        target: '#ielts'
      };
    }

    if (meta.china === 'yes' && st.hskScore === null) {
      return {
        title: 'HSK 90 (аудирование + 4 бөлім)',
        reason: isKz
          ? 'Қытайда оқу және CSC гранты үшін қытай тілі деңгейін тексер.'
          : 'Ты выбрал(а) Китай — проверь уровень китайского языка по 5 разделам HSK.',
        target: '#hsk-full'
      };
    }

    if (meta.china === 'yes' && st.cscaScore === null) {
      return {
        title: 'CSCA (4×48)',
        reason: isKz
          ? 'Қытай ЖОО-ларына түсу үшін бейіндік CSCA тапсырып көр.'
          : 'Пройди профильный предмет CSCA (математика, химия, биология или китайский).',
        target: '#csca-full'
      };
    }

    return {
      title: isKz ? 'Барлық негізгі емтихандар жабылды' : 'Все базовые экзамены пройдены',
      reason: isKz
        ? 'Енді каталогтан ЖОО таңдап, әлсіз бөлімдерді жақсарт.'
        : 'Изучи подобранные вузы в каталоге или задай вопрос ИИ-консультанту по стратегии поступления.',
      target: '#explorer'
    };
  }

  function runNavigator() {
    const st = PUT.state;
    const meta = st.meta;
    const rec = getNextRecommendation();
    st.nextTarget = rec.target;

    const titleEl = document.getElementById('aiNextTitle');
    const reasonEl = document.getElementById('aiNextReason');
    const profEl = document.getElementById('aiSumProfile');
    const scoresEl = document.getElementById('aiSumScores');
    const planEl = document.getElementById('aiSumPlan');

    if (titleEl) titleEl.textContent = rec.title;
    if (reasonEl) reasonEl.textContent = rec.reason;

    const effSat = PUT.getEffectiveSat();
    const effIelts = PUT.getEffectiveIelts();

    if (profEl) {
      profEl.innerHTML = `
        <li>Направление: <strong>${PUT.escapeHtml(PUT.getFieldName(st.topField))}</strong></li>
        <li>Английский: ${PUT.escapeHtml(meta.english || '—')} · GPA: ${PUT.escapeHtml(meta.gpa || '—')}</li>
        <li>Регион: ${PUT.escapeHtml(meta.geo || '—')} · Бюджет: ${PUT.escapeHtml(meta.budget || '—')}</li>
        <li>Китай: ${meta.china === 'yes' ? 'Да (HSK + CSCA)' : meta.china === 'no' ? 'Нет (пропущено)' : '—'}</li>
      `;
    }

    if (scoresEl) {
      const c = st.cscaScores;
      scoresEl.innerHTML = `
        <li>IELTS: <strong>${effIelts !== null ? effIelts + ' / 9' : '—'}</strong></li>
        <li>SAT: <strong>${effSat !== null ? effSat + ' / 1600' : '—'}</strong></li>
        <li>HSK: <strong>${st.hskScore !== null ? st.hskScore + ' / 90' : (meta.china === 'no' ? 'пропущен' : '—')}</strong></li>
        <li>CSCA: Мат:${c.math ?? '—'} · Хим:${c.chem ?? '—'} · Био:${c.bio ?? '—'} · Кит:${c.chin ?? '—'}</li>
      `;
    }

    if (planEl) {
      planEl.innerHTML = `
        <li>Следующий шаг: <strong>${PUT.escapeHtml(rec.title)}</strong></li>
        <li>Темп подготовки: ${PUT.escapeHtml(meta.pace || 'не указан')}</li>
        <li>Зона риска на таймере: ${PUT.escapeHtml(meta.weakness || 'не указана')}</li>
      `;
    }
  }

  function buildAdviceHtml() {
    const st = PUT.state;
    const meta = st.meta;
    const isKz = st.lang === 'kz';
    const effSat = PUT.getEffectiveSat();
    const effIelts = PUT.getEffectiveIelts();
    const lines = [];

    lines.push(isKz ? '<strong>Жеке ЖИ кеңесі және түсу стратегиясы</strong>' : '<strong>Персональная консультация ИИ и стратегия поступления</strong>');

    if (st.topField) {
      lines.push(`${isKz ? 'Негізгі бағыт' : 'Ведущее направление'}: <strong>${PUT.escapeHtml(PUT.getFieldName(st.topField))}</strong>.`);
    } else {
      lines.push(isKz
        ? 'Алдымен 63 сұрақтық кәсіби бағдар тестін өт — сонда кеңес толық дербес болады.'
        : 'Сначала пройди профтест (63 вопроса) — тогда ИИ учтёт твоё мышление, бюджет, регион и текущие баллы.');
    }

    if (effSat !== null) {
      const satMsg = effSat >= 1450
        ? (isKz ? 'Өте жоғары нәтиже — топ-30 ЖОО мен ірі гранттарға бәсекеге қабілетті!' : 'Сильнейший результат — конкурентоспособен для топ-30 вузов мира и крупных грантов!')
        : effSat >= 1250
          ? (isKz ? 'Жақсы база. 1400+ деңгейіне жету үшін Advanced Math және R&W логикасын күшейт.' : 'Хорошая база. Для выхода на 1400+ сфокусируйся на Advanced Math и сложных текстах R&W.')
          : (isKz ? 'Алгебра, геометрия және R&W стратегиялары бойынша жүйелі дайындық жоспары керек.' : 'Нужен системный курс по базовой алгебре, грамматике и стратегиям тайм-менеджмента Digital SAT.');
      lines.push(`<strong>SAT (${effSat}/1600):</strong> ${satMsg}`);
    }

    if (effIelts !== null) {
      const ieltsMsg = effIelts >= 7.0
        ? (isKz ? 'Халықаралық топ ЖОО талаптарына сай (Band 7.0+).' : 'Уровень Band 7.0+ открывает прямое поступление в большинство топ-вузов мира.')
        : effIelts >= 6.0
          ? (isKz ? 'Жақсы деңгей, бірақ гранттар мен топ бағдарламалар үшін Writing пен Speaking-ті 7.0-ге көтер.' : 'Рабочий уровень (6.0–6.5), но для грантов и топ-программ подтяни Writing Task 2 и Speaking до 7.0.')
          : (isKz ? 'Академиялық лексика, эссе құрылымы және тыңдалым бойынша аптасына 4–5 рет жаттығу керек.' : 'Сфокусируйся на академическом словаре, структуре эссе (4 абзаца + связки) и ежедневном аудировании.');
      lines.push(`<strong>IELTS (Band ${effIelts}/9):</strong> ${ieltsMsg}`);
    }

    if (st.hskScore !== null) {
      lines.push(`<strong>HSK (${st.hskScore}/90):</strong> ${st.hskScore >= 70
        ? (isKz ? 'Қытайда оқуға сенімді деңгей.' : 'Уверенный уровень для обучения в Китае и подачи на CSC.')
        : (isKz ? 'Күн сайын 15–20 жаңа иероглиф пен аудирование жаттығуын қос.' : 'Добавь ежедневную практику аудирования и повторение базовых иероглифов по карточкам.')}`);
    }

    if (st.cscaScore !== null) {
      const c = st.cscaScores;
      lines.push(`<strong>CSCA:</strong> лучший предмет — ${st.cscaScore}/100 (Мат: ${c.math ?? '—'}, Хим: ${c.chem ?? '—'}, Био: ${c.bio ?? '—'}, Кит: ${c.chin ?? '—'}).`);
    }

    if (meta.china === 'yes') {
      lines.push(isKz
        ? '<strong>Қытай маршруты:</strong> HSK 4+ және CSCA бейіндік пәндері — CSC стипендиясына басты артықшылық.'
        : '<strong>Маршрут Китай:</strong> держи фокус на HSK (цель 75+/90) и профильном CSCA (цель 80+/100) для грантов CSC.');
    } else if (meta.china === 'no') {
      lines.push(isKz
        ? '<strong>Қытай таңдалмады:</strong> HSK және CSCA-қытай тілі өткізілді — бар күшті IELTS, SAT және портфолиоға бағытта.'
        : '<strong>Китай исключён:</strong> HSK и CSCA-китайский скрыты — сфокусируйся на IELTS, Digital SAT, GPA и проектном портфолио.');
    }

    if (meta.weakness) {
      const weakTips = {
        attention: isKz ? 'Таймердегі әлсіз тұс — зейін: әр есеп соңында 10 секунд шарт пен таңбаны қайта тексер.' : 'Зона риска — внимательность: выделяй ключевые слова в условии и закладывай 5 минут на проверку знаков.',
        reading: isKz ? 'Оқу жылдамдығын көтеру үшін skimming/scanning техникасын күніне 20 мин жаттықтыр.' : 'Зона риска — скорость чтения: тренируй skimming/scanning на академических статьях по 20 минут в день.',
        writing: isKz ? 'Жазу бөлімі үшін 4-абзацтық шаблон және 15 академиялық байланыстырушы сөзді бекіт.' : 'Зона риска — письмо: отработай чёткий шаблон из 4 абзацев и пул из 15 академических связок.',
        anxiety: isKz ? 'Емтихан күйзелісін азайту үшін аптасына 1 рет толық таймермен сынақ тест тапсыр.' : 'Зона риска — волнение: решай пробники строго под таймер раз в неделю, чтобы формат стал привычным.'
      };
      if (weakTips[meta.weakness]) lines.push(weakTips[meta.weakness]);
    }

    const { recs } = PUT.diagnostic ? PUT.diagnostic.getMatchedUniversities(5) : { recs: [] };
    if (recs.length) {
      lines.push(`<strong>${isKz ? 'Топ-5 университет' : 'Топ-5 подобранных вузов'}:</strong> ${recs.map(u => `${PUT.escapeHtml(u.name)} (${PUT.escapeHtml(u.country)})`).join(', ')}.`);
    }

    const rec = getNextRecommendation();
    lines.push(`<strong>${isKz ? 'Дәл қазіргі келесі қадам' : 'Главный следующий шаг'}:</strong> ${PUT.escapeHtml(rec.title)} — ${PUT.escapeHtml(rec.reason)}`);

    return `
      <div class="banner-dark" style="margin-top:16px;">
        <span class="kicker">${isKz ? 'ЖИ кеңесшісі · Жеке талдау' : 'ИИ-консультант · Персональный разбор'}</span>
        <div style="font-size:13.5px;line-height:1.75;">${lines.join('<br>')}</div>
      </div>
    `;
  }

  function generateAdvice() {
    const box = document.getElementById('aiAdviceBox');
    if (box) box.innerHTML = buildAdviceHtml();
  }

  function fullConsultation() {
    runNavigator();
    generateAdvice();
    const box = document.getElementById('fullConsultBox');
    if (box) {
      box.innerHTML = buildAdviceHtml();
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function goToRecommended() {
    runNavigator();
    document.querySelector(PUT.state.nextTarget)?.scrollIntoView({ behavior: 'smooth' });
  }

  function downloadReportTxt() {
    const st = PUT.state;
    const meta = st.meta;
    const effSat = PUT.getEffectiveSat();
    const effIelts = PUT.getEffectiveIelts();
    const { recs } = PUT.diagnostic ? PUT.diagnostic.getMatchedUniversities(10) : { recs: [] };

    const text = [
      'ОТЧЁТ ПУТЬ · Профориентация (63 вопроса) + Экзамены',
      `Дата: ${new Date().toLocaleString('ru-RU')}`,
      `Язык: ${st.lang.toUpperCase()}`,
      `Ведущее направление: ${PUT.getFieldName(st.topField)}`,
      `Топ-3 сферы: ${Object.entries(st.scores).sort((a, b) => b[1] - a[1]).slice(0, 3).map(f => `${PUT.getFieldName(f[0])}: ${f[1]}`).join(', ')}`,
      `Английский: ${meta.english ?? '—'} · GPA: ${meta.gpa ?? '—'} · ДПА: ${meta.dpa ?? '—'}`,
      `SAT статус: ${meta.sat ?? '—'} · Введённый/тестовый балл: ${effSat ?? '—'}`,
      `IELTS статус: ${meta.ielts ?? '—'} · Введённый/тестовый band: ${effIelts ?? '—'}`,
      `CSCA статус: ${meta.csca ?? '—'} · Китай: ${meta.china ?? '—'}`,
      `География: ${meta.geo ?? '—'} · Бюджет-уровень: ${meta.budget ?? '—'}`,
      '',
      '--- РЕЗУЛЬТАТЫ СИМУЛЯТОРОВ ---',
      `IELTS Overall: ${st.ieltsBand ?? '—'} (L:${st.ieltsScores.listening ?? '—'} R:${st.ieltsScores.reading ?? '—'} W:${st.ieltsScores.writing ?? '—'} S:${st.ieltsScores.speaking ?? '—'})`,
      `Digital SAT: ${st.satTotal ?? '—'} / 1600 (R&W:${st.satParts.rw ?? '—'} Math:${st.satParts.math ?? '—'})`,
      `HSK 90: ${st.hskScore ?? '—'} / 90`,
      `CSCA (0–100): Мат:${st.cscaScores.math ?? '—'} Хим:${st.cscaScores.chem ?? '—'} Био:${st.cscaScores.bio ?? '—'} Кит:${st.cscaScores.chin ?? '—'}`,
      '',
      '--- ПОДОБРАННЫЕ УНИВЕРСИТЕТЫ ---',
      ...recs.map((u, idx) => `${idx + 1}. ${u.name} (${u.country} · ${u.label})`),
      '',
      `Рекомендация ИИ: ${getNextRecommendation().title} — ${getNextRecommendation().reason}`
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'put-report.txt';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  /* ================= SMART CONTEXTUAL AI CHAT ================= */
  function addMsg(role, text) {
    const box = document.getElementById('aiMessages');
    if (!box) return;
    const d = document.createElement('div');
    d.className = `ai-msg ${role}`;
    d.textContent = text;
    box.appendChild(d);
    box.scrollTop = box.scrollHeight;
  }

  function generateChatReply(userText) {
    const q = userText.toLowerCase();
    const st = PUT.state;
    const meta = st.meta;
    const effSat = PUT.getEffectiveSat();
    const effIelts = PUT.getEffectiveIelts();
    const rec = getNextRecommendation();

    if (/вуз|универ|грант|стипенд|поступ|куда/.test(q)) {
      const { recs } = PUT.diagnostic ? PUT.diagnostic.getMatchedUniversities(6) : { recs: [] };
      const list = recs.map(u => `• ${u.name} (${u.country}, ${u.label})`).join('\n');
      return `По твоему профилю (${PUT.getFieldName(st.topField)}, регион: ${meta.geo || 'любой'}, бюджет: ${meta.budget || 'любой'}) подходят:\n${list}\n\nСовет: подавайся в 2 «мечты», 3 «реалистичных» вуза и 1–2 «план Б» с гарантированным грантом.`;
    }

    if (/sat|сат/.test(q)) {
      return `Digital SAT состоит из 54 заданий R&W (64 мин) и 54 Math (70 мин), шкала 400–1600.\nТвой текущий балл: ${effSat ?? 'ещё не сдан'}.\nДля топ-вузов США/Сингапура/NU целись в 1400+. Начни с секции R&W на этой странице, затем Math — в конце получишь разбор всех ошибок по доменам.`;
    }

    if (/ielts|айелтс|англ/.test(q)) {
      return `IELTS Academic оценивается от 0 до 9.\nТвой текущий Band: ${effIelts ?? 'не зафиксирован'} (уровень английского: ${meta.english || 'не указан'}).\nДля бакалавриата за рубежом обычно нужно 6.5–7.0. В нашем тренажёре пройди Listening (со звуком), Reading, Writing (250+ слов, 4 абзаца, связки) и Speaking.`;
    }

    if (/hsk|китай|csca|кска|хск/.test(q)) {
      return `Для поступления в Китай (включая гранты CSC) обычно нужны:\n• HSK (у нас 90 заданий: аудирование со звуком, чтение, письмо, говорение, перевод) — твой балл: ${st.hskScore ?? '—'}/90.\n• CSCA (4 предмета по 48 вопросов, 60 минут, 0–100) — твои баллы: Мат ${st.cscaScores.math ?? '—'}, Хим ${st.cscaScores.chem ?? '—'}, Био ${st.cscaScores.bio ?? '—'}, Кит ${st.cscaScores.chin ?? '—'}.\nСтатус выбора Китая: ${meta.china === 'yes' ? 'Да' : meta.china === 'no' ? 'Нет (можно включить в отчёте профтеста)' : 'ещё не выбран'}.`;
    }

    if (/план|подготов|месяц|расписан|график/.test(q)) {
      return `Персональный план подготовки на 6 месяцев (направление: ${PUT.getFieldName(st.topField)}):\n1–2 месяц: база и диагностика слабых тем (${meta.weakness || 'внимательность и таймер'}), 3 пробника в месяц.\n3–4 месяц: интенсив по ${effIelts === null ? 'IELTS (Writing + Speaking)' : 'профильным экзаменам'} и ${effSat === null ? 'Digital SAT (Math + R&W)' : 'подготовке портфолио'}.\n5 месяц: ${meta.china === 'yes' ? 'пробники HSK 90 и CSCA на время + заявка CSC' : 'финальные пробники, мотивационные письма (SOP) и рекомендации'}.\n6 месяц: подача заявок в 5–7 вузов и страховка «План Б».`;
    }

    if (/балл|разбор|результат|слаб|ошиб/.test(q)) {
      return `Сводка твоих результатов:\n• Направление: ${PUT.getFieldName(st.topField)}\n• IELTS: ${effIelts ?? '—'}/9\n• SAT: ${effSat ?? '—'}/1600\n• HSK: ${st.hskScore ?? '—'}/90\n• CSCA: Мат ${st.cscaScores.math ?? '—'} / Хим ${st.cscaScores.chem ?? '—'} / Био ${st.cscaScores.bio ?? '—'} / Кит ${st.cscaScores.chin ?? '—'}\n\nСледующий приоритет: ${rec.title}. ${rec.reason}`;
    }

    return `Я проанализировал твой профиль (${PUT.getFieldName(st.topField)}).\nСейчас лучший следующий шаг: ${rec.title}.\n${rec.reason}\n\nМожешь спросить меня про: вузы и гранты, SAT, IELTS, CSCA/Китай, разбор баллов или план подготовки на 6 месяцев.`;
  }

  function toggle(force) {
    const panel = document.getElementById('aiPanel');
    const msgs = document.getElementById('aiMessages');
    if (!panel) return;
    panel.classList.toggle('open', force);
    if (panel.classList.contains('open') && msgs && !msgs.children.length) {
      addMsg('bot', 'Привет! Я личный ИИ-консультант ПУТЬ. Вижу твои ответы в профтесте и баллы экзаменов. Выбери быстрый вопрос сверху или напиши свой!');
    }
  }

  function send() {
    const input = document.getElementById('aiInput');
    if (!input) return;
    const v = input.value.trim();
    if (!v) return;
    addMsg('user', v);
    input.value = '';
    runNavigator();
    addMsg('bot', generateChatReply(v));
  }

  function askQuick(question) {
    const input = document.getElementById('aiInput');
    if (input) input.value = question;
    send();
  }

  PUT.ai = {
    runNavigator,
    generateAdvice,
    fullConsultation,
    goToRecommended,
    downloadReportTxt,
    toggle,
    send,
    askQuick
  };
})(window.PUT);

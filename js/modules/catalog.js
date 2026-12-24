/* ================= PROFESSIONS & UNIVERSITIES EXPLORER MODULE ================= */
(function (PUT) {
  function initCatalog() {
    const profGrid = document.getElementById('profGrid');
    const uniGrid = document.getElementById('uniGrid');
    const catalogMeta = document.getElementById('catalogMeta');
    const filterField = document.getElementById('filterField');
    const filterRegion = document.getElementById('filterRegion');
    const filterBudget = document.getElementById('filterBudget');
    const filterSearch = document.getElementById('filterSearch');
    const resetFiltersBtn = document.getElementById('resetFiltersBtn');

    if (!profGrid || !uniGrid) return;

    function countByField(key) {
      return PUT.data.unis.filter(u => u.field === key).length;
    }

    profGrid.innerHTML = PUT.data.profs.map(p => `
      <article class="prof-card" data-field="${p.key}" tabindex="0" role="button">
        <div>
          <h3>${PUT.escapeHtml(p.title)}</h3>
          <p>${PUT.escapeHtml(p.desc)}</p>
        </div>
        <div class="prof-count">Вузов в базе: ${countByField(p.key)} →</div>
      </article>
    `).join('');

    profGrid.querySelectorAll('.prof-card').forEach(card => {
      const pick = () => {
        filterField.value = card.dataset.field;
        renderUnis();
        document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
      };
      card.addEventListener('click', pick);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick();
        }
      });
    });

    function renderUnis() {
      const f = filterField.value;
      const r = filterRegion.value;
      const b = filterBudget.value;
      const q = (filterSearch.value || '').toLowerCase().trim();

      const list = PUT.data.unis.filter(u =>
        (f === 'all' || u.field === f) &&
        (r === 'all' || u.region === r) &&
        (b === 'all' || String(u.budget) === b) &&
        (!q || u.name.toLowerCase().includes(q) || u.country.toLowerCase().includes(q))
      );

      catalogMeta.textContent = `Показано вузов: ${list.length} из ${PUT.data.unis.length}`;
      uniGrid.innerHTML = list.length
        ? list.map(u => `
            <article class="uni-card">
              <div class="uni-badges">
                <span class="uni-country">${PUT.escapeHtml(u.country)}</span>
                <span class="uni-field-tag">${PUT.escapeHtml(PUT.fieldNames[u.field] || u.field)}</span>
                <span class="uni-budget">${PUT.escapeHtml(u.label)}</span>
              </div>
              <h3 style="font-size:14.5px;">${PUT.escapeHtml(u.name)}</h3>
            </article>
          `).join('')
        : '<p style="color:var(--ink-soft);">По выбранным фильтрам вузы не найдены. Попробуйте сбросить фильтры.</p>';
    }

    [filterField, filterRegion, filterBudget].forEach(el => el.addEventListener('change', renderUnis));
    filterSearch.addEventListener('input', renderUnis);
    resetFiltersBtn.addEventListener('click', () => {
      filterField.value = 'all';
      filterRegion.value = 'all';
      filterBudget.value = 'all';
      filterSearch.value = '';
      renderUnis();
    });

    renderUnis();
    PUT.catalog = { renderUnis };
  }

  PUT.initCatalog = initCatalog;
})(window.PUT);

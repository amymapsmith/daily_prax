/* UI wiring for the Explore and Design views. (The Design view keeps its internal id "prescribe".) */
(function () {
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mins = (sec) => { const m = sec / 60; return m < 1 ? `${Math.round(sec)} s` : `${m < 10 ? m.toFixed(1).replace(/\.0$/, '') : Math.round(m)} min`; };
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ab:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem('ab:' + k, JSON.stringify(v)); } catch { /* private mode */ } },
  };

  const LEGEND = {
    muscles: ['stretch', 'strengthen', 'caution'],
    organs: ['compress', 'open', 'stimulate', 'calm'],
    nervous: ['calm', 'stimulate'],
  };
  const LAYER_NOTE = {
    muscles: '',
    organs: 'Organ effects are mostly traditional claims or plausible mechanisms (compression, breathing) — not well established clinically.',
    nervous: 'Arousal effects (calming vs. energising) are reasonably supported for breath-paced, slow practice vs. vigorous work; specific claims are traditional.',
  };
  const SECTION_LABEL = { opening: 'Opening', standing: 'Standing', seated: 'Seated (Primary)', intermediate: 'Intermediate', advanced: 'Advanced A', advancedB: 'Advanced B', extras: 'Extras', pressprep: 'Press prep (Handstand Factory)', closing: 'Finishing', pranayama: 'Pranayama', rest: 'Rest' };
  AB.VK_SEQUENCES.forEach((q) => { SECTION_LABEL[q.id] = `${q.name} (Vinyasa Krama)`; });
  const TRADITIONS = [['all', 'All'], ['ashtanga', 'Ashtanga'], ['vk', 'Vinyasa Krama'], ['other', 'Other']];

  /* ---------- shared: layer tabs + legend ---------- */
  function setupStage(prefix, map, initialLayer) {
    const tabs = $(`#layer-tabs-${prefix}`);
    const legend = $(`#legend-${prefix}`);
    let layer = initialLayer;
    function render() {
      const counts = map.countByLayer();
      tabs.innerHTML = AB.LAYERS.map((l) => `<button type="button" data-layer="${l.id}" class="${l.id === layer ? 'on' : ''}" aria-pressed="${l.id === layer}">
        ${l.label}<span class="count">${counts[l.id] || ''}</span></button>`).join('');
      legend.innerHTML = `<div class="swatches">${LEGEND[layer].map((t) => `<span class="sw"><i class="fx-${t}"></i>${AB.EFFECT_TYPES[t].long}</span>`).join('')}
        <span class="sw muted">Deeper colour = stronger effect</span></div>` +
        (LAYER_NOTE[layer] ? `<p class="evidence">${LAYER_NOTE[layer]}</p>` : '');
      map.setLayer(layer);
    }
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-layer]');
      if (!b) return;
      layer = b.dataset.layer;
      store.set(prefix + ':layer', layer);
      render();
    });
    return { render, get layer() { return layer; }, set layer(v) { layer = v; render(); } };
  }

  function gauge(n, label = 'Nervous system') {
    const pct = ((Math.max(-3, Math.min(3, n)) + 3) / 6) * 100;
    const word = n <= -2 ? 'Strongly calming' : n < -0.4 ? 'Calming' : n < 0.4 ? 'Balancing / neutral' : n < 2 ? 'Energising' : 'Strongly energising';
    return `<div class="gauge"><div class="gauge-head"><span>${label}</span><strong>${word}</strong></div>
      <div class="gauge-bar"><span class="gauge-dot" style="left:${pct}%"></span></div>
      <div class="gauge-ends"><span>Rest &amp; digest</span><span>Fight or flight</span></div></div>`;
  }

  function effectList(effects, src) {
    const groups = { muscles: [], organs: [], nervous: [] };
    effects.forEach(([r, type, lvl, note], i) => groups[AB.REGIONS[r].layer].push({ r, type, lvl, note, c: src && src.effects[i] }));
    return AB.LAYERS.map((l) => {
      const g = groups[l.id];
      if (!g.length) return '';
      g.sort((a, b) => b.lvl - a.lvl);
      return `<h3>${l.label}</h3>${LAYER_NOTE[l.id] && l.id === 'organs' ? `<p class="evidence">Traditional / mechanistic — limited clinical evidence.</p>` : ''}
        <ul class="effects">${g.map((x) => `<li><span class="pill fx-${x.type}">${AB.EFFECT_TYPES[x.type].label}${'•'.repeat(x.lvl)}</span>
        <button type="button" class="region-link" data-region="${x.r}">${AB.REGIONS[x.r].label}</button><span class="note">${esc(x.note)}</span>${x.c ? citeTag(x.c) : ''}</li>`).join('')}</ul>`;
    }).join('');
  }

  const citeNums = (nums) => `<sup class="cites">${nums.map((n) => `<a href="#src-${n}" data-src="${n}">${n}</a>`).join(',')}</sup>`;
  function citeTag(c) {
    const b = AB.BASIS[c.basis];
    return `<span class="cite"><span class="basis basis-${c.basis}" title="${esc(b.long)}">${b.label}</span>${c.nums.length ? citeNums(c.nums) : ''}</span>`;
  }

  function sourcesBlock(p, src) {
    if (!src.list.length) return '';
    const kind = { study: 'Study', review: 'Review', textbook: 'Textbook', tradition: 'Traditional text', teacher: 'Teacher' };
    return `<section class="sources"><h3>Sources</h3>
      <p class="evidence">Each effect above is tagged with how it is backed: <strong>Studied</strong> (measured for this practice), <strong>Anatomy</strong>, <strong>Some evidence</strong> (yoga or breathing in general), <strong>Hypothesis</strong>, <strong>Traditional</strong> (a lineage teaching with no clinical study found; the traditional source is cited for where such claims come from, not checked claim by claim), or <strong>No study found</strong> (reasoned from the effort or balance involved). The effect notes were written first and matched to sources afterwards.</p>
      <ol class="src-list">${src.list.map((k, i) => { const x = AB.SOURCES[k]; return `<li id="src-${i + 1}"><a href="${x.url}" target="_blank" rel="noopener">${esc(x.short)}</a> <span class="src-kind">${kind[x.kind]}</span>
        <span class="src-title">${esc(x.title)}. <em>${esc(x.where)}</em>.</span><span class="src-shows">${esc(x.shows)}</span></li>`; }).join('')}</ol></section>`;
  }

  /* ================= Explore ================= */
  const details = $('#details');
  const mapX = AB.createBodyMap($('#map-explore'), { onRegionClick: (id) => select({ kind: 'region', id }) });
  const stageX = setupStage('explore', mapX, store.get('explore:layer', 'muscles'));
  let selection = null;

  let trad = store.get('lib:trad', 'all');
  function renderLibrary(filter = $('#search').value || '') {
    const q = filter.trim().toLowerCase();
    const tabs = `<div class="trad-tabs" role="tablist">${TRADITIONS.map(([id, label]) => `<button type="button" data-trad="${id}" aria-pressed="${trad === id}" class="${trad === id ? 'on' : ''}">${label}</button>`).join('')}</div>`;
    const html = AB.SERIES.filter((s) => trad === 'all' || s.tradition === trad).map((s) => {
      const members = s.list && s.id !== 'sun' ? s.list().map((x) => x.p) : AB.POSTURES.filter((p) => p.series === s.id);
      const list = members.filter((p) => !q || (p.sk + ' ' + p.en).toLowerCase().includes(q));
      if (!list.length) return '';
      const seriesBtn = s.id === 'modification' ? '' :
        `<button type="button" class="series-btn" data-series="${s.id}">View whole series<span>›</span></button>`;
      return `<div class="group"><div class="group-head"><h2>${s.name}</h2><span class="sub">${s.en}</span></div>${seriesBtn}
        <ul>${list.map((p) => `<li><button type="button" class="posture-btn" data-posture="${p.id}">${AB.renderPose(p.id, { thumb: true })}
          <span class="sk">${esc(p.sk)}${p.doc === 'low' ? ' <span class="lowmark" title="Sparsely documented — best estimate">≈</span>' : ''}</span><span class="en">${esc(p.en)}</span></button></li>`).join('')}</ul></div>`;
    }).join('');
    $('#library').innerHTML = tabs + (html || '<p class="muted">No postures match.</p>');
    markActive();
  }

  function markActive() {
    document.querySelectorAll('#library [data-posture], #library [data-series]').forEach((b) => {
      const on = selection && ((selection.kind === 'posture' && b.dataset.posture === selection.id) || (selection.kind === 'series' && b.dataset.series === selection.id));
      b.classList.toggle('active', !!on);
    });
  }

  function select(sel) {
    selection = sel;
    store.set('explore:sel', sel);
    mapX.setSelected(sel && sel.kind === 'region' ? sel.id : null);
    if (!sel) { mapX.setHighlights({}); details.innerHTML = introHTML(); }
    else if (sel.kind === 'posture') renderPosture(AB.byId[sel.id]);
    else if (sel.kind === 'series') renderSeries(sel.id);
    else if (sel.kind === 'region') renderRegion(sel.id);
    if (sel) details.insertAdjacentHTML('afterbegin', '<button type="button" class="link-btn clear-sel" title="Back to the overview (Esc)">✕ Clear selection</button>');
    stageX.render();
    markActive();
  }

  function introHTML() {
    return `<div class="intro"><h2>Start here</h2>
      <p>Pick a <strong>posture</strong> or a whole <strong>series</strong> on the left to see what it does to the body. Switch between <em>Muscles</em>, <em>Organs</em> and <em>Nervous system</em> above the figure.</p>
      <p>Or click any <strong>part of the body</strong> to find the postures that work it.</p>
      <p>The library has the <strong>Ashtanga</strong> series and Srivatsa Ramaswami's <strong>Vinyasa Krama</strong> sequences and pranayama. Use the tabs above the list to switch.</p>
      <p>Every effect is tagged with how it is backed (a study, anatomy, general evidence, a hypothesis or tradition) and numbered to its sources.</p>
      <p>Use <strong>Design</strong> to describe how you feel and how long you have, and get a sequence.</p>
      <p class="muted">To come back to this overview, click the title, an empty part of the page or the body diagram, or press Esc.</p>
      <a class="gallery-link" href="gallery.html">See every posture illustrated →</a></div>`;
  }

  function renderPosture(p) {
    mapX.setHighlights(AB.highlightsForPosture(p));
    const series = AB.SERIES.find((s) => s.id === p.series);
    const sides = p.s === 2 ? ' each side' : '';
    const hold = p.rx ? `${esc(p.rx)} · ${esc(p.rxRest)} · about ${mins(p.fixed)} in all`
      : p.series === 'pranayama' ? `About ${mins(p.fixed)}`
      : p.vk ? (p.reps ? `${p.reps}× with the breath${p.b ? `, then ${p.b} slow breaths` : ''}${sides}` : `${p.b} slow breaths${sides}`)
      : p.fixed ? `~${mins(p.fixed)} per round` : `${p.b} breaths${sides}${p.k > 1 ? ` × ${p.k} variations` : ''}`;
    const secs = p.vk ? AB.vkSeconds(p, p.b, p.reps) : AB.postureSeconds(p);
    const src = AB.sourcesFor(p);
    const vkAlso = !p.vk && p.vkSeqs ? `<p class="vk-also">Also in Vinyasa Krama: ${p.vkSeqs.map((id) => `<button type="button" class="region-link" data-series-link="${id}">${esc(AB.VK_SEQUENCES.find((q) => q.id === id).name)}</button>`).join(', ')}</p>` : '';
    const safety = src.safety.length ? `<p class="safety-src">Safety evidence: ${citeNums(src.safety)}</p>` : '';
    details.innerHTML = `<p class="eyebrow">${series.tradition === 'vk' ? 'Vinyasa Krama · ' : ''}${series.name}</p><h2>${esc(p.sk)}</h2><p class="en-big">${esc(p.en)}</p>
      ${AB.renderPose(p.id, { cls: 'pose-hero' })}
      <p class="meta">${hold}${p.rx || p.series === 'pranayama' ? '' : ` · ~${mins(secs)}`}${p.lvl > 1 ? ` · ${p.lvl === 3 ? 'Advanced' : 'Intermediate difficulty'}` : ''}</p>
      <p>${esc(p.summary)}</p>${p.doc === 'low' ? `<div class="lowdoc"><strong>Sparsely documented.</strong> Descriptions of this posture vary between sources, so the shape, illustration and effects here are a best estimate.</div>` : ''}${vkAlso}${gauge(p.n)}${effectList(p.e, src)}
      ${p.caution ? `<div class="caution"><strong>Note</strong> ${esc(p.caution)}</div>` : ''}${safety}
      ${ayiBlock(p)}${sourcesBlock(p, src)}`;
  }

  // Credited links to Ronald Steiner's page(s) for this posture on AYI (photos and full descriptions live there).
  function ayiBlock(p) {
    if (p.src) {
      return `<div class="ayi"><p class="ayi-head">From the <strong>${esc(p.src.name)}</strong> by <strong>${esc(p.src.by)}</strong>. Full description, diagnostics and video are on their page.</p>
        <div class="ayi-links"><a href="${p.src.url}" target="_blank" rel="noopener">Open the session ↗</a></div></div>`;
    }
    if (p.vk || p.series === 'pranayama') {
      const seq = AB.VK_SEQUENCES.find((q) => q.id === p.vk);
      const book = AB.SOURCES.ramaswami2005;
      return `<div class="ayi"><p class="ayi-head">From Srivatsa Ramaswami's <a href="${book.url}" target="_blank" rel="noopener"><em>${esc(book.title)}</em></a>, ${seq ? `chapter ${seq.ch}, ${esc(seq.name)} sequence` : 'chapter XII, the winding-down procedure'}. Full instructions and photos are in the book; the description here is this app's own.</p></div>`;
    }
    const links = AB.AYI.linksFor(p.id);
    if (!links.length) {
      return `<div class="ayi ayi-none">No page for this posture in Ronald Steiner's <a href="${AB.AYI.home}" target="_blank" rel="noopener">AYI practice series</a>.</div>`;
    }
    const list = links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${esc(l.label || p.sk)} ↗</a>`).join('');
    return `<div class="ayi"><p class="ayi-head">Photos &amp; full description by <strong>Ronald Steiner</strong> on <a href="https://ayi.info" target="_blank" rel="noopener">AYI</a></p>
      <div class="ayi-links">${list}</div><p class="ayi-note">Opens his site; member login required.</p></div>`;
  }

  function renderSeries(id) {
    const s = AB.SERIES.find((x) => x.id === id);
    const list = AB.seriesPostures(id);
    const isVK = s.tradition === 'vk';
    const weighted = list.map(({ p, rounds }) => ({ p, weight: (isVK ? AB.vkSeconds(p) : AB.postureSeconds(p)) * rounds }));
    mapX.setHighlights(AB.aggregateHighlights(weighted));
    const totalSec = weighted.reduce((a, x) => a + x.weight, 0);
    const tone = weighted.reduce((a, x) => a + x.p.n * x.weight, 0) / totalSec;
    // Top regions per effect type
    const sums = {};
    for (const { p, weight } of weighted) for (const [r, type, lvl] of p.e) {
      sums[type] = sums[type] || {};
      sums[type][r] = (sums[type][r] || 0) + lvl * weight;
    }
    const top = (type, n = 4) => Object.entries(sums[type] || {}).sort((a, b) => b[1] - a[1]).slice(0, n).map(([r]) => AB.REGIONS[r].label);
    const rows = [['stretch', 'Most stretched'], ['strengthen', 'Most strengthened'], ['caution', 'Joints to protect'], ['compress', 'Organs compressed']]
      .filter(([t]) => sums[t]).map(([t, l]) => `<div class="kv"><span class="pill fx-${t}">${l}</span><span>${top(t).join(', ')}</span></div>`).join('');
    details.innerHTML = `<p class="eyebrow">Series</p><h2>${s.name}</h2><p class="en-big">${s.en}</p>
      <p class="meta">${list.length} ${s.id === 'pranayama' ? 'practices' : 'postures'} · ~${mins(totalSec)}${isVK ? ' at Vinyasa Krama pace' : ' at 5 breaths'}</p><p>${s.desc}</p>
      ${gauge(tone, 'Overall effect')}<div class="kvs">${rows}</div>
      <h3>Postures</h3><ol class="mini-list">${list.map(({ p, rounds }) => `<li><button type="button" class="region-link" data-posture="${p.id}">${esc(p.sk)}${rounds > 1 ? ` ×${rounds}` : ''}</button> <span class="muted">${esc(p.en)}</span></li>`).join('')}</ol>`;
  }

  function renderRegion(id) {
    const r = AB.REGIONS[id];
    const hits = [];
    for (const p of AB.POSTURES) for (const [rid, type, lvl, note] of p.e) if (rid === id) hits.push({ p, type, lvl, note });
    const byType = {};
    hits.forEach((h) => (byType[h.type] = byType[h.type] || []).push(h));
    const mainType = Object.keys(byType).sort((a, b) => byType[b].length - byType[a].length)[0] || 'stretch';
    mapX.setHighlights({ [id]: { type: mainType, lvl: 3, notes: [r.desc] } });
    const order = ['stretch', 'strengthen', 'compress', 'open', 'stimulate', 'calm', 'caution'];
    details.innerHTML = `<p class="eyebrow">${AB.LAYERS.find((l) => l.id === r.layer).label}</p><h2>${r.label}</h2><p>${r.desc}</p>
      ${hits.length ? order.filter((t) => byType[t]).map((t) => `<h3><span class="pill fx-${t}">${t === 'caution' ? 'Puts load on — take care' : AB.EFFECT_TYPES[t].long}</span></h3>
        <ul class="effects">${byType[t].sort((a, b) => b.lvl - a.lvl).map((h) => `<li><span class="lvl">${'•'.repeat(h.lvl)}</span>
        <button type="button" class="region-link" data-posture="${h.p.id}">${esc(h.p.sk)}</button><span class="note">${esc(h.note)}</span></li>`).join('')}</ul>`).join('')
      : '<p class="muted">No postures in this library target this area directly.</p>'}`;
    if (stageX.layer !== r.layer) stageX.layer = r.layer;
  }

  $('#library').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.trad) { trad = b.dataset.trad; store.set('lib:trad', trad); renderLibrary(); return; }
    if (b.dataset.posture) select({ kind: 'posture', id: b.dataset.posture });
    if (b.dataset.series) select({ kind: 'series', id: b.dataset.series });
  });
  details.addEventListener('click', (e) => {
    if (e.target.closest('.clear-sel')) { select(null); return; }
    const c = e.target.closest('[data-src]');
    if (c) { e.preventDefault(); const t = details.querySelector(`#src-${c.dataset.src}`); if (t) { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); t.classList.add('flash'); setTimeout(() => t.classList.remove('flash'), 1200); } return; }
    const b = e.target.closest('.region-link');
    if (!b) return;
    if (b.dataset.seriesLink) { select({ kind: 'series', id: b.dataset.seriesLink }); return; }
    if (b.dataset.region) select({ kind: 'region', id: b.dataset.region });
    if (b.dataset.posture) select({ kind: 'posture', id: b.dataset.posture });
  });
  $('#search').addEventListener('input', (e) => renderLibrary(e.target.value));

  /* ================= Design ================= */
  const mapR = AB.createBodyMap($('#map-rx'), { onRegionClick: null });
  const stageR = setupStage('rx', mapR, store.get('rx:layer', 'muscles'));
  let lastResult = null;

  const QUICK = ['Sore quads', 'Tight hamstrings', 'Tight hips', 'Lower back pain', 'Stiff neck & shoulders', 'Sore wrists',
    'Anxious, want to sleep well', 'Low energy', 'Desk posture', 'Bloated / digestion', 'After a long run', 'On my period', 'Build core strength'];
  $('#rx-chips').innerHTML = QUICK.map((q) => `<button type="button" class="chip">${q}</button>`).join('');
  $('#rx-chips').addEventListener('click', (e) => {
    const b = e.target.closest('.chip');
    if (!b) return;
    const ta = $('#rx-text');
    ta.value = (ta.value.trim() ? ta.value.trim().replace(/[.,]?$/, ', ') : '') + b.textContent.toLowerCase();
    ta.focus();
  });

  const textEl = $('#rx-text');
  const minEl = $('#rx-minutes');
  textEl.value = store.get('rx:text', '');
  minEl.value = store.get('rx:minutes', 60);
  const savedLevel = store.get('rx:level', 'primary');
  document.querySelectorAll('input[name="rx-level"]').forEach((r) => { r.checked = r.value === savedLevel; });
  const pressEl = $('#rx-press');
  pressEl.checked = store.get('rx:press', false);
  const prEl = $('#rx-pranayama');
  const savedApproach = store.get('rx:approach', 'ashtanga');
  document.querySelectorAll('input[name="rx-approach"]').forEach((r) => { r.checked = r.value === savedApproach; });
  prEl.checked = store.get('rx:pranayama:' + savedApproach, savedApproach === 'vk');
  document.querySelectorAll('input[name="rx-approach"]').forEach((r) => r.addEventListener('change', () => {
    prEl.checked = store.get('rx:pranayama:' + r.value, r.value === 'vk');
  }));

  $('#rx-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const req = AB.parseRequest(textEl.value);
    if (req.minutes) minEl.value = req.minutes;
    const minutes = Math.max(10, Math.min(180, parseInt(minEl.value, 10) || 60));
    minEl.value = minutes;
    const level = document.querySelector('input[name="rx-level"]:checked').value;
    const pressPrep = pressEl.checked;
    const approach = document.querySelector('input[name="rx-approach"]:checked').value;
    const pranayama = prEl.checked;
    store.set('rx:text', textEl.value); store.set('rx:minutes', minutes); store.set('rx:level', level); store.set('rx:press', pressPrep);
    store.set('rx:approach', approach); store.set('rx:pranayama:' + approach, pranayama);
    lastResult = AB.buildSequence(req, { minutes, level, pressPrep, pranayama, approach });
    renderResult(lastResult);
  });

  function showWholeSequence() {
    const r = lastResult;
    mapR.setHighlights(AB.aggregateHighlights(r.items.map((it) => ({ p: it.p, weight: it.sec }))));
    $('#rx-map-title').textContent = 'Whole sequence';
    $('#rx-map-reset').hidden = true;
    r.active = null;
    document.querySelectorAll('#rx-list .rx-item').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('#rx-list .row-adjust').forEach((x) => x.remove());
    stageR.render();
  }
  function showPosture(i) {
    const r = lastResult;
    const it = r.items[i];
    mapR.setHighlights(AB.highlightsForPosture(it.p));
    $('#rx-map-title').textContent = `${it.p.sk} — ${it.p.en}`;
    $('#rx-map-reset').hidden = false;
    stageR.render();
  }
  $('#rx-map-reset').addEventListener('click', showWholeSequence);

  function renderResult(r, { scroll = true } = {}) {
    $('#rx-result').hidden = false;
    const { req } = r;
    const chips = [...req.targets.map((t) => AB.describeTarget(t)), ...req.themes];
    const tone = r.items.reduce((a, it) => a + it.p.n * it.sec, 0) / r.totalSec;
    $('#rx-understood').innerHTML = `<div class="rx-head"><div><p class="eyebrow">Your ${r.approach === 'vk' ? 'Vinyasa Krama' : 'Ashtanga'} practice</p>
        <h2>${mins(r.totalSec)} of ${mins(r.budgetSec)}</h2></div>
        <button type="button" class="link-btn" id="rx-copy">Copy as text</button></div>
      <div class="understood">${chips.length ? chips.map((c) => `<span class="tag-chip">${esc(c)}</span>`).join('') : '<span class="muted">No specific goal detected — standard practice.</span>'}</div>
      ${gauge(tone, 'Overall effect')}`;

    let html = '';
    let lastSection = null;
    const slotAt = r.slot ? Math.min(r.slot.index, r.items.length) : -1;
    r.items.forEach((it, i) => {
      if (i === slotAt && it.section !== r.slot.section) html += slotHTML(r);
      if (it.section !== lastSection) {
        const secTotal = r.items.filter((x) => x.section === it.section).reduce((a, x) => a + x.sec, 0);
        html += `<li class="sec-head"><span>${SECTION_LABEL[it.section]}</span><span>${mins(secTotal)}</span></li>`;
        lastSection = it.section;
      }
      const p = it.p;
      const hold = p.id === 'savasana' ? '' : it.hold ? esc(it.hold) : p.rx ? esc(p.rx) : p.fixed ? `${it.rounds} round${it.rounds > 1 ? 's' : ''}` :
        `${it.breaths} breaths${p.s === 2 ? ' each side' : ''}${p.k > 1 ? ` × ${p.k}` : ''}`;
      const badge = { targeted: 'For you', prep: 'Preparation', counter: 'Counterpose', closing: it.counter ? 'Counterpose' : '', fill: 'Fill-in', manual: 'Added by you' }[it.role] || '';
      if (i === slotAt && it.section === r.slot.section) html += slotHTML(r);
      const isRest = it.section === 'rest';
      html += `<li class="rx-row${isRest ? ' fixed' : ''}" data-i="${i}">${isRest ? '' : `<button type="button" class="grip" data-grip="${i}" title="Drag to move (or use the arrow keys)" aria-label="Move ${esc(p.sk)}: press up or down arrow">⠿</button>`}<button type="button" class="rx-item${it.role === 'targeted' ? ' targeted' : ''}${r.active === i ? ' active' : ''}" data-i="${i}">${AB.renderPose(p.id, { thumb: true })}
        <span class="rx-name"><span class="sk">${esc(p.sk)}${p.doc === 'low' ? ' <span class="lowmark" title="Sparsely documented — best estimate">≈</span>' : ''}</span><span class="en">${esc(p.en)}</span></span>
        <span class="rx-meta">${hold}${it.longHold ? ' <em>(long hold)</em>' : ''}<span class="dur">${mins(it.sec)}</span></span>
        ${badge ? `<span class="badge">${badge}</span>` : ''}
        ${p.rxRest ? `<span class="why">${esc(p.rxRest)}</span>` : it.reasons.length ? `<span class="why">${it.reasons.map(esc).join(' · ')}</span>` : ''}</button>${ayiRowLink(p)}<span class="row-tools"><button type="button" class="row-btn add-above" data-add="above" data-i="${i}" title="Add a posture above" aria-label="Add a posture above ${esc(p.sk)}">＋</button>${isRest ? '' : `<button type="button" class="row-btn rx-remove" data-remove="${i}" title="Remove from the sequence" aria-label="Remove ${esc(p.sk)} from the sequence">✕</button>
        <button type="button" class="row-btn add-below" data-add="below" data-i="${i}" title="Add a posture below" aria-label="Add a posture below ${esc(p.sk)}">＋</button>`}</span>${r.active === i ? adjustHTML(r, it, i) : ''}</li>`;
    });
    if (slotAt === r.items.length) html += slotHTML(r);
    $('#rx-list').innerHTML = html;

    const ex = r.excluded;
    $('#rx-notes').innerHTML = (r.notes.length ? `<ul class="notes">${r.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '') +
      (r.removed.length ? `<p class="muted removed-note">Removed by you: ${r.removed.map((id) => esc(AB.byId[id].sk)).join(', ')}. Fill-ins won't suggest these again.</p>` : '') +
      (ex.length ? `<details class="excluded"><summary>Left out (${ex.length})</summary><ul>${ex.map((x) => `<li><strong>${esc(x.p.sk)}</strong> — ${esc(x.why)}</li>`).join('')}</ul></details>` : '');

    $('#rx-copy').addEventListener('click', () => {
      const lines = [`${r.approach === 'vk' ? 'Vinyasa Krama' : 'Ashtanga'} practice — ${mins(r.totalSec)}`, chips.length ? `For: ${chips.join('; ')}` : ''];
      let sec = null;
      for (const it of r.items) {
        if (it.section !== sec) { lines.push('', SECTION_LABEL[it.section].toUpperCase()); sec = it.section; }
        lines.push(`- ${it.p.sk} (${it.p.en})${it.rounds > 1 ? ` x${it.rounds}` : ''}${it.hold ? ` — ${it.hold}` : it.longHold || (it.edited && !it.p.fixed) ? ` — ${it.breaths} breaths` : ''} · ${mins(it.sec)}`);
      }
      navigator.clipboard.writeText(lines.filter((l, i) => l || i).join('\n')).then(() => {
        $('#rx-copy').textContent = 'Copied';
        setTimeout(() => { const b = $('#rx-copy'); if (b) b.textContent = 'Copy as text'; }, 1500);
      }).catch(() => {});
    });
    if (!scroll && r.active != null && r.items[r.active]) showPosture(r.active); else showWholeSequence();
    if (scroll) $('#rx-result').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (r.slot && r.slot.picking) { const q = $('#rx-list .slot-search'); if (q) q.focus(); }
  }

  /* ---- Remove a posture, then fill the gap with a suggestion or a posture you choose ---- */
  function slotHTML(r) {
    const sl = r.slot;
    let pick = '';
    if (sl.picking) {
      const groups = {};
      for (const p of AB.candidatesFor(r, true)) {
        if (p.id === 'savasana') continue;
        const name = (AB.SERIES.find((x) => x.id === p.series) || { name: 'Other' }).name;
        (groups[name] = groups[name] || []).push(p);
      }
      const opts = Object.entries(groups).map(([g, ps]) => `<optgroup label="${esc(g)}">${ps.map((p) =>
        `<option value="${p.id}">${esc(p.sk)} — ${esc(p.en)} (${mins(AB.makeItem(r, p, {}).sec)})</option>`).join('')}</optgroup>`).join('');
      pick = `<div class="slot-pick"><input type="search" class="slot-search" placeholder="Search postures…" aria-label="Search postures to add">
        <p class="slot-empty muted" hidden>No matching postures. It may already be in your sequence, or not allowed at your level.</p>
        <select class="slot-select" size="8" aria-label="Postures to add">${opts}</select>
        <button type="button" class="primary-btn small" data-slot="add">Add to sequence</button></div>`;
    }
    const head = sl.item ? `Removed <strong>${esc(sl.item.p.sk)}</strong>, freeing ${mins(sl.item.sec)}.` : `Add a posture ${sl.where} <strong>${esc(sl.ref)}</strong>.`;
    return `<li class="rx-slot"><p>${head}${sl.msg ? ` <span class="muted">${esc(sl.msg)}</span>` : ''}</p>
      <div class="slot-actions"><button type="button" data-slot="fill">${sl.item ? 'Fill with a suggestion' : 'Suggest one'}</button><button type="button" data-slot="pick">Choose a posture</button>
      ${sl.item ? '<button type="button" data-slot="undo">Undo</button>' : ''}<button type="button" data-slot="close">${sl.item ? 'Leave the gap' : 'Cancel'}</button></div>${pick}</li>`;
  }

  const slotReason = (sl) => (sl.item ? `In place of ${sl.item.p.sk}` : `Added ${sl.where} ${sl.ref}`);

  function updateResult() {
    const r = lastResult;
    r.totalSec = r.items.reduce((a, it) => a + it.sec, 0);
    renderResult(r, { scroll: false });
  }

  function insertAtSlot(it) {
    const r = lastResult;
    r.items.splice(Math.min(r.slot.index, r.items.length), 0, it);
    r.slot = null;
    updateResult();
  }

  $('#rx-list').addEventListener('click', (e) => {
    const r = lastResult;
    if (!r) return;
    const ad = e.target.closest('[data-add]');
    if (ad) {
      const i = +ad.dataset.i;
      const ref = r.items[i];
      const below = ad.dataset.add === 'below';
      r.active = null;
      r.slot = { index: below ? i + 1 : i, section: ref.section, seq: ref.seq, item: null, where: below ? 'below' : 'above', ref: ref.p.sk, picking: true };
      updateResult();
      return;
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      r.active = null;
      const i = +rm.dataset.remove;
      const it = r.items[i];
      r.items.splice(i, 1);
      r.removed.push(it.p.id);
      r.slot = { index: i, section: it.section, seq: it.seq, item: it };
      updateResult();
      return;
    }
    const act = e.target.closest('[data-slot]');
    if (!act || !r.slot) return;
    const sl = r.slot;
    const base = { section: sl.section, seq: sl.seq };
    if (act.dataset.slot === 'fill') {
      const p = AB.suggestFill(r, sl.item ? sl.item.sec : 90);
      if (!p) { sl.msg = 'No suitable posture found; choose one instead.'; updateResult(); return; }
      const why = r.hasGoals ? AB.scorePosture(p, r.req).reasons : [];
      insertAtSlot(AB.makeItem(r, p, { ...base, role: 'fill', reasons: [slotReason(sl), ...why] }));
    } else if (act.dataset.slot === 'pick') {
      sl.picking = !sl.picking; updateResult();
    } else if (act.dataset.slot === 'add') {
      const sel = $('#rx-list .slot-select');
      const id = sel && sel.value;
      if (!id) { sl.msg = 'Pick a posture from the list first.'; updateResult(); return; }
      insertAtSlot(AB.makeItem(r, AB.byId[id], { ...base, role: 'manual', reasons: [slotReason(sl)] }));
    } else if (act.dataset.slot === 'undo') {
      r.removed = r.removed.filter((id) => id !== sl.item.p.id);
      insertAtSlot(sl.item);
    } else if (act.dataset.slot === 'close') {
      r.slot = null; updateResult();
    }
  });
  $('#rx-list').addEventListener('input', (e) => {
    if (!e.target.matches('.slot-search')) return;
    const q = e.target.value.trim().toLowerCase();
    const sel = $('#rx-list .slot-select');
    sel.querySelectorAll('option').forEach((o) => { o.hidden = q && !o.textContent.toLowerCase().includes(q); });
    sel.querySelectorAll('optgroup').forEach((g) => { g.hidden = ![...g.children].some((o) => !o.hidden); });
    const first = sel.querySelector('option:not([hidden])');
    sel.value = first ? first.value : '';
    const hint = $('#rx-list .slot-empty');
    if (hint) hint.hidden = !!first || !q;
  });
  $('#rx-list').addEventListener('dblclick', (e) => {
    if (e.target.closest('.slot-select option')) $('#rx-list [data-slot="add"]').click();
  });

  /* ---- Reorder by dragging (mouse anywhere on a row, touch on the grip) or with the arrow keys on the grip ---- */
  function moveItem(from, to, section) {
    // to: index the item should end up before, in the list as it is now (rest always stays last).
    // section: the section it joins; by default the one of the posture it lands in front of.
    const r = lastResult;
    const restIdx = r.items.findIndex((x) => x.section === 'rest');
    if (restIdx >= 0) to = Math.min(to, restIdx);
    const sameSpot = to === from || to === from + 1;
    if (sameSpot && (!section || section === r.items[from].section)) return false;
    const [it] = r.items.splice(from, 1);
    const at = to > from ? to - 1 : to;
    const next = r.items[at], prev = r.items[at - 1];
    const nb = next && next.section !== 'rest' ? next : prev;
    it.section = section || (nb ? nb.section : it.section);
    r.items.splice(at, 0, it);
    r.slot = null; r.active = null;
    updateResult();
    return at;
  }

  let drag = null;
  let justDragged = false;
  const list = $('#rx-list');
  list.addEventListener('pointerdown', (e) => {
    const li = e.target.closest('li.rx-row');
    if (!li || li.classList.contains('fixed') || e.button !== 0) return;
    if (e.target.closest('.row-tools, .row-adjust, a')) return;
    if (e.pointerType !== 'mouse' && !e.target.closest('.grip')) return; // touch: only the grip, so the page still scrolls
    drag = { li, from: +li.dataset.i, y0: e.clientY, active: false, target: null };
  });
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.active) {
      if (Math.abs(e.clientY - drag.y0) < 6) return;
      drag.active = true;
      drag.li.classList.add('dragging');
      list.classList.add('is-dragging');
    }
    e.preventDefault();
    drag.li.style.transform = `translateY(${e.clientY - drag.y0}px)`;
    const rows = [...list.querySelectorAll('li.rx-row:not(.dragging):not(.fixed)')];
    rows.forEach((x) => x.classList.remove('drop-before', 'drop-after'));
    // Upper half of a row: drop above it. Lower half: drop below it, staying in that row's section,
    // so a posture can go at the end of an earlier section, not only the start of the next one.
    const y = e.clientY;
    let hit = rows.find((x) => { const b = x.getBoundingClientRect(); return y >= b.top && y < b.bottom; });
    let after = false;
    if (hit) after = y >= hit.getBoundingClientRect().top + hit.getBoundingClientRect().height / 2;
    else {
      hit = rows.find((x) => x.getBoundingClientRect().top > y); // over a heading or gap: before the next row
      if (!hit && rows.length) { hit = rows[rows.length - 1]; after = true; }
    }
    if (hit) {
      hit.classList.add(after ? 'drop-after' : 'drop-before');
      const hi = +hit.dataset.i;
      drag.to = after ? hi + 1 : hi;
      drag.section = lastResult.items[hi].section;
    }
    if (e.clientY < 70) window.scrollBy(0, -14);
    else if (e.clientY > window.innerHeight - 70) window.scrollBy(0, 14);
  }, { passive: false });
  const endDrag = () => {
    if (!drag) return;
    const d = drag;
    drag = null;
    if (!d.active) return;
    list.classList.remove('is-dragging');
    justDragged = true;
    setTimeout(() => { justDragged = false; }, 50);
    if (d.to != null && moveItem(d.from, d.to, d.section) !== false) return;
    updateResult(); // nothing moved: redraw to clear the drag styles
  };
  document.addEventListener('pointerup', endDrag);
  document.addEventListener('pointercancel', endDrag);
  list.addEventListener('keydown', (e) => {
    const g = e.target.closest('.grip');
    if (!g || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
    e.preventDefault();
    const i = +g.dataset.grip;
    const at = moveItem(i, e.key === 'ArrowUp' ? i - 1 : i + 2);
    if (at !== false) { const ng = list.querySelector(`.grip[data-grip="${at}"]`); if (ng) ng.focus(); }
  });

  function ayiRowLink(p) {
    if (p.src) return `<a class="ayi-row" href="${p.src.url}" target="_blank" rel="noopener" title="${esc(p.src.by)}: ${esc(p.src.name)}">Handstand Factory ↗</a>`;
    const first = AB.AYI.linksFor(p.id)[0];
    return first ? `<a class="ayi-row" href="${first.url}" target="_blank" rel="noopener" title="Ronald Steiner's page for ${esc(p.sk)} on AYI">AYI ↗</a>` : '';
  }

  $('#rx-list').addEventListener('click', (e) => {
    const b = e.target.closest('.rx-item');
    if (!b || !lastResult || justDragged) return;
    const r = lastResult;
    const i = +b.dataset.i;
    r.active = r.active === i ? null : i;
    renderResult(r, { scroll: false });
  });

  /* ---- Adjust rounds, breaths or minutes for the selected posture ---- */
  function adjustKind(r, it) {
    const p = it.p;
    if (p.series === 'sun') return [['rounds', 'Rounds', it.rounds]];
    if (p.id === 'savasana' || p.fixed) return [['minutes', 'Minutes', Math.round(it.sec / 60)]];
    const vkPaced = r.approach === 'vk' || it.secOverride != null;
    return [['breaths', p.s === 2 ? 'Breaths each side' : 'Breaths', it.breaths], ...(vkPaced ? [['reps', 'Rounds with the breath first', it.reps]] : [])];
  }
  function adjustHTML(r, it, i) {
    return `<div class="row-adjust">${adjustKind(r, it).map(([k, label, v]) => `<span class="adj"><span class="adj-label">${label}</span>
      <button type="button" data-adj="${k}" data-d="-1" data-i="${i}" aria-label="Fewer ${label.toLowerCase()}">−</button><span class="adj-val">${v}</span>
      <button type="button" data-adj="${k}" data-d="1" data-i="${i}" aria-label="More ${label.toLowerCase()}">+</button></span>`).join('')}</div>`;
  }
  $('#rx-list').addEventListener('click', (e) => {
    const b = e.target.closest('[data-adj]');
    if (!b || !lastResult) return;
    const r = lastResult;
    const it = r.items[+b.dataset.i];
    const d = +b.dataset.d;
    const k = b.dataset.adj;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    if (k === 'rounds') it.rounds = clamp(it.rounds + d, 1, 12);
    else if (k === 'breaths') { it.breaths = clamp(it.breaths + d, 1, 40); it.longHold = false; }
    else if (k === 'reps') it.reps = clamp(it.reps + d, 0, 12);
    else if (k === 'minutes') {
      const m = clamp(Math.round(it.sec / 60) + d, 1, 30);
      it.sec = m * 60;
      if (it.restSec != null) it.restSec = it.sec;
      if (it.secOverride != null) it.secOverride = it.sec;
    }
    AB.retime(r, it);
    it.edited = true;
    updateResult();
  });

  /* ================= Tabs ================= */
  function showView(v) {
    document.querySelectorAll('.tabs [data-view]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.view === v)));
    $('#view-explore').hidden = v !== 'explore';
    $('#view-prescribe').hidden = v !== 'prescribe';
    store.set('view', v);
    const hash = v === 'prescribe' ? '#design' : '#' + v;
    if (location.hash !== hash) history.replaceState(null, '', hash);
  }
  document.querySelector('.tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-view]');
    if (b) showView(b.dataset.view);
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#design' || location.hash === '#prescribe') showView('prescribe');
    else if (location.hash === '#explore') showView('explore');
  });

  /* ================= Back to the default view ================= */
  // Explore: clear the selected posture, series or body part. Design: show the whole sequence again.
  function resetView() {
    if (!$('#view-explore').hidden) { if (selection) select(null); }
    else if (lastResult && !$('#rx-map-reset').hidden) showWholeSequence();
  }
  $('.home-link').addEventListener('click', (e) => {
    e.preventDefault();
    showView('explore');
    select(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  // A click on empty space resets: anywhere outside controls, including the body diagram's background and
  // outline, but not inside the posture list or details panels, where a stray click while reading shouldn't.
  const INTERACTIVE = 'button, a, input, textarea, select, label, summary, details, .region, .rx-item, .bm-tip, .tabs';
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || !e.target.closest || e.target.closest(INTERACTIVE)) return;
    if (e.target.closest('.panel') && !e.target.closest('.stage')) return;
    if (window.getSelection && String(window.getSelection()).length) return; // finishing a text selection
    resetView();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || (e.target.closest && e.target.closest('input, textarea, select'))) return;
    resetView();
  });

  // Init
  renderLibrary();
  const sel = store.get('explore:sel', null);
  select(sel && (sel.kind !== 'posture' || AB.byId[sel.id]) && (sel.kind !== 'region' || AB.REGIONS[sel.id]) ? sel : null);
  stageR.render();
  showView(location.hash === '#design' || location.hash === '#prescribe' ? 'prescribe' : location.hash === '#explore' ? 'explore' : store.get('view', 'explore'));
})();

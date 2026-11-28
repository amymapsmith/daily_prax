/* Renders the simple front/back body diagram (js/shapes.js) and applies highlights.
   highlights: { regionId: { type, lvl (1-3), notes: [string] } } */
window.AB = window.AB || {};

(function () {
  function shapeSVG(s, attrs = '') {
    switch (s.t) {
      case 'ellipse': {
        const tr = s.rot ? ` transform="rotate(${s.rot} ${s.cx} ${s.cy})"` : '';
        return `<ellipse cx="${s.cx}" cy="${s.cy}" rx="${s.rx}" ry="${s.ry}"${tr} ${attrs}/>`;
      }
      case 'circle':
        return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" ${attrs}/>`;
      case 'rect':
        return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="${s.r}" ${attrs}/>`;
      case 'path':
        return `<path d="${s.d}"${s.tr ? ` transform="${s.tr}"` : ''} ${attrs}/>`;
      case 'line':
        return `<path d="${s.d}" stroke-width="${s.w}" stroke-linecap="round" ${attrs}/>`;
      case 'limb':
        return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke-width="${s.w}" stroke-linecap="round" ${attrs}/>`;
    }
    return '';
  }

  function figure(view) {
    const o = AB.OUTLINE[view];
    const base = `<path class="sil" d="${o.d}" transform="${o.transform}"/>`;
    let regions = '';
    for (const [id, shapes] of Object.entries(AB.SHAPES)) {
      if (!shapes[view]) continue;
      const r = AB.REGIONS[id];
      const inner = shapes[view].map((s) => shapeSVG(s, s.t === 'line' ? 'class="line"' : '')).join('');
      regions += `<g class="region layer-${r.layer}" data-region="${id}" tabindex="0" role="button" aria-label="${r.label}">${inner}</g>`;
    }
    return `<figure class="fig"><svg viewBox="0 0 200 380" aria-label="${view} view of body">
      <g class="silhouette">${base}</g>${regions}</svg><figcaption>${view === 'front' ? 'Front' : 'Back'}</figcaption></figure>`;
  }

  AB.createBodyMap = function (container, { onRegionClick } = {}) {
    container.classList.add('bodymap');
    container.innerHTML = `<div class="figs" data-layer="muscles">${figure('front')}${figure('back')}</div>
      <div class="bm-tip" hidden></div>`;
    const figs = container.querySelector('.figs');
    const tip = container.querySelector('.bm-tip');
    let current = {};
    let selected = null;

    const regionEl = (t) => t.closest && t.closest('.region');

    figs.addEventListener('mousemove', (ev) => {
      const g = regionEl(ev.target);
      if (!g) { tip.hidden = true; return; }
      const id = g.dataset.region;
      const r = AB.REGIONS[id];
      const h = current[id];
      tip.innerHTML = `<strong>${r.label}</strong>` +
        (h ? `<span class="tip-type fx-${h.type}">${AB.EFFECT_TYPES[h.type].long}</span>` +
          h.notes.slice(0, 3).map((n) => `<span class="tip-note">${n}</span>`).join('')
          : '<span class="tip-note muted">Not a focus here — click to see postures that work it</span>');
      const box = container.getBoundingClientRect();
      tip.hidden = false;
      const x = Math.min(ev.clientX - box.left + 14, box.width - tip.offsetWidth - 4);
      tip.style.left = Math.max(4, x) + 'px';
      tip.style.top = (ev.clientY - box.top + 14) + 'px';
    });
    figs.addEventListener('mouseleave', () => { tip.hidden = true; });
    const activate = (ev) => {
      const g = regionEl(ev.target);
      if (g && onRegionClick) onRegionClick(g.dataset.region);
    };
    figs.addEventListener('click', activate);
    figs.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); activate(ev); }
    });

    function paint() {
      figs.querySelectorAll('.region').forEach((g) => {
        const h = current[g.dataset.region];
        if (h) { g.dataset.type = h.type; g.dataset.lvl = h.lvl; }
        else { delete g.dataset.type; delete g.dataset.lvl; }
        g.classList.toggle('selected', g.dataset.region === selected);
      });
    }

    return {
      setHighlights(h) { current = h || {}; paint(); },
      setSelected(id) { selected = id; paint(); },
      setLayer(layer) { figs.dataset.layer = layer; },
      countByLayer() {
        const c = { muscles: 0, organs: 0, nervous: 0 };
        for (const id of Object.keys(current)) c[AB.REGIONS[id].layer]++;
        return c;
      },
    };
  };

  /* ---- Highlight builders ---- */

  // Single posture: strongest effect per region wins the colour; all notes kept.
  AB.highlightsForPosture = function (p) {
    const out = {};
    for (const [region, type, lvl, note] of p.e) {
      const cur = out[region];
      if (!cur) out[region] = { type, lvl, notes: [note] };
      else {
        cur.notes.push(note);
        // caution always shows so a joint at risk is never hidden by a milder effect
        if (type === 'caution' || (cur.type !== 'caution' && lvl > cur.lvl)) { cur.type = type; cur.lvl = Math.max(lvl, cur.lvl); }
      }
    }
    return out;
  };

  // Many postures (a series or a recommended sequence): sum intensity x weight per type.
  AB.aggregateHighlights = function (items) {
    const sums = {};
    for (const { p, weight = 1 } of items) {
      for (const [region, type, lvl] of p.e) {
        sums[region] = sums[region] || {};
        sums[region][type] = (sums[region][type] || 0) + lvl * weight;
      }
    }
    let max = 0;
    for (const r of Object.values(sums)) for (const [t, v] of Object.entries(r)) if (t !== 'caution') max = Math.max(max, v);
    const out = {};
    for (const [region, types] of Object.entries(sums)) {
      const ranked = Object.entries(types).sort((a, b) => b[1] - a[1]);
      let [type, val] = ranked[0];
      if (type === 'caution' && ranked[1]) [type, val] = ranked[1];
      const lvl = max ? Math.max(1, Math.ceil((val / max) * 3)) : 1;
      const notes = ranked.map(([t, v]) =>
        `${AB.EFFECT_TYPES[t].label}: ${v >= max * 0.66 ? 'strong' : v >= max * 0.33 ? 'moderate' : 'light'} emphasis`);
      out[region] = { type, lvl, notes };
    }
    return out;
  };
})();

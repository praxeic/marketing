// Review views (website audit, website implementation plan, practice sessions), registered with EmpathyMap.views.
// Data: data/wb-audit.js, data/wb-implement.js, data/pr-*.js. Implementation ticks: px-web in this site's localStorage.
(function (root) {
  'use strict';

  // Shared markup for the review views: state tags, sections, rings, chips and the not-built state.
  class ReviewView {
    // Audit state: [tag tone, label].
    static T = { doing: ['ok', 'Doing'], partly: ['warn', 'Partly'], 'not-yet': ['bad', 'Not yet'], no: ['plain', 'Not checked'] };
    static st(v) { return /^(doing|partly|not-yet)$/.test(v) ? v : 'no'; }

    constructor(c) { const H = c.html; Object.assign(this, { c, H, L: c.layout, d: H.obj(c.data) ? c.data : null, id: c.pageId, e: H.esc }); }
    a(v) { return this.H.arr(v).filter(this.H.obj); }
    day(v) { return this.e(this.H.date(v)); }
    tag(s) { const t = ReviewView.T[s]; return `<span class="px-tag ${t[0]}">${t[1]}</span>`; }
    ey(t) { return `<span class="px-eyebrow">${t}</span>`; }
    sec(id, h, sub, body, side) { return `<section class="px-sec" aria-labelledby="rv-${id}">${this.H.hd(h, sub, side, `rv-${id}`)}${body}</section>`; }
    chip(id, l) { const p = this.L.meta(id); return p ? `<a class="px-chip" href="${p.file}">${this.H.icon('arrow')}${l || this.e(p.title)}</a> ` : ''; }
    ring(n, of, l) { return `<span class="px-ring" style="--rp:${of ? (n / of) * 100 : 0}"><span><b class="px-n">${n}/${of}</b><small>${l}</small></span></span>`; }
    sum(n, of, l, ey, b, a) { return `${this.ring(n, of, l)}<div><div class="px-eyebrow">${ey}</div><b>${this.e(b)}</b>${a || ''}</div>`; }
    hd(h, q, lead, sum) { return `${this.L.crumb(this.id)}<header class="ip-hd sg-hd sa-hd"><div><h1 class="px-h1">${h}</h1><p class="px-q">${q}</p><p class="sa-lead">${lead}</p></div><div class="px-panel ip-sum"${sum ? '' : ' data-rv'}>${sum || ''}</div></header>`; }
    end(h, p, side) { return `<div class="ir-end sa-end"><div><h2>${h}</h2><p>${p}</p></div>${side}</div>`; }
    empty(cmd, what) { return `${this.L.head(this.id)}<div class="px-panel px-empty"><p>Not built yet. Run <code>${cmd}</code> ${what}.</p></div>`; }
    // One check or step row: lead cell, title and line, tag cell, right-hand chip.
    row(id, k, t, p, c, ch) { return `<li><div class="ip-st sg-st" id="${this.e(id)}">${k}<div><b>${t}</b><p>${p}</p></div><div class="c">${c}</div><span class="t">${ch}</span></div></li>`; }
    // The audit's checks in page order, each numbered with its state.
    checks(d) { return this.a(d && d.checks).filter((x) => x.t).map((x, i) => Object.assign({}, x, { k: i + 1, st: ReviewView.st(x.state) })); }
    n(a) { return a.filter((s) => s === 'doing').length; }
  }

  // Website audit: the same shape as the Social audit page, scored against the checks it lists.
  class WebsiteAuditView extends ReviewView {
    render() {
      const d = this.d, E = this.e, I = this.H.icon, T = ReviewView.T;
      if (!d) return this.empty('/website-audit', 'with screenshots or answers about your site');
      const b = this.H.obj(d.basis) ? d.basis : {}, F = this.a(d.fixes).slice(0, 3), S = this.checks(d), N = S.length, n = this.n(S.map((s) => s.st));
      const H = this.a(d.history).filter((x) => this.H.obj(x.checks)), h = H[H.length - 1], f = F[0];
      let vs = '';
      if (h) {
        const w = (s) => ReviewView.st(h.checks[s.id]), p = this.n(S.map(w)), m = S.filter((s) => w(s) !== 'no' && s.st !== 'no' && w(s) !== s.st);
        vs = this.sec('vs', 'Since your last audit', `${p === n ? 'Same as' : n > p ? 'Better than' : 'Fewer than'} last time.`, `<div class="px-panel sa-vs"><div>${this.ey('Checks doing')}<b class="sg-num">${p} of ${N} → ${n} of ${N}</b><small>${H.map((x) => `${this.day(x.on)}: ${this.n(S.map((c) => x.checks[c.id]))}`).concat(`${this.day(b.on)}: ${n}`).join(' · ')}</small></div><ul class="ir-list">${m.map((s) => { const up = s.st === 'doing' || w(s) === 'not-yet'; return `<li><span class="${up ? 'ok' : 'bad'}">${I(up ? 'check' : 'warn')}</span><span><b>${s.k}. ${E(s.t)}</b>${T[w(s)][1]} → ${T[s.st][1]}</span></li>`; }).join('') || '<li>Nothing moved.</li>'}</ul></div>`);
      }
      const fix = (x, i) => { const k = this.H.arr(x.checks).map((id) => S.find((s) => s.id === id)).filter(Boolean); return `<article class="ir-f sa-f" id="f${i + 1}"><div class="ir-f-hd"><span class="ir-n${i ? '' : ' lime'}">${i + 1}</span><div><h2>${E(x.title)}</h2></div></div><div class="px-panel ir-ev"><figure class="ir-qt">${this.ey('What we saw')}<blockquote class="st">${E((k[0] || {}).saw)}</blockquote></figure><div class="ir-cell">${this.ey('Why it hurts')}<p>${E(x.why)}</p></div><div class="ir-cell">${this.ey('Do this')}<p>${E(x.do)}</p>${[...new Set(k.map((s) => s.a))].map((p) => this.chip(p)).join('')}</div></div></article>`; };
      const row = (s) => this.row(`c-${s.id}`, `<span class="sa-k">${s.k}</span>`, E(s.t), `${E(s.saw)}${s.src ? ` <span class="sa-src">${E(s.src)}</span>` : ''}`, `${this.tag(s.st)}${s.fix > 0 && s.fix <= F.length ? `<a class="px-chip" href="#f${+s.fix}">Fix ${+s.fix}</a>` : ''}`, s.st === 'doing' ? '' : this.chip(s.a, 'How'));
      return `${this.hd('Your website audit', `Based on ${E(b.sources || 'what you gave us')}${b.on ? `, ${this.day(b.on)}` : ''}`, `You’re doing ${n} of ${N}.${d.gap ? ` The biggest gap: <b>${E(d.gap)}</b>.` : ''}`, this.sum(n, N, 'checks doing', f ? 'Fix this first' : 'Up next', f ? f.title : 'Keep it up.', f ? `<a href="#f1">See the fix ${I('down')}</a>` : ''))}
${d.blind ? `<div class="px-note sa-blind">${I('eye')}<span><b>What we couldn’t see:</b> ${E(d.blind)}</span></div>` : ''}${vs}
${this.sec('score', `You against the ${N} checks`, '', `<ol class="px-panel ip-steps sa-s">${S.map(row).join('')}</ol>`)}
${f ? this.sec('fix', 'Fix these first', 'Biggest effect first.', F.map(fix).join('')) : ''}
${this.end(`Run the audit again${b.next ? ` on ${this.day(b.next)}` : ''}`, '<a href="website-implementation.html">Open your implementation plan</a>', '<span class="px-kbd"><span id="rv-cmd">/website-audit</span><button type="button" data-copy="#rv-cmd">Copy</button></span>')}${this.L.done(this.id)}`;
    }
  }

  // Website implementation plan: one tickable step per audit check that isn't doing yet; ticks live in px-web.
  class WebsiteImplementView extends ReviewView {
    constructor(c) {
      super(c);
      const au = c.store.getPage('wb-audit'), S = this.checks(au);
      this.S = this.H.obj(au) ? this.a(this.d && this.d.steps).map((s) => Object.assign({ s }, S.find((x) => x.id === s.id))).filter((x) => x.t) : [];
      this.on = au && au.basis && au.basis.on;
    }
    render() {
      const E = this.e, m = this.L.meta(this.id);
      if (!this.S.length) return this.empty('/website-audit', 'first');
      return `${this.hd(E(m.title), E(m.question), `From your audit${this.on ? ` on ${this.day(this.on)}` : ''}: <b>${this.S.length} things to fix</b>, in order. <a href="website-audit.html">See the audit</a>`)}
${this.sec('steps', 'Your steps', 'Tick one off when it’s live. The next audit confirms it.', `<ol class="px-panel ip-steps sa-s">${this.S.map((x, i) => this.row(`s-${x.id}`, `<button class="px-ck" type="button" role="checkbox" aria-checked="false" aria-label="${E(x.s.t)}"><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></button>`, `${i + 1}. ${E(x.s.t)}`, E(x.s.do), this.tag(x.st), this.chip(x.a, 'How'))).join('')}</ol>`, '<span class="px-tag plain px-n" data-rv-c></span>')}`;
    }
    mount(app) {
      if (!this.S.length) return;
      const s = this.c.kit.EmpathySite.storage(), q = (x) => app.querySelector(x), rd = () => { try { const v = JSON.parse(s && s.getItem('px-web') || '{}'); return this.H.obj(v) ? v : {}; } catch (e) { return {}; } };
      const paint = () => {
        const o = rd(), on = this.S.map((x) => Boolean(o[x.id])), n = on.filter(Boolean).length, x = on.indexOf(false), nx = this.S[x];
        app.querySelectorAll('.ip-st').forEach((el, i) => { el.className = `ip-st sg-st${on[i] ? ' done' : ''}${i === x ? ' next' : ''}`; el.firstChild.setAttribute('aria-checked', on[i]); });
        q('[data-rv-c]').textContent = `${n} of ${on.length} done`;
        q('[data-rv]').innerHTML = this.sum(n, on.length, 'steps done', nx ? 'Next' : 'All done', nx ? nx.s.t : 'Run the audit again to confirm.', nx ? `<a href="#s-${this.e(nx.id)}">Go to the step ${this.H.icon('arrow')}</a>` : '');
      };
      app.addEventListener('click', (e) => { const b = e.target.closest('.ip-st .px-ck'), o = rd(); if (!b) return; const k = b.parentNode.id.slice(2); o[k] = !o[k]; try { s.setItem('px-web', JSON.stringify(o)); } catch (x) { /* private mode */ } paint(); });
      paint();
    }
  }

  // Practice history: every saved session, newest first, each linking to its own files under ../practice/.
  class PracticeView extends ReviewView {
    render() {
      const E = this.e, cu = this.id === 'pr-customer', k = (s) => `${s.on}${s.folder || s.file}`, all = this.a(this.d && this.d.sessions).sort((x, y) => k(y).localeCompare(k(x)));
      if (!all.length) return this.empty(`/${this.L.meta(this.id).file.slice(0, -5)}`, 'to save your first session');
      return `${this.L.head(this.id)}${this.sec('all', 'Every session', `${all.length} so far, newest first. Older ones always stay.`, `${cu ? `<div class="px-note sa-blind">${this.H.icon('eye')}<span>Role-play, not research.</span></div>` : ''}${all.map((s, i) => `<details class="px-panel rv-s"${i ? '' : ' open'}><summary>${this.ey([this.day(s.on), s.turns > 0 && `${+s.turns} turns`, E(s.style)].filter(Boolean).join(' · '))}<b>${E(cu ? `Practice conversation with ${s.persona || 'a customer'}` : s.outcome)}</b></summary><div class="rv-b">${cu ? this.cust(s) : this.call(s)}</div></details>`).join('')}`)}`;
    }
    link(p, l) { return /^[\w-]+(\/index\.html|\.md)$/.test(p) ? `<a class="px-btn sm" href="../practice/${p}">${l}</a>` : ''; }
    cols(...c) { return `<div class="ir-cols">${c.map((x) => `<div class="px-panel"><div class="px-eyebrow sa-eb">${x[0]}</div><ul class="sa-ask">${this.H.arr(x[1]).map((t) => `<li><span>${this.e(t)}</span></li>`).join('')}</ul></div>`).join('')}</div>`; }
    call(s) {
      const E = this.e, th = (t) => `<th class="px-eyebrow" scope="col">${t}</th>`, t = (v) => (v === 'n/a' ? this.tag('no').replace('Not checked', 'n/a') : `<span class="px-tag ${v > 6 ? 'ok' : v > 3 ? 'warn' : 'bad'}">${+v}/10</span>`);
      return `${s.cause ? `<p>${E(s.cause)}</p>` : ''}<table class="sg-tb"><thead><tr>${th('Item')}${th('Score')}${th('Evidence')}</tr></thead><tbody>${this.H.arr(s.scores).filter(Array.isArray).map((r) => `<tr><th scope="row">${E(r[0])}</th><td data-l="Score">${t(r[1])}</td><td data-l="Evidence">${E(r[2])}</td></tr>`).join('')}${s.talk ? `<tr><th scope="row">Talk ratio</th><td colspan="2">${E(s.talk)}</td></tr>` : ''}</tbody></table>${this.cols(['Keep doing', s.keep], ['Practise next', s.next])}${this.link(`${s.folder}/index.html`, 'Open the full report')}`;
    }
    cust(s) { return `${this.cols(['What you practiced', s.tested], ['What you learned', s.learned])}${this.link(s.file, 'Open the session notes')}`; }
  }

  const views = root.EmpathyMap && root.EmpathyMap.views;
  if (views) [['wb-audit', WebsiteAuditView], ['wb-implement', WebsiteImplementView], ['pr-cold', PracticeView], ['pr-sales', PracticeView], ['pr-customer', PracticeView]].forEach(([id, V]) => views.register(id, V));
})(typeof window !== 'undefined' ? window : globalThis);

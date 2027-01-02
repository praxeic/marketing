/* Plan area views (home, focus report, implementation plan, daily marketing), registered with EmpathyMap.views.
   Plan ticks: context.plan (px-plan, site.js). Daily ticks: px-day here. Every plan data file is optional. */
(function (root) {
  'use strict';

  /** Text, date and markup helpers shared by the Plan views. */
  class T {
    static esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`); }
    static marks(v) { return T.esc(v).replace(/\*([^*]+)\*/g, '<span>$1</span>').replace(/~~([^~]+)~~/g, '<s>$1</s>'); }
    static a(v) { return Array.isArray(v) ? v : []; }
    static iso(d) { return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); }
    static day(iso) { return new Date(iso + 'T12:00:00'); }
    static f(iso, o) { return /^\d{4}-\d\d-\d\d$/.test(iso || '') && !isNaN(T.day(iso)) ? T.day(iso).toLocaleDateString('en-US', o || { month: 'short', day: 'numeric' }) : ''; }
    static long(iso) { return T.f(iso, { weekday: 'long', month: 'short', day: 'numeric' }); }
    static wd(iso) { return T.f(iso, { weekday: 'long' }); }
    static W = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
    static num(n, cap) { const w = T.W[n] || String(n); return cap ? w[0].toUpperCase() + w.slice(1) : w; }
    static pc(n, of) { return of ? Math.round((n / of) * 100) : 0; }
    static meter(p) { return `<span class="px-meter"><i style="--p:${p}%"></i></span>`; }
    static ic(n) { return `<svg class="px-ic ${n}" viewBox="0 0 24 24" aria-hidden="true">${T.P[n]}</svg>`; }
    static ck(label, on, dis) { return `<button class="px-ck" type="button" role="checkbox" aria-checked="${!!on}" aria-label="${T.esc(label)}"${dis ? ' disabled' : ''}><svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7"/></svg></button>`; }
    static P = { arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', link: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', bad: '<path d="M6 6l12 12M18 6 6 18"/>', info: '<path d="M12 8v5M12 16.5v.5"/><circle cx="12" cy="12" r="9"/>', print: '<path d="M7 9V3h10v6M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', chart: '<path d="M4 19V5M4 19h16M8 15l3.5-4 3 2.5L20 7"/>' };
  }

  /** Daily ticks in localStorage: px-day = { date: { itemId: bool, 'itemId#n': count } }. */
  class DayLog {
    constructor(storage, doc) { this.s = storage; this.doc = doc; this.days = this.read(); }
    read() { try { const v = JSON.parse(this.s.getItem('px-day') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
    get(date) { const d = this.days[date]; return d && typeof d === 'object' && !Array.isArray(d) ? d : {}; }
    n(date, i) { return +this.get(date)[i.id + '#n'] || 0; }
    done(date, i) { const d = this.get(date); return (i.id in d ? !!d[i.id] : !!i.posted) || (i.min > 0 && this.n(date, i) >= i.min); }
    doneN(day) { return day.items.filter((i) => this.done(day.date, i)).length; }
    put(date, k, v) { (this.days[date] = this.get(date))[k] = v; try { this.s.setItem('px-day', JSON.stringify(this.days)); } catch (e) { /* private mode */ } this.doc.dispatchEvent(new CustomEvent('px-day')); }
    tick(date, i, on) { this.put(date, i.id, on); if (!on && i.min > 0 && this.n(date, i) >= i.min) this.put(date, i.id + '#n', i.min - 1); }
    count(date, i, v) { this.put(date, i.id + '#n', Math.max(0, Math.min(i.max, v | 0))); }
  }

  /** Builds each day's checklist from sm-calendar (posts, agenda), the sm-strategy Rhythm and the plan's daily counters. */
  class DailyPlan {
    static KIND = { 'sm-group-posts': 'Group post', 'sm-profile-posts': 'Profile post' };
    constructor(cal, strategy, counters, today) {
      this.days = T.a(cal && cal.calendar).filter((d) => d && /^\d{4}-\d\d-\d\d$/.test(d.date) && !isNaN(T.day(d.date))).sort((a, b) => (a.date < b.date ? -1 : 1));
      this.counters = T.a(counters).filter((c) => c && c.id && +c.max > 0).map((c) => ({ id: String(c.id), t: String(c.t || ''), min: +c.min || 0, max: +c.max, why: String(c.why || ''), talk: /conversation|message|\bdm/i.test(c.id + ' ' + c.t) }));
      const rh = T.a(strategy && strategy.blocks).find((b) => b && /rhythm/i.test(b.heading || ''));
      this.rhythm = T.a(rh && rh.items).map((i) => String((i && i.text) || ''));
      this.talkStart = (this.days.find((d) => T.a(d.agenda).some((l) => this.talk(l))) || {}).date || '';
      this.today = today;
      const t = T.day(today);
      this.active = this.days.reduce((b, d) => (!b || Math.abs(T.day(d.date) - t) < Math.abs(T.day(b.date) - t) ? d : b), null);
      this.mode = !this.active ? '' : this.active.date === today ? 'today' : this.active.date > today ? 'ahead' : 'past';
    }
    talk(l) { return /\bD02\b|new conversations?/i.test(l); }
    week() {
      if (!this.active) return [];
      const a = T.day(this.active.date), mon = a - ((a.getDay() + 6) % 7) * 864e5;
      return this.days.filter((d) => T.day(d.date) >= mon - 36e5 && T.day(d.date) < mon + 7 * 864e5 - 36e5).map((d) => this.build(d));
    }
    build(e) {
      const posts = T.a(e.posts).filter((p) => p && p.ref).map((p) => { const [page, code = ''] = String(p.ref).split(/\s+/); return { page, code, p }; });
      const items = [], seen = new Set();
      T.a(e.agenda).forEach((l, n) => {
        l = String(l || '');
        if (this.counters.some((c) => (c.talk ? this.talk(l) : /friend[- ]requests?/i.test(l)))) return;
        const code = (l.match(/\b[A-Z]\d{2}\b/) || [''])[0], post = posts.find((x) => x.code && x.code === code);
        if (post) seen.add(code);
        items.push(post ? this.post(post, l) : this.task(l, code, n));
      });
      posts.filter((x) => !seen.has(x.code)).forEach((x) => items.push(this.post(x, `Post ${x.code}${x.p.where ? ' in ' + x.p.where : ''}`)));
      this.counters.forEach((c) => { if (!c.talk || e.date >= this.talkStart) items.push(Object.assign({ k: 'Every day', a: 'sm-scripts' }, c)); });
      const later = this.counters.some((c) => c.talk) && this.talkStart > e.date ? `New conversations start ${T.wd(this.talkStart)}, once your friend requests are accepted.` : '';
      return { date: e.date, day: T.wd(e.date), items, later };
    }
    post(x, t) { return { id: x.code.toLowerCase() || x.page, k: DailyPlan.KIND[x.page] || 'Post', w: x.p.time || '', t, a: x.page, ref: x.code, post: 1, posted: x.p.status === 'posted' }; }
    task(t, code, n) {
      const [k, a] = /tracker|tell your ai/i.test(t) ? ['Log', 'sm-tracker'] : /^(comment|answer)\b/i.test(t) ? ['Comment', 'sm-places'] : /^write\b/i.test(t) ? ['Write', 'sm-group-posts'] : /^reply\b/i.test(t) ? ['Reply', 'sm-group-posts'] : /\bD0[3-9]\b|\bcall\b/.test(t) ? ['Book', 'sm-scripts'] : ['Follow up', 'sm-profile-posts'];
      return { id: 'a' + n, k, t, a, ref: code };
    }
    rows() {
      const f = (re) => this.rhythm.find((r) => re.test(r)) || '', prof = f(/profile/i).match(/(\d+ to \d+|\d+) posts? a day/i), rows = [];
      if (f(/each group/i)) rows.push(['Group post', '1 a day']);
      if (prof) rows.push(['Profile posts', prof[1]]);
      if (f(/^reply/i)) rows.push(['Reply to comments', 'within the hour']);
      return rows.concat(this.counters.map((c) => [c.t, c.min ? `${c.min} to ${c.max}` : `up to ${c.max}`]));
    }
  }

  /** Base view over the site.js context: data lookups, links, research counts and the shared fallbacks. */
  class PlanView {
    constructor(ctx) {
      this.full = !!this.constructor.full; this.wide = !!this.constructor.wide;
      this.c = ctx; this.store = ctx.store; this.plan = ctx.plan; this.doc = ctx.doc; this.win = ctx.doc.defaultView || root;
      this.today = ctx.kit.Day ? ctx.kit.Day.at(this.get('implementation-plan')) : T.iso(new Date());
      // This site's own localStorage keys (site.js SiteStorage); null when storage is blocked.
      const ls = ctx.kit.EmpathySite && ctx.kit.EmpathySite.storage();
      this.log = new DayLog(ls || { getItem: () => null, setItem: () => {} }, this.doc);
      const ip = this.get('implementation-plan');
      this.daily = new DailyPlan(this.get('sm-calendar'), this.get('sm-strategy'), ip && ip.daily && ip.daily.counters, this.today);
      this.report = this.get('implementation-report'); this.practice = this.get('practice-customer');
    }
    get(id) { const d = this.store.getPage(id); return d && typeof d === 'object' ? d : null; }
    meta(id) { return this.store.pageMeta(id); }
    href(id) { return id === 'overview' ? 'index.html#practice' : (this.meta(id) || { file: 'index.html' }).file; }
    biz(k) { return String((this.store.businessData || {})[k] || (k === 'name' ? (this.store.overviewData || {}).business || 'your business' : '')); }
    stats() {
      if (this.st) return this.st;
      const q = this.store.allQuotes(), v = T.a(this.c.kit.PAGES).filter((p) => /^bj-\d\d$/.test(p.id)).map((p) => { const o = ((this.get(p.id) || {}).confirmation || {}).owner || {}; return { p, v: o.verdict || '', text: o.text || '' }; }).filter((x) => x.v);
      return (this.st = { all: q.length, buyer: q.filter((x) => x.voice === 'buyer' || x.voice === 'prospect').length, comp: q.filter((x) => x.voice === 'competitor').length, rivals: new Set(T.a((this.get('ca-01') || {}).quotes).filter((x) => x && x.voice === 'competitor').map((x) => x.author)).size, v, match: v.filter((x) => x.v === 'match').length });
    }
    title() { return `${this.name} · Plan · ${this.biz('name')}`; }
    sec(h, p, body, cls) { return `<section class="px-sec${cls ? ' ' + cls : ''}"><div class="px-sec-hd"><div><h2 class="px-h2">${h}</h2><p>${p}</p></div></div>${body}</section>`; }
    crumb(r) { return `<div class="px-crumb"><a href="index.html">Home</a><span class="sep">/</span><span>Plan</span>${r ? `<span class="pos">${T.esc(r)}</span>` : ''}</div>`; }
    empty(h, p) { return `${this.crumb('')}<div class="px-panel pn-empty"><span class="px-eyebrow">Not built yet</span><h1 class="px-h1">${h}</h1><p>Run <code>/marketing</code> in Claude or Codex, in the folder that holds this site, to build ${p}</p></div>`; }
    q(s) { return this.el.querySelector(s); }
    set(s, h) { const n = this.q(s); if (n) n.innerHTML = h; }
    ring(s, p) { const n = this.q(s); if (n) n.style.setProperty('--rp', p); }
    say(m) { const t = this.doc.querySelector('.px-toast'); if (!t) return; t.textContent = m; t.classList.add('on'); clearTimeout(this.tt); this.tt = setTimeout(() => t.classList.remove('on'), 1800); }
    today1() { return this.daily.active && this.daily.build(this.daily.active); }
    dayLabel() {
      const d = this.daily, a = d.active, first = d.days[0] === a ? ' · first posting day' : '';
      return !a ? '' : d.mode === 'today' ? T.long(a.date) + first : d.mode === 'ahead' ? `Starts ${T.long(a.date)}${first}` : `Last calendar day, ${T.long(a.date)}`;
    }
    mount(el) { this.el = el; this.doc.title = this.title(); this.bind(); this.win.setTimeout(() => { this.doc.title = this.title(); }); }
    bind() {}
  }

  /** Home: one insight, plan progress, Start here, scorecard, Praxeic section, library. */
  class HomeView extends PlanView {
    static full = true;
    static wide = true;
    static LIB = { research: 'Who your customers are, what stops them, and what your competitors say.', general: 'Mission, story, elevator pitch and call to action, ready to copy.', social: 'Where to post, the posts, DM scripts, calendar and tracker.', website: 'Your whole website, planned page by page.', ads: 'Story ads that move people from cold to ready to buy.', funnel: 'How every piece connects, from first post to booked call.' };
    title() { return `Your marketing plan · ${this.biz('name')}`; }
    render() {
      const s = this.stats(), th = (this.report && this.report.thesis) || {}, [h1, ...rest] = String((this.store.overviewData.areas || {}).bj || '').split(/;\s*/);
      const ti = th.insight || th.t, h = ti || (h1 ? h1.replace(/\.?$/, '.') : `Your marketing plan for ${this.biz('name')}.`), sub = ti ? th.sub || th.d || '' : rest.join('; ').replace(/^./, (x) => x.toUpperCase());
      const lead = s.all ? `That’s the one thing to know from ${s.buyer} customer quotes${s.rivals ? ` and ${s.rivals} competitors` : ''}. ` : '', t = this.daily.talkStart;
      return `<section class="hp-hero"><div><div class="px-eyebrow">Your marketing plan · ${T.esc(this.biz('name'))}</div><h1 class="hp-h1">${T.marks(h)}</h1><p class="hp-sub">${T.esc(lead + String(sub).replace(/[*~]/g, ''))}${lead ? ' Everything in this plan is built on it.' : ''}</p></div>${this.progress()}</section>
<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Start here</h2><p>${t >= this.today ? `Three things before ${T.wd(t)}, when your first real conversations start.` : 'Three things to do first.'}</p></div></div><div class="hp-start">${this.practiceCard()}<div class="hp-two">${this.reportCard()}${this.planCard()}</div></div></section>
${new Scorecard(this).html()}${new PraxeicSection(this.c.kit.SITE_LINKS).html()}
<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Everything in your plan</h2><p>The research and the ready-to-use copy behind each step. It’s also in the menu at the top.</p></div></div><nav class="px-panel hp-lib" aria-label="Library">${this.library()}</nav></section>${this.footer()}`;
    }
    progress() {
      const p = this.plan, d = this.today1();
      const body = p.has() ? `<div class="hp-big"><span class="px-n" data-h="n"></span><small data-h="of"></small></div><div class="px-meter"><i data-h="bar"></i></div><ul class="hp-ph" data-h="ph"></ul>
${d ? `<a class="hp-today" href="${this.href('daily')}"><span class="px-ring" data-h="dr"><span><b class="px-n" data-h="dn"></b></span></span><div><strong>Today’s marketing</strong><small>${T.esc(this.dayLabel())}</small></div>${T.ic('arrow')}</a>` : ''}<a class="px-btn pri" href="${this.href('implementation-plan')}">Open your plan ${T.ic('arrow')}</a>`
        : '<p>Your step-by-step plan isn’t built yet. Run <code>/marketing</code> to build it from this research.</p>';
      return `<aside class="px-panel hp-prog" aria-label="Your progress"><div class="px-eyebrow">Your plan so far</div>${body}</aside>`;
    }
    practiceCard() {
      const pc = this.practice || {}, w = pc.persona || {}, q = T.a(w.quote), n = this.stats().all;
      const right = !w.name ? '<div class="px-eyebrow">Who you’ll talk to</div><p>Run <code>/marketing</code> to pick the customer you’ll practise on and three lines from your own copy to try.</p>'
        : `<div class="px-eyebrow">Who you’ll talk to</div><div class="hp-who"><span class="hp-av" aria-hidden="true">${T.esc(String(w.name)[0])}</span><div><b>${T.esc(w.name)}${w.role ? ', ' + T.esc(w.role) : ''}</b><p>${T.esc(w.situation)}</p>${q[0] ? `<blockquote>“${T.esc(String(q[0]).replace(/^[“"]|[”"]$/g, ''))}”<cite>${T.esc([q[2], q[1]].filter(Boolean).join(' · '))}</cite></blockquote>` : ''}</div></div>
<div class="hp-try"><div class="px-eyebrow">Try saying</div><ul>${T.a(pc.lines).slice(0, 3).map((l, i) => `<li><button type="button" data-copy="#hp-say${i}"><q id="hp-say${i}">${T.esc(l[0])}</q><small>${T.esc(l[1])}</small>${T.ic('copy')}</button></li>`).join('')}</ul></div>`;
      return `<article class="px-panel hp-pr" id="practice"><div class="hp-pr-l"><span class="hp-num">1</span><h3>Practice on a customer before you talk to a real one</h3><p>Run one command and you’re talking to a customer built from ${n ? `the ${n} quotes in ` : ''}your research: their worries, their words, what they’ve been burned by. Ask anything. Try your new pitch and hear how it lands. No score, no wrong answers.</p>
<div class="px-kbd"><span id="hp-cmd">/practice-customer</span><button type="button" data-copy="#hp-cmd">Copy</button></div><small>Paste it into Claude or Codex in the same folder as this plan. About 20 minutes. Type <b>done</b> to finish; the conversation is saved for you.</small></div><div class="hp-pr-r">${right}</div></article>`;
    }
    reportCard() {
      const pr = T.a(this.report && this.report.priorities), min = Math.max(1, Math.round(JSON.stringify(this.report || '').split(/\s+/).length / 200));
      return `<article class="px-panel hp-st"><span class="hp-num">2</span><h3>Read your focus report</h3><p>${pr.length ? `All the research, boiled down to the ${T.num(pr.length)} things ${T.esc(this.biz('name'))} has to get right, in order, each backed by what customers actually said.` : 'The few things that matter most, in order. Run <code>/marketing</code> to build it.'}</p>
${pr.length ? `<ol>${pr.slice(0, 3).map((p, i) => `<li><i>0${i + 1}</i>${T.esc(p.t)}<span>${T.esc(p.s)}</span></li>`).join('')}</ol><a class="px-btn pri sm" href="${this.href('implementation-report')}">Read the report · ${min} min</a>` : ''}</article>`;
    }
    planCard() {
      const p = this.plan, ph = this.phases();
      return `<article class="px-panel hp-st"><span class="hp-num">3</span><h3>Work your implementation plan</h3><p>${p.has() ? `${p.steps.length} steps in ${T.num(ph.length)} ${ph.length > 1 ? 'phases' : 'phase'}, each linked to the post, script or page you need. Tick them off as you go.` : 'Phased steps you tick off, each linked to the page it uses. Run <code>/marketing</code> to build it.'}</p>${p.has() ? `<ol data-h="ph2"></ol><a class="px-btn sm" href="${this.href('implementation-plan')}">Open the plan</a>` : ''}</article>`;
    }
    phases() { return [...new Set(this.plan.steps.map((s) => s.ph))]; }
    library() {
      return T.a(this.c.kit.AREAS).filter((a) => a.id !== 'plan').map((a) => {
        const real = a.soon ? [] : T.a(a.pages).map((id) => this.meta(id)).filter((m) => m && !m.placeholder && m.id !== 'overview'), soon = !!a.soon || !real.length;
        const link = soon ? '<a class="soon" aria-disabled="true" title="Coming later">' : `<a href="${T.esc(real[0].file)}">`;
        return `${link}<b>${T.esc(a.title)}<small class="px-n">${soon ? 'Later' : real.length + (real.length > 1 ? ' pages' : ' page')}</small></b><p>${T.esc(HomeView.LIB[a.id] || 'The special research you asked for.')}</p></a>`;
      }).join('');
    }
    footer() {
      const o = this.store.overviewData || {}, n = this.stats().all, facts = [this.biz('name'), this.biz('ownerName'), [this.biz('offerName'), this.biz('offerPrice')].filter(Boolean).join(', ')].filter(Boolean).map(T.esc).join(' · ');
      return `<footer class="hp-foot"><div><b>How this was made</b>Researched${o.created ? ' on ' + T.f(o.created, { month: 'short', day: 'numeric', year: 'numeric' }) : ''} from public pages only.${n ? ` Every one of the ${n} quotes links to the page it came from.` : ''}</div><div><b>Check your details</b>${facts}. Check them before you publish anything. <a href="${this.href('business')}">Check business details</a></div></footer>`;
    }
    bind() {
      new Scorecard(this).bind(this.el);
      const paint = () => {
        const p = this.plan, d = this.today1();
        if (!p.has()) return;
        this.set('[data-h=n]', p.count()); this.set('[data-h=of]', `of ${p.steps.length} steps done`);
        this.q('[data-h=bar]').style.setProperty('--p', p.pct() + '%');
        this.set('[data-h=ph]', this.phases().map((ph) => `<li><span>${T.esc(ph.t)}</span>${T.meter(T.pc(p.count(ph.steps), ph.steps.length))}<span class="px-n">${p.count(ph.steps)}/${ph.steps.length}</span></li>`).join(''));
        this.set('[data-h=ph2]', this.phases().map((ph, i) => `<li><i>0${i + 1}</i>${T.esc(ph.t)} · ${T.esc(String(ph.goal || '').toLowerCase())}<span class="px-n">${p.count(ph.steps)} of ${ph.steps.length}</span></li>`).join(''));
        if (d) { const n = this.log.doneN(d); this.set('[data-h=dn]', `${n}/${d.items.length}`); this.ring('[data-h=dr]', T.pc(n, d.items.length)); }
      };
      paint(); this.doc.addEventListener('px-plan', paint);
    }
  }

  /** "How well you know your customers": one cell per research question, from its owner verdict. */
  class Scorecard {
    static L = { match: ['ok', 'Matches'], partial: ['warn', 'Partly matches'], miss: ['bad', 'You missed this'], 'not-said': ['plain', 'You did not say'] };
    constructor(view) { this.cells = view.stats().v; }
    html() {
      const c = this.cells, n = (v) => c.filter((x) => x.v === v).length;
      return !c.length ? '' : `<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">How well you know your customers</h2><p>Your interview answers compared with what customers actually say, across ${c.length} research questions.</p></div></div>
<div class="px-panel hp-score"><div class="hp-leg">${[['match', 'match'], ['partial', 'partly match'], ['miss', 'you missed']].map(([v, t]) => `<span><i data-v="${v}"></i><b>${n(v)}</b> ${t}</span>`).join('')}</div><div class="hp-cells" style="--n:${c.length}" role="group" aria-label="Research questions">${c.map((x, i) => `<button class="hp-cell" type="button" data-v="${T.esc(x.v)}" data-i="${i}" title="${T.esc(x.p.title)}" aria-label="${T.esc(x.p.title)}"></button>`).join('')}</div>
<div class="hp-pick" aria-live="polite"><b></b><span></span><p></p><a class="px-btn sm" href="#">Open page</a></div></div></section>`;
    }
    bind(el) {
      const box = el.querySelector('.hp-cells'), pk = el.querySelector('.hp-pick');
      if (!box) return;
      const show = (i) => {
        const x = this.cells[i], L = Scorecard.L[x.v] || Scorecard.L.miss;
        box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i)));
        pk.children[0].textContent = x.p.title; pk.children[1].innerHTML = `<span class="px-tag ${L[0]}">${L[1]}</span>`;
        pk.children[2].textContent = x.text.replace(/\s*\([^)]*\bQ\d+[^)]*\)/g, ''); pk.children[3].href = x.p.file;
      };
      box.addEventListener('click', (e) => { const b = e.target.closest('.hp-cell'); if (b) show(+b.dataset.i); });
      show(Math.max(0, this.cells.findIndex((x) => x.v === 'miss')));
    }
  }

  /** Who built this plan: informational only. Links come from SITE_LINKS in site.js (offer, youtube); no URL lives here. */
  class PraxeicSection {
    constructor(links) { this.links = links || {}; }
    url(v) { const u = String((v && v.href) || v || ''); return /^https:\/\//.test(u) ? u : ''; }
    html() {
      const go = this.url(this.links.offer), yt = this.url(this.links.youtube);
      const card = yt ? `<div class="px-panel hp-card"><b><svg viewBox="0 0 28 20" aria-hidden="true"><rect width="28" height="20" rx="6" fill="var(--ink)"/><path d="M11.5 6.2v7.6l6.4-3.8z" fill="var(--lime)"/></svg>Learn the method on YouTube</b><p>Short videos from Praxeic on the marketing method behind this plan.</p><a class="px-btn sm" href="${T.esc(yt)}" target="_blank" rel="noopener">Watch</a></div>` : '';
      return `<section class="px-sec hp-px"><div><div class="px-eyebrow">Who built this plan</div><h2>Praxeic: marketing that works for small businesses, and the AI employees that help run it.</h2><p>This plan comes from Read Your Customers’ Minds, the Praxeic marketing research plugin. It reads what your customers already say in public and turns it into words, posts and steps you can use this week.</p>
<dl><div><dt>Marketing that starts with the customer</dt><dd>Your copy is traced to real customer quotes, and anything without one is marked for you to confirm.</dd></div><div><dt>AI employees for the daily work</dt><dd>Praxeic sets up AI employees that take repeat work off a small team’s plate.</dd></div></dl></div>
<div class="hp-side"><div class="px-panel hp-card"><div class="px-eyebrow">AI employees</div><b>Your first AI employee setup</b><p>Praxeic sets up a first AI employee for a repeat job like follow-ups or replies.</p>${go ? `<a class="px-btn sm" href="${T.esc(go)}">About AI employees ${T.ic('arrow')}</a>` : ''}</div>${card}</div></section>`;
    }
  }

  /** The focus report: thesis cover, ranked priorities with buyer evidence, right / stop / proof, Save as PDF. */
  class ReportView extends PlanView {
    static TAG = { ok: 'ok', match: 'ok', partial: 'warn', bad: 'bad', miss: 'bad' };
    static RANK = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
    get name() { return 'Your focus report'; }
    render() {
      const r = this.report, pr = T.a(r && r.priorities).filter((p) => p && p.t);
      if (!pr.length) return this.empty('Your focus report', 'it: the few things that matter most, in order, each backed by what your customers said.');
      const t = r.thesis || {}, s = this.stats(), own = this.biz('ownerName'), plan = this.href('implementation-plan');
      const meta = [[s.buyer, 'customer quotes'], [s.comp, 'competitor quotes'], [s.rivals, 'competitors'], [s.v.length && `${s.match} of ${s.v.length}`, 'where you matched them']].filter((m) => m[0]);
      const li = (rows, ic) => T.a(rows).map((x) => (Array.isArray(x) ? x : [x && x.t, x && x.d])).map((x) => `<li>${T.ic(ic)}<div><b>${T.esc(x[0])}</b>${T.esc(x[1])}</div></li>`).join('');
      const col = (rows, ic, h, p) => (T.a(rows).length ? `<div><div class="px-sec-hd"><div><h2 class="px-h2">${h}</h2><p>${p}</p></div></div><ul class="px-panel ir-list">${li(rows, ic)}</ul></div>` : '');
      return `${this.crumb(r.built ? 'Prepared ' + T.f(r.built, { month: 'short', day: 'numeric', year: 'numeric' }) : '')}
<header class="ir-cover"><div class="px-eyebrow">Focus report · ${T.esc(this.biz('name'))}${own ? ' · for ' + T.esc(own) : ''}</div><h1 class="ir-h1">${T.marks(t.t || pr[0].t)}</h1>${t.lede || t.d ? `<p class="ir-lede">${T.esc(t.lede || t.d)}</p>` : ''}
<div class="ir-meta">${meta.map((m) => `<div><b>${m[0]}</b>${m[1]}</div>`).join('')}</div><div class="ir-act px-noprint"><a class="px-btn pri" href="${plan}">Go to your plan ${T.ic('arrow')}</a><button class="px-btn" type="button" data-print>${T.ic('print')}Save as PDF</button></div></header>
<section class="px-sec"><div class="px-sec-hd"><div><h2 class="px-h2">Your ${T.num(pr.length)} priorities</h2><p>Ranked by how much each one changes what you say first, and how strong the evidence is.</p></div></div>
<ol class="px-panel ir-toc">${pr.map((p, i) => `<li><a class="ir-a" href="#ir-${i + 1}"><span class="n">0${i + 1}</span><span><b>${T.esc(p.t)}</b><small>${T.esc(p.s)}</small></span><span class="ir-str" aria-label="Evidence ${+p.str || 0} of 5"><i>${[1, 2, 3, 4, 5].map((k) => `<span class="${k <= p.str ? 'on' : ''}"></span>`).join('')}</i>Evidence</span>${T.ic('arrow')}</a></li>`).join('')}</ol></section>
${pr.map((p, i) => this.item(p, i)).join('')}
<section class="px-sec">${`<div class="ir-cols">${col(r.right, 'ok', 'Where you were right', 'Keep these. They match what customers say.')}${col(r.stop, 'bad', 'What to stop saying', 'Lines that point at the wrong problem.')}</div>`}${r.proof ? `<div class="px-note">${T.ic('info')}<span><b>Still needs proof:</b> ${T.esc(r.proof)}</span></div>` : ''}</section>
<div class="ir-end"><div><h2>Now put it to work.</h2><p>Every priority above is already a step in your plan, with the post, script or page it needs.</p></div><a class="px-btn pri" href="${plan}">Open your implementation plan ${T.ic('arrow')}</a></div>
<p class="ir-sign">Prepared by Read Your Customers’ Minds, from Praxeic. Researched from public pages only; every quote links to the page it came from.</p>`;
    }
    item(p, i) {
      const q = T.a(p.q), y = T.a(p.you), c = T.a(p.comp), cell = (h, tag, body) => `<div class="ir-cell"><span class="px-eyebrow">${h} ${tag}</span><p>${body}</p></div>`;
      return `<section class="ir-f" id="ir-${i + 1}"><div class="ir-f-hd"><span class="ir-n${i ? '' : ' lime'}">0${i + 1}</span><div><h2>${T.esc(p.t)}</h2>${p.why ? `<p class="ir-why"><b>Why it’s ${ReportView.RANK[i] || 'next'}:</b> ${T.esc(p.why)}</p>` : ''}</div></div>
<div class="px-panel ir-ev"><figure class="ir-qt"><span class="px-eyebrow">What customers say</span><blockquote>${T.esc(String(q[0] || '').replace(/^[“"]|[”"],?$/g, ''))}</blockquote><figcaption><b>${T.esc(q[1])}</b><code>${T.esc(q[2])}</code></figcaption></figure>
${cell('You vs. them', y[1] ? `<span class="px-tag ${ReportView.TAG[y[0]] || 'plain'}">${T.esc(y[1])}</span>` : '', T.marks(y[2]))}${cell('Competitors', c[0] ? `<span class="px-tag plain">${T.esc(c[0])}</span>` : '', T.esc(c[1]))}${cell('How your offer answers it', '', T.esc(p.usp))}</div>
<div class="ir-do"><b>Do this</b>${T.a(p.do).map((d) => `<a class="px-chip" href="${this.href(d[1])}">${T.esc(d[0])}</a>`).join('')}${p.page ? `<a class="px-chip" href="${this.href(p.page)}">See the research</a>` : ''}</div></section>`;
    }
  }

  /** The implementation plan: progress ring, phase rail, All / To do / Done filter and ticked steps. */
  class ImplementationPlanView extends HomeView {
    static full = false;
    static wide = false;
    get name() { return 'Implementation plan'; }
    title() { return PlanView.prototype.title.call(this); }
    render() {
      const p = this.plan, ph = this.phases();
      if (!p.has()) return this.empty('Your implementation plan', 'it: phased steps you tick off, each linked to the page it uses.');
      this.filter = 'all';
      return `${this.crumb('Today is ' + T.long(this.today))}<header class="ip-hd"><div><h1 class="px-h1">Your implementation plan</h1><p class="px-q">${T.num(p.steps.length, 1)} steps in ${T.num(ph.length)} ${ph.length > 1 ? 'phases' : 'phase'}, in the order your focus report puts them. Each step links to the post, script or page it needs. Tick it off when it’s done.</p></div>
<div class="px-panel ip-sum"><span class="px-ring" data-p="ring"><span><b class="px-n" data-p="pct"></b><small>done</small></span></span><div><div class="px-eyebrow" data-p="count"></div><b data-p="next"></b><a data-p="go" href="#">Do it now ${T.ic('arrow')}</a></div></div></header>
<nav class="px-panel ip-rail" aria-label="Phases" data-p="rail"></nav><div class="ip-bar"><div class="px-seg" role="group" aria-label="Show steps">${['All', 'To do', 'Done'].map((l, i) => `<button type="button" data-v="${['all', 'todo', 'done'][i]}" aria-pressed="${!i}">${l}<span class="px-n" data-c="${i}"></span></button>`).join('')}</div><a class="px-btn sm" href="${this.href('implementation-report')}">Why this order: your focus report</a></div>
${ph.map((x, i) => `<section class="ip-ph" id="ip-${i + 1}"><div class="ip-ph-hd"><h2>${T.esc(x.t)}${x.goal ? ' · ' + T.esc(x.goal) : ''}</h2><span>${T.esc(x.d)}</span><span class="px-tag" data-tag="${i}"></span></div><div data-daily="${i}"></div>
<ol class="px-panel ip-steps">${x.steps.map((s) => `<li data-id="${T.esc(s.id)}"><div class="ip-st">${T.ck(s.t)}<div><b>${T.esc(s.t)}</b><p>${T.esc(s.why)}</p></div><a class="px-chip" href="${this.href(s.a)}">${T.ic('link')}${T.esc(s.x)}</a><span class="t px-n"></span></div></li>`).join('')}<li class="ip-empty" hidden>Nothing here yet.</li></ol></section>`).join('')}
<p class="ip-foot">Your ticks are saved in this browser. Tell your AI what you’ve done (“I posted G01 and sent 12 friend requests”) and it updates the plan for good, on every device.</p>`;
    }
    paint() {
      const p = this.plan, ns = p.next(), n = p.count(), ph = this.phases(), cur = ns ? ns.ph : ph[ph.length - 1], ci = ph.indexOf(cur), d = this.today1();
      this.ring('[data-p=ring]', p.pct()); this.set('[data-p=pct]', p.pct() + '%'); this.set('[data-p=count]', `${n} of ${p.steps.length} done`);
      this.q('[data-p=next]').textContent = ns ? ns.t : 'Every step is done';
      const go = this.q('[data-p=go]'); go.hidden = !ns; if (ns) go.href = this.href(ns.a);
      [p.steps.length, p.steps.length - n, n].forEach((v, i) => this.set(`[data-c="${i}"]`, v));
      this.set('[data-p=rail]', ph.map((x, i) => `<a href="#ip-${i + 1}" class="${i === ci ? 'cur' : ''}"><span class="px-eyebrow">${T.esc(x.t)}${i === ci ? '<em>Now</em>' : ''}</span><b>${T.esc(x.goal)}</b><small>${T.esc(x.d)}</small>${T.meter(T.pc(p.count(x.steps), x.steps.length))}<span class="c">${p.count(x.steps)} of ${x.steps.length} steps</span></a>`).join(''));
      ph.forEach((x, i) => {
        const k = p.count(x.steps), all = k === x.steps.length, late = i < ci && !all, tg = this.q(`[data-tag="${i}"]`);
        tg.className = 'px-tag ' + (all ? 'ok' : late ? 'warn' : 'plain'); tg.textContent = all ? 'Complete' : late ? `${x.steps.length - k} left from earlier` : `${k} of ${x.steps.length}`;
        const dn = d && this.log.doneN(d);
        this.set(`[data-daily="${i}"]`, i === ci && d ? `<a class="ip-daily" href="${this.href('daily')}"><span class="px-ring" style="--rp:${T.pc(dn, d.items.length)}"><span><b class="px-n">${dn}/${d.items.length}</b></span></span><div><strong>Runs alongside your plan: your daily marketing.</strong> Posts, replies, friend requests and conversations, every day.</div><span class="px-chip">Today’s list ${T.ic('arrow')}</span></a>` : '');
      });
      p.steps.forEach((s) => {
        const li = this.q(`li[data-id="${CSS.escape(s.id)}"]`), row = li.firstChild, on = p.isDone(s);
        row.classList.toggle('done', on); row.classList.toggle('next', s === ns); row.firstChild.setAttribute('aria-checked', on);
        row.lastChild.textContent = on ? ('Done ' + T.f(p.doneOn(s))).trim() : +s.m ? s.m + ' min' : '';
        li.hidden = this.filter === 'todo' ? on : this.filter === 'done' ? !on : false;
      });
      this.el.querySelectorAll('.ip-steps').forEach((ol) => (ol.lastChild.hidden = [...ol.children].some((li) => li.dataset.id && !li.hidden)));
    }
    bind() {
      const p = this.plan;
      if (!p.has()) return;
      this.el.addEventListener('click', (e) => {
        const b = e.target.closest('.ip-st .px-ck'), v = e.target.closest('.px-seg [data-v]');
        if (v) { this.filter = v.dataset.v; this.paint(); }
        if (!b) return;
        const s = p.steps.find((x) => x.id === b.closest('li').dataset.id), on = !p.isDone(s);
        p.set(s.id, on, this.doc);
        if (on) this.say(p.count() === p.steps.length ? 'Every step is done. That’s the whole plan.' : `Done · ${p.count()} of ${p.steps.length} steps`);
      });
      this.paint(); this.doc.addEventListener('px-plan', () => this.paint());
    }
  }

  /** Today's marketing: the active day's checklist and counters, the week strip, streak and totals. */
  class DailyView extends PlanView {
    static CHIP = { 'sm-scripts': 'Scripts', 'sm-tracker': 'Tracker', 'sm-places': 'Where to post', 'sm-group-posts': 'Group posts', 'sm-profile-posts': 'Profile posts' };
    get name() { return 'Daily marketing'; }
    render() {
      const d = this.daily;
      if (!d.active) return this.empty('Your daily marketing', 'it from your posting calendar and social strategy.');
      this.wk = d.week(); this.sel = d.active.date;
      const rows = d.rows(), tools = [['sm-calendar', 'cal', 'Posting calendar', 'What goes out, and where'], ['sm-tracker', 'chart', 'Prospecting tracker', 'Log posts, DMs and calls']].filter((t) => this.meta(t[0]));
      const tot = [['p', 'posts out'], ...d.counters.map((k) => [k.id, k.t.toLowerCase()]), ['d', `of ${this.wk.length} days complete`]];
      const note = d.mode === 'today' ? 'Spread it through the day.' : d.mode === 'ahead' ? 'Your calendar hasn’t started yet, so this is your first day’s list.' : 'Your calendar has ended. Run /marketing to plan the next weeks.';
      return `${this.crumb('Week of ' + T.f(this.wk[0].date))}<header class="dy-hd"><div><h1 class="px-h1">Today’s marketing</h1><p class="px-q">${T.esc(this.dayLabel())}. ${note}</p></div>
<div class="px-panel dy-now"><span class="px-ring" data-d="ring"><span><b class="px-n" data-d="rn"></b></span></span><div><strong data-d="st"></strong><small>Finish every task to fill a day.</small><div class="dy-dots" data-d="dots"></div></div></div></header><div class="dy-week" data-d="week" role="group" aria-label="Pick a day"></div>
<div class="dy-body"><section><div class="dy-list-hd"><h2 data-d="lh"></h2><span data-d="lc"></span></div><p class="dy-pv" data-d="pv" hidden></p><ol class="px-panel dy-list" data-d="list"></ol><div class="dy-later" data-d="later" hidden>${T.ic('clock')}<span></span></div></section>
<aside class="dy-side"><div class="px-panel dy-box"><h3>This week so far</h3><div class="dy-tot">${tot.map((t) => `<div><b data-t="${T.esc(t[0])}">0</b><small>${T.esc(t[1])}</small></div>`).join('')}</div></div>${rows.length ? `<div class="px-panel dy-box"><h3>Every day, from your strategy</h3><ul class="dy-rh">${rows.map((r) => `<li><span>${T.esc(r[0])}</span><span>${T.esc(r[1])}</span></li>`).join('')}</ul></div>` : ''}
<div class="dy-tools">${tools.map((t) => `<a class="dy-tool" href="${this.href(t[0])}"><span>${T.ic(t[1])}</span><div><b>${t[2]}</b><small>${t[3]}</small></div>${T.ic('arrow')}</a>`).join('')}</div></aside></div>`;
    }
    day(date) { return this.wk.find((w) => w.date === date); }
    cap(i, v) { return `${v} of ${i.min ? i.min + '–' : ''}${i.max}${i.why ? ' · ' + i.why : ''}`; }
    list() {
      const d = this.day(this.sel), act = this.sel === this.daily.active.date, L = this.log, dis = act ? '' : ' disabled';
      this.q('[data-d=lh]').textContent = (act ? 'Today' : d.day) + '’s list';
      const pv = this.q('[data-d=pv]'); pv.hidden = act; pv.textContent = this.sel > this.daily.active.date ? `A preview of ${d.day}. You can tick these off on the day.` : `${d.day}, looking back.`;
      this.set('[data-d=list]', d.items.map((i, k) => {
        const v = L.n(d.date, i), on = L.done(d.date, i);
        const cnt = i.max ? `<div class="dy-cnt"><span class="dy-step"><button type="button" data-n="-1" aria-label="One fewer"${dis}>−</button><input class="px-n" type="number" min="0" max="${i.max}" value="${v}" aria-label="${T.esc(i.t)} today"${dis}><button type="button" data-n="1" aria-label="One more"${dis}>+</button></span>${T.meter(T.pc(v, i.max))}<small>${T.esc(this.cap(i, v))}</small></div>` : '';
        return `<li><div class="dy-it${on ? ' done' : ''}" style="--i:${k}" data-id="${T.esc(i.id)}">${T.ck(i.t, on, !act)}<div><span class="px-eyebrow">${T.esc(i.k)}${i.w ? ' · ' + T.esc(i.w) : ''}</span><b>${T.esc(i.t)}</b>${cnt}</div><a class="px-chip" href="${this.href(i.a)}">${T.ic('link')}${T.esc(i.ref || DailyView.CHIP[i.a] || 'Open')}</a></div></li>`;
      }).join(''));
      const lt = this.q('[data-d=later]'); lt.hidden = !d.later; lt.lastChild.textContent = d.later;
      this.head();
    }
    head() {
      const L = this.log, d = this.day(this.sel), t = this.day(this.daily.active.date), n = L.doneN(t), all = t.items.length, pc = (w) => T.pc(L.doneN(w), w.items.length);
      const days = this.daily.days.map((x) => this.daily.build(x)), k = this.daily.days.indexOf(this.daily.active);
      let run = 0; for (let j = k; j >= 0 && days[j].items.length && L.doneN(days[j]) === days[j].items.length; j--) run++;
      this.set('[data-d=lc]', `${L.doneN(d)} of ${d.items.length} done`); this.set('[data-d=rn]', `${n}/${all}`); this.ring('[data-d=ring]', pc(t));
      this.q('[data-d=st]').textContent = n === all ? `Day ${k + 1} done. Streak: ${run} ${run > 1 ? 'days' : 'day'}.` : n ? `${all - n} to go today.` : `Day ${k + 1}. Start your streak.`;
      this.set('[data-d=dots]', this.wk.map((w) => `<i class="${pc(w) === 100 ? 'full' : pc(w) ? 'part' : ''}${w === t ? ' today' : ''}" style="--f:${pc(w)}%" title="${w.day}"></i>`).join(''));
      this.set('[data-d=week]', this.wk.map((w) => `<button class="dy-day${w === t ? ' today' : ''}" type="button" data-date="${w.date}" aria-pressed="${w.date === this.sel}"><small>${T.f(w.date, { weekday: 'short' })}</small><b>${T.f(w.date)}</b>${T.meter(pc(w))}<em>${L.doneN(w)}/${w.items.length} tasks</em></button>`).join(''));
      const tot = { p: 0, d: 0 };
      this.wk.forEach((w) => { w.items.forEach((i) => { if (i.post && L.done(w.date, i)) tot.p++; if (i.max) tot[i.id] = (tot[i.id] || 0) + L.n(w.date, i); }); if (w.items.length && L.doneN(w) === w.items.length) tot.d++; });
      this.el.querySelectorAll('[data-t]').forEach((b) => (b.textContent = tot[b.dataset.t] || 0));
    }
    bind() {
      if (!this.daily.active) return;
      const L = this.log, date = this.daily.active.date, it = (row) => this.day(date).items.find((x) => x.id === row.dataset.id);
      const upd = (row, i) => { const v = L.n(date, i), on = L.done(date, i); row.querySelector('input').value = v; row.querySelector('.px-meter i').style.setProperty('--p', T.pc(v, i.max) + '%'); row.querySelector('small').textContent = this.cap(i, v); row.classList.toggle('done', on); row.firstChild.setAttribute('aria-checked', on); this.head(); };
      this.el.addEventListener('click', (e) => {
        const dd = e.target.closest('.dy-day'), row = e.target.closest('.dy-it');
        if (dd) { this.sel = dd.dataset.date; this.list(); }
        if (!row || this.sel !== date) return;
        const i = it(row), b = e.target.closest('[data-n]');
        if (e.target.closest('.px-ck')) { L.tick(date, i, !L.done(date, i)); this.list(); const d = this.day(date); if (L.done(date, i)) this.say(L.doneN(d) === d.items.length ? 'Day complete. See you tomorrow.' : `Done · ${L.doneN(d)} of ${d.items.length}`); }
        if (b) { L.count(date, i, L.n(date, i) + +b.dataset.n); upd(row, i); }
      });
      this.el.addEventListener('change', (e) => { const row = e.target.closest('.dy-it'); if (row && e.target.tagName === 'INPUT') { const i = it(row); L.count(date, i, parseInt(e.target.value, 10) || 0); upd(row, i); } });
      this.list();
    }
  }

  const views = root.EmpathyMap && root.EmpathyMap.views;
  if (views) [['overview', HomeView], ['implementation-report', ReportView], ['implementation-plan', ImplementationPlanView], ['daily', DailyView]].forEach(([id, V]) => views.register(id, V));
})(typeof window !== 'undefined' ? window : globalThis);

// Shared layout, icons and product visuals for the Specbound site build.
import { PROJECT, STAGES, ELEMENTS, LABS, CERTS, TEST_LABEL, RULES, SAMPLE_STATE, check, certById, elById, labById, stageStatus, fileSummary, fmtDate, nominalMass } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  crane: '<path d="M6 21V4h2v17M3 21h8M8 5h13M8 5l5 5M21 5v4M19 9h4v3h-4z"/><path d="M8 9l5-4"/>',
  drawing: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 9h18M9 21V9M13 13h4M13 17h4"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 13l2 2 4-4"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.5M8.2 13.2l7.6 4.5"/>',
  bank: '<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>',
  umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 1-4 0"/>',
  hat: '<path d="M4 16a8 8 0 0 1 16 0"/><path d="M2 16h20v3H2zM10 8V5h4v3"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  stamp: '<path d="M9 3h6v5l2 4H7l2-4z"/><path d="M4 15h16v3H4zM6 21h12"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="1"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a spec bracket closing on a tick ---------------- */
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="5" fill="#172029"/><path d="M11 7.5H7.5v17H11M21 7.5h3.5v17H21" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="square"/><path d="M11.6 16.4l3.1 3.1 6-6.6" fill="none" stroke="#f2c230" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="7.5" y="26.6" width="17" height="1.6" fill="#e0560f"/></svg>`;
}
const wordmark = '<span class="wordmark">Spec<b>bound</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;
const V = { pass: ['v-pass', 'Pass', 'check'], fail: ['v-fail', 'Fail', 'x'], flag: ['v-flag', 'Flagged', 'alert'], unchecked: ['v-wait', 'Not checked', 'clock'], missing: ['v-wait', 'No certificate', 'minus'] };
export const verdict = (k) => `<span class="verdict ${V[k][0]}">${icon(V[k][2])}${V[k][1]}</span>`;

export function reqText(el) {
  const r = el.req;
  if (el.test === 'concrete') return `C${r.grade} · at least ${r.grade} N/mm² at 28 days`;
  if (el.test === 'steel') return `${r.dia} mm high-yield · ${nominalMass(r.dia).toFixed(3)} kg/m · at least ${r.fy} N/mm²`;
  if (el.test === 'soil') return `Bearing capacity at least ${r.bearing} kN/m²`;
  return `At least ${r.strength} N/mm² average`;
}

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Every building, built to spec. ${esc(c.name)} checks material test certificates against a building's approved design and builds its compliance file, starting in Lagos, ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#spec-extraction">Spec extraction</a></li><li><a href="/product/#certificate-checking">Certificate checking</a></li><li><a href="/product/#lab-verification">Lab verification</a></li><li><a href="/product/#stage-tracker">Stage tracker</a></li><li><a href="/product/#compliance-file">Compliance file</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#developers">Developers &amp; contractors</a></li><li><a href="/solutions/#engineers">Structural engineers</a></li><li><a href="/solutions/#lenders">Lenders &amp; insurers</a></li><li><a href="/solutions/#facility-managers">Estate &amp; facility managers</a></li><li><a href="/solutions/#labs">Testing labs</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It flags problems for a registered engineer to judge; it does not certify buildings. The demo runs on a fictional building, fictional labs and sample certificates.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Every building, built to spec.',
    description: 'Specbound is building software for Nigerian construction that reads material test certificates, compares each result with the building\'s approved structural design, verifies the issuing lab, tracks the mandatory testing stages and assembles a compliance file for regulators, buyers, lenders and insurers.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#172029">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700;800&family=Public+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;600;700&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Run a pilot on a live project', text = 'We are looking for Lagos developers, contractors and supervising engineers with a building under way, and for lenders and insurers who want proof that a building was built to its design.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-hi" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const docIco = (t) => `<span class="doc-ico" aria-hidden="true">${t}</span>`;
const DOC = { concrete: 'CUBE', steel: 'STEEL', soil: 'SOIL', blocks: 'BLOCK' };

export function heroCard() {
  const f = fileSummary(SAMPLE_STATE);
  const list = CERTS.map((c) => check(c));
  return mock(`${esc(PROJECT.name)} · ${esc(PROJECT.place)}`, `Sample project check: ${f.pass} certificates pass, ${f.fail} fail and ${f.flag} are flagged for the engineer.`,
    `<div class="counts"><div class="c-p"><b>${f.pass}</b><span>pass</span></div><div class="c-f"><b>${f.fail}</b><span>fail the spec</span></div><div class="c-g"><b>${f.flag}</b><span>flagged</span></div></div>
    <table class="cmp"><thead><tr><th scope="col">Element</th><th scope="col">Test</th><th scope="col">Result</th></tr></thead><tbody>${list.map((r) => `<tr><th scope="row">${esc(r.el.name)}<span class="reg">${r.cert.no} · ${esc(r.lab.name)}</span></th><td class="small">${TEST_LABEL[r.el.test]}</td><td>${verdict(r.verdict)}</td></tr>`).join('')}</tbody></table>`);
}

export function specVisual() {
  const show = ELEMENTS.filter((e) => e.stage !== 'roof').slice(0, 6);
  return mock('Requirements read from the drawings', 'Sample requirements extracted from structural drawings: concrete grades, bar sizes and strengths, soil bearing capacity, each linked to its drawing sheet.',
    `<table class="cmp spec-table"><thead><tr><th scope="col">Element</th><th scope="col">Required</th><th scope="col">Sheet</th></tr></thead><tbody>${show.map((e) => `<tr><th scope="row">${esc(e.name)}<span class="reg">${STAGES.find((s) => s.id === e.stage).label}</span></th><td class="small">${esc(reqText(e))}</td><td><span class="ref">${e.ref}</span></td></tr>`).join('')}</tbody></table>
    <p class="small muted" style="margin:10px 0 0">${icon('drawing')} Each requirement links back to the sheet it came from, so the engineer can confirm it.</p>`);
}

export function certVisual(id = 'C4') {
  const r = check(certById(id));
  return mock(`Certificate check · ${r.cert.no}`, `Sample certificate check for ${r.el.name}: result ${r.verdict}.`,
    `<div class="cert-head"><div class="doc-row">${docIco(DOC[r.el.test])}<div><b>${esc(r.el.name)}</b><span class="reg">${TEST_LABEL[r.el.test]} · ${esc(r.lab.name)} · tested ${fmtDate(r.cert.tested)}</span></div></div>${verdict(r.verdict)}</div>
    <table class="cmp"><thead><tr><th scope="col">Check</th><th scope="col">Certificate</th><th scope="col">Drawings need</th></tr></thead><tbody>${r.rows.map((x) => `<tr><th scope="row">${x.k}</th><td class="${x.ok ? 'good' : 'bad'} num">${esc(x.got)}</td><td class="small">${esc(x.need)}</td></tr>`).join('')}</tbody></table>
    <div class="plain"><b>In plain words</b>${esc(r.plain)}</div>`);
}

export function labVisual() {
  const rows = ['C1', 'C8', 'C7', 'C6'].map((id) => check(certById(id)));
  const note = (r) => { const i = r.issues.find((x) => x.kind !== 'fail'); return i ? { cls: i.kind === 'lab' ? 'bad' : 'warn', t: i.kind === 'lab' ? 'Lab not on the accredited list' : i.kind === 'reused' ? `Same number as an earlier certificate` : 'Test age and dates don\'t match' } : { cls: '', t: 'Accredited lab · number unique · dates consistent' }; };
  return mock('Lab and certificate checks', 'Sample lab verification: one certificate is clean; others are from an unlisted lab, reuse an earlier certificate number, or have dates that do not match the stated test age.',
    rows.map((r) => { const n = note(r); return `<div class="lab-row"><span><b>${r.cert.no}</b> · ${esc(r.lab.name)}</span>${verdict(r.verdict)}<em class="${n.cls}">${esc(n.t)}</em></div>`; }).join('') +
    `<p class="small muted" style="margin:10px 0 0">${icon('flask')} The accredited list in the demo is fictional.</p>`);
}

export function stageVisual() {
  const s = stageStatus(SAMPLE_STATE);
  const lbl = { done: 'Signed off', ready: 'Ready to sign off', blocked: 'Blocked', waiting: 'Waiting for results', locked: 'Not started' };
  const frame = s[1];
  return mock('Testing stages', 'Sample stage tracker: foundation signed off; frame blocked by failed and flagged certificates; roofing not started.',
    `<ol class="stages">${s.map((x) => `<li class="${x.state === 'done' ? 'done' : x.state === 'locked' ? '' : 'open'}"><b>${x.label}</b><span class="small">${lbl[x.state]}${x.signed ? ' · ' + fmtDate(x.signed) : ''}</span><span class="meter${x.state === 'blocked' ? ' bad' : ''}" aria-hidden="true"><i style="width:${Math.round((x.passed / x.total) * 100)}%"></i></span><span class="small">${x.passed} of ${x.total} tests pass</span></li>`).join('')}</ol>
    <ul class="checklist mt-1">${frame.els.filter((e) => e.state !== 'pass').map((e) => `<li class="t"><span><b>${esc(e.el.name)}</b>${e.state === 'fail' ? 'Failed the spec' : 'Flagged'}: ${esc(e.result.issues[0].kind === 'fail' ? 'needs a retest or engineer review' : e.result.issues[0].kind === 'lab' ? 'retest at an accredited lab' : 'ask the lab to confirm')}</span></li>`).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">${icon('bell')} Reminder: the frame stage must be signed off before roofing starts.</p>`);
}

export function fileVisual() {
  const f = fileSummary(SAMPLE_STATE);
  return mock(`Compliance file · ${PROJECT.id}`, `Sample compliance file: every test, result and sign-off for one building, with ${f.open} open issues shown, ready to share with a regulator, buyer, lender or insurer.`,
    `<div class="file-head"><span class="seal" aria-hidden="true">${icon('folder')}</span><div><b>${esc(PROJECT.name)}</b><span class="small">${esc(PROJECT.size)} · ${esc(PROJECT.place)}</span></div></div>
    <dl class="kv"><dt>Certificates on file</dt><dd class="num">${f.results.length}</dd><dt>Passing</dt><dd class="num">${f.pass}</dd><dt>Open issues</dt><dd class="num">${f.open}</dd><dt>Stages signed off</dt><dd class="num">${f.stages.filter((s) => s.signed).length} of ${STAGES.length}</dd></dl>
    <div class="share-to"><span class="small muted">Share with</span><span class="opt on">${icon('stamp')}Regulator</span><span class="opt">${icon('home')}Buyer</span><span class="opt">${icon('bank')}Lender</span><span class="opt">${icon('umbrella')}Insurer</span></div>
    <p class="small muted" style="margin:10px 0 0">Failed tests stay in the file next to their retests; nothing is hidden.</p>`);
}

export { PROJECT, STAGES, ELEMENTS, LABS, CERTS, TEST_LABEL, RULES };

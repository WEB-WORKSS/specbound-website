// Specbound in-browser demo. SAMPLE DATA ONLY. No document is read, no AI runs,
// nothing is uploaded or shared, and there are no network calls.
import { PROJECT, STAGES, TEST_LABEL, FOLLOWUPS, ROOF_CERTS, EMPTY, check, inbox, stageStatus, fileSummary, elById, certById, actionFor, fmtDate } from './model.js';

const KEY = 'specbound-demo-v1';
const SIGN_DATES = { foundation: '2026-09-01', frame: '2026-11-20', roof: '2026-12-01' };
const RECIPIENTS = [['regulator', 'Regulator', 'stamp'], ['buyer', 'Buyer', 'home'], ['lender', 'Lender', 'bank'], ['insurer', 'Insurer', 'umbrella']];
const app = document.getElementById('demo-app');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const P = {
  check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18M6 6l12 12"/>', minus: '<path d="M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
  flask: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
  stamp: '<path d="M9 3h6v5l2 4H7l2-4z"/><path d="M4 15h16v3H4zM6 21h12"/>', home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10M10 20v-5h4v5"/>',
  bank: '<path d="M3 10h18L12 4zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 21h18"/>', umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v7a2 2 0 0 1-4 0"/>',
  folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 13l2 2 4-4"/>',
  hat: '<path d="M4 16a8 8 0 0 1 16 0"/><path d="M2 16h20v3H2zM10 8V5h4v3"/>', bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;
const V = { pass: ['v-pass', 'Pass', 'check'], fail: ['v-fail', 'Fail', 'x'], flag: ['v-flag', 'Flagged', 'alert'], unchecked: ['v-wait', 'Not checked', 'clock'], missing: ['v-wait', 'No certificate', 'minus'] };
const verdict = (k) => `<span class="verdict ${V[k][0]}">${icon(V[k][2])}${V[k][1]}</span>`;
const DOC = { concrete: 'CUBE', steel: 'STEEL', soil: 'SOIL', blocks: 'BLOCK' };
const STAGE_LBL = { done: 'Signed off', ready: 'Ready to sign off', blocked: 'Blocked', waiting: 'Waiting for checks', locked: 'Not started' };

/* ---------------- State ---------------- */
const fresh = () => ({ ...JSON.parse(JSON.stringify(EMPTY)), sel: 'C1', shared: [], flash: null });
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); return s && Array.isArray(s.checked) ? { ...fresh(), ...s } : fresh(); } catch { return fresh(); } }
let st = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* storage unavailable: demo still works for this visit */ } };
const isChecked = (id) => st.checked.includes(id);
const supersededBy = (c) => { const f = FOLLOWUPS[c.id]; return f && st.received.includes(c.id) ? f : null; };
const shareCode = (r) => `${PROJECT.id}-${{ regulator: '7KQ2', buyer: 'M4XD', lender: 'R9TB', insurer: 'W3HN' }[r]}`;

function act(fn, flash) { fn(); st.flash = flash || null; save(); render(); }

/* ---------------- Views ---------------- */
function kpi(k, v, sub, cls = '') { return `<div class="kpi ${cls}"><span class="k">${k}</span><b>${v}</b><span>${sub}</span></div>`; }

function certDetail(c) {
  const el = elById(c.el);
  if (!isChecked(c.id)) {
    return `<div class="card"><div class="cert-head"><div class="doc-row"><span class="doc-ico" aria-hidden="true">${DOC[el.test]}</span><div><b>${esc(c.no)}</b><span class="reg">${TEST_LABEL[el.test]} · uploaded, not yet read</span></div></div>${verdict('unchecked')}</div>
      <p class="muted small">In the product, ${'Specbound'} would read this certificate, match it to the element it tested and compare every result with the drawings. In the demo its contents are pre-set.</p>
      <button class="btn btn-primary btn-sm" data-act="check" data-id="${c.id}">${icon('scan')}Check this certificate</button></div>`;
  }
  const r = check(c, inbox(st));
  const sup = supersededBy(c);
  const asked = st.asked.includes(c.id);
  const followCls = { fail: 'i-fail', dates: 'i-flag', reused: 'i-flag', lab: 'i-flag' };
  return `<div class="card">
    <div class="cert-head"><div class="doc-row"><span class="doc-ico" aria-hidden="true">${DOC[el.test]}</span><div><b>${esc(el.name)}</b><span class="reg">${esc(c.no)} · ${esc(r.lab.name)} · tested ${fmtDate(c.tested)}${c.what ? ' · ' + esc(c.what) : ''}</span></div></div>${verdict(r.verdict)}</div>
    <div class="scroll"><table class="cmp"><thead><tr><th scope="col">Check</th><th scope="col">Certificate</th><th scope="col">Drawings need (${esc(el.ref)})</th></tr></thead><tbody>${r.rows.map((x) => `<tr><th scope="row">${x.k}</th><td class="${x.ok ? 'good' : 'bad'} num">${esc(x.got)}</td><td class="small">${esc(x.need)}</td></tr>`).join('')}
      <tr><th scope="row">Issuing lab</th><td class="${r.lab.listed ? 'good' : 'bad'}">${r.lab.listed ? 'On the list' : 'Not on the list'}</td><td class="small">On the accredited list (sample)</td></tr></tbody></table></div>
    ${r.issues.length ? `<ul class="issues">${r.issues.map((i) => `<li class="${followCls[i.kind]}">${icon(i.kind === 'fail' ? 'x' : 'alert')}<span>${esc(i.text)}</span></li>`).join('')}</ul>` : `<ul class="issues"><li class="i-pass">${icon('check')}<span>Meets the drawings, from an accredited lab, with a unique number and consistent dates.</span></li></ul>`}
    <div class="plain"><b>In plain words · sample explanation</b>${esc(r.plain)}</div>
    ${r.verdict === 'pass' ? '' : sup
      ? `<p class="why">${icon('check')} Followed up: <b>${esc(sup.no)}</b> (${esc(sup.what)}) now stands for this element. This certificate stays on file. <button class="btn btn-line btn-sm" data-act="sel" data-id="${sup.id}">View ${esc(sup.no)}</button></p>`
      : asked
        ? `<div class="btn-row mt-1"><span class="small muted">${icon('clock')} Requested. Waiting for the lab.</span><button class="btn btn-primary btn-sm" data-act="arrive" data-id="${c.id}">The lab's reply arrives (sample)</button></div>`
        : `<div class="btn-row mt-1"><button class="btn btn-primary btn-sm" data-act="ask" data-id="${c.id}">${icon('hat')}${esc(actionFor(r))}</button><span class="small muted">The engineer decides; ${'Specbound'} only records it.</span></div>`}
  </div>`;
}

function viewCheck() {
  const list = inbox(st);
  const checked = list.filter((c) => isChecked(c.id)).map((c) => check(c, list));
  const sel = list.find((c) => c.id === st.sel) || list[0];
  const unchecked = list.filter((c) => !isChecked(c.id)).length;
  return `<div class="demo-head"><div><h2 class="demo-h">Certificates · ${esc(PROJECT.name)}</h2><p class="muted small">${esc(PROJECT.size)} · ${esc(PROJECT.place)} · developer ${esc(PROJECT.developer)} (all fictional)</p></div>
      ${unchecked ? `<button class="btn btn-primary btn-sm" data-act="checkall">${icon('scan')}Check all ${unchecked}</button>` : ''}</div>
    <div class="kpis">${kpi('Checked', `${checked.length} of ${list.length}`, 'certificates on file')}${kpi('Pass', checked.filter((r) => r.verdict === 'pass').length, 'meet the drawings', 'good')}${kpi('Fail', checked.filter((r) => r.verdict === 'fail').length, 'below the spec', 'alert')}${kpi('Flagged', checked.filter((r) => r.verdict === 'flag').length, 'doubtful certificate', 'warn')}</div>
    <div class="demo-grid">
      <div class="card flush"><div class="card-h"><h3>${icon('inbox')} Uploaded certificates</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Uploaded certificates for the sample building</caption>
        <thead><tr><th scope="col">Certificate</th><th scope="col">Result</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead><tbody>
        ${list.map((c) => { const el = elById(c.el); const r = isChecked(c.id) ? check(c, list) : null; const sup = supersededBy(c); return `<tr${c.id === sel.id ? ' class="on"' : ''}><th scope="row"><span class="mono">${esc(c.no)}</span><span class="reg">${esc(el.name)} · ${TEST_LABEL[el.test]}${sup ? ' · followed up' : ''}</span></th><td>${verdict(r ? r.verdict : 'unchecked')}</td><td><button class="btn btn-line btn-sm" data-act="sel" data-id="${c.id}" aria-pressed="${c.id === sel.id}">${c.id === sel.id ? 'Open' : 'View'}</button></td></tr>`; }).join('')}
        </tbody></table></div></div>
      <div>${certDetail(sel)}</div>
    </div>`;
}

function viewStages() {
  const s = stageStatus(st);
  return `<div class="demo-head"><div><h2 class="demo-h">Testing stages</h2><p class="muted small">Lagos requires material tests at the foundation, frame and roofing stages before work continues. Each stage needs its own elements' tests to pass.</p></div></div>
    <ol class="stages">${s.map((x) => `<li class="${x.state === 'done' ? 'done' : x.state === 'locked' ? '' : 'open'}"><b>${x.label}</b><span class="small">${STAGE_LBL[x.state]}${x.signed ? ' · ' + fmtDate(x.signed) : ''}</span><span class="meter${x.state === 'blocked' ? ' bad' : ''}" aria-hidden="true"><i style="width:${Math.round((x.passed / x.total) * 100)}%"></i></span><span class="small">${x.passed} of ${x.total} tests pass</span></li>`).join('')}</ol>
    ${s.map((x, i) => `<div class="card flush"><div class="card-h demo-head"><h3>${i + 1}. ${x.label}</h3>${verdictStage(x)}</div><div class="scroll"><table class="dtable"><caption class="sr-only">${x.label} stage tests</caption>
      <thead><tr><th scope="col">Element</th><th scope="col">Required</th><th scope="col">Certificate</th><th scope="col">Status</th></tr></thead><tbody>
      ${x.els.map((e) => `<tr><th scope="row">${esc(e.el.name)}<span class="reg">${esc(e.el.ref)} · ${TEST_LABEL[e.el.test]}</span></th><td class="small">${reqShort(e.el)}</td><td>${e.cert ? `<button class="btn btn-line btn-sm" data-act="goto" data-id="${e.cert.id}">${esc(e.cert.no)}</button>` : '<span class="small muted">Not uploaded</span>'}</td><td>${verdict(e.state)}</td></tr>`).join('')}
      </tbody></table></div>
      <div class="card-h" style="padding-bottom:16px">${stageAction(x, s[i - 1])}</div></div>`).join('')}`;
}
const verdictStage = (x) => `<span class="verdict ${x.state === 'done' ? 'v-pass' : x.state === 'blocked' ? 'v-fail' : x.state === 'ready' ? 'v-flag' : 'v-wait'}">${STAGE_LBL[x.state]}</span>`;
function reqShort(el) {
  const r = el.req;
  return el.test === 'concrete' ? `C${r.grade}` : el.test === 'steel' ? `${r.dia} mm, ≥ ${r.fy} N/mm²` : el.test === 'soil' ? `≥ ${r.bearing} kN/m²` : `≥ ${r.strength} N/mm²`;
}
function stageAction(x, prev) {
  if (x.state === 'done') return `<p class="small muted mb-0">${icon('hat')} Signed off by the supervising engineer (sample) on ${fmtDate(x.signed)}.</p>`;
  if (x.state === 'locked') return `<p class="small muted mb-0">${icon('bell')} Reminder: this stage starts once the ${prev.label.toLowerCase()} stage is signed off.</p>`;
  if (x.state === 'ready') return `<button class="btn btn-primary btn-sm" data-act="sign" data-id="${x.id}">${icon('hat')}Sign off as supervising engineer (sample)</button>`;
  if (x.id === 'roof' && !st.roofIn) return `<div class="btn-row"><span class="small muted">${icon('bell')} Reminder: roof tests are needed before roofing continues.</span><button class="btn btn-primary btn-sm" data-act="roof">Roof certificates arrive (sample)</button></div>`;
  const open = x.els.filter((e) => e.state === 'fail' || e.state === 'flag').length, todo = x.els.filter((e) => e.state === 'unchecked').length;
  return `<p class="small mb-0 ${open ? '' : 'muted'}">${icon(open ? 'alert' : 'clock')} ${open ? `${open} test${open > 1 ? 's' : ''} failed or flagged. Resolve ${open > 1 ? 'them' : 'it'} on the Certificates tab before this stage can be signed off.` : `${todo} certificate${todo === 1 ? '' : 's'} still to check on the Certificates tab.`}</p>`;
}

function viewFile() {
  const f = fileSummary(st);
  const signed = f.stages.filter((s) => s.signed).length;
  return `<div class="demo-grid">
    <div class="card">
      <div class="file-head"><span class="seal" aria-hidden="true">${icon('folder')}</span><div><b>${esc(PROJECT.name)}</b><span class="small">${esc(PROJECT.size)} · ${esc(PROJECT.place)} · as at ${fmtDate('2026-12-01')}</span></div></div>
      <div class="counts"><div class="c-p"><b>${f.pass}</b><span>pass</span></div><div class="c-f"><b>${f.fail}</b><span>failed, kept on record</span></div><div class="c-g"><b>${f.flag}</b><span>flagged, kept on record</span></div></div>
      <dl class="kv"><dt>Certificates checked</dt><dd class="num">${f.results.length}</dd><dt>Open issues</dt><dd class="num">${f.open}</dd><dt>Stages signed off</dt><dd class="num">${signed} of ${STAGES.length}</dd></dl>
      <h3 class="mt-2" style="font-size:1rem">Share this file ${'(simulated)'}</h3>
      ${f.open || signed < STAGES.length ? `<p class="flash bad small">Anyone you share with will see ${f.open ? `${f.open} open issue${f.open > 1 ? 's' : ''}` : 'that not every stage is signed off'}. Nothing is hidden.</p>` : ''}
      <div class="share-to">${RECIPIENTS.map(([id, label, ic]) => `<button class="opt${st.shared.includes(id) ? ' on' : ''}" data-act="share" data-id="${id}" aria-pressed="${st.shared.includes(id)}">${icon(ic)}${label}</button>`).join('')}</div>
      ${st.shared.length ? `<ul class="checklist mt-1">${st.shared.map((id) => `<li><span><b>${icon('link')} ${RECIPIENTS.find((r) => r[0] === id)[1]}</b><span class="mono">specbound.site/f/${shareCode(id)}</span> · sample link, not real</span></li>`).join('')}</ul><p class="small muted">Press a recipient again to withdraw access.</p>` : '<p class="small muted">Choose who to share with. In the product, the owner names each recipient and can withdraw access.</p>'}
    </div>
    <div class="card flush"><div class="card-h"><h3>${icon('folder')} Every test on file</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">All checked certificates in the compliance file</caption>
      <thead><tr><th scope="col">Element</th><th scope="col">Certificate</th><th scope="col">Result</th></tr></thead><tbody>
      ${f.results.length ? f.results.map((r) => { const sup = supersededBy(r.cert); return `<tr><th scope="row">${esc(r.el.name)}<span class="reg">${STAGES.find((s) => s.id === r.el.stage).label}${sup ? ` · followed up by ${esc(sup.no)}` : ''}</span></th><td><span class="mono">${esc(r.cert.no)}</span><span class="reg">${esc(r.lab.name)}</span></td><td>${verdict(r.verdict)}</td></tr>`; }).join('') : `<tr><td colspan="3" class="muted small">No certificates checked yet. Start on the Certificates tab.</td></tr>`}
      </tbody></table></div></div>
  </div>`;
}

/* ---------------- Shell ---------------- */
const ROUTES = { '#/check': ['Certificates', viewCheck], '#/stages': ['Stages', viewStages], '#/file': ['Compliance file', viewFile] };
const route = () => (ROUTES[location.hash] ? location.hash : '#/check');

function render() {
  const r = route();
  const list = inbox(st);
  const todo = list.filter((c) => !isChecked(c.id)).length;
  const ready = stageStatus(st).filter((s) => s.state === 'ready').length;
  const counts = { '#/check': todo, '#/stages': ready, '#/file': 0 };
  app.innerHTML = `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${Object.entries(ROUTES).map(([h, [l]]) => `<a href="${h}"${h === r ? ' aria-current="page"' : ''}>${l}${counts[h] ? `<span class="count" aria-label="${counts[h]} to do">${counts[h]}</span>` : ''}</a>`).join('')}</nav>
    <button class="btn btn-line btn-sm" data-act="reset">Reset demo</button></div>
    <div class="demo-body">${st.flash ? `<p class="flash${st.flash.bad ? ' bad' : ''}" role="status">${esc(st.flash.text)}</p>` : ''}${ROUTES[r][1]()}</div>`;
}

app.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const { act: a, id } = b.dataset;
  if (a === 'sel') return act(() => { st.sel = id; });
  if (a === 'goto') { st.sel = id; st.flash = null; save(); if (location.hash === '#/check') render(); else location.hash = '#/check'; return; }
  if (a === 'check') return act(() => { st.checked.push(id); }, flashFor(id));
  if (a === 'checkall') return act(() => { for (const c of inbox(st)) if (!isChecked(c.id)) st.checked.push(c.id); }, (() => { const rs = inbox(st).filter((c) => !isChecked(c.id)).map((c) => check(c, inbox(st))); const bad = rs.filter((r) => r.verdict !== 'pass').length; return { text: `${rs.length} certificate${rs.length === 1 ? '' : 's'} checked: ${rs.length - bad} pass${bad ? `, ${bad} need${bad === 1 ? 's' : ''} the engineer` : ''}.`, bad: bad > 0 }; })());
  if (a === 'ask') return act(() => { st.asked.push(id); }, { text: `Request recorded for ${certById(id).no}. In the product, the lab and the site team would be notified.` });
  if (a === 'arrive') return act(() => { st.received.push(id); const f = FOLLOWUPS[id]; st.checked.push(f.id); st.sel = f.id; }, (() => { const f = FOLLOWUPS[id]; const r = check(f, inbox({ ...st, received: [...st.received, id] })); return { text: `${f.no} received and checked: ${r.verdict === 'pass' ? 'it passes' : r.verdict}. The original stays on file.`, bad: r.verdict !== 'pass' }; })());
  if (a === 'sign') return act(() => { st.signed[id] = SIGN_DATES[id]; }, { text: `${STAGES.find((s) => s.id === id).label} stage signed off by the supervising engineer (sample).` });
  if (a === 'roof') return act(() => { st.roofIn = true; st.sel = ROOF_CERTS[0].id; }, { text: 'Two roof certificates uploaded. Check them on the Certificates tab.' });
  if (a === 'share') return act(() => { st.shared = st.shared.includes(id) ? st.shared.filter((x) => x !== id) : [...st.shared, id]; }, { text: st.shared.includes(id) ? 'Access withdrawn (simulated).' : 'Sample link created. Nothing was sent: sharing is simulated in the demo.' });
  if (a === 'reset') { st = fresh(); save(); if (location.hash && location.hash !== '#/check') location.hash = '#/check'; else render(); }
});
function flashFor(id) {
  const r = check(certById(id), inbox(st));
  return r.verdict === 'pass' ? { text: `${r.cert.no} passes for ${r.el.name.toLowerCase()}.` } : { text: `${r.cert.no} ${r.verdict === 'fail' ? 'fails the spec' : 'is flagged'}: ${r.issues[0].text}`, bad: true };
}

window.addEventListener('hashchange', () => { st.flash = null; render(); });
render();

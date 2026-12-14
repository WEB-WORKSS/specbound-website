// Specbound demo model. Shared by the site build (for the product visuals) and the
// browser demo (as an ES module). SAMPLE DATA ONLY: the building, developer, labs,
// certificates and acceptance rules are fictional or simplified, and are labelled
// as such wherever they appear. Nothing here is engineering advice.

export const AS_AT = '2026-12-01';

export const PROJECT = {
  id: 'PGT-C',
  name: 'Palm Grove Terraces, Block C',
  developer: 'Harbourline Homes',
  place: 'Lekki, Lagos',
  size: 'Ground floor + 3 floors, 8 flats',
  engineer: 'Supervising structural engineer'
};

export const STAGES = [
  { id: 'foundation', label: 'Foundation' },
  { id: 'frame', label: 'Structural frame' },
  { id: 'roof', label: 'Roofing' }
];

// Requirements as read from the sample structural drawings and specification.
export const ELEMENTS = [
  { id: 'E1', stage: 'foundation', name: 'Pad footings', test: 'concrete', req: { grade: 25 }, ref: 'S-101' },
  { id: 'E2', stage: 'foundation', name: 'Footing bars, 16 mm', test: 'steel', req: { dia: 16, fy: 460 }, ref: 'S-102' },
  { id: 'E3', stage: 'foundation', name: 'Soil under the footings', test: 'soil', req: { bearing: 150 }, ref: 'S-100' },
  { id: 'E4', stage: 'frame', name: 'Ground-floor columns', test: 'concrete', req: { grade: 30 }, ref: 'S-201' },
  { id: 'E5', stage: 'frame', name: 'First-floor beam bars, 20 mm', test: 'steel', req: { dia: 20, fy: 460 }, ref: 'S-205' },
  { id: 'E6', stage: 'frame', name: 'Ground-floor slab', test: 'concrete', req: { grade: 25 }, ref: 'S-203' },
  { id: 'E7', stage: 'frame', name: 'First-floor slab', test: 'concrete', req: { grade: 25 }, ref: 'S-206' },
  { id: 'E8', stage: 'frame', name: '9-inch load-bearing blocks', test: 'blocks', req: { strength: 3.5 }, ref: 'A-301' },
  { id: 'E9', stage: 'roof', name: 'Roof beams', test: 'concrete', req: { grade: 25 }, ref: 'S-301' },
  { id: 'E10', stage: 'roof', name: 'Roof beam bars, 12 mm', test: 'steel', req: { dia: 12, fy: 460 }, ref: 'S-302' }
];

export const TEST_LABEL = { concrete: 'Concrete cubes', steel: 'Steel bars', soil: 'Soil', blocks: 'Blocks' };

// Fictional labs. "listed" means on the sample accredited list loaded for this project.
export const LABS = [
  { id: 'L1', name: 'Eko Materials Lab', listed: true },
  { id: 'L2', name: 'Marina Testing Services', listed: true },
  { id: 'L3', name: 'QuickCheck Labs', listed: false }
];

// Sample acceptance rules for the demo. On a real project the engineer and the
// applicable standards set these.
export const RULES = { lowCube: 3, massTol: 0.045 };
export const nominalMass = (d) => +(d * d / 162.2).toFixed(3); // kg per metre

export const CERTS = [
  { id: 'C1', no: 'EML-26-04412', lab: 'L1', el: 'E1', cast: '2026-08-03', tested: '2026-08-31', age: 28, cubes: [27.8, 26.9, 28.4] },
  { id: 'C2', no: 'EML-26-04460', lab: 'L1', el: 'E2', tested: '2026-07-28', mass: 1.552, fy: 498 },
  { id: 'C3', no: 'MTS-26-1187', lab: 'L2', el: 'E3', tested: '2026-07-14', bearing: 165 },
  { id: 'C4', no: 'MTS-26-1530', lab: 'L2', el: 'E4', cast: '2026-09-02', tested: '2026-09-30', age: 28, cubes: [26.1, 27.4, 25.8] },
  { id: 'C5', no: 'EML-26-05102', lab: 'L1', el: 'E5', tested: '2026-09-11', mass: 2.29, fy: 471 },
  { id: 'C6', no: 'MTS-26-1561', lab: 'L2', el: 'E6', cast: '2026-09-10', tested: '2026-09-24', age: 28, cubes: [26.4, 25.9, 27.1] },
  { id: 'C7', no: 'EML-26-04412', lab: 'L1', el: 'E7', cast: '2026-10-06', tested: '2026-11-03', age: 28, cubes: [27.8, 26.9, 28.4] },
  { id: 'C8', no: 'QCL-0931', lab: 'L3', el: 'E8', tested: '2026-09-18', blocks: [3.8, 3.6, 3.7] }
];

// What comes back in the demo after a retest or a fresh certificate is requested.
export const FOLLOWUPS = {
  C4: { id: 'R4', no: 'MTS-26-1702', lab: 'L2', el: 'E4', tested: '2026-11-12', what: 'Cores drilled from the columns (equivalent cube strength)', cubes: [31.6, 32.4, 30.9] },
  C5: { id: 'R5', no: 'EML-26-05390', lab: 'L1', el: 'E5', tested: '2026-11-06', what: 'Replacement batch of 20 mm bars', mass: 2.441, fy: 489 },
  C6: { id: 'R6', no: 'MTS-26-1618', lab: 'L2', el: 'E6', cast: '2026-09-10', tested: '2026-10-08', age: 28, what: 'Cubes from the same pour, crushed at 28 days', cubes: [27.5, 26.8, 28.0] },
  C7: { id: 'R7', no: 'EML-26-05377', lab: 'L1', el: 'E7', cast: '2026-10-06', tested: '2026-11-03', age: 28, what: 'Genuine certificate confirmed by the lab', cubes: [28.9, 27.6, 29.3] },
  C8: { id: 'R8', no: 'EML-26-05411', lab: 'L1', el: 'E8', tested: '2026-11-10', what: 'Blocks retested at an accredited lab', blocks: [3.9, 3.7, 4.0] }
};

// Roof certificates arrive in the demo once the frame stage is signed off.
export const ROOF_CERTS = [
  { id: 'C9', no: 'MTS-26-1755', lab: 'L2', el: 'E9', cast: '2026-11-02', tested: '2026-11-30', age: 28, cubes: [28.2, 27.9, 29.0] },
  { id: 'C10', no: 'EML-26-05502', lab: 'L1', el: 'E10', tested: '2026-11-20', mass: 0.871, fy: 482 }
];

/* ---------------- Helpers ---------------- */
export const elById = (id) => ELEMENTS.find((e) => e.id === id);
export const labById = (id) => LABS.find((l) => l.id === id);
export const stageById = (id) => STAGES.find((s) => s.id === id);
export const ALL_CERTS = [...CERTS, ...Object.values(FOLLOWUPS), ...ROOF_CERTS];
export const certById = (id) => ALL_CERTS.find((c) => c.id === id);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${MON[m - 1]} ${y}`; };
export const days = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const f1 = (x) => x.toFixed(1);
const pctTxt = (x) => `${x > 0 ? '+' : '−'}${Math.abs(x * 100).toFixed(1)}%`;

/* ---------------- The check ---------------- */
// Compares one certificate with the requirement for its element and returns
// rows (what was measured vs required), issues, a verdict and a plain-words note.
export function check(c, pool = ALL_CERTS) {
  const el = elById(c.el), lab = labById(c.lab), rows = [], issues = [];
  if (el.test === 'concrete') {
    const avg = mean(c.cubes), low = Math.min(...c.cubes);
    rows.push({ k: 'Average strength', got: `${f1(avg)} N/mm²`, need: `at least ${el.req.grade} N/mm² (C${el.req.grade})`, ok: avg >= el.req.grade });
    rows.push({ k: 'Lowest result', got: `${f1(low)} N/mm²`, need: `at least ${el.req.grade - RULES.lowCube} N/mm²`, ok: low >= el.req.grade - RULES.lowCube });
  } else if (el.test === 'steel') {
    const nom = nominalMass(el.req.dia), dev = (c.mass - nom) / nom;
    rows.push({ k: 'Mass per metre', got: `${c.mass.toFixed(3)} kg (${pctTxt(dev)})`, need: `${nom.toFixed(3)} kg for ${el.req.dia} mm, no more than ${RULES.massTol * 100}% under`, ok: dev >= -RULES.massTol, dev });
    rows.push({ k: 'Yield strength', got: `${c.fy} N/mm²`, need: `at least ${el.req.fy} N/mm²`, ok: c.fy >= el.req.fy });
  } else if (el.test === 'soil') {
    rows.push({ k: 'Bearing capacity', got: `${c.bearing} kN/m²`, need: `at least ${el.req.bearing} kN/m²`, ok: c.bearing >= el.req.bearing });
  } else {
    const avg = mean(c.blocks);
    rows.push({ k: 'Average block strength', got: `${avg.toFixed(2)} N/mm²`, need: `at least ${el.req.strength} N/mm²`, ok: avg >= el.req.strength });
  }
  for (const r of rows) if (!r.ok) issues.push({ kind: 'fail', text: `${r.k} is ${r.got}; the drawings need ${r.need}.` });
  if (c.cast && c.age && days(c.cast, c.tested) !== c.age) issues.push({ kind: 'dates', text: `Marked as a ${c.age}-day test, but the cast and test dates are ${days(c.cast, c.tested)} days apart.` });
  const twin = pool.find((o) => o.id !== c.id && o.no === c.no && Date.parse(o.tested) < Date.parse(c.tested));
  if (twin) issues.push({ kind: 'reused', text: `Certificate number ${c.no} was already used for ${elById(twin.el).name.toLowerCase()} (tested ${fmtDate(twin.tested)})${JSON.stringify(twin.cubes) === JSON.stringify(c.cubes) ? ', with identical results' : ''}.`, twin });
  if (!lab.listed) issues.push({ kind: 'lab', text: `${lab.name} is not on the accredited lab list loaded for this project.` });
  const verdict = issues.some((i) => i.kind === 'fail') ? 'fail' : issues.length ? 'flag' : 'pass';
  return { cert: c, el, lab, rows, issues, verdict, plain: plain(c, el, lab, rows, issues) };
}

function plain(c, el, lab, rows, issues) {
  const first = issues[0];
  if (!first) return `Every result meets what the drawings ask for ${el.name.toLowerCase()}, and ${lab.name} is on the accredited list.`;
  if (first.kind === 'fail' && el.test === 'concrete') {
    const avg = mean(c.cubes); const short = (el.req.grade - avg) / el.req.grade;
    return `The drawings call for C${el.req.grade} concrete in the ${el.name.toLowerCase()}. These cubes averaged ${f1(avg)} N/mm², about ${Math.round(short * 100)}% below that. Concrete this weak may not carry the loads it was designed for. The supervising engineer should decide what happens next, which may include further testing of the ${el.name.toLowerCase()}.`;
  }
  if (first.kind === 'fail' && el.test === 'steel') {
    const r = rows[0];
    return r.ok
      ? `The bars are the right size but weaker than specified. Bars below the yield strength on the drawings should not be used until the engineer has reviewed them.`
      : `The drawings call for ${el.req.dia} mm bars. Bars from this batch weigh ${Math.abs(r.dev * 100).toFixed(1)}% less per metre than a full ${el.req.dia} mm bar, so they are thinner than drawn. The sample rule allows ${RULES.massTol * 100}%. Thinner bars carry less load. Hold this batch until the engineer has reviewed it.`;
  }
  if (first.kind === 'fail') return `${first.text} The engineer should review this before work continues.`;
  if (first.kind === 'dates') return `The certificate says these cubes were crushed at ${c.age} days, but the dates on it are ${days(c.cast, c.tested)} days apart. A ${days(c.cast, c.tested)}-day result can't stand in for ${c.age}-day strength. Ask the lab to correct the certificate, or to test cubes from the same pour at the right age.`;
  if (first.kind === 'reused') return `This certificate has the same number${JSON.stringify(first.twin.cubes) === JSON.stringify(c.cubes) ? ' and the same cube results' : ''} as the one for the ${elById(first.twin.el).name.toLowerCase()}. A certificate for a different pour should have its own number. It may have been copied. Ask the lab to confirm, and don't rely on it until they do.`;
  return `The results meet the specification, but ${lab.name} is not on the accredited list loaded for this project. Lagos only recognises certificates from accredited labs, so this one may not count. Retest at an accredited lab.`;
}

export const ACTION = { fail: 'Request a retest', dates: 'Ask the lab to correct it', reused: 'Ask the lab to confirm', lab: 'Retest at an accredited lab' };
export const actionFor = (r) => ACTION[r.issues[0]?.kind] || '';

/* ---------------- Stages and the compliance file ---------------- */
// State used by the demo: { checked: [certIds], asked: [certIds], received: [certIds], signed: {stageId: iso}, roofIn: bool }
export const EMPTY = { checked: [], asked: [], received: [], signed: {}, roofIn: false };

export function inbox(st = EMPTY) {
  const list = [...CERTS];
  for (const id of st.received || []) if (FOLLOWUPS[id]) list.push(FOLLOWUPS[id]);
  if (st.roofIn) list.push(...ROOF_CERTS);
  return list;
}

// The certificate that currently stands for each element: a follow-up replaces the original.
export function current(st = EMPTY) {
  const map = {};
  for (const c of inbox(st)) map[c.el] = c;
  return map;
}

export function stageStatus(st = EMPTY, allChecked = false) {
  const cur = current(st), pool = inbox(st);
  return STAGES.map((s, i) => {
    const els = ELEMENTS.filter((e) => e.stage === s.id).map((e) => {
      const c = cur[e.id];
      const checked = c && (allChecked || (st.checked || []).includes(c.id));
      const r = checked ? check(c, pool) : null;
      return { el: e, cert: c || null, result: r, state: !c ? 'missing' : !checked ? 'unchecked' : r.verdict };
    });
    const passed = els.filter((x) => x.state === 'pass').length;
    const prevSigned = i === 0 || !!(st.signed || {})[STAGES[i - 1].id];
    const signed = (st.signed || {})[s.id] || null;
    const state = signed ? 'done' : !prevSigned ? 'locked' : passed === els.length ? 'ready' : els.some((x) => x.state === 'fail' || x.state === 'flag') ? 'blocked' : 'waiting';
    return { ...s, els, passed, total: els.length, signed, state };
  });
}

export function fileSummary(st = EMPTY, allChecked = false) {
  const pool = inbox(st);
  const results = pool.filter((c) => allChecked || (st.checked || []).includes(c.id)).map((c) => check(c, pool));
  const stages = stageStatus(st, allChecked);
  return {
    results, stages,
    pass: results.filter((r) => r.verdict === 'pass').length,
    fail: results.filter((r) => r.verdict === 'fail').length,
    flag: results.filter((r) => r.verdict === 'flag').length,
    open: stages.flatMap((s) => s.els).filter((x) => x.state === 'fail' || x.state === 'flag').length
  };
}

// A fixed sample state used by the site's static visuals: foundation signed off,
// frame certificates all checked, nothing followed up yet.
export const SAMPLE_STATE = { checked: CERTS.map((c) => c.id), asked: [], received: [], signed: { foundation: '2026-09-01' }, roofIn: false };

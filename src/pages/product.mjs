import { icon, esc, badge, ctaBand, specVisual, certVisual, labVisual, stageVisual, fileVisual, RULES } from '../lib.mjs';

const F = (id, n, title, stage, what, benefit, where, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>In the flow:</b> ${where}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: spec extraction, certificate checks, lab verification and compliance files',
  crumb: 'Product',
  description: `The ${c.name} product in detail: spec extraction from structural drawings, certificate checking, lab verification, a three-stage testing tracker and a shareable compliance file. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Proof that a building <em>matches its design.</em></h1>
    <p class="lede">${c.name} is web software for developers, their engineers and the people who rely on their buildings. All five parts below are in development and have not been used on a real project yet. The visuals on this page come from the in-browser demo, on a fictional building with fictional labs and sample certificates.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('spec-extraction', 1, 'Spec extraction', 'dev',
      `<p>${c.name} reads the structural drawings and specification for a building and pulls out what each part of it requires: the concrete grade for footings, columns, beams and slabs; bar sizes and grades; block strength; and soil requirements.</p><p>Each requirement links back to the drawing sheet it came from. The supervising engineer reviews the list before any certificate is checked against it, because many drawings are scanned or marked by hand.</p>`,
      'a certificate can only be judged against the right requirement. A result that passes for one element can fail for another.',
      'once, when a project is set up, and again whenever a drawing is revised.',
      specVisual())}
    ${F('certificate-checking', 2, 'Certificate checking', 'dev',
      `<p>Upload a lab certificate as a photo, scan or PDF. ${c.name} reads the results, matches the certificate to the element it tested, and compares every number with that element's requirement: concrete cubes below the design strength, steel bars lighter (so thinner) than drawn, blocks or soil below what the design needs.</p><p>The comparison itself is a fixed rule, not an AI judgement. In the demo the rules are simplified samples, for example bars may be at most ${RULES.massTol * 100}% under their nominal mass; on a real project the engineer and the applicable standards set them. Any failure is explained in plain words.</p>`,
      'a weak result is found the day the certificate arrives, while it is still cheap to act on, not when the next floor is already up.',
      'every time a certificate is uploaded.',
      certVisual('C5'))}
    ${F('lab-verification', 3, 'Lab verification', 'dev',
      `<p>Every certificate is checked against the list of labs accredited by the state. In Lagos, only labs that pass twice-yearly proficiency checks may issue certificates the state recognises.</p><p>${c.name} also flags certificates that look altered or reused: a certificate number already used for another test, identical results on different pours, or a stated test age that doesn't match the dates on the certificate.</p>`,
      'a passing result from an unaccredited lab, or a copied certificate, gives false comfort. It is better to know now.',
      'alongside every certificate check.',
      labVisual())}
    ${F('stage-tracker', 4, 'Stage tracker', 'dev',
      `<p>Lagos requires material tests at the foundation, frame and roofing stages before work continues. ${c.name} lists the tests each stage needs for the project's own elements, shows which have passed, and sends reminders before work moves on.</p><p>A stage can only be marked ready when every required test passes. The supervising engineer signs it off, and the file records who signed and when.</p>`,
      'nobody has to remember which tests are still missing while a site is waiting to pour the next floor.',
      'throughout construction.',
      stageVisual())}
    ${F('compliance-file', 5, 'Compliance file', 'dev',
      `<p>${c.name} keeps one file per building with every test, result, retest and sign-off, linked to the drawings and certificates behind them. Failed tests stay in the file next to the retests that resolved them.</p><p>The owner can share the file with a regulator, a buyer, a mortgage lender or an insurer, and withdraw access later.</p>`,
      'a clean, complete file helps sell units and supports lending and insurance decisions. Assembling it at the end, from scattered paper, is slow and incomplete.',
      'built up as the project goes, shared when needed.',
      fileVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Spec extraction</th><td>${badge('dev')}</td><td>Demo shows requirements for a fictional building; no drawings are read</td></tr>
          <tr><th scope="row">Certificate checking</th><td>${badge('dev')}</td><td>Demo, on eight sample certificates, with sample acceptance rules</td></tr>
          <tr><th scope="row">Lab verification</th><td>${badge('dev')}</td><td>Demo, against a fictional accredited list</td></tr>
          <tr><th scope="row">Stage tracker</th><td>${badge('dev')}</td><td>Demo, for foundation, frame and roof</td></tr>
          <tr><th scope="row">Compliance file</th><td>${badge('dev')}</td><td>Demo; sharing is simulated and nothing leaves your browser</td></tr>
          <tr><th scope="row">Results sent directly by accredited labs</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Rule sets for states outside Lagos</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Periodic structural integrity test records</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});

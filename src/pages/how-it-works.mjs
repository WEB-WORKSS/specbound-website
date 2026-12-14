import { icon, esc, ctaBand, specVisual, certVisual, labVisual, stageVisual, fileVisual } from '../lib.mjs';
import { LAGOS, CSIP } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from structural drawings to a compliance file',
  crumb: 'How it works',
  description: `How ${c.name} works, step by step: load the structural drawings, upload lab certificates, check each result against the design and the lab against the accredited list, let the engineer decide, then sign off stages and share the compliance file.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Six steps from drawings <em>to a compliance file.</em></h1>
    <p class="lede">This is how a project runs through ${esc(c.name)}, from setting it up to sharing its file. Everything shown is in development; the visuals come from the demo, on a fictional building with fictional labs and sample certificates.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Load the design', 'The developer or engineer uploads the approved structural drawings and specification.', ['Requirements are read for each element: concrete grade, bar sizes and grades, block strength, soil.', 'Each requirement links to its drawing sheet.', 'The supervising engineer reviews and confirms the list.'], specVisual())}
    ${step(2, 'Upload certificates', 'As test results come back from the lab, someone on site uploads them.', ['Photos, scans or PDFs.', 'Each certificate is matched to the element it tested.', 'Missing tests for the current stage are listed.'], labVisual())}
    ${step(3, 'Check', 'Every result is compared with its element\'s requirement, and the certificate itself is checked.', ['Cubes below design strength, bars thinner than drawn, weak blocks or soil.', 'Labs not on the accredited list.', 'Reused certificate numbers and dates that don\'t match the stated test age.'], certVisual('C4'))}
    ${step(4, 'Engineer decides', 'Failures and flags go to the supervising engineer with a plain-words explanation.', [`${esc(c.name)} never approves or rejects work itself.`, 'The engineer chooses the next step: a retest, a fresh certificate, or further investigation.', 'The decision and its outcome are recorded.'], certVisual('C7'))}
    ${step(5, 'Sign off the stage', 'When every required test for a stage passes, the engineer signs it off.', ['Foundation, frame and roof, in order.', 'Reminders go out before work moves on.', 'The next stage opens once the previous one is signed off.'], stageVisual())}
    ${step(6, 'Share the file', 'The owner shares the building\'s compliance file with whoever needs it.', ['Regulators, buyers, mortgage lenders and insurers.', 'Every test, result, retest and sign-off, with the source documents.', 'Access can be withdrawn.'], fileVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">Built for Nigerian sites</span>
      <h2>Designed for scanned drawings, paper certificates and busy engineers.</h2>
      <p class="lede">Most of the documents on a Nigerian building site are paper. ${esc(c.name)} has to work with what sites actually have.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Photos are fine.</b> A phone photo of a paper certificate is enough to start a check.</span></li>
      <li>${icon('check')}<span><b>Hand-marked drawings.</b> Requirements are always shown to the engineer to confirm, because extraction from scans has to prove itself in pilots.</span></li>
      <li>${icon('check')}<span><b>Lagos rules first.</b> The three-stage testing regime and accredited lab list are built in. Other states need their own rule sets and will come later.</span></li>
      <li>${icon('check')}<span><b>Periodic tests later.</b> Lagos has said its Certified Structural Integrity Programme would make structural integrity testing mandatory every five years for all buildings (<a class="text-link" href="${CSIP.url}" rel="noopener" target="_blank">${esc(CSIP.source)}</a>). Records for those tests are on our roadmap.</span></li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${stageVisual()}</div>
    <div>
      <span class="label">Why it works best with labs</span>
      <h2>Uploaded certificates are a start. <em>Lab data is better.</em></h2>
      <p class="lede">Checking an uploaded certificate catches a lot, but a determined forger can still produce a convincing one. Results sent directly by accredited labs, or confirmed with the state testing agency, would make verification far stronger. The Lagos State Materials Testing Laboratory says it now gives every sample a unique tracking code (<a class="text-link" href="${LAGOS.url}" rel="noopener" target="_blank">${esc(LAGOS.source)}</a>).</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">${esc(c.name)} has no agreement with any lab or agency yet. Until it does, checks rely on uploaded certificates and the published accredited list.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you check eight certificates for a fictional building, resolve the problems it finds, sign off stages and build the compliance file.')}
`
});

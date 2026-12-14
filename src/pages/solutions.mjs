import { icon, esc, badge, ctaBand, heroCard, certVisual, stageVisual, fileVisual, labVisual } from '../lib.mjs';
import { STATS, CSIP, LAGOS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta, tag = '') => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name} ${tag}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const sealed = STATS[2];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: developers, engineers, lenders, insurers and facility managers',
  crumb: 'Who it\'s for',
  description: `${c.name} is for real estate developers and contractors, supervising structural engineers, mortgage lenders and building insurers, and estate and facility managers, with accredited testing labs to follow.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>One file, <em>everyone who relies on the building.</em></h1>
    <p class="lede">The people who build a building, the engineers who supervise it, and the lenders, insurers and managers who depend on it after all need the same proof. Jump to: <a class="text-link" href="#developers">developers</a>, <a class="text-link" href="#engineers">engineers</a>, <a class="text-link" href="#lenders">lenders and insurers</a>, <a class="text-link" href="#facility-managers">facility managers</a>, <a class="text-link" href="#labs">labs</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'developers', 'crane', 'Developers &amp; contractors',
      'Real estate developers and contractors building homes and offices in Lagos, Abuja and Port Harcourt, especially the small and mid-sized firms that build most Nigerian housing.',
      `A failed test found late can mean demolition. A missing one can mean a sealed site: Lagos sealed ${sealed.figure} in 12 months (<a class="text-link" href="${sealed.url}" rel="noopener" target="_blank">${esc(sealed.source)}</a>). Buyers increasingly ask for proof of quality, and it is scattered across paper.`,
      'Set up each project, upload certificates as they arrive, see problems the same day, and share a finished compliance file with buyers and lenders.',
      'Problems caught while they are cheap to fix, stage tests in order, and a clean file that helps sell units.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=project">Pilot it on a project</a>`)}
    ${seg(c, 'engineers', 'hat', 'Structural engineers &amp; project managers',
      'Consulting structural engineers and project managers who supervise several sites at once.',
      'Checking every certificate against the drawings by hand takes hours, and a weak result on one site can be missed while attention is on another.',
      'See all supervised sites in one place, review flagged results with the source sheet and certificate side by side, record decisions and sign off stages.',
      'Less time matching paper, a clear record of every decision, and fewer surprises.',
      certVisual('C5'), `<a class="arrow-link" href="/contact/?plan=firm">Talk to us about your firm</a>`)}
    ${seg(c, 'lenders', 'bank', 'Mortgage lenders &amp; building insurers',
      'Banks and mortgage lenders financing completed homes, and insurers covering buildings.',
      'They are asked to lend on or insure a building with little evidence of how it was built.',
      'Request a verified building report: the building\'s compliance file, with every test, result and sign-off, and any open issues shown plainly.',
      'Evidence before lending or insuring, instead of a visual inspection alone.',
      fileVisual(), `<a class="arrow-link" href="/contact/?plan=report">Ask about building reports</a>`)}
    ${seg(c, 'facility-managers', 'building', 'Estate &amp; facility managers',
      'Managers of housing estates, office blocks and other buildings that must keep proof of structural integrity.',
      `Lagos has said its Certified Structural Integrity Programme would make structural integrity testing mandatory every five years for all buildings (<a class="text-link" href="${CSIP.url}" rel="noopener" target="_blank">${esc(CSIP.source)}</a>). Records of past tests are often lost.`,
      'Keep each building\'s file, add periodic test results as they happen, and get reminders when the next test is due.',
      'A complete history for every building, ready when the next test or inspection comes.',
      stageVisual(), `<a class="arrow-link" href="/contact/?plan=facility">Talk to us about your buildings</a>`, badge('roadmap', 'Periodic tests: roadmap'))}
    ${seg(c, 'labs', 'flask', 'Accredited testing labs',
      `Materials-testing labs in Lagos, where ${esc(LAGOS.accreditation)}.`,
      'Labs\' genuine certificates sit alongside forged or reused ones, and their results reach the client as paper.',
      'Send results directly into a project\'s file, so they arrive verified and can\'t be altered on the way.',
      'Genuine results stand out, and clients get them faster.',
      labVisual(), `<a class="arrow-link" href="/contact/?plan=lab">Talk to us as a lab</a>`, badge('roadmap'))}
  </div>
</section>

${ctaBand()}
`
});

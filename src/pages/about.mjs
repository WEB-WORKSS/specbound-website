import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, LAGOS } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian construction-tech startup building software that checks whether buildings are being built with the materials their approved designs require.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>A building is only as strong <em>as what went into it.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian construction-tech company building software that checks whether buildings are being built with the materials their approved designs require, and keeps the proof.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>The Building Collapse Prevention Guild recorded ${STATS[0].figure} building collapses in Nigeria between October 1974 and October 2026, with 1,595 deaths; Lagos accounted for 56.6% of them (<a class="text-link" href="${STATS[0].url}" rel="noopener" target="_blank">${esc(STATS[0].source)}</a>). One report puts the losses from collapses documented between 2022 and 2025 at about ₦4.6 trillion, with experts pointing to defective materials, inadequate supervision and cost-cutting (<a class="text-link" href="${STATS[1].url}" rel="noopener" target="_blank">${esc(STATS[1].source)}</a>).</p>
      <p>Regulators are responding. Lagos now requires material tests at the foundation, frame and roofing stages before work continues, and says ${esc(LAGOS.accreditation)}. It sealed ${STATS[2].figure} construction sites in 12 months (<a class="text-link" href="${LAGOS.url}" rel="noopener" target="_blank">${esc(LAGOS.source)}</a>).</p>
      <p class="mb-0">What hasn't changed is the paperwork. Certificates arrive as paper and PDFs and are rarely compared line by line with the drawings. ${c.name} makes that comparison for every result, flags doubtful certificates, and keeps one file per building that the people who rely on it can trust. Global construction platforms record inspections, but they are built and priced for large contractors and don't follow Lagos's testing rules; ${c.name} is built for the small and mid-sized developers who build most Nigerian housing.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make it easy to prove that every building in Nigeria is built to its approved design, and hard to pretend that it is.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>Lagos, ${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Product in development</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot projects, engineers and regulators teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Certificate checking, lab verification, the stage tracker and compliance file, the architecture on AWS, and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Set acceptance rules with supervising engineers, check COREN rules, and run pilots on live Lagos projects to prove extraction from real drawings and certificates.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Lender and insurer reports, results sent directly by accredited labs, periodic structural integrity test records, and rule sets for Abuja and Port Harcourt.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('hat')}</div><h3>Engineers decide</h3><p>We flag and explain. A registered engineer makes every engineering call, and the record shows who made it.</p></div>
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Never hide a failure</h3><p>A failed test stays on file next to what was done about it. A file that only shows passes isn't worth sharing.</p></div>
      <div class="card reveal"><div class="ico">${icon('drawing')}</div><h3>Show the source</h3><p>Every requirement points to its drawing sheet and every result to its certificate, so anyone can check our work.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for pilot projects, supervising engineers, lenders and insurers, and accredited labs in Lagos.')}
`
});

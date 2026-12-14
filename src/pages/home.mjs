import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, certVisual, labVisual, stageVisual, fileVisual, specVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE, LAGOS } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: every building, built to spec`,
  description: `${c.name} is building software that checks material test certificates against a building's approved structural design, verifies the lab, tracks Lagos's three testing stages and builds a compliance file. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot projects wanted</span>
      <h1>Every building, <em>built to spec.</em></h1>
      <p class="lede">${c.name} reads the lab certificates for a building's steel, concrete, blocks and soil, and checks every result against that building's own structural drawings. It flags failures and doubtful certificates, tracks each testing stage, and builds the compliance file that regulators, buyers, lenders and insurers ask for.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional building, fictional labs and sample certificates.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('crane')}Developers &amp; contractors</li>
      <li>${icon('hat')}Structural engineers</li>
      <li>${icon('bank')}Mortgage lenders &amp; insurers</li>
      <li>${icon('building')}Estate &amp; facility managers</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Checked against the design</b><p>Every result is compared with the building's own drawings, not a generic list. ${badge('dev')}</p></div>
      <div class="hl"><b>Doubtful certificates flagged</b><p>Unlisted labs, reused certificate numbers and dates that don't add up. ${badge('dev')}</p></div>
      <div class="hl"><b>Three stages tracked</b><p>Foundation, frame and roof, with reminders before work moves on. ${badge('dev')}</p></div>
      <div class="hl"><b>One file per building</b><p>Every test, result and sign-off, ready to share. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Buildings fail when materials <em>don't match the design.</em></h2>
      <p class="lede">A structural design only works if the concrete is as strong and the steel as thick as the drawings say. Lab certificates are meant to prove it, but they arrive as paper and PDFs, they are rarely compared line by line with the drawings, and a weak result or a doubtful certificate can slip through while work moves on.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${s.figure}</b><p>${esc(s.text)}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>The rules have tightened</h3><p class="muted">Lagos now requires material tests at the foundation, frame and roofing stages before work continues, and says ${esc(LAGOS.accreditation)}. Its testing laboratory reported ${esc(LAGOS.tests)} in one review period (<a class="text-link" href="${LAGOS.url}" rel="noopener" target="_blank">${esc(LAGOS.source)}</a>).</p></div>
      <div><h3>The paperwork hasn't</h3><p class="muted">Developers and engineers still match certificates to drawings by hand, chase labs for missing results, and assemble files for buyers and lenders at the end. A failed cube or a thin batch of bars is cheapest to deal with the day it is found.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From a folder of certificates to a checked file.</h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Certificates are filed, not compared with the drawings result by result.</span></li>
        <li>${icon('x')}<span>Nobody checks whether the lab is accredited or the certificate was reused.</span></li>
        <li>${icon('x')}<span>A failed test is easy to miss while the next floor goes up.</span></li>
        <li>${icon('x')}<span>Stage tests are tracked on paper and WhatsApp.</span></li>
        <li>${icon('x')}<span>Buyers and lenders get whatever paperwork can be found at the end.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Each result is checked against the requirement for its own element.</span></li>
        <li>${icon('check')}<span>Unlisted labs, reused numbers and impossible dates are flagged.</span></li>
        <li>${icon('check')}<span>Failures are raised the day the certificate arrives, in plain words.</span></li>
        <li>${icon('check')}<span>Foundation, frame and roof tests are tracked, with reminders.</span></li>
        <li>${icon('check')}<span>One compliance file per building, with failures and retests kept on record.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, one file per building.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#spec-extraction"><div class="ico">${icon('drawing')}</div><h3>Spec extraction</h3><p class="muted">Reads the structural drawings and specification for the concrete grades, bar sizes, block strength and soil needs of each element.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#certificate-checking"><div class="ico c">${icon('scan')}</div><h3>Certificate checking</h3><p class="muted">Reads each lab certificate and compares every result with the spec: cubes below strength, bars thinner than drawn.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#lab-verification"><div class="ico">${icon('flask')}</div><h3>Lab verification</h3><p class="muted">Checks the lab is on the state's accredited list and flags certificates that look altered or reused.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#stage-tracker"><div class="ico c">${icon('layers')}</div><h3>Stage tracker</h3><p class="muted">Tracks the foundation, frame and roof tests for each project, with reminders before work moves on.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#compliance-file"><div class="ico">${icon('folder')}</div><h3>Compliance file</h3><p class="muted">One shareable file per building, with every test, result and sign-off, for regulators, buyers, lenders and insurers.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample data</h3><p class="muted">Check eight certificates for a fictional four-storey block, resolve the problems and build its file.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>Five steps from drawings <em>to a compliance file.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Load the design</h3><p>Upload the structural drawings and specification for the building.</p></li>
      <li><h3>Upload certificates</h3><p>Add lab certificates as they arrive: photos, scans or PDFs.</p></li>
      <li><h3>Check</h3><p>Each result is compared with its element's spec, and the lab and certificate are verified.</p></li>
      <li><h3>Engineer decides</h3><p>Failures and flags go to the supervising engineer, who makes the call.</p></li>
      <li><h3>Sign off &amp; share</h3><p>Stages are signed off and the file is shared with those who need it.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Certificate checking</span>
      <h2>Not just "pass". <em>Pass against this design.</em></h2>
      <p class="lede">A cube result of 26 N/mm² is fine for a C25 slab and a failure for C30 columns. ${esc(c.name)} matches each certificate to the element it tested, compares every number with what that element's drawings require, and explains any failure in plain words.</p>
      <a class="arrow-link" href="/demo/">Check certificates in the demo</a>
    </div>
    <div class="reveal">${certVisual('C4')}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${labVisual()}</div>
    <div>
      <span class="label">Lab verification</span>
      <h2>Is the certificate itself <em>worth trusting?</em></h2>
      <p class="lede">A result is only as good as the lab and the paper behind it. ${esc(c.name)} checks the issuing lab against the accredited list, and flags certificate numbers already used on another test and dates that don't match the stated test age.</p>
      <a class="arrow-link" href="/product/#lab-verification">How lab verification will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Who it's for</span>
      <h2>For everyone who needs to know a building is sound.</h2>
      <ul class="list-check mt-2">
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#developers">Developers and contractors</a> building in Lagos, Abuja and Port Harcourt.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#engineers">Consulting structural engineers and project managers</a> who supervise sites.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#lenders">Mortgage lenders and building insurers</a> who need proof before they lend or cover.</span></li>
        <li>${icon('check')}<span><a class="text-link" href="/solutions/#facility-managers">Estate and facility managers</a> handling periodic structural integrity tests.</span></li>
      </ul>
    </div>
    <div class="reveal">${stageVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How test certificates are handled today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of handling material test certificates</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Paper files and messaging apps</th><th scope="col">General site-inspection apps</th><th scope="col">Large-contractor construction platforms</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Checks each result against the project's own drawings</th><td>${part('By hand, if at all')}</td><td>${no()}</td><td>${part('Records results; checks vary')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Verifies the lab against the state's accredited list</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Flags reused or altered certificates</th><td>${no()}</td><td>${no()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Follows Lagos's three testing stages</th><td>${part('On paper')}</td><td>${part('As a custom checklist')}</td><td>${part('As a custom workflow')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">One shareable compliance file per building</th><td>${no()}</td><td>${part('Inspection reports')}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Priced for small and mid-sized developers</th><td>${yes('Free, but manual')}</td><td>${yes()}</td><td>${no('Built for large contractors')}</td><td class="col-us">${part('Prices not set')}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads and explains. <em>An engineer decides.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads results and tables from certificates, including photos and scans.</li><li>Reads drawings and specs, and matches each test to the right structural element.</li><li>Compares every number with the requirement, using fixed rules.</li><li>Explains failures in plain words, with the source sheet and certificate.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Approve a building, a stage or a failed result: a registered engineer signs off.</li><li>Decide whether a result passes: the comparison is a fixed rule, not a guess.</li><li>Hide a failure: failed tests stay on file next to their retests.</li><li>Change a certificate or a drawing.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${fileVisual()}<p class="mock-caption">Sample data: a fictional building. No real file is shared from the demo.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Security &amp; responsibility</span><h2>A record people rely on has to be hard to change.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Kept as uploaded</h3><p class="muted">Drawings and certificates are stored with version history, so the original of every document stays on record.</p></div>
      <div class="card reveal"><div class="ico c">${icon('hat')}</div><h3>The engineer's call</h3><p class="muted">${esc(c.name)} flags problems. A registered engineer makes the final decision, and the file records who signed off.</p></div>
      <div class="card reveal"><div class="ico">${icon('share')}</div><h3>Shared on purpose</h3><p class="muted">A file is shared only when the project owner chooses, and access can be withdrawn.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and responsibility</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${specVisual()}</div>
    <div>
      <span class="label">Pricing</span>
      <h2>Priced per project, <em>not per seat.</em></h2>
      <p class="lede">${esc(c.name)} plans to charge developers and contractors per project, scaled by building size; engineering firms a monthly subscription for many sites; and lenders and insurers per verified building report. Prices aren't set yet and will be tested in pilots.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>Lagos, ${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Product in development</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});

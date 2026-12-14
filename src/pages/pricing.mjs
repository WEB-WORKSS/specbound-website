import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: per project, per firm, per building report',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: developers and contractors per project, scaled by building size; engineering firms a monthly subscription; lenders and insurers per verified building report. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced per project, <em>not per seat.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">First pilots</span>
        <h3>Per project</h3>
        <p class="for">Real estate developers and contractors.</p>
        <p><b>One fee per project, scaled by building size</b>, for the checks and the compliance file.</p>
        <ul>${li('Requirements read from your drawings, confirmed by your engineer')}${li('Every certificate checked, and every lab verified')}${li('Foundation, frame and roof stages tracked')}${li('A compliance file to share with buyers and lenders')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=project">Pilot it on a project</a>
      </article>
      <article class="plan">
        <h3>Firm subscription</h3>
        <p class="for">Consulting structural engineers and project managers.</p>
        <p><b>A monthly subscription</b> to supervise many sites.</p>
        <ul>${li('All supervised sites in one place')}${li('Flagged results to review, with source documents side by side')}${li('Decisions and stage sign-offs recorded')}</ul>
        <a class="btn btn-line" href="/contact/?plan=firm">Talk to us</a>
      </article>
      <article class="plan">
        <h3>Verified building report</h3>
        <p class="for">Mortgage lenders and building insurers.</p>
        <p><b>A fee per report</b>, before lending on or insuring a property.</p>
        <ul>${li('The building\'s file: every test, result and sign-off')}${li('Open issues shown plainly')}${li('Shared with you by the owner')}</ul>
        <a class="btn btn-line" href="/contact/?plan=report">Ask about reports</a>
      </article>
      <article class="plan">
        <h3>Lab connection ${badge('roadmap')}</h3>
        <p class="for">Accredited materials-testing labs.</p>
        <p><b>Terms to be agreed</b> with labs that send results directly.</p>
        <ul>${li('Results delivered straight into a project\'s file')}${li('Genuine certificates stand apart from forged ones')}${li('Planned after the first pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=lab">Register interest</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Project checks and compliance file</th><td>Developers and contractors</td><td>Per project, scaled by building size</td><td>Not set</td></tr>
          <tr><th scope="row">Firm subscription</th><td>Engineering firms and project managers</td><td>Monthly, for many sites</td><td>Not set</td></tr>
          <tr><th scope="row">Verified building reports</th><td>Mortgage lenders and insurers</td><td>Per report, before lending or insuring</td><td>Not set</td></tr>
          <tr><th scope="row">Viewing a shared file</th><td>Nobody. The owner shares it</td><td>Regulators and buyers view for free</td><td>Free</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Estate and facility managers keeping records of periodic structural integrity tests would also pay per building; that use is on our roadmap.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>A failed test caught early <em>costs the least.</em></h2>
    </div>
    <p class="lede">This is our assumption, which pilots will test: finding a weak result while the concrete is still accessible is far cheaper than a sealed site, demolition or a collapse, and a clean compliance file can help sell units. We expect our first customers to be developers who already build properly and want to prove it, and the lenders and insurers who rely on their buildings.</p>
  </div>
</section>

${ctaBand()}
`
});

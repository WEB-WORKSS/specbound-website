import { icon } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample data',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: check eight lab certificates for a fictional building against its drawings, resolve failures and flagged certificates, sign off the testing stages and build the compliance file.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check a building's certificates. <em>On sample data.</em></h1>
    <p class="lede">Check eight lab certificates for a fictional four-storey block against its drawings, see what fails and why, ask for retests, sign off the foundation, frame and roof stages, and build the file you would share with a lender.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The building, developer, labs, accredited list, certificates and results are fictional, and the acceptance rules are simplified samples, not engineering criteria. No document is read and no AI runs: each certificate's contents are pre-set. Sharing is simulated and nothing leaves your browser. ${c.name} itself is in development. Your actions are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on a real project?</h2><p>We're looking for Lagos developers and supervising engineers with a building under way for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-hi" href="/contact/?plan=project">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=report">Ask about building reports</a></div>
    </div>
  </div>
</section>
`
});

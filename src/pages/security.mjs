import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, responsibility and data',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep drawings and certificates unaltered, leave every engineering decision with a registered engineer, share files only on purpose and protect project data, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; responsibility</span>
    <h1>A record people rely on <em>has to be hard to change.</em></h1>
    <p class="lede">These are the rules ${esc(c.name)} is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('hat')}</div><h3>The engineer makes the call</h3><p>${esc(c.name)} flags problems and explains them. It never approves a building, a stage or a failed result. A registered engineer decides, and the file records who decided and when.</p></div>
      <div class="card"><div class="ico c">${icon('lock')}</div><h3>Originals are never changed</h3><p>Drawings and certificates are kept exactly as uploaded, with version history. A revised drawing is added as a new version; the old one stays on record.</p></div>
      <div class="card"><div class="ico">${icon('alert')}</div><h3>Failures are never hidden</h3><p>A failed or flagged test stays in the compliance file next to the retest or decision that followed it. A file that has been shared shows open issues plainly.</p></div>
      <div class="card"><div class="ico c">${icon('share')}</div><h3>Shared only on purpose</h3><p>A project's file is private to its team until the owner shares it with a named regulator, buyer, lender or insurer. Access can be withdrawn.</p></div>
      <div class="card"><div class="ico">${icon('users')}</div><h3>Roles, not one shared login</h3><p>Site staff upload, engineers review and sign off, owners share. Each person signs in as themselves, so every action has a name on it.</p></div>
      <div class="card"><div class="ico c">${icon('eye')}</div><h3>Same numbers, same answer</h3><p>Whether a result passes is a fixed comparison with the requirement, not an AI judgement, so a check can always be repeated and explained.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read certificates and Amazon Bedrock to read drawings and explain results. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read results, tables and dates from certificates and specs.</li><li>Suggest which structural element a test belongs to, for a person to confirm.</li><li>Explain a failure in plain words, citing the certificate and drawing sheet.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Decide whether a result passes: that is a fixed rule.</li><li>Approve or sign off anything.</li><li>Edit a certificate, a drawing or a recorded decision.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Structural drawings and specifications</th><td>Reading each element's requirements</td><td>Encrypted, private to the project team, kept with version history</td></tr>
          <tr><th scope="row">Lab certificates</th><td>Checking results and the issuing lab</td><td>Kept as uploaded; never edited</td></tr>
          <tr><th scope="row">Decisions and sign-offs</th><td>A record of who decided what, and when</td><td>Cannot be deleted from a shared file</td></tr>
          <tr><th scope="row">User names, emails and phone numbers</th><td>Sign-in, roles and reminders</td><td>Used only to run the service</td></tr>
          <tr><th scope="row">Shared files</th><td>Proof for regulators, buyers, lenders and insurers</td><td>Shared only by the owner, with named recipients; access can be withdrawn</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real certificate; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Engineering rules.</b> How a tool like this may support engineering judgement under the rules of the Council for the Regulation of Engineering in Nigeria (COREN) still has to be checked, with legal advice, before the first pilot.</span></li>
      <li>${icon('clock')}<span><b>Acceptance criteria.</b> The demo uses simplified sample rules. Real criteria will be set with supervising engineers, against the applicable standards, before any real check.</span></li>
      <li>${icon('clock')}<span><b>Lab and agency data.</b> We have no agreement with any lab or with the state testing agency. Verification relies on uploaded certificates and the published accredited list until we do.</span></li>
      <li>${icon('clock')}<span><b>Personal data obligations.</b> What the Nigeria Data Protection Act 2023 requires for user details and shared files still has to be reviewed with legal advice.</span></li>
      <li>${icon('clock')}<span><b>Certifications.</b> ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about security?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});

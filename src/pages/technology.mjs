import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose, from the concept plan?]
const SERVICES = [
  ['Amazon Textract', 'Extracts results and tables from lab certificates and specification documents, including photos and scans.', true],
  ['Amazon Bedrock', 'Reads drawings and specifications, matches each test to the right structural element, and explains failures in plain words.', true],
  ['AWS Lambda', 'Runs the extraction, comparison and alert pipeline for each upload. The pass/fail comparison is a fixed rule here, not a model output.', true],
  ['Amazon S3', 'Stores drawings, certificates and compliance files with version history, so originals are never overwritten.', true],
  ['Amazon DynamoDB', 'Holds projects, requirements, test results, lab lists, decisions and stage status.', true],
  ['Amazon API Gateway', 'Serves the web app, and connects labs, lenders and insurers to share and receive results.', true],
  ['Amazon Cognito', 'Sign-in for developers, engineers, site staff and file viewers, with separate roles for each.', false],
  ['AWS KMS', 'Manages the keys that encrypt stored drawings, certificates and files.', false],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alerts for the pipeline, and a record of administrative actions.', false]
];

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read certificates, Amazon Bedrock to read drawings and explain failures, Lambda for the checking pipeline, S3 and DynamoDB for storage, and API Gateway for the app and partner connections. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for checking buildings.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no document is read, no AI runs and nothing is uploaded.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a certificate would flow.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 470" role="img" aria-labelledby="arch-t arch-d" font-family="Public Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Site teams, engineers and project owners use the web app, and lenders, insurers and, later, accredited labs connect through Amazon API Gateway, with sign-in through Amazon Cognito. Each upload triggers AWS Lambda, which uses Amazon Textract to extract results from certificates and Amazon Bedrock to read drawings, match tests to structural elements and explain failures. Documents are stored in Amazon S3 with version history, encrypted with AWS KMS, and projects, requirements, results and stage status are kept in Amazon DynamoDB. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5d6773"/></marker></defs>
        <g fill="#fff" stroke="#bfb8aa" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="80" rx="4"/><rect x="20" y="180" width="160" height="66" rx="4"/><rect x="20" y="286" width="160" height="66" rx="4" stroke-dasharray="5 4"/>
          <rect x="220" y="140" width="170" height="66" rx="4"/>
          <rect x="425" y="136" width="170" height="70" rx="4"/>
          <rect x="640" y="20" width="320" height="62" rx="4"/><rect x="640" y="100" width="320" height="62" rx="4"/><rect x="640" y="180" width="320" height="62" rx="4"/><rect x="640" y="260" width="320" height="62" rx="4"/>
          <rect x="220" y="340" width="375" height="62" rx="4"/>
        </g>
        <g font-size="14" font-weight="700" fill="#121820">
          <text x="100" y="72" text-anchor="middle">Web app</text><text x="100" y="210" text-anchor="middle">Lenders &amp; insurers</text><text x="100" y="316" text-anchor="middle">Accredited labs</text>
          <text x="305" y="170" text-anchor="middle">API Gateway</text>
          <text x="510" y="168" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="48" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="128" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="208" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="288" text-anchor="middle">Amazon DynamoDB</text>
          <text x="407" y="368" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5d6773">
          <text x="100" y="92" text-anchor="middle">site team, engineer,</text><text x="100" y="108" text-anchor="middle">project owner</text>
          <text x="100" y="230" text-anchor="middle">shared files, reports</text><text x="100" y="336" text-anchor="middle">send results (later)</text>
          <text x="305" y="190" text-anchor="middle">app and partner access</text>
          <text x="510" y="188" text-anchor="middle">extract · compare · alert</text>
          <text x="800" y="68" text-anchor="middle">results and tables from certificates</text><text x="800" y="148" text-anchor="middle">reads drawings, matches, explains</text>
          <text x="800" y="228" text-anchor="middle">documents and files, versioned</text><text x="800" y="308" text-anchor="middle">projects, specs, results, stages</text>
          <text x="407" y="388" text-anchor="middle">sign-in and roles, monitoring, audit</text>
        </g>
        <g stroke="#5d6773" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 80 C200 80 200 160 218 162"/>
          <path d="M180 213 C200 213 200 180 218 178"/><path d="M180 319 C200 319 200 196 218 194" stroke-dasharray="5 4"/>
          <path d="M390 172 C405 172 405 171 423 171"/>
          <path d="M595 158 C618 158 618 51 638 51"/><path d="M595 165 C620 165 620 131 638 131"/><path d="M595 178 C620 178 620 211 638 211"/><path d="M595 190 C618 190 618 291 638 291"/>
        </g>
        <g fill="#c2410c" font-size="11" font-weight="700"><text x="20" y="450">All services: Proposed · Dashed: future connection · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scan')}</div><h3>Read with AI, judge with rules</h3><p>Textract and Bedrock read documents and match tests to elements. Whether a result passes is a fixed comparison in Lambda, so the same numbers always give the same answer.</p></div>
      <div class="card reveal"><div class="ico">${icon('hat')}</div><h3>A person confirms</h3><p>Requirements read from drawings are confirmed by the engineer before they are used, and every failure goes to the engineer to decide. Nothing is approved automatically.</p></div>
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Originals never change</h3><p>Every drawing and certificate is kept as uploaded, with version history, so the file shows exactly what was checked and when.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Extraction from real drawings</h3><p class="muted mb-0">Many drawings are scanned or marked by hand. We haven't measured how accurately requirements can be read from them; the pilots will, and the engineer confirms every requirement in the meantime.</p></div>
      <div class="card"><h3>Lab data access</h3><p class="muted mb-0">Checks are much stronger with results sent directly by accredited labs or confirmed with the state testing agency. We have no agreement with either yet.</p></div>
      <div class="card"><h3>The accredited list</h3><p class="muted mb-0">Lab verification depends on a current list of accredited labs. How it is published and kept up to date still has to be confirmed with the state.</p></div>
      <div class="card"><h3>Rules outside Lagos</h3><p class="muted mb-0">Testing rules differ by state. Each new state needs its own rule set, checked with local engineers, before ${esc(c.name)} is offered there.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for pilot projects in Lagos, supervising engineers to shape the rules, and accredited labs open to sending results directly.')}
`
});

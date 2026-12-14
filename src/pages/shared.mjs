// Published industry figures used on the site. Each was checked against the
// linked page on 13 Dec 2026. They describe Nigerian construction, not
// Specbound's results.

const G_COLLAPSE = 'https://guardian.ng/property/why-repeated-probes-fail-to-end-building-collapses/';
const G_SEALED = 'https://guardian.ng/news/lagos-seals-827-construction-sites-in-crackdown-on-building-collapse-risks/';

export const STATS = [
  { figure: '843', text: 'building collapses recorded in Nigeria between October 1974 and October 2026, with 1,595 deaths, according to the Building Collapse Prevention Guild. Lagos accounted for 56.6% of them.', source: 'The Guardian (Nigeria), Nov 2026', url: G_COLLAPSE },
  { figure: '₦4.6trn', text: 'estimated lost to building collapses documented between 2022 and 2025. Experts cited defective materials, inadequate supervision and the push to cut costs.', source: 'Daily Trust via AllAfrica, Nov 2026', url: 'https://allafrica.com/stories/202611030534.html' },
  { figure: '827', text: 'construction sites sealed in Lagos in 12 months, as the state enforces material tests at the foundation, frame and roofing stages before work can continue.', source: 'The Guardian (Nigeria), Jun 2026', url: G_SEALED }
];

export const LAGOS = {
  url: G_SEALED,
  source: 'The Guardian (Nigeria), 1 Jun 2026',
  tests: '7,077 steel destructive tests and 5,959 concrete tests',
  accreditation: 'only labs that pass bi-annual proficiency assessments may issue test certificates the Lagos State Government recognises'
};

export const CSIP = { url: 'https://gazettengr.com/?p=478772', source: 'Gazette / News Agency of Nigeria, Jun 2026' };

export const SOURCE_NOTE = 'These figures describe building collapse and construction regulation in Nigeria. They are not results achieved by Specbound, which has no customers yet.';

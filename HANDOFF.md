# Specbound website: handoff

This site was built from *Specbound: Business concept* (13 Dec 2026). The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `specbound.site` | A registrar check on 13 Dec 2026 showed it **available** at US$1.98 for the first year. It has **not been bought**. Buy it, or give me the domain you will use. It should match the email on your AWS application. |
| **Business email** | `hello@specbound.site` | A working value only. It must be a real mailbox on that domain. |
| **Founders** | Jerry Nathaniel, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Company LinkedIn** | none | The concept could not verify `linkedin.com/company/specbound`; the suggested alternative is `specbound-ng`. Add the URL once the page exists. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |
| **Name** | Specbound | The concept found no company called Specbound, but similar names in the same field (Specset, SpecBooks). It advises a trademark check. |

## 2. Decisions and checks

- **Engineering responsibility (most important).** The site says throughout that Specbound flags problems and a registered engineer makes every decision. The Terms have an "Engineering responsibility" section saying Specbound does not certify, approve or guarantee any building. Check this with a lawyer, and check the COREN rules on engineering judgement, as the concept advises.
- **Acceptance rules.** The demo uses simplified **sample** rules, each labelled as a sample on screen:
  - concrete: the average must reach the grade, and the lowest result may be at most 3 N/mm² below it
  - steel: bars may be at most 4.5% under nominal mass, and must reach the yield strength
  - blocks and soil: the average must meet the stated requirement

  Real criteria must come from supervising engineers and the applicable standards.
- **Lab and agency data.** The site says there is no agreement with any lab or with the state testing agency, and that verification relies on uploaded certificates until there is one.
- **Prices.** The concept marks prices as assumptions, and the site says **prices are not set**. Four plans are shown:
  - per project, for developers and contractors
  - a firm subscription, for engineering firms
  - a verified building report, for lenders and insurers
  - a lab connection, marked *Roadmap*

  Facility managers are mentioned under per-building pricing, also on the roadmap.
- **AWS status.** The concept's six services are all marked *Proposed*:
  - Textract
  - Bedrock
  - Lambda
  - S3
  - DynamoDB
  - API Gateway

  I added three more, also *Proposed*:
  - Cognito (sign-in and roles)
  - KMS (encryption keys)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change.
- **Commitments not in the concept.** These are labelled on the site as design commitments. Confirm you are happy to stand behind them:
  - the AI never decides pass or fail; that is a fixed rule
  - originals are never edited
  - failed tests stay in the file next to their retests
  - files are shared only with recipients the owner names, and access can be withdrawn
- **Personal data.** The site promises a review under the Nigeria Data Protection Act 2023 before the first pilot.
- **Legal review.** Have a lawyer review the Privacy Policy and the Terms.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 13 Dec 2026:

- **843 building collapses** in Nigeria between October 1974 and 10 October 2026, with **1,595 deaths**, recorded by the Building Collapse Prevention Guild. **Lagos accounted for 56.6%** of them (The Guardian, 30 Nov 2026). The concept says "over 55%", citing ICIR's 2025 report; the site uses The Guardian's newer figure.
- **About ₦4.6 trillion** lost to collapses documented between 2022 and 2025, with experts citing defective materials, inadequate supervision and cost-cutting (Daily Trust via AllAfrica, 2 Nov 2026).
- From the Lagos State Materials Testing Laboratory (The Guardian, 1 Jun 2026):
  - **827 Lagos sites sealed in 12 months**
  - the **three-stage testing** rule (foundation, frame, roofing)
  - only labs that pass **bi-annual proficiency assessments** may issue recognised certificates
  - **7,077 steel destructive tests and 5,959 concrete tests** in the review period
  - every sample now gets a **tracking code**
- Lagos's Certified Structural Integrity Programme **would make** structural integrity testing mandatory **every five years** (Gazette / News Agency of Nigeria, 18 Jun 2026). The site describes this as announced, not as law in force.

**Not used:**

- Competitor names: Procore, SafetyCulture, Fieldwire and Specset. The comparison table compares ways of working instead: paper files and messaging apps, general site-inspection apps, and large-contractor construction platforms.

**The demo** says on screen that everything in it is fictional:

- a fictional building: Palm Grove Terraces, Block C, by Harbourline Homes
- fictional labs: Eko Materials Lab, Marina Testing Services and QuickCheck Labs
- a fictional accredited list
- certificates whose contents are pre-set, with no document read and no AI
- sharing that is simulated

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Specbound · www.specbound.site · hello@specbound.site
- founded 2026 · product in development · no customers · first market Lagos, Nigeria
- AWS services proposed only · prices not set

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.

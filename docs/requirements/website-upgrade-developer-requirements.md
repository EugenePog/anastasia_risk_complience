# Website Upgrade: developer requirements (22 December 2026)

> Text copy of `website-upgrade-developer-requirements.docx`, for reading and searching. Text that exists only in its 21 screenshots is typed out under "Screenshot text". The .docx is the source of truth.
> It mixes the original brief with later review comments. Where they conflict, the later comment was applied. See `../design/sitemap.md` for the result and `../launch-checklist.md` for what still needs the owner.

Website Upgrade 

Current website: https://anastasiia-portfolio.eugene-pogulij.workers.dev/

Version: 1.0 | 22 December 2026

Purpose: Implementation brief for the existing portfolio website, not a new website from scratch.

Restore a short project objective before the priorities: “Transform the portfolio into a credible executive personal brand that attracts senior risk and governance leadership opportunities, professional collaborations with founders and business leaders, and conference speaking invitations.” Every page should have one primary purpose. Update the version/date after the client approves the final copy.

Priority definitions: P0 = launch-critical; P1 = high-impact next release; P2 = enhancement dependent on assets/content.

# 2. Information architecture

Replace the existing top navigation with the following. Route paths are recommendations; preserve existing anchor URLs or redirect them where applicable.

| Navigation | Proposed path | Purpose |
|---|---|---|
| Home | / | Executive positioning and evidence of impact |
| About | /about | Leadership story, career chronology, credentials |
| Leadership & Impact | /leadership | Case-study index and case detail pages |
| Expertise | /expertise | six strategic areas of expertise |
| Insights hub | /insights hub | Original articles and AI Risk Series |
| Contact | /contact | Executive opportunities, speaking and collaboration |

Navigation: add a dedicated Speaking page (/speaking) between Expertise and Insights. Correct “/insights hub” to “/insights” (no spaces). Use the menu label “Insights”; keep “Insights hub” as the page description if desired. Recommended order: Home, Leadership & Impact, Expertise, About, Speaking, Insights, Contact. Preserve old links. Founder enquiries belong under professional collaborations, not an implied consultancy offering.

Use dedicated routes if the framework makes that practical. Maintain all legacy links and existing anchor functionality with redirects, route aliases or anchor mappings. Show active navigation state, mobile menu, site-wide footer, LinkedIn and Instagram links. Use one primary navigation language: English. No dead-end buttons or placeholder content.

# 3. Functional requirements and acceptance criteria

## R01 — Replace homepage positioning (P0)

Location: Homepage hero. Replace current broad headline and introductory paragraph with a tighter executive proposition.

Copy to implement:

- Eyebrow: AI GOVERNANCE | ENTERPRISE RISK | REGULATORY STRATEGY | CORPORATE INTEGRITY
- H1: Risk leadership for global businesses navigating complexity.
- The selected eyebrow and H1 work well together; retain both. Keep the hero restrained. Add two prominent links beside the introduction: “Explore my leadership impact” → /leadership and “Invite me to speak” → /speaking. A recruiter should reach the career journey and CV through About in one click. The four expertise labels may wrap naturally on mobile instead of being forced onto one compressed line.
- Add photo to Portrait placeholder and make rectangular editorial-style portrait. Use responsive portrait crops without cutting off the face; provide descriptive alt text. Serve optimised WebP/AVIF where appropriate, with width/height to avoid layout shift. On desktop, use an editorial two-column hero; stack text and portrait on mobile. 
-  Change the name typography
- A sophisticated serif font matching the main homepage headline.
- White lettering.
- Greater readability and visual authority.
- Removing the handwritten style 
- Replace “AI | TECH | FINANCE” to RISK LEADERSHIP ACROSS TECH & FINANCE 
- Consider “Global Risk & Governance Leader” beneath the name rather than “RISK LEADERSHIP ACROSS TECH & FINANCE”: it identifies the individual more clearly, while the H1 and eyebrow already communicate sector and expertise. Use the actual approved portrait; remove the heavy circular frame, city skyline and distracting dotted background; keep an understated navy backdrop and white or champagne typography.
- Introduction: I am an international risk and governance leader with 18+ years of experience across global technology, financial services and legal practice. My career spans building risk and compliance functions from the ground up, serving on the Executive Committee of Mercedes-Benz Bank and leading risk initiatives through complex business transformation at Booking.com. I bring together strategic risk management, AI governance, regulatory strategy and corporate integrity to enable responsible innovation, sustainable growth and confident executive decision-making.
The 18+ years claim must be consistent across the hero, dashboard, About, biography and SEO (currently 17+ in some places). 

R02 — Add executive impact dashboard (P0)

Location: Immediately below the homepage hero and credibility strip.

Create a reusable metrics grid (up to six featured values, 3 columns desktop, 2 mobile). Suggested content:

| Value | Label |
|---|---|
| 18+ | Years of international professional experience |
| Global coverage | Global regions covered: EMEA, APAC, North America |
| AI Governance by Design | Enabling responsible AI adoption through risk governance and customer safeguards |
| ~€20M | Estimated fraud losses prevented |
| 0 → 1 | Risk & compliance function built from the ground up |

Impact dashboard: use six cards in a 3×2 desktop grid (2 columns on mobile). Suggested final labels: “18+ — Years of international experience” (verify); “3 — Global regions: EMEA, APAC and North America”; “~€20M — Estimated fraud losses prevented”; “0 → 1 — Risk & compliance function built from the ground up”; “Responsible AI at Scale — AI risk governance and customer safeguards”; “11 — Professionals under operational leadership” (Mercedes-Benz Bank; use 15 only if independently confirmed as peak team size). Link metrics to case evidence and preserve the estimated loss qualifier. A qualitative AI card is appropriate if a verified numerical AI metric is not available.

## R02 — Upgrade the Leadership & Impact section (P0 foundation; P1 case rollout)

Location: /leadership and /leadership/{slug}.

## Replace wording to 

## ‘Leadership & Impact

## Building capabilities. Leading transformation. Delivering measurable impact.

A selection of leadership achievements across enterprise risk, AI governance, regulatory strategy and corporate integrity. These case studies demonstrate how I translate complex business challenges into effective governance, stronger organisational resilience and tangible business value.’ 

## Redesign the Leadership & Impact section using a premium executive editorial aesthetic. Preserve the existing navy, ivory and champagne-gold colour palette. Introduce a clear typographic hierarchy, generous white space and a responsive case study grid. Feature four flagship case studies representing financial impact, function building, AI governance and corporate integrity, followed by access to the full case study portfolio. Avoid excessive decoration, generic imagery, heavy shadows and unnecessary animations. 

- Resolve the contradiction: four flagship cards, not three. I recommend featuring responsible AI (Booking.com), fraud loss avoidance (Booking.com), 0→1 governance (SberMarket) and integrated second-line leadership (Mercedes-Benz Bank). Other cases appear in the full case index; ongoing global B2B integration can be highlighted as the current transformation case. Use concise homepage teasers instead of the full case narratives. Display the full text only on dedicated detail pages. The long design instruction above should be regular body text rather than a heading.
## Build a reusable case-study index and detail template:

Index: 3 featured cards, followed by remaining cases; show company/context, headline, substantiated outcome or scope and a link to read the case.

Detail page: business challenge, leadership mandate, strategic approach, complexity, business impact, status, related case(s), and link to contact.

Present metrics in context and distinguish completed work from ongoing work. Allow company anonymisation when confidentiality requires it.

Optional filters: AI & digital regulation, enterprise risk, ethics & compliance, operational resilience, legal & commercial governance. Only include filters if sufficient content exists.

Initial case inventory (preserve or expand existing stories, not new achievements):

Case template standard: company, date/context, verified metric or scope, outcome-led headline, business challenge, leadership mandate, strategic approach, measurable outcome and status. Assign unique stable case IDs/slugs and mark each as completed or ongoing. Use the same source record for flagship cards and strategic initiative cards so facts cannot diverge.

| ID | Case | Evidence to retain |
|---|---|---|
| C01 | Booking.com — global B2B business division  /  / Leading Risk Governance for new Global Business B2B Integration | Business challenge / Governing a complex cross-brand business integration while maintaining effective risk oversight, SOX and DMA compliance, operational continuity and clear accountability. / Leadership mandate / Lead risk governance activities supporting global B2B integration, embedding risk considerations into transformation planning and leadership decision-making. / Strategic approach / - Coordinate risk assessments across integration workstreams. / - Identify material and emerging risks, business impacts and cross-functional dependencies. / - Align risk ownership, mitigation priorities and escalation mechanisms. / - Embed internal control considerations into the integration design. / - Establish consolidated risk visibility for leadership. / Business impact / Enable risk-informed leadership decisions, strengthen accountability across integration workstreams and support a more controlled and resilient business transformation. |
| C02 | SBERMARKET | DIGITAL COMMERCE /  / 0 → 1 / Risk & compliance function established during unprecedented geopolitical and regulatory uncertainty / Building Enterprise Risk & Compliance Governance in a Highly Volatile Environment / | Business challenge / Establishing a risk and compliance function within a rapidly developing digital commerce business in 2022, against a backdrop of geopolitical disruption, escalating international sanctions and rapidly evolving regulatory requirements. / Leadership mandate / As Head of Risk Management & Compliance, build the function from scratch while addressing emerging risks, regulatory uncertainty and evolving business needs. / Strategic approach / - Established the risk and compliance operating model during a period of significant external uncertainty. / - Developed risk assessment, reporting and escalation frameworks. / - Embedded risk management and compliance controls into digital business operations. / - Established corporate ethics standards, policies and the Code of Conduct. / - Built governance capabilities designed to adapt to a rapidly changing risk environment. / Business impact / Established a formal risk and compliance capability during a period of extraordinary geopolitical and regulatory disruption, strengthening organisational accountability, risk visibility, regulatory responsiveness and business resilience. |
| C03 | J.P. Morgan  /  / Zero AML deviations /  / Strengthening Financial Crime Governance Within a Global Financial Institution | Business challenge / Maintaining effective financial crime governance within a complex, highly regulated international banking environment, while ensuring alignment between global compliance standards, local regulatory requirements and evolving financial crime risks. / Leadership mandate / As Vice President and Head of Global Financial Crimes Compliance, led the department and served as Money Laundering Reporting Officer (MLRO) and local Sanctions Officer for the CIS market. / Held responsibility for AML, counter-terrorist financing and sanctions governance, including the effectiveness of associated systems, controls and processes across all lines of business. / Strategic approach / - Led AML, counter-terrorist financing and sanctions compliance governance. / - Strengthened financial crime policies, procedures, standards and internal controls in line with regulatory requirements. / - Maintained risk-based assessments covering customers, products and services, including AML and anti-corruption risks. / - Coordinated with EMEA Compliance teams on regulatory requests, compliance reviews, self-assessments and issue remediation. / - Ensured timely investigation of internal suspicious activity reports. / - Led and developed the Global Financial Crimes Compliance team. / - Strengthened employee awareness through targeted AML and compliance training. / - Established relationships with financial industry representatives to exchange emerging risk insights and market best practices. / Business impact / Strengthened financial crime governance, regulatory preparedness and operational control effectiveness, ensuring alignment between local regulatory obligations and global compliance standards. / Successfully passed internal audit with no deviations identified in AML processes. |
| C03 | Mercedes-Benz Bank | EXCOM MEMBER /  / 10+ / Compliance dialogues with independent sales provider owners / 0 → 1 / Compliance & Information security team built from scratch / Leading Integrated Governance and Operational Resilience Across Financial Services | Business challenge / Establishing a robust, internationally aligned governance environment across three regulated financial services businesses while managing evolving regulatory requirements, non-financial risks and unprecedented operational disruption during the COVID-19 pandemic. / Leadership mandate / As Head of Compliance & Information Security and Executive Committee member, reporting to the CFO, led multidisciplinary governance responsibilities across banking, leasing and factoring. / Built the compliance team from the ground up and provided operational leadership across AML, Internal Control and Internal Audit teams, comprising 11 professionals. Served as Data Protection Officer, led the Information Security team and directed business continuity management during the pandemic. / Strategic approach / - Led the implementation of a globally certified Compliance Management System, including sanctions controls. / - Established governance mechanisms for regulatory, compliance, reputational and other non-financial risks. / - Oversaw AML, sanctions compliance and internal control activities. / - Led data protection governance, addressing local legislation and GDPR requirements. / - Managed information security risks and related governance activities. / - Supported successful regulatory supervisory inspections conducted by the Central Bank of Russia. / - Led business continuity management during COVID-19, enabling all employees and business processes across three legal entities to transition to remote operations for the first time. / - Automated compliance risk management processes. / - Extended ethics, anti-corruption and data protection governance to independent sales partners. / Business impact / Established a multidisciplinary governance capability across three financial services businesses, strengthening regulatory preparedness, operational resilience, risk oversight and corporate integrity. / Successfully navigated Central Bank supervisory requirements and enabled an unprecedented transition to remote operations during the COVID-19 pandemic, supporting business continuity across all three legal entities. / |
| C04 | DORMA | REGIONAL LEGAL & COMPLIANCE GOVERNANCE / 46% / Reduction in deal approval time through digital, audit-ready governance / Accelerating Business Operations Through Digital Governance and Regional Risk Management / | Business challenge / Providing effective legal, regulatory and compliance oversight across three distinct markets while supporting commercial activities and improving the efficiency of business approval processes. / Leadership mandate / As Regional Legal Counsel for Russia, Ukraine and Belarus, provided comprehensive legal and compliance support across regional business operations, advised on commercial and regulatory risks and led the Regional Compliance Committee. / Strategic approach / - Designed and implemented a digital, audit-ready deal approval process, improving efficiency, transparency and traceability. / - Strengthened regional compliance governance through regular market risk assessments, monitoring activities and reviews of internal audit findings. / - Led the Regional Compliance Committee, supporting cross-functional alignment on compliance and risk priorities. / - Managed complex legal and regulatory matters, including engagement with competition authorities. / - Successfully negotiated a pre-trial resolution of an antitrust dispute without financial cost to the business. / - Strengthened organisational risk awareness through training and development of more than 200 employees. / Business impact / Reduced deal approval time by 46%, accelerating commercial operations while strengthening governance and audit readiness. / Established more structured regional compliance oversight, enhanced employee risk awareness and successfully resolved a regulatory dispute without financial cost to the organisation. / |
| C05 | AIR FRANCE–KLM | REGIONAL LEGAL & REGULATORY GOVERNANCE  /  / Up to 20%  / Reduction in legal costs within two years /  / Protecting Business Value Through Strategic Legal and Regulatory Governance | Business challenge / Providing effective legal, regulatory and compliance oversight across multiple international markets while protecting corporate interests, managing legal costs and supporting commercial operations. / Leadership mandate / As the sole Regional Legal Counsel covering Russia, Ukraine, Armenia and Tajikistan, led legal, compliance and regulatory risk activities across five legal entities. / Advised the business on commercial transactions, business models, advertising campaigns, operational processes, regulatory requirements and litigation. / Strategic approach / - Led regional legal and regulatory risk assessments across four international markets. / - Represented the business during regulatory inspections and audits. / - Strengthened litigation management and coordination of external legal counsel. / - Conducted comprehensive legal research, historical ownership analysis and review of relevant court practice to establish a strong legal position for recovering the KLM.ru domain name. / - Developed and led negotiations with the existing domain holder, securing its return without an acquisition payment. / - Embedded legal and regulatory risk considerations into commercial and operational decision-making. / Business impact / Successfully recovered the KLM.ru domain name without payment, delivering estimated cost avoidance of approximately €100,000 and restoring control over an important digital brand asset. / Reduced legal costs by up to 20% within two years and successfully managed four regulatory audits, strengthening regional regulatory preparedness and protecting business value. / |

Case inventory corrections before implementation:

C01 Booking.com: title “Leading Risk Governance Through Global Business Integration”; status “Ongoing.” Distinguish your risk governance mandate from ownership of the overall integration; verify that specific SOX/DMA references are approved for disclosure. Describe evolving results as intended/current contributions, not completed benefits.

C02 SberMarket: retain 0 → 1 and the 2022 context of rapidly evolving sanctions/regulation; do not make a comparative geopolitical ranking. Confirm the timeframe of the function build.

C03 J.P. Morgan: feature “No AML process deviations identified during internal audit” rather than a blanket “Zero AML deviations.” The Central Bank inspection is a separate achievement at Mercedes-Benz Bank unless separately confirmed for J.P. Morgan. Define MLRO on first use and distinguish local CIS sanctions responsibility from global department naming.

C04 Mercedes-Benz Bank (currently duplicated ID C03): feature “3 legal entities — integrated second-line governance across banking, leasing and factoring.” Explicitly include compliance, AML, sanctions, privacy/DPO and information security, 11 professionals under operational leadership, successful Central Bank inspection and first-time remote operations across three entities during COVID-19. Support with up to 30% workload reduction, 99% awareness (Gallup survey), 600+ training participants and 10+ compliance dialogues. Confirm exact certification name; distinguish operational coordination of Internal Audit from independent third-line accountability.

C05 DORMA (currently C04): 46% reduction in deal approval time; describe the antitrust outcome as a pre-trial resolution without settlement payment, unless total costs are documented.

C06 Air France–KLM (currently C05): use up to 20% legal cost reduction in two years and/or ~€100K estimated cost avoidance for KLM.ru recovery; note four successful regulatory audits, four markets and five legal entities. Domain returned without an acquisition payment, rather than a claim of no incidental costs.

Add dedicated case records for AI governance and payment fraud prevention, with verified scope, personal contribution and confidentiality-approved details. A strategic initiative can link to an existing case without duplicating an entire page.

## Update ‘More selected work’ section:

Replace the existing More Selected Work section with a Selected Strategic Initiatives section. Introduce a responsive grid of compact, consistently styled initiative cards, each containing the company name, featured achievement and short description of business value.

Prioritise AI governance, enterprise risk, regulatory readiness and operational resilience. Use champagne-gold typography for featured achievements and dark navy for supporting descriptions. Display three columns on desktop, two on tablet and one on mobile. Link each initiative to a dedicated case study where available. Minimise duplication with flagship case studies and homepage impact metrics.

The screenshots must not be the only content source. Supply editable structured text for all eleven initiative cards (company, metric/headline, title, description, tags, case URL). Recommended order and concise copy:

1. Booking.com — Responsible AI at Scale | AI Governance & Responsible Innovation: Embedding risk assessment, second-line oversight, accountability and customer safeguards into AI-enabled customer service.

2. Booking.com — ~€20M | Financial Risk Mitigation & Fraud Prevention: Strengthening payment risk controls, contributing to estimated loss avoidance of approximately €20 million.

3. Mercedes-Benz Bank — Integrated Second Line of Defence | Executive Governance: Leadership across compliance, AML, sanctions, privacy and information security across three financial services businesses.

4. Booking.com — 60+ stakeholders / 15 functions | Enterprise Risk Assessment: Translating material risks into clear ownership, prioritised mitigation and executive insights.

5. Mercedes-Benz Bank — 3 legal entities | Business Continuity & Operational Resilience: Leading the first transition to remote operations across all three entities during COVID-19.

6. Booking.com — EU Regulatory Readiness | Digital Regulation: Translating evolving digital regulatory requirements into practical governance and controls.

7. Booking.com — 5 strategic vendors | Third-Party Risk Governance: Strengthening outsourcing oversight, control assurance and remediation.

8. Mercedes-Benz Bank / DORMA — Up to 30% / 46% | Compliance Transformation & Automation: Reducing manual compliance workload by up to 30% and deal approval time by 46%, respectively.

9. Mercedes-Benz Bank / J.P. Morgan — 99% awareness / No AML audit deviations | Corporate Integrity & Financial Crime Governance: Distinct achievements at two employers; identify which evidence belongs to which organisation.

10. Air France–KLM — ~€100K estimated cost avoidance | Strategic Digital Asset Recovery: Securing the return of KLM.ru without an acquisition payment through legal analysis and negotiation.

11. DORMA — Successful pre-trial resolution | Antitrust Risk Mitigation: Resolving an antitrust dispute without settlement payment through strategic negotiation.

Minimise repeated homepage metrics; if an initiative duplicates a flagship case, the card should link to that case rather than create a separate story.

add

> **Screenshot text:** BOOKING.COM / Responsible AI at Scale / AI Governance & Responsible Innovation / Embedding risk assessment, second-line oversight, accountability and customer safeguards into AI-enabled customer service. Supporting responsible AI adoption through cross-functional governance and regulatory readiness. / Tags: AI risk assessment; Responsible innovation; AI safeguards

> **Screenshot text:** BOOKING.COM / 60+ Stakeholders · 15 Functions / Enterprise Risk Assessment / Leading a cross-functional global risk assessment, translating material exposures into prioritised mitigation plans, clear accountability and actionable insights for executive decision-making. / Tags: Enterprise risk; Risk prioritisation; Executive reporting

> **Screenshot text:** MERCEDES-BENZ BANK / 3 Legal Entities / Business Continuity & Operational Resilience / Leading business continuity during COVID-19, enabling the first-ever transition to remote operations across banking, leasing and factoring, covering all employees and business processes. / Tags: Crisis leadership; Business continuity; Operational resilience

> **Screenshot text:** BOOKING.COM / EU Regulatory Readiness / Digital Regulation & Regulatory Transformation / Translating evolving European digital regulatory requirements into practical governance, risk assessments, business accountability and operational controls. / Tags: Digital regulation; Regulatory strategy; Governance

> **Screenshot text:** AIR FRANCE–KLM / ~€100K Estimated Cost Avoidance / Strategic Digital Asset Recovery & Legal Negotiation / Successfully secured the return of the KLM.ru domain name without an acquisition payment through comprehensive legal research, analysis of ownership history and court practice, development of a strong legal position and strategic negotiations. Restored corporate control over a valuable digital brand asset while avoiding significant acquisition costs. / Tags: Strategic negotiation; Digital asset protection; Dispute resolution; Cost avoidance

> **Screenshot text:** DORMA / Successful Pre-Trial Resolution / Antitrust Risk Mitigation & Regulatory Negotiation / Successfully negotiated a pre-trial resolution of a dispute with the antitrust authority through legal analysis, strategic negotiation and direct regulatory engagement. Protected corporate interests, mitigated potential regulatory and financial exposure, and secured a resolution without a settlement payment or the need for litigation. / Tags: Antitrust compliance; Regulatory engagement; Strategic negotiation; Dispute resolution; Financial risk mitigation

> **Screenshot text:** MERCEDES-BENZ BANK | EXECUTIVE COMMITTEE / Integrated Second Line of Defence / Executive Leadership Across Non-Financial Risk & Governance / Led the entire second line of defence across three financial services businesses — banking, leasing and factoring — with responsibility for compliance, AML, sanctions, data privacy and information security governance. Established integrated risk oversight, strengthened cross-functional accountability and aligned local regulatory requirements with global corporate governance standards. Represented non-financial risk and compliance matters at Executive Committee level, supporting informed strategic decision-making and organisational resilience. / Tags: Second line of defence; Executive leadership; Non-financial risk; AML & sanctions; Data privacy; Information security; Regulatory governance

## Design requirements 

use the same dark navy #171C2F cards for every initiative, with champagne-gold #DBC6A1 highlights, white title and soft-white description. The earlier three-column rule conflicts with the later two-column rule; adopt two columns on desktop and one on mobile for this section (not the expertise grid), with matching heights per row only where that does not cause excessive blank space. Use expertise tags sparingly, not as disabled buttons. Order conveys priority.

## Update ‘Expertise’ section into 

> **Screenshot text:** RESPONSIBLE INNOVATION / AI Governance & Emerging Technology Risk / Enabling organisations to adopt AI responsibly by embedding effective governance, accountability, regulatory readiness and risk-based oversight into technology development and deployment. / Core capabilities: AI governance frameworks; AI use-case risk assessments; AI regulatory readiness; Customer safeguards and monitoring; Second-line oversight of AI-enabled solutions / Business value: responsible innovation, customer trust and informed AI adoption.

> **Screenshot text:** STRATEGIC RISK LEADERSHIP / Enterprise Risk & Executive Governance / Building and strengthening enterprise-wide governance capabilities that enable executive leadership to understand material risks, establish priorities and make confident strategic decisions. / Core capabilities: Enterprise risk management frameworks; Risk appetite, tolerance and key risk indicators; Executive and board-level risk reporting; Risk assessment and mitigation strategies; Second-line operating model design; Building risk functions from the ground up / Business value: strategic clarity, effective accountability and scalable governance.

> **Screenshot text:** SCALABLE BUSINESS GROWTH / Business Transformation & Operational Resilience / Leading risk through complex organisational change, international business integration and operational disruption, while supporting business continuity and sustainable growth. / Core capabilities: Cross-border business integration; Risk governance during business transformation; Business continuity and crisis management; Third-party risk and outsourcing governance; Internal controls and SOX; Process optimisation and governance automation / Business value: controlled transformation, operational resilience and greater efficiency.

> **Screenshot text:** REGULATORY CONFIDENCE / Regulatory Strategy & Compliance Transformation / Helping international businesses anticipate regulatory change, establish effective compliance governance and translate complex legal obligations into practical business requirements. / Core capabilities: Regulatory readiness and impact assessment; Compliance management systems; Regulatory engagement and inspections; EU digital regulation; Financial services compliance; Cross-border legal and regulatory governance / Business value: regulatory confidence, reduced uncertainty and preparedness for expansion.

> **Screenshot text:** CORPORATE TRUST / Corporate Integrity & Financial Crime Governance / Establishing governance programmes that protect corporate reputation, strengthen organisational integrity and mitigate financial crime risks across global operations. / Core capabilities: Ethics and corporate integrity programmes; AML, counter-terrorist financing and sanctions; Fraud risk prevention and mitigation; Anti-bribery and anti-corruption; Speak-up, investigations and conflicts of interest; Ethical culture and employee awareness / Business value: stronger corporate trust, reduced financial exposure and reputational protection.

> **Screenshot text:** DIGITAL TRUST / Information Security, Privacy & Technology Governance / Strengthening executive oversight of technology and data-related risks through effective information security governance, privacy accountability and risk-based internal controls. / Core capabilities: Information security risk governance; Data protection and GDPR; Data Protection Officer experience; Privacy-by-design governance; Technology and ERP control oversight; Access controls and segregation of duties governance / Business value: digital trust, stronger control environments and responsible use of technology.

## Design requirements 

- Retain the premium dark navy, champagne-gold and white colour palette.
- Replace the existing asymmetrical two-column layout with six equally weighted expertise cards.
- Display a three-column, two-row grid on wide desktop screens.
- Place AI governance first and enterprise risk second.
- Highlight the business value statement at the bottom of every card.
- Remove decorative numbering such as 01, 02, 03 and 04.
- Use expandable content on mobile if necessary to avoid excessive scrolling.
- Introduce the Who I Work With section as three distinct audience cards.
- Implement the audience-specific calls to action as functional links to the relevant Contact or Speaking sections.
Expertise: the section currently relies on embedded screenshots. Provide editable content and avoid duplicating case studies. Proposed six cards in this order: (1) AI Governance & Emerging Technology Risk — AI use-case risk assessment, accountability, safeguards, regulatory readiness; (2) Enterprise Risk & Executive Governance — ERM, risk appetite, KRIs, second-line design, executive reporting; (3) Business Transformation & Operational Resilience — integration, business continuity, third-party oversight, SOX and controls; (4) Regulatory Strategy & Compliance Transformation — regulatory readiness, compliance management systems, inspections and cross-border governance; (5) Corporate Integrity & Financial Crime Governance — ethics, AML, sanctions, anti-bribery, fraud and investigations; (6) Information Security, Privacy & Technology Governance — privacy, GDPR, DPO experience, technology risk and ERP control oversight. Each card: one plain-language business outcome, 3–5 capability keywords and one supporting case. Use a short version on Home and the complete version on /expertise. Verify scope of any formal board reporting claims.

## R03 — Replace social-only Blog with an Insights hub (P1)

Location: /insights and /insights/{slug}; retain redirects from existing Blog navigation.

- Build a reusable article listing and detail template: title, summary, category, publication date, optional cover image, article body, author, optional source/original LinkedIn link, related articles and relevant CTA.
- Display 3 featured articles on Home. Add filters only if useful (AI Governance, Enterprise Risk, Ethics & Compliance, Leadership).
- Insights: prioritise three clearly differentiated themes (Responsible AI, Enterprise Risk, Leadership & Integrity). Cite original publications if republishing LinkedIn articles, retain genuine publication dates, and add an author byline and related case/speaking topic. Publish only approved content; release with fewer than six articles if needed rather than delaying the core site. Replace the “17 years” in any newly drafted title if the actual verified tenure has changed; preserve it in historical titles where appropriate.
- Launch with six to ten client-approved articles from the existing AI Risk Series and other professional writing. Obtain the actual content from the author; do not fabricate article history, quotations or publication dates.
- Suggested topics for initial drafting: Why AI governance should be a business leadership conversation; Five lessons from building a risk function from scratch; What 17 years in risk and compliance taught me about leadership.
- Keep LinkedIn and Instagram follow links. Do not require visitors to leave the portfolio to read the core insight.
- Include canonical URLs, human-readable slugs, article metadata and social sharing images.
Restore a dedicated Speaking requirement (P0 for navigation/topic catalogue; P1 for media kit). /speaking should give an organiser a decision-ready profile: short biography, professional headshot, signature topics, audience, 2–3 concrete takeaways per talk, confirmed formats, authentic speaking evidence where available, and “Invite me to speak” CTA to /contact?type=speaking. Proposed topics: Beyond AI Compliance: What Executives Need to Know About AI Risk; Who Owns AI Risk?; Building a Risk Function from Zero; Risk Management as a Business Enabler; Governing Complexity During Business Transformation; Building Corporate Trust in a Digital World. Add approved downloadable bio/headshot/media kit when supplied. No invented previous events, speaker logos or keynote claims. Confirm availability and speaking formats before publishing.

## R5 — Improve contact conversion and discoverability (P0 core; P1 trust assets)

Domain and email

- redirect existing worker URL and alternate hostnames to the approved primary domain after DNS and TLS are configured. Preserve route paths and query strings. Keep the owner’s current deployment approach where appropriate.
- Configure a professional contact mailbox on the domain; confirm sender/recipient and domain authentication where email sending is used. Do not invent the final address.
Domain: explicitly require selection/purchase of a client-owned professional domain (e.g. anastasiia-kurdiukova.com, subject to availability). Confirm DNS/TLS, ownership and mailbox delivery before redirecting the existing worker address. Do not change sharing or deployment ownership without client approval.

Contact page

- Provide three enquiry options: Executive opportunities, Speaking invitations, Professional collaborations.
- Common fields: name, work email, organisation, enquiry type and message. Speaking-specific optional/required-as-agreed fields: event name, date, location/online, audience, topic and format.
- Type may be prefilled by CTA query parameter; validate on both client and server; accessible labels and inline errors; show success only when backend confirms submission. Do not lose entered values on recoverable errors.
- Deliver to approved mailbox (backend endpoint or suitable provider); keep keys and addresses requiring protection out of client code. Use rate limiting or honeypot, input length limits, server-side sanitisation, and spam protection. Do not collect unnecessary personal data.
- Display a clear privacy notice/link and purpose of the enquiry; confirm lawful processing, retention and any vendor arrangements with the owner before launch. No newsletter consent bundled with an enquiry.
- Contact: distinguish three enquiry paths with preselected type and short contextual prompts: “Discuss executive opportunities”, “Discuss a professional collaboration”, “Invite me to speak”. Speaking organisers may provide event date, audience, format and topic; keep fields optional unless essential. Offer a visible LinkedIn fallback. Accessibility test: keyboard submission, validation, error/retry and confirmed receipt in the approved mailbox. Do not promise consulting services unless explicitly approved.
- Keep LinkedIn as an alternative contact channel; Instagram as a content channel.
Trust and search

- Add 3–5 real testimonials from approved senior stakeholders, managers or peers, with name/title/organisation only as permission allows. Hide the section until authentic consented statements are available.
- Add a disclaimer: Views expressed on this website are personal and do not necessarily represent those of current or former employers.
- Add unique title tags, meta descriptions, social preview metadata, canonical URLs, sitemap.xml, robots.txt and accurate Person/Article structured data where appropriate. Avoid invented awards, ratings or affiliation claims.
- Suggested homepage title: Anastasiia Kurdiukova | Global Risk & Governance Leader.
- Suggested homepage description: International risk and governance leader with 17+ years of experience across technology and financial services, covering AI governance, enterprise risk, compliance transformation and speaking.
- SEO / trust: use the exact verified experience figure everywhere, including meta description and speaker bio. Suggested description: “International risk and governance leader with [verified years] of experience across global technology, financial services and legal practice. Expertise in AI governance, enterprise risk, regulatory strategy and corporate integrity.” Confirm CIA status, historical role titles, metrics and permission for employer logos/testimonials. No private contact information in downloadable public files.
- Implement privacy-respecting analytics if the owner approves (page views, case views, speaking CTA clicks and confirmed contact submissions); never send form contents or personal details to analytics. Configure consent where required.
Add Who I Work With section here 

> **Screenshot text:** Executive Recruiters & Hiring Leaders: International executive leadership experience spanning enterprise risk, compliance, AI governance, financial crime, information security governance and business transformation. / Relevant leadership mandates: Chief Risk & Compliance Officer; Chief Compliance Officer; Head of Enterprise Risk; Head of AI Governance; Head of Non-Financial Risk; Director of Governance, Risk & Compliance / Button: Discuss executive opportunities

> **Screenshot text:** Founders, CEOs & Business Leaders: Combining corporate executive experience with an entrepreneurial perspective, I understand the challenges of building governance capabilities without compromising growth, agility or innovation. / Business challenges I can help address: Building risk and compliance functions from scratch. Scaling governance alongside business growth. Adopting AI responsibly. Preparing for regulatory requirements and market expansion. Managing integration and organisational transformation. Strengthening business resilience and corporate trust. / Button: Discuss your business challenge

> **Screenshot text:** Conference & Event Organisers: Practical leadership perspectives informed by 17+ years of international experience, Executive Committee responsibility, governance transformation and entrepreneurship. / Signature speaking topics: Beyond AI Compliance: What Executives Need to Know About AI Risk; Building a Risk Function from Zero; Risk Management as a Business Enabler; Governing Complexity During Business Transformation; Leading Through Crisis and Regulatory Uncertainty; Building Corporate Trust in a Digital World / Button: Explore speaking opportunities

Who I Work With: make this a concise audience-specific block immediately above Contact rather than repeating the six expertise cards. Editable copy:

Executive recruiters & hiring leaders — Executive experience across enterprise risk, AI governance, compliance, financial crime and non-financial risk. CTA: “Discuss executive opportunities.”

Founders & business leaders — Corporate governance experience and founder perspective on building scalable risk functions, responsible innovation and growth. CTA: “Discuss professional collaboration.”

Conference & event organisers — Practical perspectives on AI governance, enterprise risk, resilience and corporate integrity. CTA: “Explore speaking topics.”

Avoid listing roles as current titles; present them as relevant leadership opportunities. The expertise grid design instructions below duplicate the previous section; consolidate them in the Expertise requirement.

## Design requirements for the developer

- Retain the premium dark navy, champagne-gold and white colour palette.
- Replace the existing asymmetrical two-column layout with six equally weighted expertise cards.
- Display a three-column, two-row grid on wide desktop screens.
- Place AI governance first and enterprise risk second.
- Highlight the business value statement at the bottom of every card.
- Remove decorative numbering such as 01, 02, 03 and 04.
- Use expandable content on mobile if necessary to avoid excessive scrolling.
- Introduce the Who I Work With section as three distinct audience cards.
- Implement the audience-specific calls to action as functional links to the relevant Contact or Speaking sections.
Update ‘About’ section 

> **Screenshot text:** About Anastasiia: A legal foundation. An executive mindset. An entrepreneurial perspective. / My career has taken me from international legal practice to executive leadership in regulated financial services, global technology governance and entrepreneurship. / Working across different industries, jurisdictions and business cultures has given me a multidimensional understanding of how organisations operate, grow and navigate uncertainty. / I have experienced governance from both sides of the business equation — as a corporate risk leader responsible for protecting organisations and as a founder navigating the realities of building and scaling a business. / These experiences have shaped my conviction that the most effective risk leaders do more than protect businesses from uncertainty. They help organisations understand it, navigate it and turn it into opportunity.

> **Screenshot text:** My Leadership Philosophy: Risk as a Business Enabler: Effective governance should accelerate informed decisions, responsible growth and innovation rather than create unnecessary barriers. / Leadership Through Influence: Sustainable change is achieved by bringing people together around shared objectives, building trust and creating clear accountability. / Responsible Innovation: Emerging technologies should be embraced with curiosity, strategic foresight and proportionate governance. / Integrity as a Strategic Asset: Corporate integrity, transparency and accountability are foundations of long-term organisational success.

> **Screenshot text:** 2022–Present (Current): Global Technology Risk Leadership / Booking.com / Risk & Control Manager, Global B2B (2026–Present) / Compliance, Risk & Controls Team Lead, Global Customer Service (2022–2026) / Leading risk governance across global technology operations, responsible AI adoption and complex business transformation. // 2021–2022: Building Governance Capabilities from the Ground Up / SberMarket / Head of Risk Management & Compliance / Established a risk and compliance function from scratch during a period of significant geopolitical and regulatory uncertainty. // 2021: Global Financial Crime Governance / J.P. Morgan / Vice President, Head of Global Financial Crimes Compliance, MLRO and Sanctions Officer. / Led financial crime governance, AML, sanctions and regulatory compliance within a global financial institution. // 2015–2021: Executive Governance Leadership / Mercedes-Benz Bank / Head of Compliance & Information Security, Data Protection Officer and Executive Committee member. / Led multidisciplinary second-line governance across banking, leasing and factoring, covering compliance, AML, sanctions, privacy and information security. // 2009–2015: International Legal & Regulatory Governance / DORMA | Air France–KLM / Regional Legal Counsel / Established a strong foundation in international legal advisory, commercial governance, regulatory strategy, complex negotiations and cross-border risk management.

> **Screenshot text:** Entrepreneurial Mindset: BEYOND CORPORATE LEADERSHIP / Founder of Playroom Nearby / Beyond my corporate career, I am the founder of Playroom Nearby, a digital platform connecting families with playroom operators, initially focused on the Serbian market. / Building a business has given me first-hand insight into entrepreneurship, product development, market expansion and the practical challenges of balancing risk, innovation and growth. / It reinforces my belief that governance must evolve alongside a business, rather than become a barrier to its development.

> **Screenshot text:** Education & Professional Development: LL.B. — Common Law, University of London / Master’s Degree in Civil Law, Russian Academy of Justice, Magna cum laude / Bachelor’s Degree in Law, Magna cum laude / Professional Development: CIA examinations — completed parts to be confirmed; Agile & Scrum Project Management; ESG professional education

Restore an editable About requirement (screenshots alone are insufficient). Give About a distinctive personal purpose: leadership philosophy, career progression and entrepreneurship, not a second CV. Suggested lead: “My career has taken me from international legal practice to executive leadership in regulated financial services, global technology governance and entrepreneurship. Working across industries, markets and business cultures has shaped my belief that effective governance enables responsible innovation, informed decisions and sustainable growth.” Add a compact philosophy block (risk as business enabler; leadership through influence; responsible innovation; corporate integrity), an approved portrait, and Founder of Playroom Nearby (initial Serbian market; link only if approved). Reverse chronological career timeline: Booking.com (2022–present; Risk & Control Manager, Global B2B, Mar 2026–present; Compliance, Risk & Controls Team Lead, Global Customer Service, 2022–Feb 2026); SberMarket (2021–2022, Head of Risk Management & Compliance); J.P. Morgan (2021, VP, Head of Global Financial Crimes Compliance, MLRO and Sanctions Officer); Mercedes-Benz Bank (2015–2021, Head of Compliance & Information Security, DPO and Executive Committee member); DORMA / Air France–KLM (2009–2015, Regional Legal Counsel). Verify exact dates/titles and qualifications. Use branded but accessible timeline dots, not numbering. Include an approved public executive CV download; omit unavailable optional modules instead of showing placeholders.

# 5. Technical / non-functional requirements

- Work in the existing codebase; inspect framework, hosting, routes and content model first. Do not migrate technology without explaining a measurable benefit and obtaining client approval.
- Build reusable components: header/footer, hero, metrics grid, expertise cards, case index/detail, speaking cards, insight index/detail, CTA and enquiry form. Keep repeated content in one maintainable data source (existing CMS or structured content files).
- Responsive testing: 360px, 390px, 768px, 1024px and 1440px widths. No horizontal overflow; logical reading order; touch targets accessible; mobile navigation can be opened, used and closed.
- Target WCAG 2.2 AA: semantic headings, visible focus, keyboard navigation, contrast, labels, reasonable target size, alt text and reduced-motion support. Test form errors and navigation with keyboard.
- Aim for good Core Web Vitals (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at p75 when measurable). Validate pre-launch with mobile lab tests and report limitations of lab measurements; optimise heavy images and unused code. Do not lazy-load the critical hero image.
- Provide accessible 404 page, working redirects, browser cache appropriate to asset versioning, secure headers where compatible and server-side form validation. Keep dependencies current and secrets in hosting environment variables.
- Use a staging deployment and obtain approval before production release; retain a rollback option. Test Chrome, Safari and Firefox and mobile Android/iOS where accessible.
Final implementation checklist: restore a phased backlog with unique requirement IDs (R01 Hero; R02 Dashboard; R03 Leadership & Impact; R04 Strategic Initiatives; R05 Expertise; R06 About; R07 Speaking; R08 Insights; R09 Contact/Who I Work With; R10 Domain, trust, SEO and technical QA). P0: hero, validated metrics, navigation, reusable case templates/approved copy, Expertise, About, Speaking core, Contact, domain plan and responsive/accessibility/security checks. P1: full case detail pages, approved Insights, testimonials, speaker kit and CV. Acceptance: no placeholder/duplicate content, no broken routes or buttons, valid claims and credentials, shade/layout consistency, all three enquiry paths function, correct redirects and SEO, staging sign-off and rollback plan. Developer to deliver effort/dependencies, staging preview, source changes, content editing instructions, deployment and QA results; owner to approve final copy, figures, portraits, public case detail, media assets, domain and contact recipient. In staging, mark proposals clearly; do not publish unapproved or screenshot-only content. Renumber the present headings and remove duplicates when the red review is approved.

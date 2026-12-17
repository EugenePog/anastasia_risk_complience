# Personal Website Structure (requirements)

> Converted from `personal-website-structure.odt` (the original business requirements from Anastasiia). The .odt is the source of truth; this Markdown copy is for reading and diffing.

example [*https://miriamvogel.com/about-miriam-vogel/*](https://miriamvogel.com/about-miriam-vogel/)



Personal Website Structure

Anastasiia Kurdiukova \| Executive portfolio

**Domain**: [*anastasiia-kurdiukova-risk-compliance-leader.com*](http://anastasiia-kurdiukova-risk-compliance-leader.com)

Task

Build an English-language executive portfolio for Anastasiia Kurdiukova. The primary audience is executives and search partners at global brands. Event organisers and readers are secondary audiences. The sections below this handoff contain the working site copy, case studies, biography, speaking topics and contact form text.

Routes and navigation

/ — Homepage. In order: hero, career highlights and leadership metrics, Leadership & Selected Impact, Expertise, About, Speaking, Blog preview and contact call to action.

/#impact — Show Booking.com, SberMarket and Mercedes-Benz Bank as the three lead case studies. Show Dorma as a smaller supporting case. Each card includes the organisation, remit, action and outcome. Render employer names as text.

/#expertise — Pair the four business situations in How I Help with the five specialist areas in Core Expertise. /#about — Show the first-person biography, career timeline, education and founder note. /#speaking — Show the three audience-specific talks and a speaking enquiry button.

/blog — Lead with the AI Risk Series. Show title, date, topic and one-sentence takeaway on each card. For an original site article, link to /blog/{slug}. For a LinkedIn article or post, link to its original URL. Show only articles with working destinations. Add links to LinkedIn and @pro_compliance on Instagram.

/contact — Use the supplied Get in touch copy and form. /contact?topic=speaking — Preselect Speaking invitations and show the event details prompt. Use the existing LinkedIn and Instagram destinations in the Contact section.

Global header · Name or wordmark links home. Menu order: Leadership & Impact, Expertise, About, Blog, Speaking, Contact. Home-section links on subpages resolve to the homepage anchors. Primary hero action goes to /#impact, and Get in touch goes to /contact. Footer repeats key navigation and social links.

Visual direction

Reference · Use the supplied LinkedIn banner for its midnight navy, fine gold rules, skyline, subtle globe motif and portrait treatment. Build the background and portrait as separate assets. Render the name, title and headline as selectable HTML. Use the reference’s signature styling sparingly and set the headline in readable type.

![LinkedIn banner style reference](../assets/linkedin-banner-reference.png)

Starting palette · Midnight navy \#0B1730, deeper navy \#071022, warm gold \#D5AE67, pale off-white \#F7F6F2, body text \#17243A and light-on-dark text \#F5F7FA. Use gold for fine rules, details and primary actions with navy text. Use off-white for reading sections and navy for the hero and footer.

Typography · Use Inter for navigation, body and form labels, with Playfair Display for major headings. Start at 48–64 px for the desktop hero title, 36–42 px on mobile and 16–18 px for body text. Use a content width near 1,200 px and a smaller reading measure for articles.

Desktop hero · Place the headline and actions on the left and a circular, light-rimmed portrait on the right. Set a dark overlay over the skyline and keep the globe subtle. Directly below, add the employer names and three leadership metrics from the homepage copy. Use three case-study columns on wide screens.

Mobile · Stack the headline, actions and portrait. Prioritise the headline and primary action in the first screen. Use a one-column case study layout, a compact menu and full-width form fields. Keep the skyline crop clear of text and avoid any horizontal overflow.

Contact form behaviour

Require first name, last name, email, enquiry type and message. Company or organisation is optional. Use visible labels, appropriate autocomplete and an inline hint for speaking enquiries. Preserve input when validation or delivery fails, and show the confirmation only after the receiving service accepts the message.

Submit to a server-side handler or managed form service. Validate inputs server-side, apply rate limits and a spam check, and keep credentials and the receiving inbox out of browser code. Send the form to the confirmed inbox with the visitor’s email as Reply-To. Retain the LinkedIn link as an alternative contact route.

Content editing and technical delivery

Choose a stack that supports a fast, indexable portfolio and lets the owner add or edit blog posts without changing page layouts. Store article title, slug, date, category, summary, body or external URL, and social preview metadata. Request the first two or three LinkedIn article URLs for launch.

Use a unique title and description for each route, social preview metadata, a sitemap and descriptive image alt text where relevant. Compress portrait and skyline assets, provide responsive sizes, and defer below-the-fold images. Implement semantic headings, keyboard navigation, visible focus, readable contrast and accessible form alerts.

Launch acceptance

Check the homepage, blog and contact page at mobile, tablet and desktop widths. Verify header links and anchors, article destinations, LinkedIn and Instagram, keyboard navigation, menu operation and speaking enquiry preselection. Submit valid and invalid form entries, verify delivery to the receiving inbox and test the error path.

Before publishing, confirm the portrait and background assets, contact inbox, approved employer metrics, first blog links and exact CIA credential wording. Confirm the listed domain is available to connect and who will manage DNS and hosting.

Website copy and content

Positioning

A senior leadership portfolio for executives and search partners at global brands. The homepage should establish three things at a glance: the scale of my remit, the decisions I help leaders make and the results I’ve delivered.

Homepage opening

Risk leadership for global businesses in transition

I lead enterprise risk, compliance and controls across international technology and financial services. At Booking.com, I lead risk work for global B2B integration. I’ve built a risk and compliance function from the ground up and served on the Executive Committee of Mercedes-Benz Bank. My legal background and 17+ years of experience help me turn complex requirements into clear decisions, accountable owners and controls teams can run.

Primary button · View leadership & impact

Secondary button · Get in touch

Career highlights · Booking.com, J.P. Morgan, Mercedes-Benz Bank and Air France–KLM

Leadership at a glance · 17+ years of experience \| Leading legal and risk professional teams \| Global remit across EMEA, APAC and North America

Design direction · Use a split opening with the headline and introduction beside a professional portrait. Put the career highlights immediately below, then show three case studies with a distinct result or scope figure on each.

Website structure

Navigation · Leadership & Impact \| Expertise \| About \| Blog \| Speaking \| Contact

Use the About area to group the personal bio, Professional Experience and Education & Credentials. Link directly to the experience timeline from the bio.

How I Help

Lead risk through cross-border integration. Bring multiple workstreams into one view so executives can prioritise material exposures, agree who owns them and decide what needs escalation.

Build risk and compliance functions that can scale. Define ownership, controls, reporting and escalation, then help business teams put them into practice.

Strengthen ethics and conduct. Clarify expectations through training, speak-up channels, investigations and follow-through on identified issues.

Govern AI adoption and regulatory change. Work with Product, Operations, Data and Privacy to define customer safeguards, monitoring and accountability before deployment.

Core Expertise

Enterprise risk and internal controls · risk assessment, mitigation, executive reporting, SOX assurance and control design.

Ethics, compliance and financial crime · programme design, speak-up, investigations, anti-bribery, conflicts of interest, AML and sanctions.

AI governance and digital regulation · risk review for AI-enabled use cases, safeguards, monitoring and regulatory readiness.

Legal and commercial governance · cross-border legal advice, contract governance, data protection and information security oversight.

Third-party risk and operational governance · vendor assurance, due diligence and remediation across outsourced operations.

Leadership & Selected Impact

Homepage feature · Lead with three examples: setting risk priorities at global scale, building a function from scratch and leading compliance at executive level. Give each case a clear remit, action and outcome. Use Dorma as a supporting example of commercial impact.

Selected work in enterprise risk, technology governance and ethics and compliance. These cases describe in-house leadership and contributions across international organisations. The format follows the GEC Risk Advisory case studies (https://gecrisk.com/case-studies/).

Enterprise risk & transformation

01 \| Aligning risk ownership during a global B2B integration

Organisation · Booking.com · Global B2B · Ongoing

Project · I lead Booking.com’s risk work for a cross-brand B2B integration. I direct workstream assessments, bring material exposures to leadership and work with delivery teams to incorporate controls into the integration design.

Outcome · A consolidated risk register gives leadership one view of business impacts, mitigation priorities and accountable owners. Remediation and integration work are ongoing.

02 \| Turning a global risk assessment into an action plan

Organisation · Booking.com · Global Customer Service

Project · I led a cross-functional assessment with 60+ leaders across 15 functions to identify and evaluate 30+ strategic and operational risks.

Outcome · The assessment established named risk owners, scenario-based mitigation plans and a reporting process for senior leadership.

03 \| Building a risk and compliance function from the ground up

Organisation · SberMarket · Digital commerce

Project · I established and led the risk and compliance function, drafted the Code of Conduct and worked with business owners to embed controls in digital operations.

Outcome · The business gained a formal Code of Conduct and a framework for risk assessment, policies, controls, management reporting and escalation.

Technology & operational risk

04 \| Setting safeguards for AI-enabled customer service

Organisation · Booking.com · Global Customer Service

Project · I provided second-line challenge on AI-enabled use cases, assessing customer safeguards with Product, Operations, Data and Privacy.

Outcome · The teams agreed control and monitoring expectations for the use cases reviewed.

05 \| Strengthening oversight of outsourced operations

Organisation · Booking.com · Global Customer Service

Project · I oversaw assurance and remediation for five strategic vendors, focusing on due diligence, control weaknesses and who owned corrective actions.

Outcome · The work strengthened vendor due diligence, accountability for remediation and oversight of controls in outsourced operations.

06 \| Reducing projected exposure to payment fraud

Organisation · Booking.com · Global Customer Service

Project · I helped improve payment and fraud prevention controls to address potential losses in customer-service operations.

Outcome · The stronger controls helped prevent multimillion-euro projected losses. The estimate reflects projected exposure.

Ethics, regulation & commercial governance

07 \| Extending ethics and conduct oversight across financial services

Organisation · Mercedes-Benz Bank · Banking, leasing and factoring

Project · As Head of Compliance & Information Security and an Executive Committee member, I oversaw speak-up, investigations, conflicts of interest and anti-bribery controls.

Outcome · I trained 600+ employees and led 10+ compliance dialogues with independent sales partners, extending the programme’s reach to the sales network.

08 \| Reducing manual compliance work through automation

Organisation · Mercedes-Benz Bank · Compliance operations

Project · I automated compliance processes as part of my responsibility for compliance, information security and internal control governance.

Outcome · The automation reduced manual workload by 30% in the affected processes.

09 \| Leading financial crime oversight through regulatory inspection

Organisation · J.P. Morgan · Financial crime compliance

Project · As Money Laundering Reporting Officer and Local Sanctions Officer, I led risk assessment and monitoring and served as a counterpart to the Central Bank, Internal Audit and senior management.

Outcome · The Central Bank inspection identified no deficiencies in the processes I led.

10 \| Improving contract approvals across three markets

Organisation · Dorma · Regional legal and commercial governance

Project · As Regional Legal Counsel, I strengthened cross-border contract governance and established risk monitoring.

Outcome · Contract approval efficiency improved by 46%.

Air France–KLM \| Recovering the KLM.ru domain through negotiation

Organisation · Air France–KLM

Role · Regional Legal Counsel

Project · When a third party held the KLM.ru domain, I led the effort to recover it. I traced the domain’s registration and use, reviewed relevant court decisions, and built KLM’s legal position on that evidence. I then led negotiations directly with the domain holder and secured agreement to transfer it back to KLM.

Outcome · KLM regained control of KLM.ru without paying the holder for the transfer.

Publishing notes

Feature cases 01, 03 and 07 on the homepage. Before publishing, confirm which employer names, integration details, inspection findings and figures can be disclosed. Where needed, use sector descriptors or omit internal metrics. Retain the projected-loss qualifier on case 06. Confirm the measurement basis for the 30% and 46% figures if adding detail.

About

I began my career as regional legal counsel, advising businesses across jurisdictions. That work shaped how I lead risk today: make the requirements clear, agree who owns the decision and make sure the controls work in practice. I’ve applied that approach in global technology, regulated financial services and as founder of Playroom Nearby, a platform for families and playroom operators.

Professional Experience

Use a reverse-chronological timeline. Give each role one line on its remit and link to a case study where relevant.

Booking.com \| 2022–present

Risk & Control Manager, Global B2B (March 2026–present). Lead risk work for B2B integration, align ownership and advise on controls and escalation.

Compliance, Risks & Control Team Lead, Global Customer Service (2022–February 2026). Led second-line risk, controls and compliance work across EMEA, APAC and North America.

SberMarket \| Head of Risk Management & Compliance \| 2021–2022

Built the platform’s risk and compliance function and embedded risk assessments, controls and reporting into operations.

J.P. Morgan \| Vice President, Head of Global Financial Crimes Compliance \| 2021

Served as MLRO and Local Sanctions Officer, overseeing AML and sanctions governance, assessment and monitoring.

Mercedes-Benz Bank \| Head of Compliance & Information Security \| 2015–2021

Served on the Executive Committee and reported to the CFO. Led compliance, information security, data protection and internal controls across banking, leasing and factoring.

Dorma and Air France–KLM \| Regional Legal Counsel \| 2009–2015

Advised businesses across multiple jurisdictions on commercial, contractual and regulatory matters.

Education & Credentials

LL.B. (Common Law), University of London

Master’s Degree in Civil Law, Russian Academy of Justice (magna cum laude)

Bachelor Legal Degree (magna cum laude)

Certified Internal Auditor

Insights

Create a dedicated Blog page at /blog. Feature the AI Risk Series first, followed by articles on enterprise risk and controls, and ethics and compliance. Show each article’s title, date and short takeaway, with a link to the full article or the original LinkedIn post. Tease two or three articles on the homepage with a View all articles link.

Follow the AI Risk Series on [*LinkedIn*](https://www.linkedin.com/in/anastasiia-kurdiukova-risk-compliance-leader/) and [*@pro_compliance*](https://www.instagram.com/pro_compliance/) on Instagram.

Speaking

I speak to leadership teams, boards and conference audiences about the decisions behind responsible AI adoption, effective controls and cross-border integration.

Governing AI as adoption scales

For boards and executive teams. Take away three decisions to clarify before expanding AI use: who owns the risk, when to escalate concerns and what evidence to review.

Building controls that work across teams

For risk, compliance and operations leaders. Learn how to translate a requirement into a control with an owner, clear evidence and a review routine.

Managing risk through business integration

For transformation and integration leaders. Learn how to bring different teams’ risks into one view and agree which decisions need leadership attention.

Place a verified event photo, talk recording or organiser quote alongside the topics when available. Include a short speaker bio and a Speaking enquiry button.

Contact

Get in touch

Contact me about executive opportunities, speaking invitations or professional collaborations.

First name (required)

Last name (required)

Email address (required)

Company or organisation (optional)

What are you getting in touch about? (required)

Options · Executive opportunity, Speaking invitation, Professional collaboration, Other

Message (required)

For speaking invitations, please include the event date, audience and format if known.

Button · Send message

Confirmation · Thank you for getting in touch. Your message has been sent.

Send error · Your message couldn’t be sent. Please try again or connect with me on LinkedIn.

Alternative contact · Connect with me on [*LinkedIn*](https://www.linkedin.com/in/anastasiia-kurdiukova-risk-compliance-leader/) · Follow [*@pro_compliance*](https://www.instagram.com/pro_compliance/) on Instagram

Page setup · Use /contact. Link the homepage contact button and the Speaking enquiry button to this page. When visitors come from Speaking, preselect Speaking invitation.

Form reference · Miriam Vogel’s contact page (https://miriamvogel.com/contact/)

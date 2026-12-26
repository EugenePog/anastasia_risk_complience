// Keep the fields in step with src/content.config.ts (the build-time validation).
import { collection, config, fields } from '@keystatic/core';

const required = { validation: { isRequired: true } } as const;
const order = fields.integer({ label: 'Order (lowest first)', ...required });
const title = () => fields.slug({ name: { label: 'Title', ...required } });
const longText = (label: string) => fields.text({ label, multiline: true, ...required });
const list = (label: string, item = 'Point') =>
  fields.array(fields.text({ label: item, multiline: true, ...required }), { label, itemLabel: (props) => props.value });
const relatedCase = (label: string) => fields.relationship({ label, collection: 'cases' });
const caseList = (label: string) =>
  fields.array(fields.relationship({ label: 'Case', collection: 'cases', ...required }), { label, itemLabel: (props) => props.value ?? '' });

export default config({
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: { owner: 'EugenePog', name: 'anastasia_risk_complience' } }
    : { kind: 'local' },
  ui: { brand: { name: 'Anastasiia Kurdiukova' } },
  collections: {
    articles: collection({
      label: 'Insights articles',
      slugField: 'title',
      path: 'src/content/articles/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: title(),
        date: fields.date({ label: 'Publication date', description: 'For a LinkedIn article, its original date', ...required }),
        category: fields.select({
          label: 'Topic',
          options: [
            { label: 'Responsible AI (including the AI Risk Series)', value: 'responsible-ai' },
            { label: 'Enterprise Risk', value: 'enterprise-risk' },
            { label: 'Leadership & Integrity', value: 'leadership-integrity' },
          ],
          defaultValue: 'responsible-ai',
        }),
        summary: fields.text({
          label: 'One-sentence takeaway',
          description: '20 to 200 characters',
          multiline: true,
          validation: { length: { min: 20, max: 200 } },
        }),
        originalUrl: fields.url({
          label: 'Original LinkedIn link (optional)',
          description: 'If the article was first published on LinkedIn, paste its https:// link. It is credited under the text.',
        }),
        case: relatedCase('Related case (optional)'),
        cover: fields.image({ label: 'Cover image (optional)', directory: 'src/assets/covers', publicPath: '../../assets/covers/' }),
        ogImage: fields.image({ label: 'Social preview image (optional)', directory: 'src/assets/og', publicPath: '../../assets/og/' }),
        draft: fields.checkbox({ label: 'Draft (hidden on the live site)', defaultValue: false }),
        body: fields.markdoc({ label: 'Text' }),
      },
    }),
    cases: collection({
      label: 'Case studies',
      slugField: 'title',
      path: 'src/content/cases/*',
      format: { data: 'yaml' },
      columns: ['title', 'organisation'],
      schema: {
        title: title(),
        shortTitle: fields.text({ label: 'Short title for links and browser tabs (up to 36 characters)', validation: { length: { min: 1, max: 36 } } }),
        organisation: fields.text({ label: 'Organisation', description: 'Use a sector description if the name is confidential', ...required }),
        context: fields.text({ label: 'Context after the organisation name' }),
        period: fields.text({ label: 'Role period' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Completed', value: 'completed' },
            { label: 'Ongoing', value: 'ongoing' },
          ],
          defaultValue: 'completed',
        }),
        placement: fields.select({
          label: 'Where it shows',
          options: [
            { label: 'Flagship card (homepage and Leadership & Impact)', value: 'flagship' },
            { label: 'Current transformation', value: 'current' },
            { label: 'Case list', value: 'index' },
          ],
          defaultValue: 'index',
        }),
        order,
        figure: fields.text({ label: 'Headline figure or phrase' }),
        figureLabel: fields.text({ label: 'What the figure means' }),
        cardTitle: fields.text({ label: 'Short heading on cards', ...required }),
        summary: fields.text({ label: 'Card text (up to 240 characters)', multiline: true, validation: { length: { min: 1, max: 240 } } }),
        description: fields.text({ label: 'Description for search results (up to 155 characters)', multiline: true, validation: { length: { min: 1, max: 155 } } }),
        challenge: fields.text({ label: 'Business challenge', multiline: true }),
        mandate: list('Leadership mandate', 'Paragraph'),
        approach: list('Strategic approach'),
        sections: fields.array(
          fields.object({
            id: fields.text({ label: 'Address after the #', description: 'Small letters and hyphens. Initiative cards link to it', ...required }),
            title: fields.text({ label: 'Heading', ...required }),
            points: list('Points'),
          }),
          { label: 'Achievements with their own section', itemLabel: (props) => props.fields.title.value },
        ),
        impact: list('Business impact'),
        evidence: fields.array(
          fields.object({ figure: fields.text({ label: 'Figure', ...required }), label: fields.text({ label: 'What it means', ...required }) }),
          { label: 'Supporting figures', itemLabel: (props) => props.fields.figure.value },
        ),
        skills: list('Relevant skills', 'Skill'),
        related: caseList('Related cases'),
      },
    }),
    initiatives: collection({
      label: 'Strategic initiatives',
      slugField: 'title',
      path: 'src/content/initiatives/*',
      format: { data: 'yaml' },
      schema: {
        title: title(),
        order,
        achievements: fields.array(
          fields.object({
            organisation: fields.text({ label: 'Organisation', ...required }),
            headline: fields.text({ label: 'Headline', ...required }),
            label: fields.text({ label: 'What the headline means (optional)' }),
            case: relatedCase('Case it links to (optional)'),
            section: fields.text({ label: 'Section of that case', description: 'The "Address after the #" of the section' }),
          }),
          { label: 'Achievements', itemLabel: (props) => props.fields.organisation.value },
        ),
        text: longText('Description'),
      },
    }),
    expertise: collection({
      label: 'Expertise',
      slugField: 'title',
      path: 'src/content/expertise/*',
      format: { data: 'yaml' },
      schema: {
        title: title(),
        label: fields.text({ label: 'Small label above the title', ...required }),
        order,
        summary: longText('Summary'),
        capabilities: list('Core capabilities (3 to 5)', 'Capability'),
        value: longText('Business value'),
        case: fields.relationship({ label: 'Supporting case', collection: 'cases', ...required }),
      },
    }),
    talks: collection({
      label: 'Speaking topics',
      slugField: 'title',
      path: 'src/content/talks/*',
      format: { data: 'yaml' },
      schema: {
        title: title(),
        audience: fields.text({ label: 'Audience', ...required }),
        takeaways: list('Takeaways (2 or 3)', 'Takeaway'),
        case: relatedCase('Related case (optional)'),
        order,
      },
    }),
    timeline: collection({
      label: 'Career timeline',
      slugField: 'organisation',
      path: 'src/content/timeline/*',
      format: { data: 'yaml' },
      schema: {
        organisation: fields.slug({ name: { label: 'Organisation', ...required } }),
        period: fields.text({ label: 'Period', ...required }),
        headline: fields.text({ label: 'Headline', ...required }),
        current: fields.checkbox({ label: 'Current role' }),
        order,
        roles: fields.array(
          fields.object({ title: fields.text({ label: 'Role', ...required }), dates: fields.text({ label: 'Dates (optional)' }) }),
          { label: 'Roles', itemLabel: (props) => props.fields.title.value },
        ),
        text: longText('Description'),
        cases: caseList('Related cases'),
      },
    }),
  },
});

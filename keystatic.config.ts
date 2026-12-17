// Keep the fields in step with src/content.config.ts (the build-time validation).
import { collection, config, fields } from '@keystatic/core';

const required = { validation: { isRequired: true } } as const;
const order = fields.integer({ label: 'Order (lowest first)', ...required });

export default config({
  storage: import.meta.env.PROD
    ? { kind: 'github', repo: { owner: 'EugenePog', name: 'anastasia_risk_complience' } }
    : { kind: 'local' },
  ui: { brand: { name: 'Anastasiia Kurdiukova' } },
  collections: {
    articles: collection({
      label: 'Blog articles',
      slugField: 'title',
      path: 'src/content/articles/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      columns: ['title', 'date'],
      schema: {
        title: fields.slug({ name: { label: 'Title', ...required } }),
        date: fields.date({ label: 'Date', ...required }),
        category: fields.select({
          label: 'Topic',
          options: [
            { label: 'AI Risk Series', value: 'ai-risk-series' },
            { label: 'Enterprise risk & controls', value: 'enterprise-risk-controls' },
            { label: 'Ethics & compliance', value: 'ethics-compliance' },
          ],
          defaultValue: 'ai-risk-series',
        }),
        summary: fields.text({
          label: 'One-sentence takeaway',
          description: '20 to 200 characters',
          multiline: true,
          validation: { length: { min: 20, max: 200 } },
        }),
        externalUrl: fields.url({
          label: 'LinkedIn link',
          description: 'Paste the https:// link of the LinkedIn article. Leave empty for an article on this site.',
        }),
        ogImage: fields.image({
          label: 'Social preview image (optional)',
          directory: 'src/assets/og',
          publicPath: '../../assets/og/',
        }),
        draft: fields.checkbox({ label: 'Draft (hidden on the live site)', defaultValue: false }),
        body: fields.markdoc({ label: 'Text (only for articles on this site)' }),
      },
    }),
    cases: collection({
      label: 'Case studies',
      slugField: 'title',
      path: 'src/content/cases/*',
      format: { data: 'yaml' },
      columns: ['title', 'organisation'],
      schema: {
        title: fields.slug({ name: { label: 'Title', ...required } }),
        organisation: fields.text({ label: 'Organisation', ...required }),
        context: fields.text({ label: 'Context after the organisation name' }),
        placement: fields.select({
          label: 'Where it shows',
          options: [
            { label: 'Large card', value: 'featured' },
            { label: 'Supporting strip', value: 'supporting' },
            { label: '“More selected work” list', value: 'list' },
          ],
          defaultValue: 'list',
        }),
        order,
        figure: fields.text({ label: 'Headline figure or phrase', ...required }),
        figureLabel: fields.text({ label: 'What the figure means' }),
        remit: fields.text({ label: 'Remit', multiline: true }),
        action: fields.text({ label: 'Action', multiline: true }),
        outcome: fields.text({ label: 'Outcome', multiline: true }),
      },
    }),
    talks: collection({
      label: 'Talks',
      slugField: 'title',
      path: 'src/content/talks/*',
      format: { data: 'yaml' },
      schema: {
        title: fields.slug({ name: { label: 'Title', ...required } }),
        audience: fields.text({ label: 'Audience', ...required }),
        summary: fields.text({ label: 'Summary', multiline: true, ...required }),
        order,
      },
    }),
    timeline: collection({
      label: 'Professional experience',
      slugField: 'organisation',
      path: 'src/content/timeline/*',
      format: { data: 'yaml' },
      schema: {
        organisation: fields.slug({ name: { label: 'Organisation', ...required } }),
        period: fields.text({ label: 'Period', ...required }),
        order,
        linkToCases: fields.checkbox({ label: 'Show “Related cases” link' }),
        roles: fields.array(
          fields.object({
            title: fields.text({ label: 'Role', ...required }),
            dates: fields.text({ label: 'Dates (optional)' }),
            text: fields.text({ label: 'Description', multiline: true, ...required }),
          }),
          { label: 'Roles', itemLabel: (props) => props.fields.title.value },
        ),
      },
    }),
  },
});

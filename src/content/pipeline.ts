/**
 * The pipeline section: the four stages, the overview diagram, and the detailed diagram of
 * each stage. Names of classes, schemas and models are the platform's real ones, so the
 * diagrams describe how IDA actually works.
 */
import type { PipelineContent } from '@/types/content';

export const pipeline: PipelineContent = {
  label: '01 / System Architecture',
  title: 'The Pipeline.',
  steps: [
    {
      title: 'Ingest',
      description: 'Every system has its own connector that only fetches. Records land raw, with their source and fetch time.',
      detail:
        'Each source has one connector, a small Python class built on a shared base. It pages through the source, retries when the network fails, and hands back every record exactly as it arrived. Nothing is cleaned here, so nothing is lost.',
      points: [
        { icon: 'flow', text: 'One connector per source, all built on the same Connector base class.' },
        { icon: 'pipeline', text: 'Follows paging and OAI-PMH resumption tokens to the last record.' },
        { icon: 'shield', text: 'Retries with back-off; a failed run keeps the previous load untouched.' },
        { icon: 'database', text: 'Stores each record unchanged, with its source name and fetch time.' },
      ],
    },
    {
      title: 'Refine',
      description: 'Each source is staged on its own: renamed, typed and standardised, so names, dates and units compare.',
      detail:
        'dbt staging models clean each source in its own folder. Columns get one naming scheme and real types; DOIs, names, dates and department names are put in one standard form. Sources are never joined here, so a problem in one cannot leak into another.',
      points: [
        { icon: 'table', text: 'One staging folder and set of models per source.' },
        { icon: 'filter', text: 'Rename, type-cast and standardise: DOIs, names, dates, units.' },
        { icon: 'heatmap', text: 'Reference seeds map schools, departments and their aliases.' },
        { icon: 'shield', text: 'No joins across sources at this stage.' },
      ],
    },
    {
      title: 'Match',
      description: 'Records are matched across systems and de-duplicated, and each keeps a link to every source it came from.',
      detail:
        'The same paper often appears in OpenAlex, the repository and a journal. Matching rules, tried in order of certainty, bring each one down to a single record, then attribute it to a department. Every match keeps a link back to each source.',
      points: [
        { icon: 'steps', text: 'Publications: DOI first, then normalised title, year and first-author surname.' },
        { icon: 'steps', text: 'Authors: ORCID first, then OpenAlex ID.' },
        { icon: 'flow', text: 'Departments from ORCID employment, repository collections and affiliations.' },
        { icon: 'table', text: 'Flags record which sources hold each publication.' },
      ],
    },
    {
      title: 'Serve',
      description: 'Star schemas feed the API and the dashboards, behind sign-in and role-based access for every page.',
      detail:
        'Matched records become a star schema: facts you can count, joined to dimensions you can filter by. A FastAPI service reads it through query functions, and the Next.js dashboard calls that API from the server. Every request is checked against the person’s role.',
      points: [
        { icon: 'columns', text: 'Facts for publications and authorships, joined to shared dimensions.' },
        { icon: 'pipeline', text: 'FastAPI routes call query functions; routes never hold SQL.' },
        { icon: 'shield', text: 'Sign-in by Google or email code; access checked by role.' },
        { icon: 'database', text: 'Research data is released weekly; sensitive data stays private.' },
      ],
    },
  ],
  diagram: {
    title: 'Institutional Data',
    titleMuted: 'Platform',
    controlLabel: 'Control Plane',
    dataLabel: 'Data Plane',
    control: [
      {
        id: 'scheduler',
        title: 'Scheduler',
        detail: 'GitHub Actions',
        description: 'A weekly workflow runs the research connectors and the full build, with no one at the keyboard.',
        step: 0,
      },
      {
        id: 'transform',
        title: 'Transform',
        detail: 'dbt build',
        description: 'Models and tests rebuild staging, matching and marts in one pass, and stop on a failed test.',
        step: 2,
      },
      {
        id: 'governance',
        title: 'Governance',
        detail: 'Public · Private',
        description: 'Research data ships as dated releases. Student, staff and payroll data stay in private storage, never released.',
        step: 3,
      },
    ],
    data: [
      { id: 'sources', title: 'Sources', detail: 'Research · SIS · HR · LMS', description: 'Every system IDA reads from.', step: 0 },
      { id: 'raw', title: 'Raw', detail: 'As fetched', description: 'Records exactly as fetched.', step: 0 },
      { id: 'staging', title: 'Staging', detail: 'Per source', description: 'Cleaned one source at a time.', step: 1 },
      { id: 'matched', title: 'Matched', detail: 'De-duplicated', description: 'One record per real-world item.', step: 2 },
      { id: 'marts', title: 'Marts', detail: 'Star Schemas', description: 'Facts and dimensions to analyse.', step: 3 },
      { id: 'serve', title: 'Serve', detail: 'API · Dashboards', description: 'What people sign in to see.', step: 3 },
    ],
  },
  stages: {
    ingest: {
      sources: [
        { name: 'OpenAlex', protocol: 'REST API', colour: 'research' },
        { name: 'ORCID', protocol: 'Public API v3.0', colour: 'research' },
        { name: 'Institutional Repository', protocol: 'DSpace · OAI-PMH', colour: 'research' },
        { name: 'University Journals', protocol: 'OJS · OAI-PMH + REST', colour: 'research' },
        { name: 'Staff List', protocol: 'Public web page', colour: 'staff' },
        { name: 'Student Records', protocol: 'Private extracts', colour: 'students', private: true },
      ],
      connector: {
        base: 'Connector',
        signature: 'fetch_records() → (record_id, payload)',
        classes: ['OpenAlexConnector', 'OrcidConnector', 'DSpaceOaiConnector', 'OjsConnector', 'UnzaStaffConnector'],
        features: [
          { icon: 'pipeline', text: 'Paging and resumption tokens' },
          { icon: 'shield', text: 'Retries with exponential back-off' },
          { icon: 'filter', text: 'Respects rate limits and Retry-After' },
          { icon: 'table', text: 'Tested on recorded responses' },
        ],
      },
      record: {
        name: 'RawRecord',
        fields: [
          { name: 'source', type: 'text', note: 'e.g. openalex' },
          { name: 'record_id', type: 'text', note: 'the source’s own ID' },
          { name: 'payload', type: 'json', note: 'exactly as fetched' },
          { name: 'fetched_at', type: 'timestamp', note: 'UTC' },
        ],
      },
      store: { name: 'raw_<source>.records', detail: 'DuckDB · one transaction per load' },
      note: 'Connectors only fetch. Cleaning happens downstream, so adding a source never changes an existing one.',
    },
    refine: {
      operations: [
        { name: 'Rename', example: 'publication_year → year' },
        { name: 'Type-cast', example: '"2024" → 2024' },
        { name: 'Standardise', example: 'HTTPS://DOI.ORG/10.1/X → 10.1/x' },
      ],
      lanes: [
        { source: 'openalex', colour: 'research', models: ['works', 'work_authors', 'work_author_affiliations', 'work_topics'] },
        { source: 'orcid', colour: 'research', models: ['researchers', 'employments', 'works'] },
        { source: 'dspace_oai', colour: 'research', models: ['items', 'item_authors', 'item_sets', 'sets'] },
        { source: 'ojs', colour: 'research', models: ['articles', 'article_authors'] },
        { source: 'unza_staff', colour: 'staff', models: ['staff'] },
      ],
      seeds: [
        { name: 'unza_org_units', purpose: 'Institution, schools, departments' },
        { name: 'department_aliases', purpose: 'Every way a department is written' },
        { name: 'source_systems', purpose: 'The systems IDA reads' },
      ],
      rule: 'No joins across sources',
    },
    match: {
      example: [
        { source: 'OpenAlex', colour: 'research', title: 'Soil carbon in maize systems', doi: '10.1/abc', author: 'Banda, M.' },
        { source: 'Repository', colour: 'research', title: 'Soil Carbon in Maize Systems.', doi: '10.1/ABC', author: 'M. Banda' },
        { source: 'Journal (OJS)', colour: 'research', title: 'Soil carbon in maize systems', doi: '—', author: 'Mwila Banda' },
      ],
      rules: [
        {
          entity: 'Publications',
          steps: [
            { key: 'DOI', detail: 'Exact match on the normalised DOI' },
            { key: 'Title + year + author', detail: 'Normalised title, year and first-author surname' },
          ],
        },
        {
          entity: 'Authors',
          steps: [
            { key: 'ORCID', detail: 'The researcher’s ORCID iD' },
            { key: 'OpenAlex ID', detail: 'When there is no ORCID' },
          ],
        },
      ],
      result: {
        model: 'int_publications__deduplicated',
        title: 'Soil carbon in maize systems',
        flags: [
          { name: 'in_openalex', on: true },
          { name: 'in_repository', on: true },
          { name: 'in_ojs', on: true },
        ],
        department: 'Soil Science · via department_aliases',
      },
      rule: 'No match? The record stays on its own, and an unmapped department goes to “Unassigned department”.',
    },
    serve: {
      fact: {
        name: 'fact_publication',
        measures: ['cited_by_count', 'n_authors', 'is_oa · oa_status', 'is_international_collab', 'in_openalex · in_repository · in_ojs'],
      },
      dimensions: [
        { name: 'dim_publication' },
        { name: 'dim_venue' },
        { name: 'dim_year' },
        { name: 'dim_publication_type' },
        { name: 'dim_org', via: 'fact_authorship' },
        { name: 'dim_author', via: 'fact_authorship' },
        { name: 'dim_topic', via: 'bridge' },
        { name: 'dim_source_system', via: 'bridge' },
      ],
      path: [
        { name: 'Analytics database', detail: 'Rebuilt weekly, loaded on release', icon: 'database' },
        { name: 'FastAPI', detail: 'Routes call query functions, never SQL', icon: 'pipeline' },
        { name: 'Next.js dashboard', detail: 'Calls the API from the server', icon: 'columns' },
      ],
      roles: ['Member', 'Analyst', 'Librarian', 'Unit head', 'Executive', 'Admin'],
      governance: [
        { title: 'Public research data', detail: 'Published as a dated weekly release', colour: 'research' },
        { title: 'Private institutional data', detail: 'Students, staff and reporting stay in PostgreSQL on the server', colour: 'students' },
      ],
    },
  },
};

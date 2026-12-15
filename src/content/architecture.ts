/**
 * The architecture section: how IDA is put together, what it is built with, how changes
 * reach the server, and how it is secured. Every statement reflects the platform's
 * repository and its architecture decision records.
 */
import type { ArchitectureContent } from '@/types/content';

export const architecture: ArchitectureContent = {
  titleThin: 'Built to Last.',
  titleBold: 'Secure by Design.',
  intro:
    'IDA runs on open, well-understood technology: a Python data pipeline, a FastAPI service and a Next.js dashboard, deployed in containers on a university server. Every change is tested, reviewed and recorded before it reaches anyone.',
  system: {
    title: 'System architecture',
    sources: [
      { name: 'OpenAlex', detail: 'REST API', icon: 'database' },
      { name: 'ORCID', detail: 'Public API', icon: 'database' },
      { name: 'Repository', detail: 'OAI-PMH', icon: 'database' },
      { name: 'Journals', detail: 'OJS · OAI-PMH', icon: 'database' },
      { name: 'Student records', detail: 'Private extracts', icon: 'graduation' },
    ],
    pipeline: {
      title: 'GitHub · weekly pipeline',
      boxes: [
        { name: 'Connectors', detail: 'Python · fetch only', icon: 'flow' },
        { name: 'dbt build', detail: 'Staging · matching · marts', icon: 'table' },
        { name: 'Data release', detail: 'Versioned analytics database', icon: 'export' },
      ],
    },
    server: {
      title: 'University server · Docker Compose',
      edge: { name: 'Nginx', detail: 'The only public port', icon: 'shield' },
      apps: [
        { name: 'Next.js', detail: 'Dashboard, rendered on the server', icon: 'columns' },
        { name: 'FastAPI', detail: 'Query functions · role checks', icon: 'pipeline' },
      ],
      stores: [
        { name: 'DuckDB', detail: 'Analytics, read-only', icon: 'database' },
        { name: 'PostgreSQL', detail: 'Accounts, reporting, private data', icon: 'database' },
      ],
      jobs: [
        { name: 'Data refresh', detail: 'Loads each new release', icon: 'line' },
        { name: 'Backups', detail: 'Daily, kept 14 days', icon: 'shield' },
      ],
    },
    people: { name: 'Staff & leaders', detail: 'Google or email-code sign-in', icon: 'steps' },
  },
  stack: {
    title: 'Technology stack',
    layers: [
      {
        name: 'Data & pipeline',
        purpose: 'Harvest, clean, match and model',
        icon: 'flow',
        colour: 'research',
        tools: [
          { name: 'Python 3.12', icon: 'python' },
          { name: 'uv', icon: 'uv' },
          { name: 'DuckDB', icon: 'duckdb' },
          { name: 'dbt' },
          { name: 'Sickle (OAI-PMH)' },
          { name: 'HTTPX' },
          { name: 'Tenacity' },
        ],
      },
      {
        name: 'Service',
        purpose: 'Serve data and enforce access',
        icon: 'pipeline',
        colour: 'students',
        tools: [
          { name: 'FastAPI', icon: 'fastapi' },
          { name: 'Uvicorn' },
          { name: 'Pydantic', icon: 'pydantic' },
          { name: 'PyJWT' },
          { name: 'PostgreSQL', icon: 'postgresql' },
        ],
      },
      {
        name: 'Interface',
        purpose: 'Dashboards people use',
        icon: 'columns',
        colour: 'staff',
        tools: [
          { name: 'Next.js', icon: 'nextdotjs' },
          { name: 'React', icon: 'react' },
          { name: 'Ant Design', icon: 'antdesign' },
          { name: 'Apache ECharts', icon: 'apacheecharts' },
        ],
      },
      {
        name: 'Platform',
        purpose: 'Build, ship and run',
        icon: 'database',
        colour: 'learning',
        tools: [
          { name: 'Ubuntu', icon: 'ubuntu' },
          { name: 'Docker Compose', icon: 'docker' },
          { name: 'Nginx', icon: 'nginx' },
          { name: 'GitHub Actions', icon: 'githubactions' },
          { name: 'GitHub Releases', icon: 'github' },
        ],
      },
      {
        name: 'Quality',
        purpose: 'Prove it works, every time',
        icon: 'steps',
        colour: 'reporting',
        tools: [
          { name: 'pytest', icon: 'pytest' },
          { name: 'Ruff', icon: 'ruff' },
          { name: 'dbt tests' },
          { name: 'Recorded responses' },
          { name: 'Architecture decision records' },
        ],
      },
    ],
  },
  delivery: {
    title: 'How it is built',
    intro:
      'The team builds IDA in mob-programming sessions. Each change goes through the same gates before it reaches the server, and every design decision is written down.',
    steps: [
      { name: 'Branch', detail: 'Work happens on a branch, never on main.' },
      { name: 'Pull request', detail: 'The change is proposed and described.' },
      { name: 'Automated checks', detail: 'Nothing merges while a check fails.', checks: ['Python lint & tests', 'Database tests', 'Web lint, tests & build', 'Deploy script checks', 'Container end-to-end'] },
      { name: 'Review', detail: 'A teammate reviews it before merging.' },
      { name: 'Deploy', detail: 'Built on the server; an unhealthy release is undone.' },
    ],
    data: [
      { name: 'Harvest', detail: 'The pipeline harvests every source and rebuilds the data.' },
      { name: 'Release', detail: 'The new database is published as a dated release.' },
      { name: 'Load', detail: 'The server loads it, keeping the previous one to fall back on.' },
    ],
    facts: [
      { value: '25', label: 'Architecture decisions recorded' },
      { value: '5', label: 'Automated checks on every change' },
      { value: 'Weekly', label: 'Data refresh, unattended' },
    ],
  },
  security: {
    title: 'Security in layers',
    intro: 'Each layer assumes the one outside it could fail, so no single mistake exposes data.',
    rings: [
      {
        name: 'Network',
        controls: ['Firewall on the server', 'Nginx is the only public entry', 'Database reachable from inside only', 'Automatic security updates'],
      },
      {
        name: 'Containers',
        controls: ['Read-only file systems', 'All Linux capabilities dropped', 'No privilege escalation', 'Health checks with automatic rollback'],
      },
      {
        name: 'Application',
        controls: ['Google or email-code sign-in', 'Short-lived tokens with refresh', 'Role checked on every request', 'Rate limits on changes'],
      },
      {
        name: 'Data',
        controls: ['Sensitive data never released or logged', 'Anonymised student records', 'Append-only audit log', 'Secrets kept out of the code', 'Daily backups'],
      },
    ],
  },
};

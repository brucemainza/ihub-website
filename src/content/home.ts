/**
 * Everything the home page says. Sections receive their part as props, so changing the
 * wording, or adding a domain or a system, means editing content files only.
 */
import { siteConfig } from '@/config/site';
import type {
  DomainsContent,
  FaqContent,
  FooterContent,
  HeroContent,
  InvitationContent,
  ManifestoContent,
  SystemsContent,
  Word,
} from '@/types/content';
import { domains } from './domains';
import { demoAction } from './navigation';

/** Builds a line of words; a word written as `*word*` is set bold. */
const line = (text: string): Word[] =>
  text.split(' ').map((w) => (w.startsWith('*') ? { text: w.replaceAll('*', ''), strong: true } : { text: w }));

export const hero: HeroContent = {
  rotating: [
    { text: 'Research,', colour: 'research' },
    { text: 'Students,', colour: 'students' },
    { text: 'Staff,', colour: 'staff' },
    { text: 'Learning,', colour: 'learning' },
    { text: 'Reports,', colour: 'reporting' },
  ],
  titleBold: 'Made Visible.',
  heading: 'Institutional analytics for universities: research, students, staff, learning and reporting, made visible.',
  action: { label: 'Explore the platform', href: '/#domains' },
  dashboard: {
    title: 'Institutional Overview',
    kpis: [
      { label: 'Publications', value: '4,553', colour: 'research', trend: [31, 34, 40, 46, 52, 55, 61, 67, 70] },
      { label: 'Enrolments', value: '6,482', colour: 'students', trend: [48, 51, 55, 57, 60, 62, 63, 64, 65] },
      { label: 'Academic staff', value: '1,126', colour: 'staff', trend: [96, 99, 101, 104, 106, 108, 109, 111, 112] },
    ],
    panels: [
      {
        colour: 'research',
        spec: {
          kind: 'area',
          title: 'Publications per year',
          labels: ['2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'],
          values: [310, 342, 398, 455, 520, 548, 610, 668, 702],
        },
      },
      { colour: 'learning', spec: { kind: 'donut', title: 'On-time submissions', value: 74, label: 'On time' } },
      {
        colour: 'students',
        spec: {
          kind: 'columns',
          title: 'Enrolment by school',
          labels: ['NAS', 'HSS', 'MED', 'ENG', 'EDU', 'AGR'],
          values: [920, 1180, 760, 640, 1010, 430],
        },
      },
    ],
  },
};

export const manifesto: ManifestoContent = {
  label: 'Manifesto',
  lines: [
    line('Decisions require *Structure.*'),
    line('We connect the scattered systems'),
    line('of a university, from research to'),
    line('students and staff, into one *governed*'),
    line('picture for *decision-ready* insight.'),
  ],
};

export const domainsSection: DomainsContent = {
  label: '02 / Data Domains',
  titleThin: 'One Platform.',
  titleBold: 'Every Domain.',
};

export const systems: SystemsContent = {
  label: '03 / Connected Systems',
  titleThin: 'Connected at',
  titleBold: 'the Source.',
  intro:
    'Every system has its own connector that only fetches. Cleaning and matching happen downstream, so adding a system never changes one already connected.',
  groups: [
    {
      domain: 'Research',
      colour: 'research',
      status: 'Live',
      systems: [
        { name: 'OpenAlex', access: ['REST API'] },
        { name: 'ORCID', access: ['Public API v3.0'] },
        { name: 'Institutional Repository', access: ['DSpace', 'OAI-PMH'] },
        { name: 'University Journals', access: ['OJS', 'OAI-PMH', 'REST'] },
      ],
    },
    {
      domain: 'Students',
      colour: 'students',
      status: 'Pilot',
      systems: [{ name: 'Student Information System', access: ['Anonymised extracts'] }],
    },
    {
      domain: 'Staff & Employment',
      colour: 'staff',
      status: 'Pilot',
      systems: [
        { name: 'Staff Roster', access: ['Private file'] },
        { name: 'HR & Payroll', access: ['Roadmap'] },
        { name: 'Performance & Promotions', access: ['Roadmap'] },
      ],
    },
    {
      domain: 'Learning',
      colour: 'learning',
      status: 'Roadmap',
      systems: [{ name: 'Learning Management System', access: ['Connector'] }],
    },
  ],
};

export const faq: FaqContent = {
  label: '04 / Questions',
  titleThin: 'Asked and',
  titleBold: 'Answered.',
  items: [
    {
      question: 'What is IDA?',
      answer:
        'iHub Dynamic Analytics (IDA) is an institutional analytics platform for Zambian universities, built at the University of Zambia. It brings research, student, staff and learning data into one place, matched and de-duplicated, so leaders can read the whole institution from one dashboard.',
    },
    {
      question: 'Which university systems can IDA connect to?',
      answer:
        'Research data comes from OpenAlex, ORCID, the institutional repository and the university’s journals. Student data comes from anonymised student information system extracts. Staff data comes from the staff roster and quarterly staffing returns. HR, payroll and the learning management system are next.',
    },
    {
      question: 'How does IDA protect student and staff data?',
      answer:
        'Sensitive data stays in private storage on the university’s server. It never enters the public research database, a public release or a public log, and every page checks the signed-in person’s role before showing it.',
    },
    {
      question: 'Who can use IDA?',
      answer:
        'University staff sign in with Google or a code sent by email. What each person sees depends on their role: members, analysts, librarians, heads of unit, executives and administrators.',
    },
    {
      question: 'Can other universities use IDA?',
      answer:
        'IDA is a prototype with the University of Zambia as its case study. It is built so a new source is a new connector, which keeps it open to other Zambian universities.',
    },
  ],
};

export const invitation: InvitationContent = {
  titleThin: 'Bring the questions.',
  titleBold: 'Let’s find the evidence.',
  description: 'Research, student, staff and learning analytics for Zambian universities. Ask for a demo of IDA.',
  action: { ...demoAction, label: 'Request a demo' },
};

export const footer: FooterContent = {
  columns: [
    {
      label: '01 / Domains',
      links: domains.map((domain) => ({ label: domain.name, href: `/${domain.slug}` })),
    },
    {
      label: '02 / Platform',
      links: [
        { label: 'Pipeline', href: '/#pipeline' },
        { label: 'Systems', href: '/#systems' },
        { label: 'Questions', href: '/#faq' },
        { label: 'GitHub', href: siteConfig.repositoryUrl, external: true },
      ],
    },
  ],
  brandLabel: '03 / IDA',
  taglineThin: 'Institutional',
  taglineBold: 'Intelligence.',
  about:
    'A data analytics platform for Zambian universities, built at the University of Zambia. It connects research, student, staff and learning data into one trusted picture of the institution.',
  recordLabel: '04 / Record',
  copyright: `© ${new Date().getFullYear()} iHub Dynamic Analytics · University of Zambia`,
};

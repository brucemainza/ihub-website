/**
 * The five data domains. Each one drives a card on the home page, its own page, its
 * dashboard illustration, its search metadata and its FAQ. A new domain is one more entry.
 *
 * Chart values are illustrative shapes for the website, not university statistics; every
 * dashboard says so on screen.
 */
import type { Domain } from '@/types/content';

const YEARS = ['2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025'];
const QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4'];
const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12'];

export const domains: Domain[] = [
  {
    slug: 'research-analytics',
    name: 'Research Analytics',
    colour: 'research',
    status: 'Live',
    titleThin: 'Research',
    titleBold: 'Analytics.',
    summary:
      'Every publication with a university author, matched across OpenAlex, ORCID, the repository and the university’s journals.',
    intro:
      'IDA gathers the research output of a university from four sources, matches the same work across them and removes duplicates. Output, open access, venues and collaboration can then be read for the whole university, a school, a department, an author or a journal.',
    seoTitle: 'Research Analytics for Universities',
    seoDescription:
      'University research analytics from OpenAlex, ORCID, the institutional repository and OJS journals: publications per year, open access share, venues, collaboration and source coverage.',
    keywords: ['research analytics', 'research information system', 'OpenAlex', 'ORCID', 'open access', 'bibliometrics'],
    tags: ['OpenAlex', 'ORCID', 'DSpace', 'OJS', 'Open Access'],
    card: {
      kind: 'area',
      title: 'Publications per year',
      labels: YEARS,
      values: [310, 342, 398, 455, 520, 548, 610, 668, 702],
    },
    dashboard: {
      title: 'Research Analytics',
      kpis: [
        { label: 'Publications', value: '4,553', colour: 'research', trend: [31, 34, 40, 46, 52, 55, 61, 67, 70] },
        { label: 'Open access', value: '62%', colour: 'research', trend: [44, 47, 49, 52, 55, 57, 59, 61, 62] },
        { label: 'Journals', value: '15', colour: 'research', trend: [9, 10, 11, 12, 12, 13, 14, 15, 15] },
      ],
      panels: [
        {
          colour: 'research',
          spec: { kind: 'area', title: 'Publications per year', labels: YEARS, values: [310, 342, 398, 455, 520, 548, 610, 668, 702] },
        },
        { colour: 'research', spec: { kind: 'donut', title: 'Open access share', value: 62, label: 'Open access' } },
        {
          colour: 'research',
          spec: {
            kind: 'bars',
            title: 'Collaborating countries',
            items: [
              { label: 'South Africa', value: 412 },
              { label: 'United Kingdom', value: 356 },
              { label: 'United States', value: 301 },
              { label: 'Zimbabwe', value: 174 },
              { label: 'Kenya', value: 139 },
            ],
          },
        },
      ],
    },
    metrics: [
      { name: 'Output per year', description: 'Publications by year and type, for any unit, under one global year filter.', status: 'Live' },
      { name: 'Open access share', description: 'Gold, green, hybrid, bronze and closed, from OpenAlex.', status: 'Live' },
      { name: 'Top venues', description: 'The journals and conferences where the university publishes most.', status: 'Live' },
      { name: 'Collaboration', description: 'Co-authoring countries and institutions, from OpenAlex affiliations.', status: 'Live' },
      { name: 'Publications explorer', description: 'Filter by year, type, open access, department, source and venue; export to CSV.', status: 'Live' },
      { name: 'Source coverage', description: 'Works found in one source but missing from another, such as the repository.', status: 'Live' },
    ],
    sources: [
      { name: 'OpenAlex', access: ['REST API'], status: 'Live' },
      { name: 'ORCID', access: ['Public API v3.0'], status: 'Live' },
      { name: 'Institutional Repository', access: ['DSpace', 'OAI-PMH'], status: 'Live' },
      { name: 'University Journals', access: ['OJS', 'OAI-PMH', 'REST API'], status: 'Live' },
    ],
    access: [
      { name: 'Everyone signed in', description: 'University, school, department, journal and publication pages.' },
      { name: 'Analysts and librarians', description: 'Exports, data quality review and source coverage.' },
      { name: 'Heads, deans and executives', description: 'Named staff and their publications, by unit.' },
    ],
    faq: [
      {
        question: 'Where does IDA’s research data come from?',
        answer:
          'From OpenAlex, ORCID, the university’s institutional repository (DSpace, through OAI-PMH) and its journals on Open Journal Systems. Google Scholar is not used, because it has no official API.',
      },
      {
        question: 'How does IDA avoid counting the same publication twice?',
        answer:
          'Publications are matched across sources on DOI first, then on normalised title, year and first-author surname. Authors are matched on ORCID first, then on OpenAlex ID. Each record keeps a link to every source it came from.',
      },
      {
        question: 'Can the publication lists be exported?',
        answer: 'Yes. The publications explorer exports the filtered list to CSV, with links to each DOI, repository or journal record.',
      },
      {
        question: 'How often is the research data refreshed?',
        answer: 'A scheduled pipeline harvests every source and rebuilds the data each week, then publishes it as a dated release.',
      },
    ],
  },
  {
    slug: 'student-analytics',
    name: 'Student Analytics',
    icon: 'graduation',
    colour: 'students',
    status: 'Pilot',
    titleThin: 'Student',
    titleBold: 'Analytics.',
    summary: 'Enrolment by school, programme, study level, sponsor and mode, from anonymised student records.',
    intro:
      'IDA reads registration records from the student information system, keeps one record per student and school, and shows enrolment as totals only. Names and student numbers never reach it, and the data stays in private storage.',
    seoTitle: 'Student Analytics for Universities',
    seoDescription:
      'Student analytics from anonymised registration records: enrolment by school, programme, study level, sponsorship, registration status and mode of study, behind role-based access.',
    keywords: ['student analytics', 'enrolment analytics', 'student information system', 'registration', 'higher education data'],
    tags: ['Anonymised', 'Aggregates Only', 'Role-Based Access'],
    card: {
      kind: 'bars',
      title: 'Enrolment by study level',
      items: [
        { label: 'Undergraduate', value: 1344 },
        { label: 'Master’s', value: 3120 },
        { label: 'Doctorate', value: 486 },
        { label: 'PG Diploma', value: 512 },
      ],
    },
    dashboard: {
      title: 'Student Analytics',
      kpis: [
        { label: 'Enrolments', value: '6,482', colour: 'students', trend: [48, 51, 55, 57, 60, 62, 63, 64, 65] },
        { label: 'Registered', value: '81%', colour: 'students', trend: [70, 72, 73, 75, 76, 78, 79, 80, 81] },
        { label: 'Schools', value: '12', colour: 'students', trend: [12, 12, 12, 12, 12, 12, 12, 12, 12] },
      ],
      panels: [
        {
          colour: 'students',
          spec: {
            kind: 'columns',
            title: 'Enrolment by school',
            labels: ['NAS', 'HSS', 'MED', 'ENG', 'EDU', 'AGR', 'LAW', 'VET'],
            values: [920, 1180, 760, 640, 1010, 430, 380, 290],
          },
        },
        { colour: 'students', spec: { kind: 'donut', title: 'Self-sponsored', value: 58, label: 'Self-sponsored' } },
        {
          colour: 'students',
          spec: {
            kind: 'bars',
            title: 'Enrolment by study level',
            items: [
              { label: 'Undergraduate', value: 1344 },
              { label: 'Master’s', value: 3120 },
              { label: 'Doctorate', value: 486 },
              { label: 'PG Diploma', value: 512 },
            ],
          },
        },
      ],
    },
    metrics: [
      { name: 'Enrolment by school', description: 'Students per school and programme, mapped to the same units as research.', status: 'Pilot' },
      { name: 'Study level', description: 'Undergraduate, postgraduate diploma, master’s and doctorate.', status: 'Pilot' },
      { name: 'Sponsorship', description: 'Self-sponsored, government, tuition waiver and other sponsors.', status: 'Pilot' },
      { name: 'Registration status', description: 'Registered, awaiting approval, payment or student input.', status: 'Pilot' },
      { name: 'Profile', description: 'Gender, age band, nationality and mode of study, as totals only.', status: 'Pilot' },
      { name: 'Progression and completion', description: 'Year-on-year movement through a programme.', status: 'Roadmap' },
    ],
    sources: [
      { name: 'Student Information System', access: ['Anonymised extracts'], status: 'Pilot' },
      { name: 'Student Information System', access: ['Direct connection'], status: 'Roadmap' },
    ],
    access: [
      { name: 'Heads, deans and executives', description: 'Enrolment totals for the units they lead.' },
      { name: 'Administrators', description: 'Load the extracts and manage who can see them.' },
      { name: 'Everyone else', description: 'No access: student data is never on a public page or in a public release.' },
    ],
    faq: [
      {
        question: 'Does IDA hold students’ names?',
        answer:
          'No. Names and student numbers are replaced by an anonymous ID before the records reach IDA, and only totals are shown. Anonymised records are still treated as personal data and kept in private storage.',
      },
      {
        question: 'Who can see student analytics?',
        answer: 'Only people whose role allows it, such as heads of department, deans and executives. Every page checks the signed-in person’s permissions.',
      },
      {
        question: 'Is student data published with the research data?',
        answer: 'No. Student data never enters the public research database, a public release or a public log.',
      },
    ],
  },
  {
    slug: 'staff-analytics',
    name: 'Staff & Employment Analytics',
    colour: 'staff',
    status: 'Pilot',
    titleThin: 'Staff',
    titleBold: 'Analytics.',
    summary: 'Staff by unit, staffing levels and research activity, with HR, payroll, performance and promotions joining next.',
    intro:
      'IDA links the staff establishment to the units it already knows, so a school can see its people beside its research output and its quarterly staffing returns. HR, payroll, performance and promotions data follow as new connectors, in private storage.',
    seoTitle: 'Staff and Employment Analytics for Universities',
    seoDescription:
      'Staff and employment analytics for universities: staff by school and department, quarterly staffing levels and research activity, with HR, payroll, performance and promotions on the roadmap.',
    keywords: ['staff analytics', 'HR analytics', 'employment data', 'workforce analytics', 'university staffing'],
    tags: ['Staff Roster', 'Staffing Returns', 'HR', 'Payroll'],
    card: {
      kind: 'columns',
      title: 'Staffing by quarter',
      labels: QUARTERS,
      values: [412, 428, 421, 446],
    },
    dashboard: {
      title: 'Staff & Employment',
      kpis: [
        { label: 'Academic staff', value: '1,126', colour: 'staff', trend: [96, 99, 101, 104, 106, 108, 109, 111, 112] },
        { label: 'Research-active', value: '47%', colour: 'staff', trend: [35, 37, 39, 40, 42, 43, 45, 46, 47] },
        { label: 'Departments', value: '74', colour: 'staff', trend: [70, 71, 71, 72, 72, 73, 73, 74, 74] },
      ],
      panels: [
        {
          colour: 'staff',
          spec: { kind: 'columns', title: 'Staffing by quarter', labels: QUARTERS, values: [412, 428, 421, 446] },
        },
        { colour: 'staff', spec: { kind: 'donut', title: 'Research-active staff', value: 47, label: 'Research-active' } },
        {
          colour: 'staff',
          spec: {
            kind: 'bars',
            title: 'Staff by rank',
            items: [
              { label: 'Lecturer', value: 512 },
              { label: 'Senior lecturer', value: 284 },
              { label: 'Associate professor', value: 121 },
              { label: 'Professor', value: 64 },
            ],
          },
        },
      ],
    },
    metrics: [
      { name: 'Staff by unit', description: 'Academic staff per school and department, from the staff roster.', status: 'Pilot' },
      { name: 'Staffing levels', description: 'Quarterly staffing returns entered and approved by heads of department.', status: 'Live' },
      { name: 'Research activity', description: 'Each unit’s output beside the people who produced it.', status: 'Pilot' },
      { name: 'Members directory', description: 'Named staff and their publications, for leadership roles.', status: 'Pilot' },
      { name: 'Payroll and establishment', description: 'Posts, grades and cost by unit, from HR and payroll.', status: 'Roadmap' },
      { name: 'Performance and promotions', description: 'Appraisal cycles and the promotions pipeline.', status: 'Roadmap' },
    ],
    sources: [
      { name: 'Staff roster', access: ['Private file'], status: 'Pilot' },
      { name: 'Quarterly staffing returns', access: ['Entered in IDA'], status: 'Live' },
      { name: 'HR and payroll system', access: ['Connector'], status: 'Roadmap' },
      { name: 'Performance and promotions', access: ['Connector'], status: 'Roadmap' },
    ],
    access: [
      { name: 'Heads, deans and executives', description: 'Staff and staffing for the units they lead.' },
      { name: 'Administrators', description: 'Load staff files and manage access.' },
      { name: 'Everyone else', description: 'No access to named staff, payroll or performance data.' },
    ],
    faq: [
      {
        question: 'Will payroll data be public?',
        answer:
          'No. Payroll, HR and performance data are sensitive. They need private storage and access control, agreed and recorded before any work on them starts, and they are never published or written to public logs.',
      },
      {
        question: 'Does IDA rank individual staff?',
        answer: 'No. IDA does not produce staff league tables or individual rankings; it reports by unit.',
      },
      {
        question: 'Where do staffing levels come from today?',
        answer: 'From quarterly staffing returns that heads of department enter and approve in IDA, and from the staff roster.',
      },
    ],
  },
  {
    slug: 'learning-analytics',
    name: 'Learning Analytics',
    colour: 'learning',
    status: 'Roadmap',
    titleThin: 'Learning',
    titleBold: 'Analytics.',
    summary: 'Course activity and engagement from the learning management system, read beside enrolment.',
    intro:
      'Learning analytics brings activity from the university’s learning management system into IDA through its own connector. Read beside enrolment, it shows how engagement moves through a semester and where programmes may need support.',
    seoTitle: 'Learning Analytics from the LMS',
    seoDescription:
      'Learning analytics for universities: course activity, engagement through the semester and assessment submissions from the learning management system, read beside enrolment.',
    keywords: ['learning analytics', 'LMS analytics', 'learning management system', 'student engagement', 'course analytics'],
    tags: ['LMS', 'Engagement', 'Assessments', 'Courses'],
    card: {
      kind: 'heat',
      title: 'Weekly course activity',
      rows: ['Mon', 'Wed', 'Fri'],
      columns: WEEKS,
      values: [
        [0.3, 0.5, 0.6, 0.7, 0.5, 0.8, 0.9, 0.6, 0.7, 0.85, 0.95, 0.6],
        [0.4, 0.6, 0.7, 0.6, 0.7, 0.9, 0.8, 0.7, 0.8, 0.9, 1, 0.7],
        [0.2, 0.3, 0.4, 0.5, 0.4, 0.6, 0.7, 0.5, 0.6, 0.7, 0.8, 0.5],
      ],
    },
    dashboard: {
      title: 'Learning Analytics',
      kpis: [
        { label: 'Active courses', value: '1,840', colour: 'learning', trend: [60, 64, 70, 72, 75, 79, 82, 84, 86] },
        { label: 'Weekly logins', value: '38k', colour: 'learning', trend: [22, 26, 30, 28, 33, 35, 36, 37, 38] },
        { label: 'On-time submissions', value: '74%', colour: 'learning', trend: [66, 68, 69, 70, 71, 72, 73, 73, 74] },
      ],
      panels: [
        {
          colour: 'learning',
          spec: {
            kind: 'heat',
            title: 'Weekly course activity',
            rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
            columns: WEEKS,
            values: [
              [0.3, 0.5, 0.6, 0.7, 0.5, 0.8, 0.9, 0.6, 0.7, 0.85, 0.95, 0.6],
              [0.35, 0.55, 0.65, 0.7, 0.6, 0.85, 0.85, 0.65, 0.75, 0.9, 1, 0.65],
              [0.4, 0.6, 0.7, 0.6, 0.7, 0.9, 0.8, 0.7, 0.8, 0.9, 1, 0.7],
              [0.3, 0.45, 0.55, 0.6, 0.55, 0.75, 0.8, 0.6, 0.7, 0.8, 0.9, 0.55],
              [0.2, 0.3, 0.4, 0.5, 0.4, 0.6, 0.7, 0.5, 0.6, 0.7, 0.8, 0.5],
            ],
          },
        },
        { colour: 'learning', spec: { kind: 'donut', title: 'On-time submissions', value: 74, label: 'On time' } },
        {
          colour: 'learning',
          spec: {
            kind: 'area',
            title: 'Engagement through the semester',
            labels: WEEKS,
            values: [52, 61, 66, 70, 64, 78, 82, 68, 74, 84, 90, 63],
          },
        },
      ],
    },
    metrics: [
      { name: 'Course activity', description: 'Logins, views and posts per course across the semester.', status: 'Roadmap' },
      { name: 'Engagement by programme', description: 'Activity read beside enrolment, by school and programme.', status: 'Roadmap' },
      { name: 'Assessment submissions', description: 'On-time, late and missing submissions, as totals.', status: 'Roadmap' },
      { name: 'Early support signals', description: 'Programmes whose engagement falls behind, at group level.', status: 'Roadmap' },
    ],
    sources: [{ name: 'Learning management system', access: ['Connector'], status: 'Roadmap' }],
    access: [
      { name: 'Heads, deans and executives', description: 'Engagement for the units they lead.' },
      { name: 'Everyone else', description: 'No access to learning records.' },
    ],
    faq: [
      {
        question: 'When will learning analytics be available?',
        answer:
          'It is planned for a later iteration. Every source in IDA is a self-contained connector, so the learning management system can be added without changing the sources already connected.',
      },
      {
        question: 'Will learning data be shown per student?',
        answer: 'No. Learning analytics is planned as group-level totals by course, programme and school, under the same access rules as student data.',
      },
    ],
  },
  {
    slug: 'institutional-reporting',
    name: 'Institutional Reporting',
    colour: 'reporting',
    status: 'Live',
    titleThin: 'Institutional',
    titleBold: 'Reporting.',
    summary: 'Quarterly returns entered by staff, approved by departments, locked by deans and exported in four formats.',
    intro:
      'Instead of compiling Word and PowerPoint files by hand, staff enter each activity once. Heads of department approve it, the dean locks the quarter, and the school’s report exports to Word, PDF, Excel or PowerPoint.',
    seoTitle: 'Quarterly Institutional Reporting',
    seoDescription:
      'Quarterly institutional reporting for universities: staff enter publications, projects, grants and outreach; heads approve; deans lock the quarter; reports export to Word, PDF, Excel and PowerPoint.',
    keywords: ['institutional reporting', 'quarterly research report', 'university reporting', 'approval workflow', 'report export'],
    tags: ['Approvals', 'Audit Log', 'Word', 'PDF', 'Excel', 'PowerPoint'],
    card: {
      kind: 'steps',
      title: 'Records this quarter',
      items: [
        { label: 'Draft', value: 18 },
        { label: 'Submitted', value: 34 },
        { label: 'Approved', value: 61 },
      ],
    },
    dashboard: {
      title: 'Institutional Reporting',
      kpis: [
        { label: 'Records', value: '113', colour: 'reporting', trend: [12, 25, 41, 55, 70, 82, 95, 104, 113] },
        { label: 'Approved', value: '54%', colour: 'reporting', trend: [10, 18, 25, 31, 38, 44, 48, 51, 54] },
        { label: 'Departments', value: '9', colour: 'reporting', trend: [3, 4, 5, 6, 7, 7, 8, 9, 9] },
      ],
      panels: [
        {
          colour: 'reporting',
          spec: {
            kind: 'steps',
            title: 'Records this quarter',
            items: [
              { label: 'Draft', value: 18 },
              { label: 'Submitted', value: 34 },
              { label: 'Approved', value: 61 },
            ],
          },
        },
        { colour: 'reporting', spec: { kind: 'donut', title: 'Approved', value: 54, label: 'Approved' } },
        {
          colour: 'reporting',
          spec: {
            kind: 'bars',
            title: 'Records by activity',
            items: [
              { label: 'Publications', value: 46 },
              { label: 'Projects', value: 21 },
              { label: 'Conferences', value: 17 },
              { label: 'Outreach', value: 15 },
              { label: 'Grants', value: 14 },
            ],
          },
        },
      ],
    },
    metrics: [
      { name: 'Activities', description: 'Publications, projects, grants, conferences, collaborations, innovations and outreach.', status: 'Live' },
      { name: 'Approval workflow', description: 'Draft, submitted, approved or returned with a note; nobody approves their own.', status: 'Live' },
      { name: 'Quarter locking', description: 'The dean locks a quarter once it is complete.', status: 'Live' },
      { name: 'Quarterly dashboard', description: 'Totals by department and activity for the school.', status: 'Live' },
      { name: 'Four export formats', description: 'Word, PDF, Excel and PowerPoint, built from approved records.', status: 'Live' },
      { name: 'Audit log', description: 'Every change recorded with who made it and the values before and after.', status: 'Live' },
    ],
    sources: [
      { name: 'Entries by staff', access: ['Entered in IDA'], status: 'Live' },
      { name: 'Suggestions from research data', access: ['Matched by name, title or DOI'], status: 'Live' },
    ],
    access: [
      { name: 'Contributors', description: 'Enter and submit records for their department.' },
      { name: 'Heads of department', description: 'Approve or return records, and report staffing.' },
      { name: 'Deans and administrators', description: 'Approve across the school, lock quarters and assign roles.' },
    ],
    faq: [
      {
        question: 'Who can enter records in quarterly reporting?',
        answer:
          'Staff that an administrator has assigned to a department as a contributor or head. Being an administrator or executive alone does not let someone enter records.',
      },
      {
        question: 'Which formats can the quarterly report be exported to?',
        answer: 'Word, PDF, Excel and PowerPoint.',
      },
      {
        question: 'Can a record be changed after it is approved?',
        answer: 'Only drafts and returned records can be changed, and a locked quarter cannot change at all. Every change is kept in the audit log.',
      },
    ],
  },
];

export function getDomain(slug: string): Domain | undefined {
  return domains.find((domain) => domain.slug === slug);
}

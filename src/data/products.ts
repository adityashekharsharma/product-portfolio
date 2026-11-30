import type { CompanyInfo, Product } from '../types/product';

export const products: Product[] = [
  {
    id: 'school-erp',
    name: 'School Education Management System',
    shortName: 'School ERP',
    category: 'Education',
    tagline: 'State-level platform for schools, staff, students & 4 mobile apps',
    description:
      'Connects schools, teachers, students, and administrative offices at state, district, block, and cluster levels with unified digital services.',
    link: '#',
    color: '#5b5ef4',
    colorLight: 'rgba(91, 94, 244, 0.12)',
    colorBorder: 'rgba(91, 94, 244, 0.28)',
    icon: 'pi-building-columns',
    status: 'Enterprise Suite',
    features: [
      'School, Sankul & Grant Management',
      'Employee E-Service Book & Payroll',
      'Student Admissions, TC & Scholarships',
      '4 Dedicated Field Mobile Apps',
    ],
    stats: [
      { label: 'Mobile Apps', value: '4 Apps' },
      { label: 'Admin Levels', value: '5 Tiers' },
      { label: 'Coverage', value: 'State-Wide' },
    ],
    modules: [
      {
        title: 'Core System & Governance',
        desc: 'CMS Website, multi-level User Management (State to School), Master Data, Circulars & Orders, User Manuals, and IT Ticket Resolution.',
      },
      {
        title: 'School & Infrastructure Management',
        desc: 'School registration, Sankul mapping, NOC & recognition, grant fund tracking, building safety, hostel/mess, transport, and Mission One Click e-Payment.',
      },
      {
        title: 'Employee & Service Book Suite',
        desc: 'Employee verification, E-Attendance, transfers, leave, guest & vocational staff, ACR, promotions, E-Service Book, and payroll management.',
      },
      {
        title: 'Student, Exams & Schemes',
        desc: 'Admissions, Online TC, Child Tracking, timetable & LMS, scholarships, textbook/uniform distribution, and Classes 9 & 11 Exam Management.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Face Recognition & GPS Attendance',
        desc: 'Hamare Shikshak and field manpower apps verify teacher & staff attendance using face recognition, GPS geo-tagging, and photo proof.',
      },
      {
        title: 'Automated Anomaly & Surplus Insights',
        desc: 'Identifies surplus staff placements, pending IT tickets, and school grant utilization gaps across districts and clusters.',
      },
    ],
    mobileFeatures: [
      'Hamare Shikshak App — Face & GPS attendance, leave, grievances & asset reports',
      'VTP & Outsource Manpower Apps — Geo-tagged duty logs with daily photo proof',
      'Shramodaya Manpower App — Staff attendance, document uploads & leave approvals',
    ],
    competitorEdge: [
      'Built specifically for State Education Departments with Sankul & OIS hierarchy',
      'Includes Exam Management (Classes 9 & 11), Teacher Recruitment & Medical Claims',
      'Four specialized Android/mobile apps integrated directly into central dashboards',
    ],
  },
  {
    id: 'iums',
    name: 'Integrated University Management System (IUMS)',
    shortName: 'University IUMS',
    category: 'University',
    tagline: '52-module platform for university admin, academics, exams & campus',
    description:
      'One SSO-powered platform uniting university governance, admissions, LMS, exams, finance, HR, estate management, and mobile apps.',
    link: 'https://ums-app.tserver.co.in',
    color: '#d97706',
    colorLight: 'rgba(217, 119, 6, 0.10)',
    colorBorder: 'rgba(217, 119, 6, 0.28)',
    icon: 'pi-graduation-cap',
    status: 'Live Demo',
    features: [
      '52 Integrated Campus Modules',
      'Single Sign-On & Multi-Level Approvals',
      'Academics, LMS, Exams & Convocation',
      'Student & Faculty Mobile Apps',
    ],
    stats: [
      { label: 'Core Modules', value: '52+' },
      { label: 'Mobile Apps', value: '2 Apps' },
      { label: 'Access', value: 'SSO + OTP' },
    ],
    modules: [
      {
        title: 'Governance, Affiliation & Compliance',
        desc: 'College affiliation, file tracking, RTI, grievance redressal, legal case tracking, service desk, and policy & compliance management.',
      },
      {
        title: 'Academics, LMS & Examinations',
        desc: 'Programmes, timetables, LMS, exam forms, open-book exams, evaluation & grading, thesis management, and convocation.',
      },
      {
        title: 'Students, Hostels & Welfare',
        desc: 'Admissions, student directory, hostel & mess, scholarship & DBT tracking, training & placement, clubs, and alumni portal.',
      },
      {
        title: 'Finance, HR & Estate Operations',
        desc: 'Budget & finance, fee management, bill tracking, endowment & research grants, recruitment, payroll, civil works, fleet & security.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Smart Approval & Audit Intelligence',
        desc: 'Enforces role-based multi-level approvals with mandatory remarks, OTP verification, and complete change-history tracking.',
      },
      {
        title: 'Automated Academic & Fee Rules',
        desc: 'Configurable fee rules, automatic PDF certificate generation, and instant exception alerts across affiliated colleges.',
      },
    ],
    mobileFeatures: [
      'Student Mobile App — Attendance, timetable, exam forms, admit cards, results, fee pay & DBT tracking',
      'Employee & Faculty App — Location-verified attendance, approvals inbox, payslips & lecture logs',
      'Site inspection with GPS & photo capture plus instant circulars & grievance tracking',
    ],
    competitorEdge: [
      'One SSO login connects University, Student, Affiliated College, and Finance portals',
      '52 production modules covering everything from Thesis to Civil Infrastructure',
      'Email & SMS OTP checks with parent verification and tamper-evident audit logs',
    ],
  },
  {
    id: 'finance',
    name: 'Budget & Finance Management Platform',
    shortName: 'Budget & Finance',
    category: 'Finance',
    tagline: 'Unified budgeting, accounting, AI-assisted ledgers, tax & inventory',
    description:
      'Brings live budget tracking, maker-checker approvals, GST/TDS/e-invoicing, inventory accounting, and Tally import into one place.',
    link: 'https://financeproduct.tserver.co.in/',
    color: '#059669',
    colorLight: 'rgba(5, 150, 105, 0.10)',
    colorBorder: 'rgba(5, 150, 105, 0.28)',
    icon: 'pi-wallet',
    status: 'Live Demo',
    features: [
      'Live Department Budget Tracking',
      'AI-Assisted Accounting & Forecasts',
      'GST, TDS, e-Invoice & e-Way Bills',
      'Tally Data Import & Audit Trail',
    ],
    stats: [
      { label: 'Reports', value: 'PDF/XLS' },
      { label: 'Controls', value: 'Maker-Checker' },
      { label: 'Import', value: 'Tally Sync' },
    ],
    modules: [
      {
        title: 'Live Budget & Multi-Level Approvals',
        desc: 'Tracks budgets, spending, and balances by department, scheme, office, and account head with maker-checker approval limits.',
      },
      {
        title: 'Tax Compliance & Statutory Reports',
        desc: 'Supports GST, TDS, e-invoices, e-way bills, Trial Balance, P&L, Balance Sheet, and bank reconciliation exported in PDF, Excel, or CSV.',
      },
      {
        title: 'Connected Accounting & Inventory',
        desc: 'Links stock movements directly with accounts — supporting stock valuation, usage tracking, and issue reports.',
      },
      {
        title: 'Tally Data Import & Digital Audit Trail',
        desc: 'Imports master and transaction data directly from Tally while logging every creation, edit, approval, and deletion with timestamp.',
      },
    ],
    aiCapabilities: [
      {
        title: 'AI-Assisted Accounting & Anomaly Flags',
        desc: 'Suggests ledgers and account heads, reads invoice details, flags unusual entries, and matches transactions automatically.',
      },
      {
        title: 'AI Budget Forecasting',
        desc: 'Prepares department and scheme-level budget forecasts while keeping authorised users in full control of final entries.',
      },
    ],
    mobileFeatures: [
      'Review and approve maker-checker payment requests from mobile browsers',
      'Instant access to live budget utilization and office-wise balances',
      'MFA-protected access with mobile alerts for pending approvals',
    ],
    competitorEdge: [
      'Combines budgeting, accounting, tax, and inventory in one platform — no add-ons',
      'Built-in Tally Data Import reduces manual migration effort to zero',
      'AI-assisted ledger suggestions & invoice reading with strict human-in-the-loop control',
    ],
  },
  {
    id: 'hr-bridge',
    name: 'HR Bridge (HR & Payroll Management)',
    shortName: 'HR Bridge',
    category: 'HR & Payroll',
    tagline: 'Enterprise workforce management, role-based access & payroll',
    description:
      'Streamlines employee lifecycle, accounting-center role governance, payroll processing, leave management, and real-time HR notifications.',
    link: 'https://nhai-demo.tserver.co.in/',
    color: '#7c3aed',
    colorLight: 'rgba(124, 58, 237, 0.10)',
    colorBorder: 'rgba(124, 58, 237, 0.28)',
    icon: 'pi-users',
    status: 'Live Demo',
    features: [
      'Employee Lifecycle & Service Records',
      'Automated Payroll & Cashbook Sync',
      'Accounting-Center Role Governance',
      'Leave, Attendance & Notifications',
    ],
    stats: [
      { label: 'Access', value: 'Role-Based' },
      { label: 'Payroll', value: 'Automated' },
      { label: 'Alerts', value: 'Real-Time' },
    ],
    modules: [
      {
        title: 'Employee Master & Digital Service Book',
        desc: 'Centralized employee profiles, postings, promotions, transfers, and complete service history across accounting centers.',
      },
      {
        title: 'Payroll & Cashbook Integration',
        desc: 'Automated monthly salary runs, allowances, deductions, arrears, and cashbook-type mapping across offices.',
      },
      {
        title: 'Role & Accounting Center Governance',
        desc: 'Maps users dynamically to accounting centers and designated roles with secure session and notification controls.',
      },
      {
        title: 'Leave, Attendance & Self-Service',
        desc: 'Digital leave workflows, attendance tracking, approval routing, and instant employee notifications.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Smart Payroll & Variance Checks',
        desc: 'Flags missing attendance records, duplicate claims, and salary discrepancies before final payroll disbursement.',
      },
      {
        title: 'Automated Workflow Notifications',
        desc: 'Real-time alerts keep HR admins and approving officers aligned on pending requests and compliance deadlines.',
      },
    ],
    mobileFeatures: [
      'Mobile-responsive employee self-service for payslips and leave requests',
      'Quick manager approvals for leave, tours, and HR workflows on any device',
      'Real-time push/web notifications for pending HR actions',
    ],
    competitorEdge: [
      'Built for multi-center organizations with complex accounting-center hierarchies',
      'Connects HR & payroll directly with finance cashbooks and budgets',
      'Fast, role-scoped dashboards tailored for administrators and staff alike',
    ],
  },
];

export const companyInfo: CompanyInfo = {
  name: 'CoreSuite',
  tagline: 'Enterprise Software. Reimagined.',
  description:
    'We build unified, AI-ready, mobile-compatible enterprise platforms for education departments, universities, government bodies, and large organizations.',
  email: 'hello@coresuite.in',
  website: 'https://tserver.co.in',
};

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
    category: 'Education',
    tagline: 'One university workspace for admissions, affiliation, academics, finance, and campus operations',
    description:
      'Bring admissions, college affiliation, subject structures, faculty HR, procurement, and finance together under a single sign-on portal.',
    link: 'https://ums-app.tserver.co.in',
    color: '#d97706',
    colorLight: 'rgba(217, 119, 6, 0.10)',
    colorBorder: 'rgba(217, 119, 6, 0.28)',
    icon: 'pi-graduation-cap',
    features: [
      'Unified SSO Login & Global Record Search',
      'Customizable Service Tiles (Core, HR, Finance, Ops)',
      'Multi-Tier Organization Unit & Role Permissions',
      'Student & Faculty Android Mobile Apps',
    ],
    stats: [
      { label: 'Campus Modules', value: '52+' },
      { label: 'Mobile Apps', value: '2 Apps' },
      { label: 'Auth', value: 'OIDC SSO' },
    ],
    modules: [
      {
        title: 'Core Admin, Users & Academic Masters',
        desc: 'User & Role Permissions, Organization Units (University & Affiliated Colleges), Location hierarchy (State to Block), Mode of Education, Subject & Programme Specialization, Grants & Schemes.',
      },
      {
        title: 'Admissions, Counselling & Cutoff Reports',
        desc: 'Sanctioned vs. admitted seat tracking, EWS & domicile breakdowns, daily intake timelines, multi-round closing rank charts, vacant-seat alerts, and Excel/PDF exports.',
      },
      {
        title: 'Affiliation, Governance & Campus Facilities',
        desc: 'College registration & affiliation approvals, inspection assignment, Hostel Management, Visiting Faculty masters, and Civil Infrastructure tracking.',
      },
      {
        title: 'HR, Employee Services, Finance & Store',
        desc: 'Employee onboarding, Career Advancement, Accounts & Vouchers, Department Procurement Requests, Store Demands, and Opening Stock entries.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Vacancy & Cutoff Intelligence',
        desc: 'Tracks open-seat vacancy thresholds (Good, Warning, Critical) and maps round-by-round closing rank shifts across quotas.',
      },
      {
        title: 'Smart Approval & Audit Controls',
        desc: 'Enforces role-scoped permissions, mandatory approval remarks, OTP verification, and complete activity audit trails.',
      },
    ],
    mobileFeatures: [
      'Student App — Attendance, timetable, exam forms, admit cards, results, and fee payment',
      'Employee & Faculty App — Location-verified attendance, approvals inbox, payslips, and lecture logs',
      'Field & Inspection — GPS-tagged campus inspection uploads and instant circular alerts',
    ],
    competitorEdge: [
      'Replaces separate admissions, affiliation, HR, store, and accounting vendors with one login',
      'Built-in JEE/DTE counselling & closing-rank heatmaps rarely found in university ERPs',
      'Role-based service tiles let admins pin only the workflows each department needs',
    ],
  },
  {
    id: 'finance',
    name: 'Budget & Finance Management Platform',
    shortName: 'Budget & Finance',
    category: 'Finance',
    tagline: 'Unified accounting, budgeting, inventory & statutory compliance for organizations of every scale',
    description:
      'Control vouchers, department payment requests, POs, stock ledgers, bank reconciliation, and statutory tax filings from one role-based finance portal.',
    link: 'https://financeproduct.tserver.co.in/',
    color: '#059669',
    colorLight: 'rgba(5, 150, 105, 0.10)',
    colorBorder: 'rgba(5, 150, 105, 0.28)',
    icon: 'pi-wallet',
    features: [
      'Maker & Checker Approval Workflows',
      'Multi-Location & Role Session Switching',
      'GSTR-1/2/3B, TDS-GST & TDS 194Q',
      'One-Click Tally & Bank Statement Import',
    ],
    stats: [
      { label: 'Core Modules', value: '8' },
      { label: 'Reports & Vouchers', value: '60+' },
      { label: 'Tax Filings', value: 'GSTR + TDS' },
    ],
    modules: [
      {
        title: 'Accounting, Masters & Office Ledgers',
        desc: 'Accounting Head, Scheme, HSN/SAC & Tour Masters, Ledger-to-Office mapping, Cost Centers, Voucher Access Rights, Print Templates, and Tally Import.',
      },
      {
        title: 'Vouchers, Payment Requests & Procurement',
        desc: 'Receipt, Payment, Contra, Journal & State Adjustment vouchers with configurable approval limits and rejection remarks, plus Department Payment Requests, Party Mapping, and Purchase Orders.',
      },
      {
        title: 'Inventory, Stock & Transfers',
        desc: 'Stock Units, Rate & Discount Masters, Sale/Purchase Vouchers, Credit/Debit Notes, Stock Journals, average-rate valuation, Physical Stock Verification & Inward/Outward Transfers.',
      },
      {
        title: 'Financial Statements, Aging & Tax Reports',
        desc: 'Day Book, Cash Bank Book, Trial Balance, P&L, Balance Sheet, Age-Wise Outstanding, Bank Reconciliation, GSTR-1/2/3B, TDS-GST, TDS 194Q, e-Invoice & e-Way Bill with PDF, Excel & CSV exports.',
      },
    ],
    aiCapabilities: [
      {
        title: 'BharatKosh Copilot & Ops Agents',
        desc: 'Suggests ledgers and accounting heads, extracts invoice data, forecasts budgets, and lets you search ledgers & schemes via Ctrl+F.',
      },
      {
        title: 'Audit Trails, Security & Cash-Flow Alerts',
        desc: 'Timestamped create, edit, approval, and deletion logs with MFA security, alongside alerts for budget overruns and unreconciled bank entries.',
      },
    ],
    mobileFeatures: [
      'Switch mapped office locations and roles (Owner, Branch Manager) on the go',
      'Approve Department Payment Requests and maker-checker vouchers from mobile',
      'Check live Cash Bank Book, Day Book & pending invoice statuses anywhere',
    ],
    competitorEdge: [
      'Combines full double-entry accounting, inventory, POs, and GST/TDS in one portal',
      'DDO payment tracking, live budget utilization & scheme-wise cost controls',
      'Custom Bank Statement Template mapping & Tally master/transaction import',
    ],
  },
  {
    id: 'hr-bridge',
    name: 'HR Bridge (HR & Payroll Management)',
    shortName: 'HR Bridge',
    category: 'HR & Payroll',
    tagline: 'Unified workforce governance, payroll & AI operations for modern enterprises',
    description:
      'Track sanctioned vs. working strength, automate monthly salary runs, and resolve employee requests from one central portal.',
    link: 'https://nhai-demo.tserver.co.in/',
    color: '#7c3aed',
    colorLight: 'rgba(124, 58, 237, 0.10)',
    colorBorder: 'rgba(124, 58, 237, 0.28)',
    icon: 'pi-users',
    features: [
      'Sanctioned vs. Working Post Analytics',
      'Month-Wise Salary & GPF/Pension Ledger',
      'RTI, Grievances, Legal & Internal Audit',
      'Built-In HR Bridge AI Chat Assistant',
    ],
    stats: [
      { label: 'Integrated Modules', value: '23' },
      { label: 'Employee Classes', value: 'All 4 Classes' },
      { label: 'AI Quick Actions', value: 'Instant' },
    ],
    modules: [
      {
        title: 'Workforce & Establishment',
        desc: 'Personal Management, Organization Management, Admin, and Utility: track sanctioned vs. working posts, Regular, Contract, Deputation, Daily-Wage, and Work-Charge rosters, relieving, and retired-staff asset returns.',
      },
      {
        title: 'Payroll, GPF & Financial Accounting',
        desc: 'PayRoll Accounting, GPF & Pension Accounts, Financial Accounting, Balance Sheet, Budget, and REFUND (MPONLINE): handle monthly salary runs, increments, time-scale promotions, travel claims, and annual ledgers.',
      },
      {
        title: 'Governance, RTI & Audit',
        desc: 'Right To Information Act, Employee Grievances, Internal Audit, Legal, Circular, and Review Meeting: manage compliance tracking, case resolution, and meeting minutes.',
      },
      {
        title: 'Operations, Assets & Projects',
        desc: 'Asset allocation, Materials Management, Estate Management, Project Monitoring (PMIS), Public Relations, and Review Meetings for day-to-day operational and inventory tracking across departments.',
      },
    ],
    aiCapabilities: [
      {
        title: 'HR Bridge AI Quick Commands',
        desc: 'Employees query Leave Balance, Salary Slip, PF/NPS Contributions, and Tax Paid directly inside the portal chat widget.',
      },
      {
        title: 'Proactive Alert Dashboard',
        desc: 'Automatically surfaces pending leave applications, training requests, travel claims, increments due, and retiring staff asset returns.',
      },
    ],
    mobileFeatures: [
      'Download monthly payslips, check leave balances, and submit travel claims on mobile',
      'Approve increments, relieving orders, and time-scale requests from anywhere',
      'Instant notifications for new circulars, review meetings, and grievance updates',
    ],
    competitorEdge: [
      'Replaces disconnected HR, finance, RTI, and estate spreadsheets with a single login',
      'Supports enterprise, government & PSU hierarchies, establishment rules, and audit trails',
      'Live month-wise expenditure visibility helps finance teams spot anomalies early',
    ],
  },
];

export const companyInfo: CompanyInfo = {
  name: 'Saral',
  tagline: 'Enterprise Software. Reimagined.',
  description:
    'We build unified, AI-ready, mobile-compatible enterprise platforms for education departments, universities, government bodies, and large organizations.',
  email: 'info@tserver.co.in',
  website: 'https://tserver.co.in',
};

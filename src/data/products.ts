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
    category: 'University',
    tagline: '52-module OIDC SSO platform for academics, counselling, affiliation & campus',
    description:
      'Unites OIDC Single Sign-On, live admission & JEE/DTE cutoff analytics, college affiliation, LMS, exams, finance, HR, procurement, and student & faculty mobile apps.',
    link: 'https://ums-app.tserver.co.in',
    color: '#d97706',
    colorLight: 'rgba(217, 119, 6, 0.10)',
    colorBorder: 'rgba(217, 119, 6, 0.28)',
    icon: 'pi-graduation-cap',
    features: [
      'OIDC Single Sign-On & Global Search',
      'Admission & Cutoff Rank Analytics',
      'College Affiliation & 52 Campus Modules',
      'Student & Faculty Mobile Apps',
    ],
    stats: [
      { label: 'Core Modules', value: '52+' },
      { label: 'Mobile Apps', value: '2 Apps' },
      { label: 'Auth', value: 'OIDC SSO' },
    ],
    modules: [
      {
        title: 'Counselling, Admissions & Cutoff Analytics',
        desc: 'Live Admission Tracker with vacancy threshold alerts, multi-round JEE/DTE rank movement charts, and 11-category heatmapped closing rank reports.',
      },
      {
        title: 'Affiliation, Governance & Compliance',
        desc: 'College registration & affiliation approvals, inspection assignment, file tracking, RTI, grievance redressal, legal cases, and service desk.',
      },
      {
        title: 'Academics, LMS, Exams & Visiting Faculty',
        desc: 'Programmes, timetables, LMS, open-book & semester exams, evaluation, thesis, convocation, hostel/mess, scholarship & DBT, and alumni.',
      },
      {
        title: 'Finance, HR, Procurement & Civil Works',
        desc: 'Budget & finance, fee collection, research grants, employee onboarding, career advancement, department procurement & store, and civil infrastructure.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Vacancy & Cutoff Intelligence',
        desc: 'Tracks open-seat vacancy thresholds in real time and maps multi-round rank shifts across All-India, EWS, and category quotas.',
      },
      {
        title: 'Smart Approval & Audit Controls',
        desc: 'Enforces multi-level role approvals with mandatory remarks, OTP verification, automatic PDF certificates, and complete audit trails.',
      },
    ],
    mobileFeatures: [
      'Student Mobile App — Attendance, timetable, exam forms, admit cards, results, fee pay & DBT tracking',
      'Employee & Faculty App — Location-verified attendance, approvals inbox, payslips & lecture logs',
      'Site inspection with GPS & photo capture plus instant circulars & grievance tracking',
    ],
    competitorEdge: [
      'True OIDC Single Sign-On across University, Student, Affiliated College & Finance portals',
      'Built-in Counselling & Cutoff Rank Analytics — rare in legacy university ERPs',
      'Customizable service tiles with global command search across 52 integrated modules',
    ],
  },
  {
    id: 'finance',
    name: 'Budget & Finance Management Platform',
    shortName: 'Budget & Finance',
    category: 'Finance',
    tagline: 'Unified budgeting, accounting, AI Copilot, tax (GSTR/TDS) & inventory',
    description:
      'Brings accounting, live budget utilization, department payment requests, PO & inventory vouchers, bank reconciliation, Tally import, and AI financial intelligence into one platform.',
    link: 'https://financeproduct.tserver.co.in/',
    color: '#059669',
    colorLight: 'rgba(5, 150, 105, 0.10)',
    colorBorder: 'rgba(5, 150, 105, 0.28)',
    icon: 'pi-wallet',
    features: [
      '9-Tab Financial Intelligence Dashboards',
      'BharatKosh AI Copilot & Ops Agents',
      'GSTR-1/2/3B, TDS-GST & TDS 194Q',
      'Tally Import & Bank Reconciliation',
    ],
    stats: [
      { label: 'Dashboard Tabs', value: '9 Views' },
      { label: 'Tax Filings', value: 'GSTR + TDS' },
      { label: 'Migration', value: 'Tally Import' },
    ],
    modules: [
      {
        title: 'Accounting Process & Vouchers',
        desc: 'Accounting Head, Scheme & HSN/SAC masters, Cost Center & Ledger-to-Office mapping, plus Receipt, Payment, Contra, Journal & State Adjustment vouchers.',
      },
      {
        title: 'Department Payment, PO & Inventory',
        desc: 'End-to-end Department Payment & Invoice Requests with DDO status tracking, Purchase Orders & GRN receiving, Stock Journals, and Physical Stock Verification.',
      },
      {
        title: 'Financial Statements & Tax Reports',
        desc: 'Day Book, Cash Bank Book, Trial Balance, P&L, Balance Sheet, Age-Wise Outstanding, plus GSTR-1, GSTR-2, GSTR-3B, TDS-GST, and TDS 194Q compliance.',
      },
      {
        title: 'Bank Reconciliation & Tally Import',
        desc: 'Custom Bank Statement Template mapping & import for automated reconciliation, alongside one-click Tally Import, Audit Logs, and Deleted Voucher tracking.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Built-in AI Copilot & Ops Agents',
        desc: 'Interactive AI Copilot for instant financial insights, paired with AI Ops Agents that automate routine reconciliation and operational checks.',
      },
      {
        title: 'Cash-Flow Forecasting & Budget Alerts',
        desc: '7-day & 30-day cash position projections, scheme utilization tracking, and automatic alerts when regional offices exceed sanctioned budgets.',
      },
    ],
    mobileFeatures: [
      'Review and approve Department Payment Requests & maker-checker batches on mobile',
      'Live Cash Position, DDO Payment Status & Budget Utilization across offices on any screen',
      'Role-scoped access with Login History, Audit Logs & instant compliance alerts',
    ],
    competitorEdge: [
      '9-tab Financial Intelligence Dashboards covering Budget, Treasury, Procurement, Schemes & Compliance',
      'Built-in Tally Import & Bank Statement Template Mapping — zero manual re-entry',
      'Complete Indian statutory coverage (GSTR-1/2/3B, TDS 194Q, HSN/SAC, DDO Treasury tracking)',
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
        desc: 'Personal Management, Organization Management, Admin & Utility — sanctioned vs. working posts, Regular/Contract/Deputation/Daily-Wage/Work-Charge rosters, relieving, and retired-staff asset returns.',
      },
      {
        title: 'Payroll, GPF & Financial Accounting',
        desc: 'PayRoll Accounting, GPF & Pension Accounts, Financial Accounting, Balance Sheet, Budget & REFUND (MPONLINE) — monthly salary runs, increments, time-scale promotions, travel claims, and annual ledgers.',
      },
      {
        title: 'Governance, RTI & Audit',
        desc: 'Right To Information Act, Employee Grievances, Internal Audit, Legal, Circular & Review Meeting — structured compliance tracking, case resolution, and executive meeting minutes.',
      },
      {
        title: 'Estate, Construction & PMIS',
        desc: 'Estate Management, Construction Projects, Architecture, Materials Management, Public Relation, PMIS & EM Review Meeting — infrastructure, inventory, and project monitoring.',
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
  name: 'CoreSuite',
  tagline: 'Enterprise Software. Reimagined.',
  description:
    'We build unified, AI-ready, mobile-compatible enterprise platforms for education departments, universities, government bodies, and large organizations.',
  email: 'info@tserver.co.in',
  website: 'https://tserver.co.in',
};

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
    tagline: '52-module OIDC SSO platform for academics, counselling, affiliation & campus',
    description:
      'Unites OIDC Single Sign-On, live admission & JEE/DTE cutoff analytics, college affiliation, LMS, exams, finance, HR, procurement, and student & faculty mobile apps.',
    link: 'https://ums-app.tserver.co.in',
    color: '#d97706',
    colorLight: 'rgba(217, 119, 6, 0.10)',
    colorBorder: 'rgba(217, 119, 6, 0.28)',
    icon: 'pi-graduation-cap',
    status: 'Live Demo',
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
    status: 'Live Demo',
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
    tagline: '23-module PSU & enterprise HR, Payroll, GPF/Pension & HR Bridge AI',
    description:
      'Manages sanctioned vs working posts, payroll accounting, GPF & pension, increments, RTI, grievances, estate & internal audit — powered by HR Bridge AI.',
    link: 'https://nhai-demo.tserver.co.in/',
    color: '#7c3aed',
    colorLight: 'rgba(124, 58, 237, 0.10)',
    colorBorder: 'rgba(124, 58, 237, 0.28)',
    icon: 'pi-users',
    status: 'Live Demo',
    features: [
      'HR Bridge AI Conversational Assistant',
      'Sanctioned Posts, Payroll & GPF/Pension',
      'Increments, Time Scale & Asset Returns',
      'RTI, Grievances, Audit & Estate Suite',
    ],
    stats: [
      { label: 'Core Modules', value: '23+' },
      { label: 'AI Assistant', value: 'HR Bridge AI' },
      { label: 'Governance', value: 'PSU Ready' },
    ],
    modules: [
      {
        title: 'Personnel & Sanctioned Post Tracking',
        desc: 'Tracks sanctioned vs working vs vacant posts, employee type & class breakdowns, upcoming retirements, relieving, and asset return queues.',
      },
      {
        title: 'Payroll Accounting, GPF & Pension',
        desc: 'Month-wise salary expenditure analytics, increments & time-scale approvals, travel claims, GPF & pension accounts, and balance sheets.',
      },
      {
        title: 'PSU Governance, RTI & Grievances',
        desc: 'Dedicated modules for Right to Information (RTI), employee grievances, internal audit, legal cases, circulars, and review meetings.',
      },
      {
        title: 'Estate, Materials & Project Admin',
        desc: 'Integrated Estate Management, Construction Projects, PMIS, Materials Management, and Budget tracking across regional offices.',
      },
    ],
    aiCapabilities: [
      {
        title: 'HR Bridge AI Assistant',
        desc: 'Built-in conversational AI widget inside the portal to query HR & payroll status, pending approvals, and quick commands in seconds.',
      },
      {
        title: 'Actionable HR Alert Queues',
        desc: 'Surfaces pending leave, training, travel claims, increments, time-scale promotions, and retired-staff asset returns automatically.',
      },
    ],
    mobileFeatures: [
      'Mobile-responsive employee self-service for payslips, leave & travel claims',
      'Quick manager approvals for increments, relieving & HR queues on any device',
      'Real-time notifications for circulars, review meetings & pending actions',
    ],
    competitorEdge: [
      '23 integrated modules covering HR, Payroll, GPF/Pension, RTI, Audit & Estate in one portal',
      'Tracks Regular, Contract, Deputation, Daily Wage & Work-Charge staff hierarchies natively',
      'Includes built-in HR Bridge AI assistant and live month-wise salary expenditure charts',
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

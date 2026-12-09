import { useTranslation } from 'react-i18next';
import type { CompanyInfo, Product } from '../types/product';

export const products: Product[] = [
  {
    id: 'school-erp',
    name: 'School Education Management System',
    shortName: 'School Management System',
    category: 'Education',
    tagline: 'A single digital platform connecting students, teachers, schools, and administrative officers.',
    description:
      'Automates daily school processes to cut manual paperwork, improve speed and accuracy, and enable real-time monitoring and data-driven decisions.',
    link: '#',
    color: '#5b5ef4',
    colorLight: 'rgba(91, 94, 244, 0.12)',
    colorBorder: 'rgba(91, 94, 244, 0.28)',
    icon: 'pi-building-columns',
    features: [
      'School Setup, Infrastructure & E-Payments',
      'E-Service Book, ACR (Appraisal) & Payroll',
      'Student Admissions, Textbooks & Online TC',
      'Online & Offline E-Attendance Apps',
    ],
    stats: [
      { label: 'School Management', value: '98+ Modules' },
      { label: 'Admin Levels', value: 'Multi-Tier' },
      { label: 'Workflows', value: 'Paperless' },
    ],
    modules: [
      {
        title: 'Core System & Role-Based Access',
        desc: '**CMS Website:** Portal for official content, transparent communication, and stakeholder information. **User Management:** Secure login and Role-Based Access Control (RBAC) across state, district, block, and school levels. **Master Module:** Centralized location, office, and HR master data for system-wide standardization. **Circulars & Orders:** Digital management and distribution of official circulars, notifications, and orders. **User Manual Management:** Step-by-step guidance for all portal modules at every administrative level.',
      },
      {
        title: 'School & Infrastructure',
        desc: '**School Registration & Setup:** Registration, verification, office and institute setup, OIS panel configuration, school mapping, merger, separation, and closure. **Infrastructure, Hostel & Transport:** Campus facilities, hostel and mess operations, transport, and school security management. **Classroom & Special Schools:** Teacher and classroom allocation, special school workflows, and alumni management. **Procurement & E-Payments:** End-to-end procurement tracking and one-click direct e-payment disbursements. **DSC Management:** Digital Signature Certificate (DSC) setup for verified official approvals.',
      },
      {
        title: 'Employee, E-Attendance & Service Book',
        desc: '**Staff Onboarding & Appointments:** Employee registration, verification, ID cards, new teacher and compassionate appointments, probation, and transfers. **E-Attendance & Leave:** Online and offline E-Attendance tracking alongside leave management and grievance redressal. **E-Service Book & Appraisals:** Digital service records, Annual Confidential Reports (ACR), Annual Property Returns (APR), gradation, and training & awards. **Promotions, Payroll & Exit:** Automated payroll, medical bill reimbursement, promotions, higher designation counselling, and retirement & separation. **Guest, Vocational & Outsourced Staff:** Dedicated tracking for guest teachers, vocational trainers, residential school staff, and outsourced projects.',
      },
      {
        title: 'Student, Schemes & Examination Hub',
        desc: '**Admissions, Records & Promotion:** Centralized student records from admission to exit, auto-generated ID cards, automated class promotions, and Online Transfer Certificates (TC). **Academics & Attendance:** Syllabus, academic calendar, CCLE activity planning, real-time student attendance tracking, and career guidance. **Child Tracking & Welfare Schemes:** Out-of-school child tracking, student welfare schemes with analytics, and textbook challan, stock & distribution. **Examinations & Results:** Class 9 & 11 exam workflows with OTP locking, admit cards, marksheets, and re-totalling. **Hostel & Parent Connect:** Hostel allocation and mess operations alongside real-time parent-school communication and progress visibility.',
      },
    ],
    aiCapabilities: [
      {
        title: 'Face Recognition & GPS Attendance',
        desc: 'Hamare Shikshak, VTP Manpower, and Outsource Manpower apps verify teacher, vocational trainer, and outsourced staff attendance online or offline using face recognition, GPS location, and daily photo proof.',
      },
      {
        title: 'OTP-Locked Exams & Digital Approvals',
        desc: 'Secures Class 9 & 11 exam data with OTP locking and multi-level marks checks, plus automated merit lists for recruitment and online medical bill approvals.',
      },
    ],
    mobileFeatures: [
      'E-Attendance: Online & offline face recognition + GPS attendance, leave, grievances & school asset reports',
      'VTP Manpower App: Geo-tagged duty attendance, trainee verification & daily photo work logs',
      'Outsource Manpower App: GPS + photo attendance, school/block staff mapping, salary & leave tracking',
    ],
    competitorEdge: [
      'Digital & Paperless School Administration',
      'Centralized School & Student Data',
      'Stronger Stakeholder Coordination',
      'Simpler, Faster Administrative Processes',
    ],
  },
  {
    id: 'iums',
    name: 'Integrated University Management System (IUMS)',
    shortName: 'University Management',
    category: 'Education',
    tagline: 'Complete digital system for university admissions, college affiliation, academics, exams, and campus management.',
    description:
      'Automates seat counselling, cutoff tracking, affiliation inspections, and secure campus approvals with smooth access for students and faculty on any device.',
    link: 'https://ums-app.tserver.co.in',
    color: '#d97706',
    colorLight: 'rgba(217, 119, 6, 0.10)',
    colorBorder: 'rgba(217, 119, 6, 0.28)',
    icon: 'pi-graduation-cap',
    features: [
      'Single Sign-On Login & Global Search',
      'Customizable Service Tiles (Academics, HR, Finance, Store, Campus)',
      'University, College & Role Access',
      'Mobile-Compatible Student & Faculty Portals',
    ],
    stats: [
      { label: 'University Campus', value: '52+ Modules' },
      { label: 'Compatibility', value: 'Mobile-Ready' },
      { label: 'Access', value: 'Single Sign-On' },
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
        desc: 'Enforces role-based approvals, mandatory remarks, OTP verification, and complete activity audit trails.',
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
    name: 'Budget & Finance Management System',
    shortName: 'Budget & Finance',
    category: 'Finance',
    tagline: 'Complete accounting, budgeting, inventory, and tax compliance with real-time reporting for organizations of every size.',
    description:
      'Manage vouchers, department payments, purchase orders, stock ledgers, bank reconciliation, and GST/TDS filings from one secure portal.',
    link: 'https://financeproduct.tserver.co.in/',
    color: '#059669',
    colorLight: 'rgba(5, 150, 105, 0.10)',
    colorBorder: 'rgba(5, 150, 105, 0.28)',
    icon: 'pi-wallet',
    features: [
      'Maker & Checker Approval Workflows',
      'Office & Role-Based Login',
      'GST, TDS & Tax Return Reports',
      'One-Click Tally & Bank Statement Import',
    ],
    stats: [
      { label: 'Accounting & Tax', value: '64+ Modules' },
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
        title: 'Financial Statements, Outstanding Dues & Tax Reports',
        desc: 'Day Book, Cash Bank Book, Trial Balance, Profit & Loss, Balance Sheet, Outstanding Dues, Bank Reconciliation, GSTR-1/2/3B, TDS-GST, TDS 194Q, e-Invoice & e-Way Bill with PDF, Excel & CSV exports.',
      },
    ],
    aiCapabilities: [
      {
        title: 'BharatKosh Copilot & Ops Agents',
        desc: 'Suggests ledgers and accounting heads, extracts invoice data, forecasts budgets, and lets you search ledgers & schemes in seconds via Ctrl+F.',
      },
      {
        title: 'Audit Trails, Security & Cash-Flow Alerts',
        desc: 'Timestamped create, edit, approval, and deletion logs with Multi-Factor Authentication, alongside alerts for budget overruns and unreconciled bank entries.',
      },
    ],
    mobileFeatures: [
      'Switch mapped office locations and roles (Owner, Branch Manager) on the go',
      'Approve Department Payment Requests and maker-checker vouchers from mobile',
      'Check live Cash Bank Book, Day Book & pending invoice statuses anywhere',
    ],
    competitorEdge: [
      'Combines full double-entry accounting, inventory, POs, and GST/TDS in one portal',
      'Department & DDO payment tracking, live budget utilization & scheme-wise cost controls',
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
      { label: 'HR & Payroll', value: '23+ Modules' },
      { label: 'Payroll & GPF', value: 'Automated' },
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

export function useLocalizedProducts(): Product[] {
  const { t } = useTranslation('products');

  return products.map((base) => {
    const localized = t(`items.${base.id}`, { returnObjects: true }) as Partial<Product> | string;
    if (!localized || typeof localized === 'string') return base;
    return {
      ...base,
      ...localized,
    };
  });
}

export function useLocalizedCompanyInfo(): CompanyInfo {
  const { t } = useTranslation('products');
  const localized = t('company', { returnObjects: true }) as Partial<CompanyInfo> | string;
  if (!localized || typeof localized === 'string') return companyInfo;
  return {
    ...companyInfo,
    ...localized,
  };
}

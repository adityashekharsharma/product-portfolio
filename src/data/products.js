export const products = [
  {
    id: 'finance',
    name: 'FinancePro',
    shortName: 'Finance',
    category: 'Finance',
    tagline: 'Real-time budgeting, ledgers & statutory compliance',
    description:
      'Streamline multi-ledger accounting, automated GST/TDS filings, and real-time cash flow visibility across departments.',
    link: 'https://financeproduct.tserver.co.in/',
    color: '#5b5ef4',
    colorLight: 'rgba(91, 94, 244, 0.12)',
    colorBorder: 'rgba(91, 94, 244, 0.28)',
    icon: 'pi-wallet',
    status: 'Live Demo',
    features: [
      'Real-time Budget Tracking',
      'Multi-ledger Accounting',
      'Automated GST & TDS',
      'Audit-ready Compliance',
    ],
    stats: [
      { label: 'Txns / Day', value: '50K+' },
      { label: 'Report Types', value: '120+' },
      { label: 'Accuracy', value: '99.9%' },
    ],
    modules: [
      { title: 'General Ledger & Chart of Accounts', desc: 'Multi-department fund accounting with real-time trial balance and automated voucher posting.' },
      { title: 'Budgeting & Fund Allocation', desc: 'Track sanctioned vs utilized budgets across regional offices with instant threshold alerts.' },
      { title: 'GST, TDS & Statutory Compliance', desc: 'Auto-calculated tax deductions, e-invoicing readiness, and one-click GSTR/TDS return exports.' },
      { title: 'Vendor & Bill Settlement', desc: 'Three-way invoice matching, approval workflows, and bank payment batch generation.' },
    ],
    aiCapabilities: [
      { title: 'AI Anomaly & Duplicate Detection', desc: 'Flags duplicate vendor bills, unusual ledger spikes, and mismatched GSTIN entries before payout.' },
      { title: 'Predictive Cash-Flow Forecasting', desc: 'Projects quarterly fund utilization and upcoming statutory liabilities from historical spending.' },
    ],
    mobileFeatures: [
      'Approve pending vouchers & payment batches directly from mobile',
      'Real-time budget utilization & treasury snapshot on any screen',
      'Instant push alerts for high-value transactions & compliance deadlines',
    ],
    competitorEdge: [
      'Built natively for Indian government & PSU accounting norms (GFR, GST, TDS)',
      'Direct sync with HRMSuite payroll — zero manual journal entries',
      '10x faster deployment than legacy ERPs with zero per-module hidden fees',
    ],
  },
  {
    id: 'hrms',
    name: 'HRMSuite',
    shortName: 'HRMS',
    category: 'HRMS',
    tagline: 'Hire-to-retire workforce & payroll automation',
    description:
      'Purpose-built for government bodies and large enterprises to manage payroll, service books, attendance, and appraisals.',
    link: 'https://nhai-demo.tserver.co.in/User/AdminDashBoardpages.aspx',
    color: '#059669',
    colorLight: 'rgba(5, 150, 105, 0.10)',
    colorBorder: 'rgba(5, 150, 105, 0.28)',
    icon: 'pi-users',
    status: 'Live Demo',
    features: [
      'Payroll & Salary Engine',
      'Attendance & Leave Sync',
      'Digital Service Books',
      'Performance Appraisals',
    ],
    stats: [
      { label: 'Employees', value: '10K+' },
      { label: 'HR Modules', value: '30+' },
      { label: 'Orgs Served', value: '50+' },
    ],
    modules: [
      { title: 'Automated Payroll & Arrears', desc: 'Handles pay commissions, DA/HRA slabs, PF/NPS deductions, and bulk salary disbursement.' },
      { title: 'Digital Service Book & Transfers', desc: 'Complete tamper-evident employee history from joining, promotions, and postings to retirement.' },
      { title: 'Biometric Attendance & Leave', desc: 'Real-time shift, tour, and leave balance tracking synced with regional biometric devices.' },
      { title: 'APAR & Performance Appraisals', desc: 'Configurable multi-tier appraisal workflows, goal tracking, and increment eligibility.' },
    ],
    aiCapabilities: [
      { title: 'AI Payroll Variance Check', desc: 'Automatically catches salary anomalies, missing attendance punches, and tax slab errors before payroll lock.' },
      { title: 'Smart Workforce & Attrition Insights', desc: 'Highlights department-level leave bottlenecks, upcoming retirements, and staffing gaps.' },
    ],
    mobileFeatures: [
      'Employee self-service for payslips, Form-16, and leave applications on mobile',
      'One-tap leave & tour approvals for department heads on the go',
      'Mobile-friendly attendance logs and shift notifications',
    ],
    competitorEdge: [
      'Designed for 10,000+ staff hierarchies with multi-level government approval chains',
      'Includes Digital Service Books & Pay Commission rules out-of-the-box',
      'Seamless payroll ledger sync straight into FinancePro',
    ],
  },
  {
    id: 'iums',
    name: 'IUMSystem',
    shortName: 'IUMS',
    category: 'IUMS',
    tagline: 'Unified identity, SSO & role-based access control',
    description:
      'One central command center for user provisioning, multi-factor security, and single sign-on across every enterprise app.',
    link: 'https://ums-app.tserver.co.in',
    color: '#d97706',
    colorLight: 'rgba(217, 119, 6, 0.10)',
    colorBorder: 'rgba(217, 119, 6, 0.28)',
    icon: 'pi-shield',
    status: 'Live Demo',
    features: [
      'Single Sign-On (SSO)',
      'Granular Role Control',
      'Multi-Factor Auth',
      'Full Session Audit Logs',
    ],
    stats: [
      { label: 'Active Users', value: '25K+' },
      { label: 'Uptime SLA', value: '99.9%' },
      { label: 'Integrations', value: '40+' },
    ],
    modules: [
      { title: 'Single Sign-On (OAuth2 / SAML)', desc: 'One verified login grants seamless access across FinancePro, HRMSuite, and internal portals.' },
      { title: 'Granular Role & Permission Matrix', desc: 'Control page, action, and department-level access down to individual buttons and reports.' },
      { title: 'Automated User Provisioning', desc: 'Instant onboarding & offboarding synced with HR transfers, role changes, and retirements.' },
      { title: 'Immutable Security Audit Logs', desc: 'Complete forensic trail of logins, IP addresses, permission edits, and active sessions.' },
    ],
    aiCapabilities: [
      { title: 'AI Threat & Anomaly Detection', desc: 'Detects suspicious off-hour logins, impossible travel, and unusual privilege escalations in real time.' },
      { title: 'Smart Access Hygiene Alerts', desc: 'Identifies dormant accounts, over-privileged roles, and recommends least-privilege cleanup.' },
    ],
    mobileFeatures: [
      'Responsive MFA & OTP verification flow optimized for mobile browsers',
      'Instant security alerts & remote session revocation from phone',
      'Mobile-ready admin console to approve urgent access requests',
    ],
    competitorEdge: [
      'Eliminates password fatigue across all internal & third-party apps',
      'Zero per-app integration complexity — connects in days, not months',
      'Built for strict government & PSU compliance and audit standards',
    ],
  },
];

export const companyInfo = {
  name: 'CoreSuite',
  tagline: 'Enterprise Software. Reimagined.',
  description:
    'We build unified, AI-ready, mobile-compatible enterprise software for government bodies, PSUs, and large organizations — turning fragmented operations into one connected system.',
  email: 'hello@coresuite.in',
  website: 'https://tserver.co.in',
};

import { 
  Building2,
  ReceiptText,
  BadgePercent,
  FileX,
  Stamp,
  Fingerprint
} from 'lucide-react';

export const servicesData = [
  {
    id: 'company-registration',
    title: 'Company/LLP Registration & Compliances',
    description: 'End-to-end assistance for company and LLP incorporation, ROC filings, annual compliances, and regulatory documentation.',
    icon: Building2,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    detailedDescription: 'We provide comprehensive support for entrepreneurs and businesses looking to establish their presence in India. From selecting the right entity structure to navigating the complexities of the Ministry of Corporate Affairs (MCA), our team ensures a seamless incorporation process. Beyond registration, we act as your compliance partners, managing annual returns, board meeting documentations, and statutory registers so you can focus on growth.',
    features: ['Entity Structure Advisory', 'Name Reservation & Incorporation', 'Director Identification Number (DIN) & DSC', 'Drafting MOA & AOA', 'Annual ROC Filings', 'Event-Based Compliances']
  },
  {
    id: 'itr-tds',
    title: 'Assistance in ITR Filing & TDS Compliances',
    description: 'Professional support for income tax return filing, TDS calculation, return submission, and compliance management.',
    icon: ReceiptText,
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=1200',
    detailedDescription: 'Tax compliance is a critical aspect of any business. Our expert chartered accountants provide meticulous assistance in accurately calculating tax liabilities, claiming eligible deductions, and filing Income Tax Returns (ITR) on time. Additionally, we handle all aspects of Tax Deducted at Source (TDS), ensuring precise calculation, timely payment, and error-free quarterly return filings to avoid penalties.',
    features: ['Corporate & Individual ITR Filing', 'Tax Planning & Advisory', 'TDS/TCS Calculation & Payment', 'Quarterly TDS Return Filing', 'Form 16/16A Issuance', 'Responding to Tax Notices']
  },
  {
    id: 'gst',
    title: 'GST Registration & Compliances',
    description: 'Complete GST registration, return filing, reconciliation, advisory, and ongoing compliance services for businesses.',
    icon: BadgePercent,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200',
    detailedDescription: 'The Goods and Services Tax (GST) landscape can be highly intricate. We simplify this for your business by managing the entire lifecycle of GST compliance. Whether you need a new registration, regular monthly/quarterly return filings (GSTR-1, GSTR-3B), or complex annual reconciliations (GSTR-9/9C), our team ensures 100% compliance. We also provide strategic advisory on GST implications for various transactions.',
    features: ['New GST Registration & Amendments', 'Monthly/Quarterly Return Filing', 'ITC Reconciliation (GSTR-2A/2B)', 'GST Annual Returns & Audit', 'E-Way Bill Generation Support', 'GST Refund Claims']
  },
  {
    id: 'closure',
    title: 'Closure of the Company / LLP',
    description: 'Smooth and legally compliant closure services including strike-off, winding-up procedures, and final ROC filings.',
    icon: FileX,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200',
    detailedDescription: 'Closing down a business involves significant legal and regulatory procedures. We assist companies and LLPs in navigating the winding-up process smoothly. Whether it is a voluntary strike-off under Fast Track Exit (FTE) or a formal winding up, our experts handle the preparation of necessary affidavits, indemnity bonds, financial statements, and final ROC filings, ensuring a clean and compliant closure without future liabilities.',
    features: ['Fast Track Exit (Strike-Off) Assistance', 'Preparation of Closure Documents', 'NOC from Tax Departments', 'Bank Account Closure Advisory', 'Final ROC Filings', 'Liquidation Support']
  },
  {
    id: 'certifications',
    title: 'SHOP ACT, RERA, MSME, UDYAM, TRADEMARK',
    description: 'Registration and certification services for Shop Act, RERA, MSME/Udyam, and trademark application support.',
    icon: Stamp,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1200',
    detailedDescription: 'Every business requires certain essential registrations to operate legally and claim government benefits. We provide end-to-end support for obtaining the Shop & Establishment Act license, MSME (Udyam) registration for priority sector benefits, and RERA registration for real estate projects. Furthermore, we help protect your brand identity through comprehensive Trademark registration and tracking services.',
    features: ['Shop Act License (New & Renewal)', 'MSME / Udyam Registration', 'RERA Registration & Compliance', 'Trademark Search & Application', 'Objection Handling for Trademarks', 'Startup India Registration']
  },
  {
    id: 'dsc',
    title: 'Digital Signature Certificates (DSC)',
    description: 'Quick issuance and renewal of Digital Signature Certificates for secure online filing and authentication.',
    icon: Fingerprint,
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1200',
    detailedDescription: 'In today\'s digital era, a Digital Signature Certificate (DSC) is mandatory for almost all statutory filings, including MCA, Income Tax, GST, and e-Tenders. We facilitate fast and secure issuance of Class 3 Digital Signatures with e-tokens. Our service includes document verification, video KYC assistance, and timely renewal reminders, ensuring your compliance processes are never delayed.',
    features: ['Class 3 DSC Issuance', 'Renewal of Expired DSCs', 'USB Token Provision', 'Video KYC Assistance', 'DGFT Digital Signatures', 'Organization & Individual DSCs']
  },
];

import { NavigationLink, COMPONENT, SERVICES_LINKS } from '@/types';

// Then update the footerServicesLinks array
export const footerServicesLinks: NavigationLink[] = [
  {
    id: 1,
    href: SERVICES_LINKS.ACCOUNTING_AND_BOOKKEEPING,
    for: COMPONENT.FOOTER,
    key: 'accountingAndBookKeepingHeading',
    active: true,
    priority: 1,
  },
  {
    id: 2,
    href: SERVICES_LINKS.AUDIT_AND_ASSURANCE,
    for: COMPONENT.FOOTER,
    key: 'auditAndAssuranceHeading',
    active: true,
    priority: 2,
  },
  {
    id: 3,
    href: SERVICES_LINKS.VAT_REGISTRATION,
    for: COMPONENT.FOOTER,
    key: 'vatRegistrationHeading',
    active: true,
    priority: 3,
  },
  {
    id: 4,
    href: SERVICES_LINKS.VAT_REPORTING,
    for: COMPONENT.FOOTER,
    key: 'vatReportingHeading',
    active: true,
    priority: 4,
  },
  {
    id: 5,
    href: SERVICES_LINKS.CORPORATE_TAX_REGISTRATION,
    for: COMPONENT.FOOTER,
    key: 'corporateTaxRegistrationHeading',
    active: true,
    priority: 5,
  },
  {
    id: 6,
    href: SERVICES_LINKS.CORPORATE_TAX_FILING,
    for: COMPONENT.FOOTER,
    key: 'corporateTaxFilingHeading',
    active: true,
    priority: 6,
  },
  {
    id: 7,
    href: SERVICES_LINKS.PAYROLL_SERVICES,
    for: COMPONENT.FOOTER,
    key: 'payrollServicesHeading',
    active: true,
    priority: 7,
  },
  {
    id: 8,
    href: SERVICES_LINKS.MIS_REPORTING_AND_COMPLIANCE_REVIEW,
    for: COMPONENT.FOOTER,
    key: 'misReportingAndComplianceReviewHeading',
    active: true,
    priority: 8,
  },
];

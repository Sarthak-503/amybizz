import { i18localeValues } from '@/services/locales';
import { ReactNode } from 'react';

// app/[locale]/products/[id]/layout.ts
export async function generateStaticParams() {
  const services = [
    { id: 'accounting-and-bookkeeping' },
    { id: 'audit-and-assurance' },
    { id: 'vat-registration' },
    { id: 'vat-reporting' },
    { id: 'corporate-tax-registration' },
    { id: 'corporate-tax-filing' },
    { id: 'payroll-services' },
    { id: 'mis-reporting-and-compliance-review' },
  ];

  return i18localeValues.flatMap((locale) =>
    services.map((service) => ({ locale, id: service.id }))
  );
}

export default async function Layout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}

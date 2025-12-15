'use client';

import NavbarFooterWrapper from '@/components/wrapper/NavbarFooterWrapper';
import { GOOGLE_ANALYTICS_ID } from '@/constants';
import ThemeRegister from '@/theme/theme-register';
import { NextIntlClientProvider } from 'next-intl';
import { getLangDir } from 'rtl-detect';
import { GoogleAnalytics } from '@next/third-parties/google';

const timeZoneMapping: Record<string, string> = {
  en: 'America/New_York',
  fr: 'Europe/Paris',
  ar: 'Asia/Dubai',
  ru: 'Europe/Moscow',
  ja: 'Asia/Tokyo',
  hi: 'Asia/Kolkata',
  de: 'Europe/Berlin',
};

const Providers = ({
  children,
  locale,
  messages,
}: {
  children: React.ReactNode;
  locale: string;
  messages: Record<string, string>;
}) => {
  const timeZone = timeZoneMapping[locale] || 'UTC';
  const direction = getLangDir(locale);
  return (
    <html
      lang={locale}
      dir={direction}
    >
      <ThemeRegister>
        {GOOGLE_ANALYTICS_ID && <GoogleAnalytics gaId={GOOGLE_ANALYTICS_ID!} />}
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
          timeZone={timeZone}
        >
          <body>
            <NavbarFooterWrapper>{children}</NavbarFooterWrapper>
          </body>
        </NextIntlClientProvider>
      </ThemeRegister>
    </html>
  );
};

export default Providers;

import { i18locales } from '@/services/locales';
import Provider from './provider';
import { Metadata } from 'next';
import { DEFAULT_LOCALE } from '@/constants';

type Params = {
  locale: string;
};

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { locale } = await params;

  const messages = (await import(`@/i18n/messages/${locale}.json`)).default;
  return {
    title: messages.HOME_PAGE.META_DATA.TITLE,
    description: messages.HOME_PAGE.META_DATA.DESCRIPTION,
    keywords: messages.HOME_PAGE.META_DATA.KEY_WORDS,
    openGraph: {
      url: messages.HOME_PAGE.META_DATA.URL,
      title: messages.HOME_PAGE.META_DATA.TITLE,
      description: messages.HOME_PAGE.META_DATA.DESCRIPTION,
    },
    icons: {
      icon: ['/favicon.ico?v=4'],
    },
    robots: {
      index: true,
      googleBot: {
        index: true,
      },
    },
  };
}

const LOCALES = i18locales.map((locale) => locale.values);

export async function generateStaticParams() {
  return LOCALES.map((locale) => ({
    locale,
  }));
}
async function getMessages(locale: string) {
  try {
    const messageModule = await import(`@/i18n/messages/${locale}.json`);
    return messageModule.default;
  } catch (error) {
    console.error(
      `Failed to load messages for locale: ${locale}. Falling back to default.`,
      error
    );
    try {
      const fallbackMessageModule = await import(
        `@/i18n/messages/${DEFAULT_LOCALE}.json`
      );
      return fallbackMessageModule.default;
    } catch (fallbackError) {
      console.error(
        `CRITICAL: Fallback locale file for "${DEFAULT_LOCALE}" could not be loaded.`,
        fallbackError
      );
      return {}; // Return empty messages to prevent a server crash
    }
  }
}
interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default async function RootLayout({
  children,
  params,
}: RootLayoutProps) {
  const { locale } = await params;
  const locales = LOCALES.includes(locale) ? locale : DEFAULT_LOCALE;
  const messages = await getMessages(locales);

  return (
    <Provider
      messages={messages}
      locale={locale}
    >
      {children}
    </Provider>
  );
}

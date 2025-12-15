// AboutUs.tsx
import { Metadata } from 'next';
import AboutUsPage from './AboutUs';
type Params = {
  locale: string;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/i18n/messages/${locale}.json`)).default;

  return {
    title: messages.ABOUT_US.META_DATA.TITLE,
    description: messages.ABOUT_US.META_DATA.DESCRIPTION,
    keywords: messages.ABOUT_US.META_DATA.KEY_WORDS,
    openGraph: {
      url: messages.ABOUT_US.META_DATA.URL,
      title: messages.ABOUT_US.META_DATA.TITLE,
      description: messages.ABOUT_US.META_DATA.DESCRIPTION,
    },
  };
}

const AboutUs = () => {
  // Your AboutUs page content implementation
  return (
    <>
      <AboutUsPage />
    </>
  );
};

export default AboutUs;

// ContactUs.tsx
import { Metadata } from 'next';
import ContactUsPage from './ContactUsPage';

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
    title: messages.CONTACT_US.META_DATA.TITLE,
    description: messages.CONTACT_US.META_DATA.DESCRIPTION,
    keywords: messages.CONTACT_US.META_DATA.KEY_WORDS,
    openGraph: {
      url: messages.CONTACT_US.META_DATA.URL,
      title: messages.CONTACT_US.META_DATA.TITLE,
      description: messages.CONTACT_US.META_DATA.DESCRIPTION,
    },
  };
}

const ContactUs = () => {
  return (
    <>
      <ContactUsPage />
    </>
  );
};

export default ContactUs;

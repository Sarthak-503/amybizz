// ProductCategory.tsx
import { Metadata } from 'next';
import ProductCategoryPage from './ServicesPage';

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
    title: messages.SERVICES.META_DATA.TITLE,
    description: messages.SERVICES.META_DATA.DESCRIPTION,
    keywords: messages.SERVICES.META_DATA.KEY_WORDS,
    openGraph: {
      url: messages.SERVICES.META_DATA.URL,
      title: messages.SERVICES.META_DATA.TITLE,
      description: messages.SERVICES.META_DATA.DESCRIPTION,
    },
  };
}

const ProductCategory = () => {
  return (
    <>
      <ProductCategoryPage />
    </>
  );
};

export default ProductCategory;

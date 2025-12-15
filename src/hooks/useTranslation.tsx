import { useTranslations } from 'next-intl';
import { TranslationsProps } from '@/types';

const useTranslation = ({
  keys,
  module,
  payload,
}: TranslationsProps): Record<string, string> => {
  const t = useTranslations(module);

  const translations: Record<string, string> = {};

  // Early return if no keys are provided
  if (!keys?.length) {
    return translations;
  }

  // Process each key to get translations
  keys.forEach((key) => {
    try {
      // Get the translation
      let message = module ? t(`${key}`) : t(key);

      // Fallback to key if translation is missing or same as key
      if (!message || message === key) {
        message = key;
      }

      // Replace placeholders if payload exists
      if (payload && typeof payload === 'object') {
        message = message.replace(/{{(.*?)}}/g, (_, match) => {
          const placeholder = match.trim();
          return payload[placeholder] !== undefined &&
            payload[placeholder] !== null
            ? String(payload[placeholder])
            : '';
        });
      }

      // Replace custom syntax (only if present to avoid unnecessary operations)
      if (message.includes('-#') || message.includes('#-')) {
        message = message.replace(/-#/g, '<').replace(/#-/g, '>');
      }

      translations[key] = message;
    } catch (e) {
      console.log(e);
      translations[key] = key; // Fallback to key in case of error
    }
  });

  return translations;
};

export default useTranslation;

import * as Yup from 'yup';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import useTranslations from '@/hooks/useTranslation';
import { ContactFormValues } from '@/types';

export const useContactUsValidationSchema =
  (): Yup.ObjectSchema<ContactFormValues> => {
    const t = useTranslations({
      keys: [
        'nameRequired',
        'nameInvalid',
        'nameMin',
        'nameMax',
        'phoneNumberRequired',
        'phoneNumberInvalid',
        'emailIdRequired',
        'emailIdInvalid',
        'emailIdMax',
        'messageRequired',
      ],
      module: 'contactUsFormValidations',
    });

    return Yup.object({
      name: Yup.string()
        .required(t.nameRequired)
        .matches(/^[a-zA-Z.\s]+$/, t.nameInvalid)
        .min(2, t.nameMin)
        .max(50, t.nameMax),

      emailId: Yup.string()
        .required(t.emailIdRequired)
        .email(t.emailIdInvalid)
        .max(255, t.emailMax),

      phone: Yup.string()
        .required(t.phoneNumberRequired)
        .test('valid-phone-number', t.phoneNumberInvalid, (value) => {
          if (!value) return false;
          const phoneNumber = parsePhoneNumberFromString(value);
          return phoneNumber?.isValid() || false;
        }),

      message: Yup.string().required(t.messageRequired),
    }) as Yup.ObjectSchema<ContactFormValues>;
  };

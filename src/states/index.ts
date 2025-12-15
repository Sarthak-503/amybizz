import { ContactDetail, ContactFormValues } from '@/types';
// import CallEndOutlinedIcon from '@mui/icons-material/CallEndOutlined';
import PhoneAndroidOutlinedIcon from '@mui/icons-material/PhoneAndroidOutlined';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import NearMeOutlinedIcon from '@mui/icons-material/NearMeOutlined';
import { CONTACT_DETAILS } from '@/constants';

export const initialContactFormValues: ContactFormValues = {
  name: '',
  emailId: '',
  phone: '',
  message: '',
};

export const contactDetails: ContactDetail[] = [
  // {
  //   icon: CallEndOutlinedIcon, // No landline
  //   text: '91-0129-241784',
  // },
  {
    icon: PhoneAndroidOutlinedIcon,
    text: CONTACT_DETAILS.MOBILE_NUMBER,
  },
  {
    icon: MailOutlineOutlinedIcon,
    text: CONTACT_DETAILS.EMAIL,
  },
  {
    icon: NearMeOutlinedIcon,
    text: CONTACT_DETAILS.PLACE,
  },
];

import { SvgIconComponent } from '@mui/icons-material';
import { SvgIconProps } from '@mui/material';

// Define the type for PageHeader props
export interface PageHeaderItem {
  heading: string;
  subHeading: string;
}

export interface PageHeaderProps {
  items: PageHeaderItem[];
  autoSlideInterval?: number;
}
export type ContactFormValues = {
  name: string;
  emailId: string;
  phone: string;
  message: string;
};
export interface ContactFormProps {
  onSubmit: (data: ContactFormValues) => void;
  onHomePage: boolean;
}

export enum ContactFieldName {
  NAME = 'name',
  EMAIL = 'emailId',
  PHONE = 'phone',
  MESSAGE = 'message',
}

export type TranslationsProps = {
  keys: string[];
  module?: string;
  payload?: Record<string, string | number | null>;
};

export type NavBarFooterWrapperProps = {
  children: React.ReactNode;
};

export enum LINK_HREF {
  HOME = '',
  SERVICES = '/services',
  ABOUT_US = '/about-us',
  CONTACT_US = '/contact-us',
  FAQ = '/faq',
}

export interface Product {
  imageUrl: string;
  title: string;
}

export interface ImageUrl {
  imageUrl: string;
  title: string;
  objectfit?: boolean;
}

export interface ProductCategory {
  categoryName: string;
  categoryDescription: string;
  imageUrls: ImageUrl[];
}

export interface InfoCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

export enum COMPONENT {
  BOTH = 'BOTH',
  NAVBAR = 'NAVBAR',
  FOOTER = 'FOOTER',
  NONE = 'NONE',
}

export type NavigationLink = {
  id: number;
  active: boolean;
  priority: number;
  for: COMPONENT;
  href: string;
  key: string;
  sublinks?: Array<{
    key: string;
    href: string;
  }>;
};

// First, define the SERVICES_LINKS enum
export enum SERVICES_LINKS {
  ACCOUNTING_AND_BOOKKEEPING = '/services/accounting-and-bookkeeping',
  AUDIT_AND_ASSURANCE = '/services/audit-and-assurance',
  VAT_REGISTRATION = '/services/vat-registration',
  VAT_REPORTING = '/services/vat-reporting',
  CORPORATE_TAX_REGISTRATION = '/services/corporate-tax-registration',
  CORPORATE_TAX_FILING = '/services/corporate-tax-filing',
  PAYROLL_SERVICES = '/services/payroll-services',
  MIS_REPORTING_AND_COMPLIANCE_REVIEW = '/services/mis-reporting-and-compliance-review',
}

export enum SUPPORT_LINK_HREF {
  PRIVACY_POLICY = '/privacy-policy',
  TERMS_OF_USE = '/terms-of-use',
}

export enum SOCIALMEDIA_LINK_HREF {
  FACEBOOK = 'https://www.facebook.com/profile.php?id=61581144412767',
  TWITTER = 'https://twitter.com',
  INSTAGRAM = 'https://www.instagram.com/amybizz_fze/',
  LINKEDIN = 'https://linkedin.com',
  GITHUB = 'https://github.com',
}

export type SocialMediaLinkItemType = {
  name: string;
  href: SOCIALMEDIA_LINK_HREF;
  icon: React.ElementType<SvgIconComponent>;
  active: boolean;
  priority: number;
};

export enum CAPABILITY_LINK_HREF {
  ISO_CERTIFICATE = '/about/iso-certificate',
  VISION = '/about/vision',
  PRODUCTS = '/products-category',
}

export interface ContactDetail {
  icon: React.ComponentType<SvgIconProps>;
  text: string;
}

export interface ContactItemProps {
  icon: React.ComponentType<SvgIconProps>;
  text: string;
}

export interface VisionProps {
  bgColor?: string;
  minHeight: string;
  boxShadow?: string;
}

export interface BulletPointListProps {
  title: string;
  points: string[];
}
export interface FirstSection {
  heading: string;
  subHeading: string[];
  imageUrl: string;
}

export interface Points {
  pointsTitle: string;
  pointsDescription: string;
}
export interface SecondSection {
  heading: string;
  subHeading?: string;
  points: Points[];
  note?: string;
}

export interface ServiceDescription {
  firstSection: FirstSection[];
  secondSection: SecondSection[];
}

export interface Services {
  id: string;
  heading: string;
  subHeading: string;
  description: ServiceDescription;
  image: string;
}

export interface FirstSectionProps {
  section: FirstSection;
  t: (key: string) => string; // translation fn
}
export interface SecondSectionProps {
  section: SecondSection;
  t: (key: string) => string; // translation fn
}

// Type for our context
export type StaticContextType = {
  services: Services[];
  getServicesById: (id: string) => Services | undefined;
};

export interface MapPointType {
  id: number;
  x: number;
  y: number;
  title: string;
  description: string;
}

export interface ExpertisePoint {
  title: string;
  description: string;
}

export interface ContentSection {
  sectionId: number;
  sectionHeading: string;
  points: ExpertisePoint[];
}

export interface CommonCategories {
  title: string;
  description: string;
  imageUrl: string;
}
export interface ExpertiseItem {
  id: string;
  heading: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  categories: CommonCategories[];
}

export interface CustomersProps {
  customers: string[];
  user: string;
}

export interface ArrowProps {
  onClick?: () => void;
}

export interface OurExpertiseProps {
  flag?: boolean;
}

export interface AboutUsProps {
  imageUrl: string;
}

export enum RESOURCES_LINK_HREF {
  TERMS_AND_CONDITIONS = '/terms-and-conditions',
  PRIVACY_POLICY = '/privacy-policy',
}

export interface FounderDetailsProps {
  shortDescription: boolean;
}

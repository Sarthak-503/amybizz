'use client';
import { ServiceDescription, Services, StaticContextType } from '@/types';
import { createContext, ReactNode } from 'react';

const accountingServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'accountingHeading1',
      subHeading: ['accountingSubHeading1', 'accountingSubHeading2'],
      imageUrl: '/assets/services/service1/1.webp',
    },
  ],
  secondSection: [
    {
      heading: 'accountingHeading2',
      points: [
        {
          pointsTitle: 'accountingPoint1',
          pointsDescription: 'accountingDesc1',
        },
        {
          pointsTitle: 'accountingPoint2',
          pointsDescription: 'accountingDesc2',
        },
        {
          pointsTitle: 'accountingPoint3',
          pointsDescription: 'accountingDesc3',
        },
        {
          pointsTitle: 'accountingPoint4',
          pointsDescription: 'accountingDesc4',
        },
        {
          pointsTitle: 'accountingPoint5',
          pointsDescription: 'accountingDesc5',
        },
        {
          pointsTitle: 'accountingPoint6',
          pointsDescription: 'accountingDesc6',
        },
      ],
      note: 'note1',
    },
  ],
};

const auditServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'auditHeading1',
      subHeading: ['auditSubHeading1', 'auditSubHeading2'],
      imageUrl: '/assets/services/service2/1.webp',
    },
    {
      heading: 'auditHeading2',
      subHeading: ['auditSubHeading3', 'auditSubHeading4'],
      imageUrl: '/assets/services/service2/2.webp',
    },
  ],
  secondSection: [
    {
      heading: 'auditHeading3',
      points: [
        {
          pointsTitle: 'auditPoint1',
          pointsDescription: 'auditDesc1',
        },
        {
          pointsTitle: 'auditPoint2',
          pointsDescription: 'auditDesc2',
        },
        {
          pointsTitle: 'auditPoint3',
          pointsDescription: 'auditDesc3',
        },
        {
          pointsTitle: 'auditPoint4',
          pointsDescription: 'auditDesc4',
        },
        {
          pointsTitle: 'auditPoint5',
          pointsDescription: 'auditDesc5',
        },
        {
          pointsTitle: 'auditPoint6',
          pointsDescription: 'auditDesc6',
        },
        {
          pointsTitle: 'auditPoint7',
          pointsDescription: 'auditDesc7',
        },
      ],
    },
  ],
};

const vatServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'vatHeading1',
      subHeading: ['vatSubHeading1', 'vatSubHeading2'],
      imageUrl: '/assets/services/service3/1.webp',
    },
    {
      heading: 'vatHeading2',
      subHeading: ['vatSubHeading3', 'vatSubHeading4'],
      imageUrl: '/assets/services/service3/2.webp',
    },
  ],
  secondSection: [
    {
      heading: 'vatHeading3',
      subHeading: 'vatSubHeading5',
      points: [
        {
          pointsTitle: 'vatPoint1',
          pointsDescription: 'vatDesc1',
        },
        {
          pointsTitle: 'vatPoint2',
          pointsDescription: 'vatDesc2',
        },
        {
          pointsTitle: 'vatPoint3',
          pointsDescription: 'vatDesc3',
        },
        {
          pointsTitle: 'vatPoint4',
          pointsDescription: 'vatDesc4',
        },
      ],
    },
    {
      heading: 'vatHeading4',
      subHeading: 'vatSubHeading6',
      points: [
        {
          pointsTitle: 'vatPoint5',
          pointsDescription: 'vatDesc5',
        },
        {
          pointsTitle: 'vatPoint6',
          pointsDescription: 'vatDesc6',
        },
      ],
      note: 'note1',
    },
    {
      heading: 'vatHeading5',
      points: [
        {
          pointsTitle: 'vatPoint7',
          pointsDescription: 'vatDesc7',
        },
        {
          pointsTitle: 'vatPoint8',
          pointsDescription: 'vatDesc8',
        },
      ],
      note: 'note2',
    },
  ],
};
const vatFilingServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'vatFilingHeading1',
      subHeading: ['vatFilingSubHeading1', 'vatFilingSubHeading2'],
      imageUrl: '/assets/services/service4/1.webp',
    },
    {
      heading: 'vatFilingHeading2',
      subHeading: ['vatFilingSubHeading3', 'vatFilingSubHeading4'],
      imageUrl: '/assets/services/service4/2.webp',
    },
  ],
  secondSection: [
    {
      heading: 'vatFilingHeading3',
      subHeading: 'vatFilingSubHeading5',
      points: [
        {
          pointsTitle: 'vatFilingPoint1',
          pointsDescription: 'vatFilingDesc1',
        },
        {
          pointsTitle: 'vatFilingPoint2',
          pointsDescription: 'vatFilingDesc2',
        },
        {
          pointsTitle: 'vatFilingPoint3',
          pointsDescription: 'vatFilingDesc3',
        },
        {
          pointsTitle: 'vatFilingPoint4',
          pointsDescription: 'vatFilingDesc4',
        },
        {
          pointsTitle: 'vatFilingPoint5',
          pointsDescription: 'vatFilingDesc5',
        },
        {
          pointsTitle: 'vatFilingPoint6',
          pointsDescription: 'vatFilingDesc6',
        },
        {
          pointsTitle: 'vatFilingPoint7',
          pointsDescription: 'vatFilingDesc7',
        },
      ],
    },
  ],
};
const corporateTaxServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'corporateTaxHeading1',
      subHeading: ['corporateTaxSubHeading1', 'corporateTaxSubHeading2'],
      imageUrl: '/assets/services/service5/1.webp',
    },
  ],
  secondSection: [
    {
      heading: 'corporateTaxHeading2',
      points: [
        {
          pointsTitle: 'corporateTaxPoint1',
          pointsDescription: 'corporateTaxDesc1',
        },
      ],
    },
    {
      heading: 'corporateTaxHeading3',
      points: [
        {
          pointsTitle: 'corporateTaxPoint2',
          pointsDescription: 'corporateTaxDesc2',
        },
        {
          pointsTitle: 'corporateTaxPoint3',
          pointsDescription: 'corporateTaxDesc3',
        },
        {
          pointsTitle: 'corporateTaxPoint4',
          pointsDescription: 'corporateTaxDesc4',
        },
      ],
    },
    {
      heading: 'corporateTaxHeading4',
      subHeading: 'corporateTaxSubHeading3',
      points: [
        {
          pointsTitle: 'corporateTaxPoint5',
          pointsDescription: 'corporateTaxDesc5',
        },
        {
          pointsTitle: 'corporateTaxPoint6',
          pointsDescription: 'corporateTaxDesc6',
        },
        {
          pointsTitle: 'corporateTaxPoint7',
          pointsDescription: 'corporateTaxDesc7',
        },
        {
          pointsTitle: 'corporateTaxPoint8',
          pointsDescription: 'corporateTaxDesc8',
        },
        {
          pointsTitle: 'corporateTaxPoint9',
          pointsDescription: 'corporateTaxDesc9',
        },
        {
          pointsTitle: 'corporateTaxPoint10',
          pointsDescription: 'corporateTaxDesc10',
        },
      ],
    },
    {
      heading: 'corporateTaxHeading5',
      points: [
        {
          pointsTitle: 'corporateTaxPoint11',
          pointsDescription: 'corporateTaxDesc11',
        },
        {
          pointsTitle: 'corporateTaxPoint12',
          pointsDescription: 'corporateTaxDesc12',
        },
        {
          pointsTitle: 'corporateTaxPoint13',
          pointsDescription: 'corporateTaxDesc13',
        },
      ],
    },
  ],
};
const corporateTaxFilingServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'corporateTaxFilingHeading1',
      subHeading: [
        'corporateTaxFilingSubHeading1',
        'corporateTaxFilingSubHeading2',
      ],
      imageUrl: '/assets/services/service6/1.webp',
    },
  ],
  secondSection: [
    {
      heading: 'corporateTaxFilingHeading2',
      points: [
        {
          pointsTitle: 'corporateTaxFilingPoint1',
          pointsDescription: 'corporateTaxFilingDesc1',
        },
      ],
    },
    {
      heading: 'corporateTaxFilingHeading3',
      points: [
        {
          pointsTitle: 'corporateTaxFilingPoint2',
          pointsDescription: 'corporateTaxFilingDesc2',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint3',
          pointsDescription: 'corporateTaxFilingDesc3',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint4',
          pointsDescription: 'corporateTaxFilingDesc4',
        },
      ],
    },
    {
      heading: 'corporateTaxFilingHeading4',
      points: [
        {
          pointsTitle: 'corporateTaxFilingPoint5',
          pointsDescription: 'corporateTaxFilingDesc5',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint6',
          pointsDescription: 'corporateTaxFilingDesc6',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint7',
          pointsDescription: 'corporateTaxFilingDesc7',
        },
      ],
    },
    {
      heading: 'corporateTaxFilingHeading5',
      points: [
        {
          pointsTitle: 'corporateTaxFilingPoint8',
          pointsDescription: 'corporateTaxFilingDesc8',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint9',
          pointsDescription: 'corporateTaxFilingDesc9',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint10',
          pointsDescription: 'corporateTaxFilingDesc10',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint11',
          pointsDescription: 'corporateTaxFilingDesc11',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint12',
          pointsDescription: 'corporateTaxFilingDesc12',
        },
      ],
    },
    {
      heading: 'corporateTaxFilingHeading6',
      points: [
        {
          pointsTitle: 'corporateTaxFilingPoint13',
          pointsDescription: 'corporateTaxFilingDesc13',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint14',
          pointsDescription: 'corporateTaxFilingDesc14',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint15',
          pointsDescription: 'corporateTaxFilingDesc15',
        },
      ],
    },
    {
      heading: 'corporateTaxFilingHeading7',
      points: [
        {
          pointsTitle: 'corporateTaxFilingPoint16',
          pointsDescription: 'corporateTaxFilingDesc16',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint17',
          pointsDescription: 'corporateTaxFilingDesc17',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint18',
          pointsDescription: 'corporateTaxFilingDesc18',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint19',
          pointsDescription: 'corporateTaxFilingDesc19',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint20',
          pointsDescription: 'corporateTaxFilingDesc20',
        },
        {
          pointsTitle: 'corporateTaxFilingPoint21',
          pointsDescription: 'corporateTaxFilingDesc21',
        },
      ],
    },
  ],
};

// Service Description Object
const payrollServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'heading1',
      subHeading: ['subHeading1', 'subHeading2'],
      imageUrl: '/assets/services/service7/1.webp',
    },
    {
      heading: 'heading2',
      subHeading: ['subheading4'],
      imageUrl: '/assets/services/service7/2.webp',
    },
  ],
  secondSection: [
    {
      heading: 'heading3',
      points: [
        {
          pointsTitle: 'pointsTitle1',
          pointsDescription: 'pointsDescription1',
        },
        {
          pointsTitle: 'pointsTitle2',
          pointsDescription: 'pointsDescription2',
        },
        {
          pointsTitle: 'pointsTitle3',
          pointsDescription: 'pointsDescription3',
        },
        {
          pointsTitle: 'pointsTitle4',
          pointsDescription: 'pointsDescription4',
        },
        {
          pointsTitle: 'pointsTitle5',
          pointsDescription: 'pointsDescription5',
        },
        {
          pointsTitle: 'pointsTitle6',
          pointsDescription: 'pointsDescription6',
        },
      ],
    },
    {
      heading: 'heading4',
      subHeading: 'subHeading5',
      points: [
        {
          pointsTitle: 'pointsTitle7',
          pointsDescription: 'pointsDescription7',
        },
        {
          pointsTitle: 'pointsTitle8',
          pointsDescription: 'pointsDescription8',
        },
        {
          pointsTitle: 'pointsTitle9',
          pointsDescription: 'pointsDescription9',
        },
        {
          pointsTitle: 'pointsTitle10',
          pointsDescription: 'pointsDescription10',
        },
        {
          pointsTitle: 'pointsTitle11',
          pointsDescription: 'pointsDescription11',
        },
        {
          pointsTitle: 'pointsTitle12',
          pointsDescription: 'pointsDescription12',
        },
        {
          pointsTitle: 'pointsTitle13',
          pointsDescription: 'pointsDescription13',
        },
        {
          pointsTitle: 'pointsTitle14',
          pointsDescription: 'pointsDescription14',
        },
        {
          pointsTitle: 'pointsTitle15',
          pointsDescription: 'pointsDescription15',
        },
      ],
      note: 'note1',
    },
    {
      heading: 'heading5',
      subHeading: 'subHeading6',
      points: [
        {
          pointsTitle: 'pointsTitle16',
          pointsDescription: 'pointsDescription16',
        },
        {
          pointsTitle: 'pointsTitle17',
          pointsDescription: 'pointsDescription17',
        },
        {
          pointsTitle: 'pointsTitle18',
          pointsDescription: 'pointsDescription18',
        },
        {
          pointsTitle: 'pointsTitle19',
          pointsDescription: 'pointsDescription19',
        },
        {
          pointsTitle: 'pointsTitle20',
          pointsDescription: 'pointsDescription20',
        },
        {
          pointsTitle: 'pointsTitle21',
          pointsDescription: 'pointsDescription21',
        },
      ],
      note: 'note2',
    },
    {
      heading: 'heading6',
      subHeading: 'subHeading7',
      points: [
        {
          pointsTitle: 'pointsTitle22',
          pointsDescription: 'pointsDescription22',
        },
        {
          pointsTitle: 'pointsTitle23',
          pointsDescription: 'pointsDescription23',
        },
        {
          pointsTitle: 'pointsTitle24',
          pointsDescription: 'pointsDescription24',
        },
        {
          pointsTitle: 'pointsTitle25',
          pointsDescription: 'pointsDescription25',
        },
        {
          pointsTitle: 'pointsTitle26',
          pointsDescription: 'pointsDescription26',
        },
        {
          pointsTitle: 'pointsTitle27',
          pointsDescription: 'pointsDescription27',
        },
      ],
      note: 'note3',
    },
  ],
};
const misReportingServiceDescription: ServiceDescription = {
  firstSection: [
    {
      heading: 'misHeading1',
      subHeading: ['misSubHeading1', 'misSubHeading2'],
      imageUrl: '/assets/services/service8/1.webp',
    },
  ],
  secondSection: [
    {
      heading: 'misHeading2',
      points: [
        {
          pointsTitle: 'misPoint1',
          pointsDescription: 'misDesc1',
        },
      ],
    },
    {
      heading: 'misHeading3',
      points: [
        {
          pointsTitle: 'misPoint2',
          pointsDescription: 'misDesc2',
        },
        {
          pointsTitle: 'misPoint3',
          pointsDescription: 'misDesc3',
        },
        {
          pointsTitle: 'misPoint4',
          pointsDescription: 'misDesc4',
        },
        {
          pointsTitle: 'misPoint5',
          pointsDescription: 'misDesc5',
        },
        {
          pointsTitle: 'misPoint6',
          pointsDescription: 'misDesc6',
        },
        {
          pointsTitle: 'misPoint7',
          pointsDescription: 'misDesc7',
        },
      ],
    },
    {
      heading: 'misHeading4',
      points: [
        {
          pointsTitle: 'misPoint8',
          pointsDescription: 'misDesc8',
        },
        {
          pointsTitle: 'misPoint9',
          pointsDescription: 'misDesc9',
        },
        {
          pointsTitle: 'misPoint10',
          pointsDescription: 'misDesc10',
        },
        {
          pointsTitle: 'misPoint11',
          pointsDescription: 'misDesc11',
        },
        {
          pointsTitle: 'misPoint12',
          pointsDescription: 'misDesc12',
        },
      ],
    },
    {
      heading: 'misHeading5',
      points: [
        {
          pointsTitle: 'misPoint13',
          pointsDescription: 'misDesc13',
        },
        {
          pointsTitle: 'misPoint14',
          pointsDescription: 'misDesc14',
        },
        {
          pointsTitle: 'misPoint15',
          pointsDescription: 'misDesc15',
        },
        {
          pointsTitle: 'misPoint16',
          pointsDescription: 'misDesc16',
        },
      ],
    },
    {
      heading: 'misHeading6',
      points: [
        {
          pointsTitle: 'misPoint17',
          pointsDescription: 'misDesc17',
        },
        {
          pointsTitle: 'misPoint18',
          pointsDescription: 'misDesc18',
        },
        {
          pointsTitle: 'misPoint19',
          pointsDescription: 'misDesc19',
        },
        {
          pointsTitle: 'misPoint20',
          pointsDescription: 'misDesc20',
        },
      ],
    },
    {
      heading: 'misHeading7',
      points: [
        {
          pointsTitle: 'misPoint21',
          pointsDescription: 'misDesc21',
        },
        {
          pointsTitle: 'misPoint22',
          pointsDescription: 'misDesc22',
        },
        {
          pointsTitle: 'misPoint23',
          pointsDescription: 'misDesc23',
        },
        {
          pointsTitle: 'misPoint24',
          pointsDescription: 'misDesc24',
        },
      ],
    },
    {
      heading: 'misHeading8',
      points: [
        {
          pointsTitle: 'misPoint25',
          pointsDescription: 'misDesc25',
        },
        {
          pointsTitle: 'misPoint26',
          pointsDescription: 'misDesc26',
        },
        {
          pointsTitle: 'misPoint27',
          pointsDescription: 'misDesc27',
        },
        {
          pointsTitle: 'misPoint28',
          pointsDescription: 'misDesc28',
        },
      ],
    },
    {
      heading: 'misHeading9',
      points: [
        {
          pointsTitle: 'misPoint29',
          pointsDescription: 'misDesc29',
        },
        {
          pointsTitle: 'misPoint30',
          pointsDescription: 'misDesc30',
        },
        {
          pointsTitle: 'misPoint31',
          pointsDescription: 'misDesc31',
        },
        {
          pointsTitle: 'misPoint32',
          pointsDescription: 'misDesc32',
        },
      ],
    },
  ],
};
const services: Services[] = [
  {
    id: 'accounting-and-bookkeeping',
    heading: 'accountingAndBookKeepingHeading',
    subHeading: 'accountingAndBookKeepingHeadingSubheading',
    description: accountingServiceDescription,
    image: '/assets/png/services/service1.png',
  },
  {
    id: 'audit-and-assurance',
    heading: 'auditAndAssuranceHeading',
    subHeading: 'auditAndAssuranceHeadingSubheading',
    description: auditServiceDescription,
    image: '/assets/png/services/service2.png',
  },
  {
    id: 'vat-registration',
    heading: 'vatRegistrationHeading',
    subHeading: 'vatRegistrationHeadingSubheading',
    description: vatServiceDescription,
    image: '/assets/png/services/service3.png',
  },
  {
    id: 'vat-reporting',
    heading: 'vatReportingHeading',
    subHeading: 'vatReportingHeadingSubheading',
    description: vatFilingServiceDescription,
    image: '/assets/png/services/service4.png',
  },
  {
    id: 'corporate-tax-registration',
    heading: 'corporateTaxRegistrationHeading',
    subHeading: 'corporateTaxRegistrationHeadingSubheading',
    description: corporateTaxServiceDescription,
    image: '/assets/png/services/service5.png',
  },
  {
    id: 'corporate-tax-filing',
    heading: 'corporateTaxFilingHeading',
    subHeading: 'corporateTaxFilingHeadingSubheading',
    description: corporateTaxFilingServiceDescription,
    image: '/assets/png/services/service6.png',
  },
  {
    id: 'payroll-services',
    heading: 'payrollServicesHeading',
    subHeading: 'payrollServicesHeadingSubheading',
    description: payrollServiceDescription,
    image: '/assets/png/services/service7.png',
  },
  {
    id: 'mis-reporting-and-compliance-review',
    heading: 'misReportingAndComplianceReviewHeading',
    subHeading: 'misReportingAndComplianceReviewHeadingSubheading',
    description: misReportingServiceDescription,
    image: '/assets/png/services/service8.png',
  },
];

export const StaticContext = createContext<StaticContextType>({
  services: [],
  getServicesById: () => undefined,
});

// Provider component
export const StaticContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const value = {
    services,
    getServicesById: (id: string) =>
      services.find((service) => service.id === id),
  };

  return (
    <StaticContext.Provider value={value}>{children}</StaticContext.Provider>
  );
};

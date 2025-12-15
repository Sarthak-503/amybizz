import { Box } from '@mui/material';
import BenefitsOfAccounting from '@/components/home/BenefitsOfAccounting';
import HeroSection from '@/components/home/HeroSection';
import Services from '@/components/home/Services';
import BusinessHighlights from '@/components/home/BusinessHighlights';
import FocusSection from '@/components/home/FocusSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import CoreValues from '@/components/home/CoreValues';
import WhoWeAre from '@/components/common/WhoWeAre';

const page = () => {
  return (
    <Box overflow={'hidden'}>
      <HeroSection />
      <BusinessHighlights />
      <FocusSection />
      <WhoWeAre />
      <Services />
      <BenefitsOfAccounting />
      <WhyChooseUs />
      <CoreValues />
    </Box>
  );
};

export default page;

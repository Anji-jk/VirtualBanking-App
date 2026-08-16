import { Box } from "@mui/material";
import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import StatsSection from "@/components/home/StatsSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import WorkflowSection from "@/components/home/WorkflowSection";
import SavingsLoanSection from "@/components/home/SavingsLoanSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import SecuritySection from "@/components/home/SecuritySection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const HomePage = () => (
  <Box data-testid="home-page">
    <HeroSection />
    <ServicesSection />
    <StatsSection />
    <FeaturesSection />
    <WorkflowSection />
    <SavingsLoanSection />
    <WhyChooseSection />
    <SecuritySection />
    <TestimonialsSection />
    {/* <CTASection /> */}
  </Box>
);

export default HomePage;

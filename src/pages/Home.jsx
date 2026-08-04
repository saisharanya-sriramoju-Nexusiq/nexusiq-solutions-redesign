import Hero from "@/components/home/Hero";
import SolutionsMatrix from "@/components/home/SolutionsMatrix";
import WhyNexusIQ from "@/components/home/WhyNexusIQ";
import CaseStudies from "@/components/home/CaseStudies";
import Insights from "@/components/home/Insights";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <SolutionsMatrix />
      <WhyNexusIQ />
      <CaseStudies />
      <Insights />
      <CTASection />
    </>
  );
}
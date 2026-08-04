import Hero from "@/components/home/Hero";
import SolutionsMatrix from "@/components/home/SolutionsMatrix";
import WhyNexusIQ from "@/components/home/WhyNexusIQ";
import CaseStudies from "@/components/home/CaseStudies";
import Insights from "@/components/home/Insights";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero heroImage="https://media.base44.com/images/public/6a7174dcea486fa038959595/a49a9044a_generated_79fe12e7.png" />
      <SolutionsMatrix />
      <WhyNexusIQ />
      <CaseStudies />
      <Insights />
      <CTASection />
    </>
  );
}
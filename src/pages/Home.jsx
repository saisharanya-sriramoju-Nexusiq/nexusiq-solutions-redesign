import Hero from "@/components/home/Hero";
import ServicesSection from "@/components/home/ServicesSection";
import SolutionsMatrix from "@/components/home/SolutionsMatrix";
import CaseStudies from "@/components/home/CaseStudies";
import ProductsSection from "@/components/home/ProductsSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProcessHome from "@/components/home/ProcessHome";
import CTASection from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <SolutionsMatrix />
      <CaseStudies />
      <ProductsSection />
      <IndustriesSection />
      <ProcessHome />
      <CTASection />
    </>
  );
}
import { useEffect } from "react";
import useLenis from "@/lib/useLenis";
import Hero from "@/components/home/Hero";
import AiStall from "@/components/home/AiStall";
import ServicesSection from "@/components/home/ServicesSection";
import SolutionsMatrix from "@/components/home/SolutionsMatrix";
import CaseStudies from "@/components/home/CaseStudies";
import ProductsSection from "@/components/home/ProductsSection";
import LocalSupport from "@/components/home/LocalSupport";
import IndustriesSection from "@/components/home/IndustriesSection";
import ProcessHome from "@/components/home/ProcessHome";
import WhoWeWorkWith from "@/components/home/WhoWeWorkWith";
import FaqSection from "@/components/page/FaqSection";
import CTASection from "@/components/home/CTASection";

const FAQS = [
  {
    q: "What does an AI transformation company do?",
    a: "It helps a business use AI across its daily work, not just in one test project. That covers planning, building, training, and support.",
  },
  {
    q: "How is NexusIQ different from other AI companies?",
    a: "We combine strategy, skills, and technology under one roof. We build the solution, and we also train your people to use it.",
  },
  {
    q: "Do I need a technical team to work with an artificial intelligence consulting company like NexusIQ?",
    a: "No. We work with business leaders, HR teams, and technical teams. We explain each step in simple terms.",
  },
  {
    q: "Is the first consultation really free?",
    a: "Yes. Bring your business challenge, and we will talk through a possible way forward.",
  },
];

export default function Home() {
  useLenis();
  useEffect(() => {
    document.title = "Why Choose NexusIQ for AI Transformation | NexusIQ";
    let meta = document.querySelector('meta[name="keywords"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "keywords");
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      "content",
      "artificial intelligence consulting company, AI solutions company, AI consulting company, AI Transformation company"
    );
  }, []);

  return (
    <>
      <Hero />
      <AiStall />
      <ServicesSection />
      <SolutionsMatrix />
      <CaseStudies />
      <ProductsSection />
      <LocalSupport />
      <IndustriesSection />
      <ProcessHome />
      <WhoWeWorkWith />
      <FaqSection kicker="" title="Common Questions" items={FAQS} bg="bg-nexus-bg" mascot="search" />
      <CTASection
        eyebrow=""
        title="Make Your Next AI Move a Smart One"
        subtitle="Bring us a real business problem. In a free technical consultation, we will look at where AI can help and what it will take."
        buttonText="Discuss Your AI Priorities"
      />
    </>
  );
}

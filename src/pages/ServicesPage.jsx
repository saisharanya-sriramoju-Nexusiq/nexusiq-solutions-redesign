import { useEffect } from "react";
import ServiceStackCards from "@/components/services/ServiceStackCards";
import ServicesCTABar from "@/components/services/ServicesCTABar";
import PageHero from "@/components/page/PageHero";
import FaqSection from "@/components/page/FaqSection";

const FAQS = [
  {
    q: "What do AI consulting and implementation services include?",
    a: "They cover the path from deciding what to build to getting it running. At NexusIQ, that means identifying use cases and testing feasibility, making architecture and governance decisions, training your people, adding specialists, building the product, and preparing your cloud, data, and applications. The work spans generative AI, agentic AI, intelligent automation, predictive AI and ML, computer vision, and data and analytics.",
  },
  {
    q: "Do I need all five services?",
    a: "No. You can start with the one closest to your current problem. A team with a clear plan might only need talent or product development, while a business still weighing options may begin with AI consulting. When you need more than one, the services are built to work together.",
  },
  {
    q: "Who are these services for?",
    a: "Businesses that want to put AI to work, from the first strategy conversation to a live product. Our consulting work is aimed at CTOs and product owners, and corporate training is tailored to each team’s roles, experience, and priorities.",
  },
  {
    q: "Which regions does NexusIQ work in?",
    a: "NexusIQ works with businesses across India, the United States, and the Middle East, supporting startups, mid-sized companies, enterprises, and GCCs.",
  },
  {
    q: "How do I get started?",
    a: "Book a free technical consultation. Bring your business challenge, and we’ll talk through the way forward.",
  },
];

const SERVICES = [
  {
    num: "01",
    title: "AI Consulting",
    icon: "Compass",
    href: "/services/ai-consulting",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/07f5fe66f_image.png",
    description:
      "Our AI consulting and implementation services give your program a business case and delivery path. NexusIQ helps you choose use cases, test feasibility, and settle strategy, architecture, and governance questions holding implementation back.",
  },
  {
    num: "02",
    title: "Corporate Training",
    icon: "Users",
    href: "/services/corporate-training",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/6e58e0d80_image.png",
    description:
      "Your people need the skills to build, use, and lead with AI. NexusIQ runs corporate training shaped around each team’s role, experience, and business priorities, from everyday AI use to engineering and leadership.",
  },
  {
    num: "03",
    title: "AI Talent Deployment",
    icon: "UserPlus",
    href: "/services/ai-talent-deployment",
    image: "/images/services/ai-talent-deployment.png",
    description:
      "Put AI, ML, and data specialists where the work needs them. Add focused expertise, extend your team, or bring in a dedicated or managed AI team built around your delivery goals.",
  },
  {
    num: "04",
    title: "Product Development",
    icon: "Package",
    href: "/services/product-development",
    image: "/images/services/product-development.jpg",
    description:
      "Turn a business idea into an application people actually use. NexusIQ pairs product design, software engineering, and AI expertise to build intelligent products around real workflows.",
  },
  {
    num: "05",
    title: "Technology Consulting",
    icon: "Cloud",
    href: "/services/technology-consulting",
    image: "/images/services/technology-consulting.jpg",
    description:
      "Line up your cloud, data, and applications with how your business needs to work. NexusIQ helps modernize the foundations AI adoption and product delivery depend on.",
  },
];

export default function ServicesPage() {
  useEffect(() => {
    document.title = "AI Consulting and Implementation Services | NexusIQ Solutions";
    let kw = document.querySelector('meta[name="keywords"]');
    if (!kw) {
      kw = document.createElement("meta");
      kw.setAttribute("name", "keywords");
      document.head.appendChild(kw);
    }
    kw.setAttribute("content", "AI Consulting and Implementation Services");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Get the capability your business needs, from the first strategic decision to the application, team, and tech behind delivery. Each of our five services points to one goal: AI that works as part of your business."
      );
    }
  }, []);
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={<>AI Consulting and Implementation Services for Your <span className="headline-gradient">Business Transformation</span></>}
        subtitle="Get the capability your business needs, from the first strategic decision to the application, team, and tech behind delivery. Each of our five services points to one goal: AI that works as part of your business."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <ServiceStackCards services={SERVICES} />

      <FaqSection items={FAQS} title="Frequently Asked Questions" />

      <ServicesCTABar />
    </>
  );
}
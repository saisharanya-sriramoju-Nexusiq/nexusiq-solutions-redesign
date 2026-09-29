import { useEffect } from "react";
import ServiceCard from "@/components/services/ServiceCard";
import ServicesCTABar from "@/components/services/ServicesCTABar";
import PageHero from "@/components/page/PageHero";

const SERVICES = [
  {
    num: "01",
    title: "AI Consulting",
    icon: "Compass",
    href: "/services/ai-consulting",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/07f5fe66f_image.png",
    caption: "STRATEGY TO IMPACT",
    description:
      "Give your AI programme a business case and a path to delivery. NexusIQ helps you identify valuable use cases, test feasibility and make the strategy, architecture and governance decisions that move implementation forward.",
  },
  {
    num: "02",
    title: "Corporate Training",
    icon: "Users",
    href: "/services/corporate-training",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/6e58e0d80_image.png",
    caption: "GROW CAPABILITY",
    description:
      "Give your people the skills to build, use and lead with AI. NexusIQ delivers corporate training tailored to your teams' roles, experience and business priorities—from practical AI use to engineering and leadership.",
  },
  {
    num: "03",
    title: "AI Talent Deployment",
    icon: "UserPlus",
    href: "/services/ai-talent-deployment",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/a683e9218_image.png",
    caption: "PEOPLE POWER PROGRESS",
    description:
      "Bring AI, ML and data specialists into the work that needs them. Add focused expertise, extend your existing team or engage a dedicated or managed AI team around your delivery goals.",
  },
  {
    num: "04",
    title: "Product Development",
    icon: "Package",
    href: "/services/product-development",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/69683bf14_image.png",
    caption: "IDEAS INTO APPLICATIONS",
    description:
      "Turn a business idea into an application people can use. NexusIQ combines product design, software engineering and AI expertise to build intelligent products around real workflows.",
  },
  {
    num: "05",
    title: "Technology Consulting",
    icon: "Cloud",
    href: "/services/technology-consulting",
    image: "https://media.base44.com/images/public/6a7174dcea486fa038959595/6a0aede71_image.png",
    caption: "MODERN FOUNDATIONS BIGGER POSSIBILITIES",
    description:
      "Connect your cloud, data and applications to the way your business needs to work. NexusIQ helps you modernise the foundations behind AI adoption and product delivery.",
  },
];

export default function ServicesPage() {
  useEffect(() => {
    document.title = "AI and Technology Services | NexusIQ Solutions";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Build the capability your business needs—from the first strategic decision to the application, team and technology behind delivery."
      );
    }
  }, []);
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={<>Five services. One direction for your <span className="headline-gradient">AI transformation.</span></>}
        subtitle="Build the capability your business needs—from the first strategic decision to the application, team and technology behind delivery."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      {/* Bento grid */}
      <section className="bg-nexus-bg section-pad">
        <div className="page-container">
          <div className="grid gap-6 md:grid-cols-2">
            {SERVICES.slice(0, 2).map((s) => (
              <ServiceCard key={s.num} s={s} size="large" />
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(2, 5).map((s) => (
              <ServiceCard key={s.num} s={s} size="small" />
            ))}
          </div>
        </div>
      </section>

      <ServicesCTABar />
    </>
  );
}
import { useEffect } from "react";
import {
  Car,
  Factory,
  Landmark,
  Cpu,
  HeartPulse,
  ShoppingBag,
  Flame,
  Building2,
  ShieldCheck,
} from "lucide-react";
import CTASection from "@/components/home/CTASection";
import IndustriesHero from "@/components/industries/IndustriesHero";
import IndustriesCarousel from "@/components/industries/IndustriesCarousel";

const INDUSTRIES = [
  {
    num: "01",
    title: "Automotive",
    bg: "#E6F0FF",
    fg: "#2F6FDE",
    icon: Car,
    href: "/industries/automotive/",
    description:
      "Give automotive teams better ways to use technical information, handle supplier documents and build AI capability. Connect the opportunity to the systems and people behind your operations.",
    cta: "Explore Automotive",
  },
  {
    num: "02",
    title: "Manufacturing",
    bg: "#E4F6EE",
    fg: "#1E9A6B",
    icon: Factory,
    href: "/industries/manufacturing/",
    description:
      "Help manufacturing teams find equipment information, work with consistent material records and make better use of field images. Build AI capability around specific operational tasks.",
    cta: "Explore Manufacturing",
  },
  {
    num: "03",
    title: "Banking and Financial Services",
    bg: "#FCE9F6",
    fg: "#C0489E",
    icon: Landmark,
    href: "/industries/banking-financial-services/",
    description:
      "Support document workflows, data analysis and workforce learning across financial services. Connect each application to the access, review and accountability your organisation requires.",
    cta: "Explore Banking and Financial Services",
  },
  {
    num: "04",
    title: "Technology",
    bg: "#EAE8FF",
    fg: "#5B52D6",
    icon: Cpu,
    href: "/industries/technology/",
    description:
      "Turn product opportunities into applications, add specialist engineering capacity and develop practical workforce skills. NexusIQ supports technology companies and GCCs across the work of AI transformation.",
    cta: "Explore Technology",
  },
  {
    num: "05",
    title: "Healthcare and Life Sciences",
    bg: "#FFF1E3",
    fg: "#D9731A",
    icon: HeartPulse,
    href: "/industries/healthcare-life-sciences/",
    description:
      "Support the information work around healthcare and life sciences organisations. Build focused administrative AI applications with appropriate source access and human review.",
    cta: "Explore Healthcare and Life Sciences",
  },
  {
    num: "06",
    title: "Retail and Consumer",
    bg: "#FFE9EC",
    fg: "#D6455D",
    icon: ShoppingBag,
    href: "/industries/retail-consumer/",
    description:
      "Make product information, customer insight and operational data more useful. Build AI applications around the recurring tasks and decisions within your retail or consumer business.",
    cta: "Explore Retail and Consumer",
  },
  {
    num: "07",
    title: "Oil and Gas",
    bg: "#FFF6D9",
    fg: "#B88A00",
    icon: Flame,
    href: "/industries/oil-gas/",
    description:
      "Help teams navigate complex documentation, support repeatable information workflows and build technology skills. Connect AI to a defined operational requirement in your oil and gas organisation.",
    cta: "Explore Oil and Gas",
  },
  {
    num: "08",
    title: "Enterprise Services",
    bg: "#EEF0F4",
    fg: "#4A5568",
    icon: Building2,
    href: "/industries/enterprise-services/",
    description:
      "Connect AI to the documents, messages and requests your teams handle every day. Build automation and knowledge applications around clear service responsibilities.",
    cta: "Explore Enterprise Services",
  },
  {
    num: "09",
    title: "Government and Public Sector",
    bg: "#E3F4FA",
    fg: "#1B8CB0",
    icon: ShieldCheck,
    href: "/industries/government-public-sector/",
    description:
      "Support public-sector work with focused AI applications, connected technology and practical workforce skills. Start with the process, the people and the information involved.",
    cta: "Explore Government and Public Sector",
  },
];

export default function IndustriesPage() {
  useEffect(() => {
    document.title = "AI Solutions Across Industries | NexusIQ Solutions";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Your processes, information and people shape what AI needs to do. Explore industries with NexusIQ Solutions."
      );
    }
  }, []);

  return (
    <>
      <IndustriesHero
        subtitle="Your processes, information and people shape what AI needs to do. Explore relevant applications across industries and connect them to your organisation’s next priority."
        ctaText="Discuss your priorities"
        ctaHref="/company/contact/"
      />

      <IndustriesCarousel items={INDUSTRIES} />

      {/* Bottom CTA */}
      <CTASection
        eyebrow="Your next step"
        title="Make your next AI move a meaningful one."
        subtitle="Bring your business challenge. Explore the way forward in a free technical consultation."
        buttonText="Discuss Your Priorities"
        buttonHref="/company/contact/"
      />
    </>
  );
}
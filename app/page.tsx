import NexovHaloHero from "@/components/nexov/NexovHaloHero";
import AboutNexov from "@/components/nexov/AboutNexov";
import ServicesNexov from "@/components/nexov/ServicesNexov";
import WorkNexov from "@/components/nexov/WorkNexov";
import WhyNexov from "@/components/nexov/WhyNexov";
import ProcessNexov from "@/components/nexov/ProcessNexov";
import EngagementNexov from "@/components/nexov/EngagementNexov";
import TechMarqueeNexov from "@/components/nexov/TechMarqueeNexov";
import TestimonialsNexov from "@/components/nexov/TestimonialsNexov";
import FaqNexov from "@/components/nexov/FaqNexov";
import ContactNexov from "@/components/nexov/ContactNexov";
import FooterNexov from "@/components/nexov/FooterNexov";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-white text-[#343B5B]">
      <NexovHaloHero />
      <AboutNexov />
      <ServicesNexov />
      <WorkNexov />
      <WhyNexov />
      <ProcessNexov />
      <EngagementNexov />
      <TechMarqueeNexov />
      <TestimonialsNexov />
      <FaqNexov />
      <ContactNexov />
      <FooterNexov />
    </main>
  );
}

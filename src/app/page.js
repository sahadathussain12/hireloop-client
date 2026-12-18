import CtaSection from "@/component/CtaSection";
import FeaturesSection from "@/component/FeaturesSection";
import Hero from "@/component/Hero";
import Navber from "@/component/Navber";
import PricingSection from "@/component/PricingSection";
import SmartJobDiscovery from "@/component/SmartJobDiscovery";
import StatsSection from "@/component/StatsSection";

export default function Home() {
  return (
    <div>
      <main className="bg-[#f6f7fb] bg-[radial-gradient(ellipse_900px_520px_at_50%_0%,#e0e2ff_0%,#f6f7fb_60%,#f6f7fb_100%)] bg-no-repeat dark:bg-[#0a0a0a] dark:bg-[radial-gradient(ellipse_900px_520px_at_50%_0%,#3b3b3b_0%,#161616_55%,#0a0a0a_100%)]">
        <Hero />
        <StatsSection />
      </main>
      <SmartJobDiscovery />
      <FeaturesSection />
      <PricingSection />
      <CtaSection/>
    </div>
  );
}

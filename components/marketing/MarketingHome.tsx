import type { FeaturedModel } from "@/lib/model";
import { HeroSection } from "./sections/HeroSection";
import { MarqueeStrip } from "./MarqueeStrip";
import { ManifestoSection } from "./sections/ManifestoSection";
import { FeaturedCompanionsSection } from "./sections/FeaturedCompanionsSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { TrustPillarsSection } from "./sections/TrustPillarsSection";
import { TestimonialSection } from "./sections/TestimonialSection";
import { CtaSection } from "./sections/CtaSection";

export function MarketingHome({ companions }: { companions: FeaturedModel[] }) {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <ManifestoSection />
      <FeaturedCompanionsSection companions={companions} />
      <HowItWorksSection />
      <TrustPillarsSection />
      <TestimonialSection />
      <CtaSection />
    </>
  );
}

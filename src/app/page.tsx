import { HeroBanner } from "@/components/HeroBanner";
import { StoryQuote } from "@/components/StoryQuote";
import { AboutStory } from "@/components/AboutStory";
import { PurposeSection } from "@/components/PurposeSection";
import { StatsOverview } from "@/components/StatsOverview";
import { BusinessSection } from "@/components/BusinessSection";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { QualitySection } from "@/components/QualitySection";
import { ContactCTA } from "@/components/ContactCTA";
import { getFeaturedProducts } from "@/lib/products";

export default function HomePage() {
  const featured = getFeaturedProducts();

  return (
    <>
      <HeroBanner />
      <StoryQuote />
      <AboutStory />
      <PurposeSection />
      <StatsOverview />
      <BusinessSection />
      <FeaturedProducts products={featured} />
      <QualitySection />
      <ContactCTA />
    </>
  );
}

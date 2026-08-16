import { CtaBanner } from "@/components/sections/CtaBanner";
import { StatsBar } from "@/components/sections/StatsBar";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { HomeHero } from "@/components/home/HomeHero";
import { InsightsPreview } from "@/components/home/InsightsPreview";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsBar />
      <CategoryShowcase />
      <FeaturedProducts />
      <SolutionsPreview />
      <WhyChooseUs />
      <InsightsPreview />
      <CtaBanner />
    </>
  );
}
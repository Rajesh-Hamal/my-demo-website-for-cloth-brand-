import { HeroSection } from "@/components/home/HeroSection";
import {
  FeaturedProducts,
  TrendingCollections,
  CustomDesignsSection,
  CustomizationShowcase,
  VideoShowcase,
  CustomerReviews,
  BrandStory,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <TrendingCollections />
      <CustomDesignsSection />
      <CustomizationShowcase />
      <VideoShowcase />
      <CustomerReviews />
      <BrandStory />
    </>
  );
}

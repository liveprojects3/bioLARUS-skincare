import type { Metadata } from "next";
import { CtaBanner } from "@/components/home/CtaBanner";
import { Expectations } from "@/components/home/Expectations";
import { FaqSection } from "@/components/home/FaqSection";
import { FeatureCards } from "@/components/home/FeatureCards";
import { Hero, HeroFeature } from "@/components/home/Hero";
import { ProductCarousel } from "@/components/home/ProductCarousel";
import { QuickBuy } from "@/components/home/QuickBuy";
import { ReadTheLabel } from "@/components/home/ReadTheLabel";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { RoutineSection } from "@/components/home/RoutineSection";
import { Showcase } from "@/components/home/Showcase";
import { Spotlight } from "@/components/home/Spotlight";
import { Standards } from "@/components/home/Standards";
import { WhyChoose } from "@/components/home/WhyChoose";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | ${siteConfig.tagline}` },
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HeroFeature />
      <FeatureCards />
      <Spotlight />
      <ProductCarousel />
      <Expectations />
      <Showcase />
      <QuickBuy />
      <RoutineSection />
      <WhyChoose />
      <Standards />
      <ReadTheLabel />
      <CtaBanner />
      <ReviewsSection />
      <FaqSection />
    </>
  );
}

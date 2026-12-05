import Hero from "@/features/landing/components/composite/Hero";
import CategoriesSection from "@/features/landing/components/composite/CategoriesSection";
import PricingSection from "@/features/landing/components/composite/PricingSection";
import FreeTrialSection from "@/features/landing/components/composite/FreeTrialSection";
export default function Home() {
  return (
    <main>
      <Hero />
      <CategoriesSection />
      <PricingSection />
      <FreeTrialSection />
    </main>
  );
}

import Hero from "@/features/landing/components/composite/Hero";
import CategoriesSection from "@/features/landing/components/composite/CategoriesSection";
import PricingSection from "@/features/landing/components/composite/PricingSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <CategoriesSection />
      <PricingSection />
    </main>
  );
}

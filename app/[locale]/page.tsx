import { setRequestLocale } from "next-intl/server";

import Hero from "@/features/landing/components/composite/Hero";
import CategoriesSection from "@/features/landing/components/composite/CategoriesSection";
import PricingSection from "@/features/landing/components/composite/PricingSection";
import FreeTrialSection from "@/features/landing/components/composite/FreeTrialSection";

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <main>
      <Hero />
      <CategoriesSection />
      <PricingSection />
      <FreeTrialSection />
    </main>
  );
}

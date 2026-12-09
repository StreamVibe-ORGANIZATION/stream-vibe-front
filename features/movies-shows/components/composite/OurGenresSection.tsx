import { useTranslations } from "next-intl";
import CategoryCarousel from "@/shared/components/composite/CategoryCarousel";
import { categories } from "@/shared/constants/categories";

const OurGenresSection = () => {
  const t = useTranslations("Categories");

  return (
    <section>
      <CategoryCarousel
        title={t("genresTitle")}
        categories={categories}
        variant="genres"
      />
    </section>
  );
};

export default OurGenresSection;

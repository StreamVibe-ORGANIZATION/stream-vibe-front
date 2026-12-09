import { useTranslations } from "next-intl";
import CategoryCarousel from "@/shared/components/composite/CategoryCarousel";
import { categories } from "@/shared/constants/categories";

const PopularTop10Section = () => {
  const t = useTranslations("Categories");

  return (
    <section>
      <CategoryCarousel
        title={t("popularTop10Title")}
        categories={categories}
        variant="genres"
      />
    </section>
  );
};

export default PopularTop10Section;

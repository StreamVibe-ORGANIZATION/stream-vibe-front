import { useTranslations } from "next-intl";
import CategoryCarousel from "@/shared/components/composite/CategoryCarousel";
import { categories } from "@/shared/constants/categories";

const PopularTop10Section = () => {
  const t = useTranslations("Categories");

  return (
    <section className="mt-[50px]">
      <CategoryCarousel
        title={t("popularTop10Title")}
        categories={categories}
        variant="popular"
      />
    </section>
  );
};

export default PopularTop10Section;

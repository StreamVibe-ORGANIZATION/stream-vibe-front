import { useTranslations } from "next-intl";
import CategoryCarousel from "@/shared/components/composite/CategoryCarousel";
import { categories } from "@/shared/constants/categories";

const CategoriesSection = () => {
  const t = useTranslations("Categories");

  return (
    <section className="mx-auto mt-25 w-full min-w-0 max-w-480 px-4 sm:px-6 md:mt-28 md:px-8 lg:mt-30 lg:px-10 xl:mt-37.5 xl:px-20 min-[120rem]:mt-50 min-[120rem]:px-40.75">
      <CategoryCarousel
        title={t("title")}
        description={t("description")}
        categories={categories}
      />
    </section>
  );
};

export default CategoriesSection;

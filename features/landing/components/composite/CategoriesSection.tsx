import CategoryCard from "../primitive/CategoryCard";
import CategoryNavigation from "../primitive/CategoryNavigation";
import { categories } from "../../constants/categories";

const CategoriesSection = () => {
  return (
    <section className="mx-auto w-full px-4 xl:max-w-[1279px] xl:px-0 2xl:max-w-[1597px]">
      <div className="xl:flex xl:items-center xl:justify-between xl:gap-20 2xl:gap-25">
        <div className="flex flex-col gap-2 xl:max-w-248.5 xl:gap-2.5 2xl:max-w-310 2xl:gap-3.5">
          <h2 className="text-2xl font-bold leading-normal text-white xl:text-[28px] 2xl:text-[38px]">
            Explore our wide variety of categories
          </h2>

          <p className="text-sm font-normal leading-normal text-[#999999] xl:text-base 2xl:text-lg">
            Whether you&apos;re looking for a comedy to make you laugh, a drama
            to make you think, or a documentary to learn something new
          </p>
        </div>

        <CategoryNavigation />
      </div>

      <div className="mt-10 flex gap-5 overflow-x-auto [scrollbar-width:none] xl:mt-15 2xl:mt-20 2xl:gap-7.5">
        {categories.map((category) => (
          <CategoryCard key={category.id} {...category} />
        ))}
      </div>

      <div className="mx-auto mt-6 h-1.25 w-19.75 rounded-full bg-[#333333] xl:hidden">
        <div className="h-full w-5 rounded-full bg-[#E50000]" />
      </div>
    </section>
  );
};

export default CategoriesSection;

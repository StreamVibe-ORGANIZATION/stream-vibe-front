import Carousel from "./Carousel";
import CategoryCard from "@/shared/components/primitive/CategoryCard";
import type { Category } from "@/shared/types/category";

interface CategoryCarouselProps {
  title: string;
  description?: string;
  categories: Category[];
  variant?: "landing" | "genres" | "popular";
}

const CategoryCarousel = ({
  title,
  description,
  categories,
  variant = "landing",
}: CategoryCarouselProps) => {
  const carouselMargin =
    variant === "genres"
      ? "mt-5 xl:mt-10 min-[120rem]:mt-12.5"
      : variant === "popular"
        ? "mt-10 md:mt-12 xl:mt-10 min-[120rem]:mt-15"
        : "mt-10 md:mt-12 xl:mt-15 min-[120rem]:mt-20";

  return (
    <Carousel
      title={title}
      description={description}
      contentClassName={carouselMargin}
    >
      {categories.map((category) => (
        <CategoryCard key={category.id} {...category} variant={variant} />
      ))}
    </Carousel>
  );
};

export default CategoryCarousel;

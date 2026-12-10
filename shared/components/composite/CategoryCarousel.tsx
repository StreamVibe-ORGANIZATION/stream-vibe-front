"use client";

import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import CategoryCard from "@/shared/components/primitive/CategoryCard";
import CategoryNavigation from "@/shared/components/primitive/CategoryNavigation";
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
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    breakpoints: {
      "(max-width: 1023px)": {
        dragFree: true,
      },
    },
  });

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const updateControls = () => {
      setIsAtStart(!emblaApi.canScrollPrev());
      setIsAtEnd(!emblaApi.canScrollNext());
    };

    const updateProgress = () => {
      const progress = Math.max(0, Math.min(emblaApi.scrollProgress(), 1));

      setScrollProgress(progress);
      setActiveIndex(Math.round(progress * 3));
    };

    const updateAll = () => {
      updateControls();
      updateProgress();
    };

    updateAll();

    emblaApi.on("select", updateControls);
    emblaApi.on("scroll", updateProgress);
    emblaApi.on("reInit", updateAll);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("scroll", updateProgress);
      emblaApi.off("reInit", updateAll);
    };
  }, [emblaApi]);

  const scrollToIndicator = (index: number) => {
    if (!emblaApi) return;

    const lastIndex = emblaApi.scrollSnapList().length - 1;

    emblaApi.scrollTo(Math.round((index / 3) * lastIndex));
  };

  const carouselMargin =
    variant === "genres"
      ? "mt-5 xl:mt-10 min-[120rem]:mt-12.5"
      : variant === "popular"
        ? "mt-10 md:mt-12 xl:mt-10 min-[120rem]:mt-15"
        : "mt-10 md:mt-12 xl:mt-15 min-[120rem]:mt-20";

  return (
    <>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 xl:gap-20 min-[120rem]:gap-25">
        <div className="flex min-w-0 flex-col gap-2 md:gap-2.5 xl:max-w-248.5 min-[120rem]:max-w-310 min-[120rem]:gap-3.5">
          <h2 className="text-xl font-bold leading-normal text-white min-[375px]:text-2xl md:text-[26px] xl:text-[28px] min-[120rem]:text-[38px]">
            {title}
          </h2>

          {description && (
            <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[120rem]:text-lg">
              {description}
            </p>
          )}
        </div>

        <CategoryNavigation
          onPrevious={() => emblaApi?.scrollPrev()}
          onNext={() => emblaApi?.scrollNext()}
          isAtStart={isAtStart}
          isAtEnd={isAtEnd}
          activeIndex={activeIndex}
          onIndicatorClick={scrollToIndicator}
        />
      </div>

      <div
        ref={emblaRef}
        className={`w-full min-w-0 overflow-hidden ${carouselMargin}`}
      >
        <div className="flex touch-pan-y touch-pinch-zoom gap-4 md:gap-5 min-[120rem]:gap-7.5">
          {categories.map((category) => (
            <CategoryCard key={category.id} {...category} variant={variant} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-6 h-1.25 w-19.75 rounded-full bg-[#333333] lg:hidden">
        <div
          className="absolute left-0 h-full w-5 rounded-full bg-[#E50000]"
          style={{
            left: `${scrollProgress * 100}%`,
            transform: `translateX(-${scrollProgress * 100}%)`,
          }}
        />
      </div>
    </>
  );
};

export default CategoryCarousel;

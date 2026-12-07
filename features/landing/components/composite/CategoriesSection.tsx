"use client";

import { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import CategoryCard from "../primitive/CategoryCard";
import CategoryNavigation from "../primitive/CategoryNavigation";
import { categories } from "../../../../shared/constants/categories";
import useEmblaCarousel from "embla-carousel-react";
const CategoriesSection = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    breakpoints: {
      "(max-width: 1023px)": {
        dragFree: true,
      },
    },
  });
  const t = useTranslations("Categories");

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
  return (
    <section className="mx-auto mt-25 w-full min-w-0 max-w-480 px-4 sm:px-6 md:mt-28 md:px-8 lg:mt-30 lg:px-10 xl:mt-37.5 xl:px-20 min-[120rem]:mt-50 min-[120rem]:px-40.75">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 xl:gap-20 min-[1920px]:gap-25">
        <div className="flex min-w-0 flex-col gap-2 md:gap-2.5 xl:max-w-248.5 min-[1920px]:max-w-310 min-[1920px]:gap-3.5">
          <h2 className="text-xl font-bold leading-normal text-white min-[375px]:text-2xl md:text-[26px] xl:text-[28px] min-[1920px]:text-[38px]">
            {t("title")}
          </h2>

          <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[1920px]:text-lg">
            {t("description")}
          </p>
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
        className="mt-10 w-full min-w-0 overflow-hidden md:mt-12 xl:mt-15 min-[120rem]:mt-20"
      >
        <div className="flex touch-pan-y touch-pinch-zoom gap-4 md:gap-5 min-[120rem]:gap-7.5">
          {categories.map((category) => (
            <CategoryCard key={category.id} {...category} />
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
    </section>
  );
};

export default CategoriesSection;

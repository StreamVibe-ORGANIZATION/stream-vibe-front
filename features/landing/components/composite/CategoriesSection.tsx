"use client";

import { useRef, useState, useEffect } from "react";
import CategoryCard from "../primitive/CategoryCard";
import CategoryNavigation from "../primitive/CategoryNavigation";
import { categories } from "../../constants/categories";

const CategoriesSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const checkScroll = () => {
    const container = scrollRef.current;

    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;

    const progress =
      maxScroll > 1
        ? Math.max(0, Math.min(container.scrollLeft / maxScroll, 1))
        : 0;

    setIsAtStart(container.scrollLeft <= 1);
    setIsAtEnd(container.scrollLeft >= maxScroll - 1);
    setScrollProgress(progress);
    setActiveIndex(Math.round(progress * 3));
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    checkScroll();

    const observer = new ResizeObserver(checkScroll);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const scrollCategories = (direction: "left" | "right") => {
    const container = scrollRef.current;

    if (!container) return;

    const card = container.firstElementChild;

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;

    const distance = cardWidth + gap;

    container.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  };

  const scrollToIndicator = (index: number) => {
    const container = scrollRef.current;

    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;

    container.scrollTo({
      left: (maxScroll / 3) * index,
      behavior: "smooth",
    });
  };

  return (
    <section className="mx-auto mt-25 w-full max-w-480 px-4 sm:px-6 md:mt-28 md:px-8 lg:mt-30 lg:px-10 xl:mt-37.5 xl:px-20 min-[1920px]:mt-50 min-[1920px]:px-40.5">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 xl:gap-20 min-[1920px]:gap-25">
        <div className="flex min-w-0 flex-col gap-2 md:gap-2.5 xl:max-w-248.5 min-[1920px]:max-w-310 min-[1920px]:gap-3.5">
          <h2 className="text-2xl font-bold leading-normal text-white md:text-[26px] xl:text-[28px] min-[1920px]:text-[38px]">
            Explore our wide variety of categories
          </h2>

          <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[1920px]:text-lg">
            Whether you&apos;re looking for a comedy to make you laugh, a drama
            to make you think, or a documentary to learn something new
          </p>
        </div>

        <CategoryNavigation
          onPrevious={() => scrollCategories("left")}
          onNext={() => scrollCategories("right")}
          isAtStart={isAtStart}
          isAtEnd={isAtEnd}
          activeIndex={activeIndex}
          onIndicatorClick={scrollToIndicator}
        />
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="mt-10 flex gap-4 overflow-x-auto [scrollbar-width:none] md:mt-12 md:gap-5 xl:mt-15 min-[1920px]:mt-20 min-[1920px]:gap-7.5"
      >
        {categories.map((category) => (
          <CategoryCard key={category.id} {...category} />
        ))}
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

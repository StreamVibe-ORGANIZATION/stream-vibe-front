"use client";

import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import CategoryNavigation from "@/shared/components/primitive/CategoryNavigation";

interface CarouselProps {
  title: string;
  description?: string;
  children: ReactNode;
  contentClassName?: string;
  indicatorClassName?: string;
  trackClassName?: string;
}

const Carousel = ({
  title,
  description,
  children,
  contentClassName = "mt-5 xl:mt-10 min-[120rem]:mt-12.5",
  indicatorClassName = "mt-6",
  trackClassName = "gap-4 md:gap-5 min-[120rem]:gap-7.5",
}: CarouselProps) => {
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

    if (lastIndex < 1) return;

    emblaApi.scrollTo(Math.round((index / 3) * lastIndex));
  };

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
        className={`w-full min-w-0 overflow-hidden ${contentClassName}`}
      >
        <div className={`flex touch-pan-y touch-pinch-zoom ${trackClassName}`}>
          {children}
        </div>
      </div>

      <div
        className={`relative mx-auto h-1.25 w-19.75 rounded-full bg-[#333333] lg:hidden ${indicatorClassName}`}
      >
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

export default Carousel;

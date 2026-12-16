"use client";

import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Movie } from "@/shared/types/movie";
import CategoryNavigation from "@/shared/components/primitive/CategoryNavigation";
import MovieCard from "../primitive/MovieCard";
import CarouselControls from "../primitive/CarouselControls";

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
  variant?: "default" | "trending";
}

const MovieCarousel = ({
  title,
  movies,
  variant = "default",
}: MovieCarouselProps) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    breakpoints: {
      "(max-width: 1023px)": {
        dragFree: true,
      },
      "(prefers-reduced-motion: reduce)": {
        duration: 0,
      },
    },
  });

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isTrending = variant === "trending";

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
    <section
      className={
        isTrending
          ? "flex w-full min-w-0 flex-col"
          : "flex flex-col gap-5 xl:gap-7.5 2xl:gap-10"
      }
    >
      <div
        className={
          isTrending
            ? "flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10 xl:gap-20 min-[120rem]:gap-25"
            : "flex items-center justify-between gap-3"
        }
      >
        <h2
          className={
            isTrending
              ? "min-w-0 text-xl font-bold leading-normal text-white min-[375px]:text-2xl md:text-[26px] xl:text-[28px] min-[120rem]:text-[38px]"
              : "text-xl font-bold text-white xl:text-2xl 2xl:text-[28px]"
          }
        >
          {title}
        </h2>

        {isTrending ? (
          <CategoryNavigation
            onPrevious={() => emblaApi?.scrollPrev()}
            onNext={() => emblaApi?.scrollNext()}
            isAtStart={isAtStart}
            isAtEnd={isAtEnd}
            activeIndex={activeIndex}
            onIndicatorClick={scrollToIndicator}
          />
        ) : (
          <CarouselControls
            onPrevious={() => emblaApi?.scrollPrev()}
            onNext={() => emblaApi?.scrollNext()}
            isAtStart={isAtStart}
            isAtEnd={isAtEnd}
          />
        )}
      </div>

      <div
        ref={emblaRef}
        className={`w-full min-w-0 overflow-hidden ${
          isTrending ? "mt-5 xl:mt-10 min-[120rem]:mt-12.5" : ""
        }`}
      >
        <div
          className={`flex touch-pan-y touch-pinch-zoom ${
            isTrending
              ? "gap-4 md:gap-5 min-[120rem]:gap-7.5"
              : "gap-4 xl:gap-5 2xl:gap-7.5"
          }`}
        >
          {movies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      </div>

      {isTrending && (
        <div className="relative mx-auto mt-6 h-1.25 w-19.75 rounded-full bg-[#333333] lg:hidden">
          <div
            className="absolute h-full w-5 rounded-full bg-[#E50000]"
            style={{
              left: `${scrollProgress * 100}%`,
              transform: `translateX(-${scrollProgress * 100}%)`,
            }}
          />
        </div>
      )}
    </section>
  );
};

export default MovieCarousel;

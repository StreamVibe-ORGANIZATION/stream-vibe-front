"use client";

import { useState, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { Movie } from "@/shared/types/movie";
import MovieCard from "../primitive/MovieCard";
import CarouselControls from "../primitive/CarouselControls";

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
}

const MovieCarousel = ({ title, movies }: MovieCarouselProps) => {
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
  useEffect(() => {
    if (!emblaApi) return;

    const updateControls = () => {
      setIsAtStart(!emblaApi.canScrollPrev());
      setIsAtEnd(!emblaApi.canScrollNext());
    };

    updateControls();

    emblaApi.on("select", updateControls);
    emblaApi.on("reInit", updateControls);

    return () => {
      emblaApi.off("select", updateControls);
      emblaApi.off("reInit", updateControls);
    };
  }, [emblaApi]);

  return (
    <section className="flex flex-col gap-5 xl:gap-7.5 2xl:gap-10">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-white xl:text-2xl 2xl:text-[28px]">
          {title}
        </h2>

        <CarouselControls
          onPrevious={() => emblaApi?.scrollPrev()}
          onNext={() => emblaApi?.scrollNext()}
          isAtStart={isAtStart}
          isAtEnd={isAtEnd}
        />
      </div>

      <div ref={emblaRef} className="w-full min-w-0 overflow-hidden">
        <div className="flex touch-pan-y touch-pinch-zoom gap-4 xl:gap-5 2xl:gap-7.5">
          {movies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MovieCarousel;

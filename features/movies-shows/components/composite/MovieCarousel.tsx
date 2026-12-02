"use client";

import { useRef, useState, useEffect } from "react";
import type { Movie } from "../../../landing/constants/categories";
import MovieCard from "../primitive/MovieCard";
import CarouselControls from "../primitive/CarouselControls";

interface MovieCarouselProps {
  title: string;
  movies: Movie[];
}

const MovieCarousel = ({ title, movies }: MovieCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);

  const [isAtStart, setIsAtStart] = useState(true);
  const [isAtEnd, setIsAtEnd] = useState(true);

  const checkScroll = () => {
    const container = scrollRef.current;

    if (!container) return;

    setIsAtStart(container.scrollLeft <= 1);

    setIsAtEnd(
      container.scrollLeft + container.clientWidth >= container.scrollWidth - 1,
    );
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    checkScroll();

    const observer = new ResizeObserver(checkScroll);
    observer.observe(container);

    return () => {
      observer.disconnect();

      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
    };
  }, [movies]);

  const scrollMovies = (direction: "left" | "right") => {
    const container = scrollRef.current;

    if (!container || animationRef.current !== null) return;

    const card = container.firstElementChild;

    if (!card) return;

    const cardWidth = card.getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(container).columnGap) || 0;

    const distance = cardWidth + gap;

    const start = container.scrollLeft;

    const maxScroll = container.scrollWidth - container.clientWidth;

    const target = Math.max(
      0,
      Math.min(
        maxScroll,
        start + (direction === "right" ? distance : -distance),
      ),
    );

    const duration = 800;
    const startTime = performance.now();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      container.scrollLeft = target;
      checkScroll();
      return;
    }

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const ease = 1 - Math.pow(1 - progress, 3);

      container.scrollLeft = start + (target - start) * ease;

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        animationRef.current = null;
        checkScroll();
      }
    };

    animationRef.current = requestAnimationFrame(animate);
  };

  return (
    <section className="flex flex-col gap-5 xl:gap-7.5 2xl:gap-10">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-white xl:text-2xl 2xl:text-[28px]">
          {title}
        </h2>

        <CarouselControls
          onPrevious={() => scrollMovies("left")}
          onNext={() => scrollMovies("right")}
          isAtStart={isAtStart}
          isAtEnd={isAtEnd}
        />
      </div>

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className="flex gap-4 overflow-x-auto [scrollbar-width:none] xl:gap-5 2xl:gap-7.5"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} {...movie} />
        ))}
      </div>
    </section>
  );
};

export default MovieCarousel;

"use client";

import { useRef, useState, type TouchEvent } from "react";
import { useTranslations } from "next-intl";
import { featuredMovies } from "../constants/featuredMovies";
import MovieHeroActions from "../primitive/MovieHeroActions";
import HeroCarouselControls from "../primitive/HeroCarouselControls";
import Image from "next/image";

const MovieHero = () => {
  const t = useTranslations("MovieHero");

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const activeMovie = featuredMovies[activeIndex];
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredMovies.length);
  };

  const handlePrevious = () => {
    setActiveIndex(
      (prev) => (prev - 1 + featuredMovies.length) % featuredMovies.length,
    );
  };

  const handleIndicatorClick = (index: number) => {
    setActiveIndex(index);
  };
  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (!touchStart.current) return;

    const distanceX = touchStart.current.x - event.changedTouches[0].clientX;

    const distanceY = touchStart.current.y - event.changedTouches[0].clientY;

    touchStart.current = null;

    if (
      Math.abs(distanceX) < 50 ||
      Math.abs(distanceX) <= Math.abs(distanceY)
    ) {
      return;
    }

    if (distanceX > 0) {
      handleNext();
    } else {
      handlePrevious();
    }
  };

  return (
    <section
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
      className="relative flex min-h-117 w-full flex-col justify-end overflow-hidden rounded-xl bg-[#141414] px-6 pt-6 pb-4 sm:min-h-125 md:min-h-137.5 md:px-8 lg:min-h-155 lg:px-10 lg:pt-10 xl:min-h-177.25 min-[120rem]:min-h-208.75 min-[120rem]:px-12.5 min-[120rem]:pt-12.5 min-[120rem]:pb-5 "
    >
      {featuredMovies.map((movie, index) => (
        <div
          key={movie.id}
          aria-hidden="true"
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
            index === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          <picture>
            <source media="(min-width: 120rem)" srcSet={movie.desktopImage} />

            <source media="(min-width: 48rem)" srcSet={movie.laptopImage} />

            <Image
              src={movie.mobileImage}
              alt=""
              fill
              className="object-cover object-center min-[120rem]:object-top"
            />
          </picture>

          {index !== 0 && (
            <div className="absolute inset-0 bg-linear-to-t from-[#141414] via-black/25 to-transparent" />
          )}
        </div>
      ))}

      <div className="relative z-10 flex flex-col gap-5 lg:gap-6 min-[120rem]:gap-7.5">
        <div
          key={activeMovie.id}
          className="flex animate-[hero-fade-in_700ms_ease-in-out] flex-col items-center gap-1 text-center xl:gap-0.5 xl:px-30 min-[120rem]:gap-1 motion-reduce:animate-none"
        >
          <h1 className="text-2xl leading-normal font-bold text-white md:text-[28px] xl:text-[30px] min-[120rem]:text-[38px]">
            {t(activeMovie.titleKey)}
          </h1>

          <p className="hidden text-sm leading-normal font-medium text-[#999999] md:block xl:text-base min-[120rem]:text-lg">
            {t(activeMovie.descriptionKey)}
          </p>
        </div>

        <MovieHeroActions />
      </div>

      <div className="relative z-10 hidden md:mt-8 md:block xl:mt-10 min-[120rem]:mt-12.5">
        <HeroCarouselControls
          activeIndex={activeIndex}
          totalSlides={featuredMovies.length}
          onNext={handleNext}
          onPrevious={handlePrevious}
          onIndicatorClick={handleIndicatorClick}
        />
      </div>
    </section>
  );
};

export default MovieHero;

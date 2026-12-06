import { getTranslations } from "next-intl/server";
import MovieHeroActions from "../primitive/MovieHeroActions";
import HeroCarouselControls from "../primitive/HeroCarouselControls";

const MovieHero = async () => {
  const t = await getTranslations("MovieHero");

  return (
    <section className="relative flex min-h-117 w-full flex-col justify-end overflow-hidden rounded-xl bg-[#141414] px-6 pt-6 pb-4 sm:min-h-125 md:min-h-137.5 md:px-8 lg:min-h-155 lg:px-10 lg:pt-10 xl:min-h-177.25 min-[120rem]:min-h-208.75 min-[120rem]:px-12.5 min-[120rem]:pt-12.5 min-[120rem]:pb-5">
      <div className="absolute inset-0 bg-[url('/images/movies-shows/hero/hero-bg.svg')] bg-cover bg-center bg-no-repeat md:bg-[url('/images/movies-shows/hero/hero-bg-laptop.png')] min-[120rem]:bg-[url('/images/movies-shows/hero/hero-bg-desktop.png')] min-[120rem]:bg-top" />

      <div className="relative z-10 flex flex-col gap-5 lg:gap-6 min-[120rem]:gap-7.5">
        <div className="flex flex-col items-center gap-1 text-center xl:gap-0.5 xl:px-30 min-[120rem]:gap-1">
          <h1 className="text-2xl leading-normal font-bold text-white md:text-[28px] xl:text-[30px] min-[120rem]:text-[38px]">
            {t("title")}
          </h1>

          <p className="hidden text-sm leading-normal font-medium text-[#999999] md:block xl:text-base min-[120rem]:text-lg">
            {t("description")}
          </p>
        </div>

        <MovieHeroActions />
      </div>

      <div className="relative z-10 hidden md:mt-8 md:block xl:mt-10 min-[120rem]:mt-12.5">
        <HeroCarouselControls />
      </div>
    </section>
  );
};

export default MovieHero;

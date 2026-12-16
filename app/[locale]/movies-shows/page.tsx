import { setRequestLocale, getTranslations } from "next-intl/server";
import MovieHero from "@/features/movies-shows/components/composite/MovieHero";
import MediaTabs from "@/features/movies-shows/components/primitive/MediaTabs";
import OurGenresSection from "@/features/movies-shows/components/composite/OurGenresSection";
import PopularTop10Section from "@/features/movies-shows/components/composite/PopularTop10Section";
import TrendingNowSection from "@/features/movies-shows/components/composite/TrendingNowSection";
import NewReleasesSection from "@/features/movies-shows/components/composite/NewReleasesSection";
import MustWatchMoviesSection from "@/features/movies-shows/components/composite/MustWatchMoviesSection";
interface MoviesShowsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

const MoviesShowsPage = async ({ params }: MoviesShowsPageProps) => {
  const { locale } = await params;

  setRequestLocale(locale);

  const t = await getTranslations("MediaTabs");

  return (
    <main className="mx-auto w-full max-w-480 px-4 pt-10 sm:px-6 md:px-8 lg:px-10 xl:px-20 min-[120rem]:px-40 min-[120rem]:pt-12.5">
      <MovieHero />

      <MediaTabs />

      <div className="relative mt-12.5 flex w-full min-w-0 flex-col lg:rounded-xl lg:p-6 lg:ring-1 lg:ring-inset lg:ring-[#262626] xl:gap-20 xl:p-10 min-[120rem]:mt-45 min-[120rem]:gap-12.5 min-[120rem]:p-12.5 min-[120rem]:mb-5">
        <span className="absolute -top-5 left-6 hidden min-w-23.75 items-center justify-center rounded-md bg-[#E50000] px-5 py-2 text-base font-semibold leading-normal text-white lg:inline-flex xl:left-10 min-[120rem]:left-12.5">
          {t("movies")}
        </span>

        <OurGenresSection />
        <PopularTop10Section />
        <TrendingNowSection />
        <NewReleasesSection />
        <MustWatchMoviesSection />
      </div>
    </main>
  );
};

export default MoviesShowsPage;

import { setRequestLocale } from "next-intl/server";
import MovieHero from "@/features/movies-shows/components/composite/MovieHero";
import MediaTabs from "@/features/movies-shows/components/primitive/MediaTabs";
import OurGenresSection from "@/features/movies-shows/components/composite/OurGenresSection";
interface MoviesShowsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

const MoviesShowsPage = async ({ params }: MoviesShowsPageProps) => {
  const { locale } = await params;

  setRequestLocale(locale);

  return (
    <main className="mx-auto w-full max-w-480 px-4 pt-10 sm:px-6 md:px-8 lg:px-10 xl:px-20 min-[120rem]:px-40.75 min-[120rem]:pt-12.5">
      <MovieHero />
      <MediaTabs />
      <OurGenresSection />
    </main>
  );
};

export default MoviesShowsPage;

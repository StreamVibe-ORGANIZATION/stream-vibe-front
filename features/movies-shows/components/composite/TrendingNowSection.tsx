import { useTranslations } from "next-intl";
import Carousel from "@/shared/components/composite/Carousel";
import TrendingMovieCard from "../primitive/TrendingMovieCard";
import { trendingMovies } from "../constants/trendingMovies";

const TrendingNowSection = () => {
  const t = useTranslations("TrendingNow");

  return (
    <section className="mt-12.5 min-w-0 xl:mt-0 min-[120rem]:mt-12.5">
      <Carousel
        title={t("title")}
        contentClassName="mt-14 md:mt-8 xl:mt-10 min-[120rem]:mt-12.5"
        indicatorClassName="mt-5"
        trackClassName="gap-4 md:gap-5"
      >
        {trendingMovies.map((movie) => (
          <TrendingMovieCard
            key={movie.id}
            title={movie.title}
            poster={movie.poster}
            duration={movie.duration}
            views={movie.views}
          />
        ))}
      </Carousel>
    </section>
  );
};

export default TrendingNowSection;

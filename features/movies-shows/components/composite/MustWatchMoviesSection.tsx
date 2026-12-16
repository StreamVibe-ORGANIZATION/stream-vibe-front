import { useTranslations } from "next-intl";
import Carousel from "@/shared/components/composite/Carousel";
import MustWatchMovieCard from "../primitive/MustWatchMovieCard";
import { mustWatchMovies } from "../constants/mustWatchMovies";

const MustWatchMoviesSection = () => {
  const t = useTranslations("MustWatchMovies");

  return (
    <section className="mt-12.5 min-w-0 xl:mt-0 min-[120rem]:mt-12.5">
      <Carousel
        title={t("title")}
        contentClassName="mt-5 xl:mt-10 min-[120rem]:mt-12.5"
        indicatorClassName="mt-5"
        trackClassName="gap-4 md:gap-5"
      >
        {mustWatchMovies.map((movie) => (
          <MustWatchMovieCard
            key={movie.id}
            title={movie.title}
            poster={movie.poster}
            duration={movie.duration}
            rating={movie.rating}
            reviews={movie.reviews}
          />
        ))}
      </Carousel>
    </section>
  );
};

export default MustWatchMoviesSection;

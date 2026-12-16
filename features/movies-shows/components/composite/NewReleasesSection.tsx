import { useTranslations } from "next-intl";
import Carousel from "@/shared/components/composite/Carousel";
import NewReleaseCard from "../primitive/NewReleaseCard";
import { newReleaseMovies } from "../constants/newReleaseMovies";

const NewReleasesSection = () => {
  const t = useTranslations("NewReleases");

  return (
    <section className="mt-12.5 min-w-0 xl:mt-0 min-[120rem]:mt-12.5">
      <Carousel
        title={t("title")}
        contentClassName="mt-5 xl:mt-10 min-[120rem]:mt-12.5"
        indicatorClassName="mt-5"
        trackClassName="gap-5"
      >
        {newReleaseMovies.map((movie) => (
          <NewReleaseCard
            key={movie.id}
            title={movie.title}
            poster={movie.poster}
            releaseDate={movie.releaseDate}
          />
        ))}
      </Carousel>
    </section>
  );
};

export default NewReleasesSection;

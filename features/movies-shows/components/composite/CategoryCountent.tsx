import type { Category } from "../../../landing/constants/categories";
import GenreNavigation from "../primitive/GenreNavigation";
import MovieCarousel from "./MovieCarousel";

interface CategoryContentProps {
  category: Category;
}

const CategoryContent = ({ category }: CategoryContentProps) => {
  const popularMovies = [...category.movies].sort((a, b) => b.views - a.views);

  const topRatedMovies = [...category.movies].sort(
    (a, b) => b.rating - a.rating,
  );

  const sections = [
    {
      id: 1,
      title: "Popular Movies",
      movies: popularMovies,
    },
    {
      id: 2,
      title: "Trending Now",
      movies: category.movies,
    },
    {
      id: 3,
      title: "Top Rated",
      movies: topRatedMovies,
    },
    {
      id: 4,
      title: "New Releases",
      movies: [...category.movies].reverse(),
    },
  ];

  return (
    <main className="mx-auto flex w-full max-w-480 flex-col gap-6 px-4 py-6 xl:gap-8 xl:px-20 xl:py-8 2xl:gap-10 2xl:px-40 2xl:py-10">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl font-bold text-white xl:text-2xl 2xl:text-[28px]">
          Explore Movies & Shows
        </h1>

        <p className="text-xs text-[#999999] xl:text-sm 2xl:text-base">
          Discover movies from your favorite genres.
        </p>
      </div>

      <GenreNavigation activeGenre={category.slug} />

      <h2 className="text-xl font-bold text-white xl:text-2xl 2xl:text-[28px]">
        {category.name} Movies
      </h2>

      {sections.map((section) => (
        <MovieCarousel
          key={`${category.slug}-${section.id}`}
          title={section.title}
          movies={section.movies}
        />
      ))}
    </main>
  );
};

export default CategoryContent;

import type { Movie } from "@/shared/types/movie";
import { categories } from "@/shared/constants/categories";

export const getMovies = async (): Promise<Movie[]> => {
  return categories.flatMap((category) => category.movies);
};

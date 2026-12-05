import type { Movie } from "../types/movie";

export const getMovies = async (): Promise<Movie[]> => {
  return [
    { id: 1, title: "Batman" },
    { id: 2, title: "Interstellar" },
    { id: 3, title: "Avengers" },
  ];
};

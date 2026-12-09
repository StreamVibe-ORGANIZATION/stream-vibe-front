import type { Movie } from "./movie";

export interface Category {
  id: number;
  name: string;
  slug: string;
  images: string[];
  movies: Movie[];
}

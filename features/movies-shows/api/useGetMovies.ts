"use client";

import { useQuery } from "@tanstack/react-query";
import { getMovies } from "./getMovies";

export const useGetMovies = () => {
  return useQuery({
    queryKey: ["movies"],
    queryFn: getMovies,
  });
};

import Image from "next/image";
import type { Movie } from "../../../landing/constants/categories";

const MovieCard = ({ title, poster, duration, views, rating }: Movie) => {
  return (
    <article className="group w-[calc((100%-16px)/2)] min-w-0 shrink-0 rounded-[10px] bg-[#1A1A1A] p-3 ring-1 ring-inset ring-[#262626] transition-shadow duration-300 hover:ring-[#E50000] md:w-[calc((100%-32px)/3)] xl:w-[calc((100%-40px)/3)] xl:p-4 2xl:w-[calc((100%-60px)/3)] 2xl:rounded-xl 2xl:p-5">
      <Image
        src={`/images/landing/categories/${poster}`}
        alt={title}
        width={300}
        height={400}
        className="h-36 w-full rounded-md object-cover md:h-44 xl:h-48 2xl:h-56 2xl:rounded-[10px]"
      />

      <h3 className="mt-2 text-sm font-semibold text-white transition-colors duration-300 group-hover:text-[#E50000] xl:text-base 2xl:text-lg">
        {title}
      </h3>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-[#999999] xl:text-sm">
        <span>{duration}</span>
        <span>{views.toLocaleString("en-US")} views</span>
      </div>

      <div className="mt-2 flex items-center gap-1 text-sm">
        <span className="text-[#E50000]">★</span>
        <span className="text-[#999999]">{rating}/10</span>
      </div>
    </article>
  );
};

export default MovieCard;

import Image from "next/image";

interface TrendingMovieCardProps {
  title: string;
  poster: string;
  duration: string;
  views: string;
}

const TrendingMovieCard = ({
  title,
  poster,
  duration,
  views,
}: TrendingMovieCardProps) => {
  return (
    <article className="flex w-[181.6px] shrink-0 flex-col gap-3 rounded-[10px] bg-[#1A1A1A] p-3 ring-1 ring-inset ring-[#262626]">
      <Image
        src={poster}
        alt={title}
        width={320}
        height={348}
        className="h-[195px] w-full rounded-[10px] object-cover"
      />

      <div className="flex items-center justify-between">
        <div className="flex h-7 w-[84px] items-center gap-0.5 rounded-full bg-[#141414] py-1 pr-2 pl-1 ring-1 ring-inset ring-[#262626]">
          <Image
            src="/images/movies-shows/watch-movies/clock.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />

          <span className="whitespace-nowrap text-xs font-medium text-[#999999]">
            {duration}
          </span>
        </div>

        <div className="flex h-7 w-[51px] items-center gap-1 rounded-full bg-[#141414] py-1 pr-2 pl-1 ring-1 ring-inset ring-[#262626]">
          <Image
            src="/images/movies-shows/trending-now/trending-eye.svg"
            alt=""
            width={20}
            height={20}
            className="shrink-0"
          />

          <span className="whitespace-nowrap text-xs font-medium text-[#999999]">
            {views}
          </span>
        </div>
      </div>
    </article>
  );
};

export default TrendingMovieCard;

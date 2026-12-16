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
    <article className="flex w-[181.6px] min-w-0 shrink-0 flex-col gap-3 rounded-[10px] bg-[#1A1A1A] p-3 ring-1 ring-inset ring-[#262626] md:w-50 lg:w-54 lg:gap-4 lg:p-4 xl:w-[calc((100%-80px)/5)] min-[120rem]:gap-5 min-[120rem]:rounded-xl min-[120rem]:p-5">
      <Image
        src={poster}
        alt={title}
        width={244}
        height={281}
        className="h-[195px] w-full rounded-[10px] object-cover md:h-54 lg:h-55 xl:h-58 min-[120rem]:h-[281px] min-[120rem]:rounded-xl"
      />

      <div className="flex items-center justify-between">
        <div className="flex h-7 w-[84px] shrink-0 items-center gap-0.5 rounded-full bg-[#141414] py-1 pr-2 pl-1 ring-1 ring-inset ring-[#262626] xl:w-auto min-[120rem]:h-9 min-[120rem]:w-28 min-[120rem]:py-1.5 min-[120rem]:pr-2.5 min-[120rem]:pl-1.5">
          <Image
            src="/images/movies-shows/watch-movies/clock.svg"
            alt=""
            width={20}
            height={20}
            className="size-5 shrink-0 min-[120rem]:size-6"
          />

          <span className="whitespace-nowrap text-xs font-medium text-[#999999] min-[120rem]:text-base">
            {duration}
          </span>
        </div>

        <div className="flex h-7 min-w-[51px] shrink-0 items-center justify-center gap-1 rounded-full bg-[#141414] py-1 pr-2 pl-1 ring-1 ring-inset ring-[#262626] min-[120rem]:h-9 min-[120rem]:py-1.5 min-[120rem]:pr-2.5 min-[120rem]:pl-1.5">
          <Image
            src="/images/movies-shows/trending-now/trending-eye.svg"
            alt=""
            width={20}
            height={20}
            className="size-5 shrink-0 min-[120rem]:size-6"
          />

          <span className="whitespace-nowrap text-xs font-medium text-[#999999] min-[120rem]:text-base">
            {views}
          </span>
        </div>
      </div>
    </article>
  );
};

export default TrendingMovieCard;

import Image from "next/image";

interface MustWatchMovieCardProps {
  title: string;
  poster: string;
  duration: string;
  rating: number;
  reviews: string;
}

const MustWatchMovieCard = ({
  title,
  poster,
  duration,
  rating,
  reviews,
}: MustWatchMovieCardProps) => {
  return (
    <article className="flex w-[231px] min-w-0 shrink-0 flex-col gap-3 rounded-[10px] bg-[#1A1A1A] p-3 ring-1 ring-inset ring-[#262626] md:w-[260px] lg:gap-4 lg:p-4 xl:w-[285px] min-[120rem]:w-[359.5px] min-[120rem]:gap-5 min-[120rem]:rounded-xl min-[120rem]:p-5">
      <Image
        src={poster}
        alt={title}
        width={320}
        height={404}
        className="h-[235px] w-full rounded-[10px] object-cover md:h-[290px] xl:h-[324px] min-[120rem]:h-[404px] min-[120rem]:rounded-xl"
      />

      <div className="flex items-center justify-between gap-0.5">
        <div className="flex h-8 shrink-0 items-center gap-0.5 rounded-full bg-[#141414] py-1.5 pr-2.5 pl-1.5 ring-1 ring-inset ring-[#262626] min-[120rem]:h-9">
          <Image
            src="/images/movies-shows/watch-movies/clock.svg"
            alt=""
            width={24}
            height={24}
            className="size-5 shrink-0 min-[120rem]:size-6"
          />

          <span className="whitespace-nowrap text-xs font-medium leading-[18px] text-[#999999] min-[120rem]:text-base">
            {duration}
          </span>
        </div>

        <div className="flex h-[30px] shrink-0 items-center gap-1 rounded-full bg-[#141414] px-2 py-1.5 ring-1 ring-inset ring-[#262626] xl:px-2.5 min-[120rem]:h-[33px]">
          <div className="flex items-center gap-px" aria-label={`${rating}/5`}>
            {Array.from({ length: 5 }, (_, index) => (
              <Image
                key={index}
                src={
                  rating - index === 0.5
                    ? "/images/movies-shows/watch-movies/half-star.svg"
                    : "/images/movies-shows/watch-movies/red-star.svg"
                }
                alt=""
                width={18}
                height={18}
                className={`size-3.5 shrink-0 min-[120rem]:size-[18px] ${
                  rating <= index ? "grayscale" : ""
                }`}
              />
            ))}
          </div>

          <span className="whitespace-nowrap text-xs font-medium leading-[18px] text-[#999999] min-[120rem]:text-base min-[120rem]:leading-[21px]">
            {reviews}
          </span>
        </div>
      </div>
    </article>
  );
};

export default MustWatchMovieCard;

import Image from "next/image";
import { useTranslations } from "next-intl";

const MovieHeroActions = () => {
  const t = useTranslations("MovieHero");

  const actions = [
    {
      id: "add",
      icon: "plus-icon.svg",
      width: 14,
      height: 14,
      className: "w-3.5 min-[1920px]:w-4",
    },
    {
      id: "like",
      icon: "like-icon.svg",
      width: 22,
      height: 20,
      className: "w-5.5 min-[1920px]:w-6.25",
    },
    {
      id: "sound",
      icon: "sound-icon.svg",
      width: 22,
      height: 20,
      className: "w-5.5 min-[1920px]:w-6.25",
    },
  ] as const;

  return (
    <div className="flex w-full flex-col items-center justify-center gap-5 md:flex-row">
      <button
        type="button"
        className="flex h-13 w-full cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#E50000] px-5 py-3.5 text-sm font-semibold leading-[1.53] whitespace-nowrap text-white transition-colors duration-300 hover:bg-[#B90000] md:w-auto min-[1920px]:h-14 min-[1920px]:px-6 min-[1920px]:text-lg"
      >
        <Image
          src="/images/shared/play-icon.svg"
          alt=""
          width={16}
          height={17}
          className="h-auto w-4 shrink-0 min-[1920px]:w-4.5"
        />

        {t("playNow")}
      </button>

      <div className="flex shrink-0 items-center gap-2 min-[1920px]:gap-2.5">
        {actions.map((action) => (
          <button
            key={action.id}
            type="button"
            aria-label={t(action.id)}
            className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#262626] bg-[#0F0F0F] transition-colors duration-300 hover:bg-[#262626] min-[1920px]:size-14"
          >
            <Image
              src={`/images/movies-shows/icons/${action.icon}`}
              alt=""
              width={action.width}
              height={action.height}
              className={`h-auto ${action.className}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default MovieHeroActions;

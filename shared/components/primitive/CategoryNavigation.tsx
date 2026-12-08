import Image from "next/image";
import { useTranslations } from "next-intl";

interface CategoryNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  isAtStart: boolean;
  isAtEnd: boolean;
  activeIndex: number;
  onIndicatorClick: (index: number) => void;
}

const CategoryNavigation = ({
  onPrevious,
  onNext,
  isAtStart,
  isAtEnd,
  activeIndex,
  onIndicatorClick,
}: CategoryNavigationProps) => {
  const t = useTranslations("Categories");

  return (
    <div className="hidden shrink-0 items-center gap-2 rounded-[10px] border border-[#1F1F1F] bg-[#0F0F0F] p-2 lg:flex xl:gap-3 xl:p-3 min-[1920px]:gap-4 min-[1920px]:rounded-xl min-[1920px]:p-4">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isAtStart}
        aria-label={t("previous")}
        className="flex size-10 cursor-pointer items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A] transition-all duration-300 ease-in-out enabled:hover:border-[#E50000] enabled:hover:bg-[#E50000] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 xl:size-11 min-[1920px]:size-14 min-[1920px]:rounded-lg"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={15}
          height={14}
          className="h-auto w-3.75 rotate-180 min-[1920px]:w-4.375"
        />
      </button>

      <div className="flex h-1 w-17.25 gap-0.75 min-[1920px]:w-20.25">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            type="button"
            onClick={() => onIndicatorClick(index)}
            disabled={isAtStart && isAtEnd}
            aria-label={t("scrollPosition", {
              position: index + 1,
            })}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`cursor-pointer rounded-full transition-all duration-300 ease-in-out disabled:cursor-default ${
              activeIndex === index
                ? "w-4.5 bg-[#E50000] min-[1920px]:w-5.75"
                : "w-3.5 bg-[#333333] enabled:hover:bg-[#E50000]/60 min-[1920px]:flex-1"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isAtEnd}
        aria-label={t("next")}
        className="flex size-10 cursor-pointer items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A] transition-all duration-300 ease-in-out enabled:hover:border-[#E50000] enabled:hover:bg-[#E50000] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 xl:size-11 min-[1920px]:size-14 min-[1920px]:rounded-lg"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={15}
          height={14}
          className="h-auto w-3.75 min-[1920px]:w-4.375"
        />
      </button>
    </div>
  );
};

export default CategoryNavigation;

import Image from "next/image";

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
  return (
    <div className="hidden shrink-0 items-center gap-3 rounded-[10px] border border-[#1F1F1F] bg-[#0F0F0F] p-3 xl:flex 2xl:gap-4 2xl:rounded-xl 2xl:p-4">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isAtStart}
        aria-label="Previous categories"
        className="flex size-11 cursor-pointer items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A] transition-all duration-300 ease-in-out enabled:hover:border-[#E50000] enabled:hover:bg-[#E50000] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 2xl:size-14 2xl:rounded-lg"
      >
        <div className="flex size-6 items-center justify-center 2xl:size-7">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[13.5px] w-3.75 rotate-180 2xl:h-[15.75px] 2xl:w-4.375"
          />
        </div>
      </button>

      <div className="flex h-1 w-17.25 gap-0.75 2xl:w-20.25">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            type="button"
            onClick={() => onIndicatorClick(index)}
            disabled={isAtStart && isAtEnd}
            aria-label={`Scroll to position ${index + 1}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={`cursor-pointer rounded-full transition-all duration-300 ease-in-out disabled:cursor-default ${
              activeIndex === index
                ? "w-4.5 bg-[#E50000] 2xl:w-5.75"
                : "w-3.5 bg-[#333333] enabled:hover:bg-[#E50000]/60 2xl:flex-1"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={isAtEnd}
        aria-label="Next categories"
        className="flex size-11 cursor-pointer items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A] transition-all duration-300 ease-in-out enabled:hover:border-[#E50000] enabled:hover:bg-[#E50000] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 2xl:size-14 2xl:rounded-lg"
      >
        <div className="flex size-6 items-center justify-center 2xl:size-7">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[13.5px] w-3.75 2xl:h-[15.75px] 2xl:w-4.375"
          />
        </div>
      </button>
    </div>
  );
};

export default CategoryNavigation;

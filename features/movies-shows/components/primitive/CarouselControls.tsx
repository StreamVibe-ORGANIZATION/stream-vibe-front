import Image from "next/image";

interface CarouselControlsProps {
  onPrevious: () => void;
  onNext: () => void;
  isAtStart: boolean;
  isAtEnd: boolean;
}

const CarouselControls = ({
  onPrevious,
  onNext,
  isAtStart,
  isAtEnd,
}: CarouselControlsProps) => {
  return (
    <div className="flex shrink-0 items-center gap-2 xl:gap-3 2xl:gap-4">
      <button
        type="button"
        onClick={onPrevious}
        disabled={isAtStart}
        aria-label="Previous movies"
        className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#262626] bg-[#1A1A1A] transition-all duration-300 ease-in-out enabled:hover:border-[#E50000] enabled:hover:bg-[#E50000] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 xl:size-11 2xl:size-14"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={15}
          height={14}
          className="w-3.75 rotate-180 2xl:w-4.375"
        />
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={isAtEnd}
        aria-label="Next movies"
        className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#262626] bg-[#1A1A1A] transition-all duration-300 ease-in-out enabled:hover:border-[#E50000] enabled:hover:bg-[#E50000] enabled:active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 xl:size-11 2xl:size-14"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={15}
          height={14}
          className="w-3.75 2xl:w-4.375"
        />
      </button>
    </div>
  );
};

export default CarouselControls;

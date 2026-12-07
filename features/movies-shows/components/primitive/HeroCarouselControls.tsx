import Image from "next/image";
import { useTranslations } from "next-intl";

interface HeroCarouselControlsProps {
  activeIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrevious: () => void;
  onIndicatorClick: (index: number) => void;
}

const HeroCarouselControls = ({
  activeIndex,
  totalSlides,
  onNext,
  onPrevious,
  onIndicatorClick,
}: HeroCarouselControlsProps) => {
  const t = useTranslations("MovieHero");

  return (
    <div className="hidden w-full items-center justify-between md:flex">
      <button
        type="button"
        onClick={onPrevious}
        aria-label={t("previous")}
        className="flex size-12 cursor-pointer items-center justify-center rounded-lg border border-[#1F1F1F] bg-[#0F0F0F] transition-colors duration-300 hover:bg-[#262626] min-[120rem]:size-14"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={14}
          height={13}
          className="h-auto w-4 rotate-180 min-[120rem]:w-4.75"
        />
      </button>

      <div className="flex items-center gap-0.75">
        {Array.from({ length: totalSlides }, (_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onIndicatorClick(index)}
            aria-label={t("goToSlide", { number: index + 1 })}
            aria-current={activeIndex === index ? "true" : undefined}
            className="flex h-6 cursor-pointer items-center"
          >
            <span
              className={`h-1 rounded-full transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                activeIndex === index
                  ? "w-5.75 bg-[#E50000]"
                  : "w-[16.33px] bg-[#333333]"
              }`}
            />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={onNext}
        aria-label={t("next")}
        className="flex size-12 cursor-pointer items-center justify-center rounded-lg border border-[#1F1F1F] bg-[#0F0F0F] transition-colors duration-300 hover:bg-[#262626] min-[120rem]:size-14"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={14}
          height={13}
          className="h-auto w-4 min-[120rem]:w-4.75"
        />
      </button>
    </div>
  );
};

export default HeroCarouselControls;

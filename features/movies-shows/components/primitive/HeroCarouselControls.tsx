import Image from "next/image";

const HeroCarouselControls = () => {
  return (
    <div className="hidden w-full items-center justify-between md:flex">
      <button
        type="button"
        className="flex size-12 cursor-pointer items-center justify-center rounded-lg border border-[#1F1F1F] bg-[#0F0F0F] transition-colors duration-300 hover:bg-[#262626] min-[1920px]:size-14"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={14}
          height={13}
          className="h-auto w-4 rotate-180 min-[1920px]:w-4.75"
        />
      </button>

      <div className="flex items-center gap-0.75">
        {Array.from({ length: 4 }, (_, index) => (
          <span
            key={index}
            className={`h-1 rounded-full ${
              index === 0 ? "w-5.75 bg-[#E50000]" : "w-[16.33px] bg-[#333333]"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        className="flex size-12 cursor-pointer items-center justify-center rounded-lg border border-[#1F1F1F] bg-[#0F0F0F] transition-colors duration-300 hover:bg-[#262626] min-[1920px]:size-14"
      >
        <Image
          src="/images/landing/right-arrow.svg"
          alt=""
          width={14}
          height={13}
          className="h-auto w-4 min-[1920px]:w-4.75"
        />
      </button>
    </div>
  );
};

export default HeroCarouselControls;

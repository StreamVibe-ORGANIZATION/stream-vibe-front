import Image from "next/image";

const CategoryNavigation = () => {
  return (
    <div className="hidden shrink-0 items-center gap-3 rounded-[10px] border border-[#1F1F1F] bg-[#0F0F0F] p-3 xl:flex 2xl:gap-4 2xl:rounded-xl 2xl:p-4">
      <div className="flex size-11 items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A] 2xl:size-14 2xl:rounded-lg">
        <div className="flex size-6 items-center justify-center 2xl:size-7">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[13.5px] w-3.75 rotate-180 2xl:h-[15.75px] 2xl:w-4.375"
          />
        </div>
      </div>

      <div className="flex h-1 w-17.25 gap-0.75 2xl:w-20.25">
        <div className="w-4.5 rounded-full bg-[#E50000] 2xl:w-5.75" />
        <div className="w-3.5 rounded-full bg-[#333333] 2xl:flex-1" />
        <div className="w-3.5 rounded-full bg-[#333333] 2xl:flex-1" />
        <div className="w-3.5 rounded-full bg-[#333333] 2xl:flex-1" />
      </div>

      <div className="flex size-11 items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A] 2xl:size-14 2xl:rounded-lg">
        <div className="flex size-6 items-center justify-center 2xl:size-7">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[13.5px] w-3.75 2xl:h-[15.75px] 2xl:w-4.375"
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryNavigation;

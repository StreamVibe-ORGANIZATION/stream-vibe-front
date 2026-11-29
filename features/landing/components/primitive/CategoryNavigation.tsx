import Image from "next/image";

const CategoryNavigation = () => {
  return (
    <div className="hidden shrink-0 items-center gap-3 rounded-[10px] border border-[#1F1F1F] bg-[#0F0F0F] p-3 xl:flex">
      <div className="flex size-11 items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A]">
        <div className="flex size-6 items-center justify-center">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[13.5px] w-3.75 rotate-180"
          />
        </div>
      </div>

      <div className="flex h-1 w-17.25 gap-0.75">
        <div className="w-4.5 rounded-full bg-[#E50000]" />
        <div className="w-3.5 rounded-full bg-[#333333]" />
        <div className="w-3.5 rounded-full bg-[#333333]" />
        <div className="w-3.5 rounded-full bg-[#333333]" />
      </div>

      <div className="flex size-11 items-center justify-center rounded-md border border-[#1F1F1F] bg-[#1A1A1A]">
        <div className="flex size-6 items-center justify-center">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[13.5px] w-3.75"
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryNavigation;

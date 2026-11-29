import Image from "next/image";
import type { Category } from "../../constants/categories";

const CategoryCard = ({ name, images }: Category) => {
  return (
    <div className="w-[178.4px] shrink-0 overflow-hidden rounded-[10px] bg-[#1A1A1A] p-5 ring-1 ring-inset ring-[#262626] xl:w-[239.8px] xl:p-6">
      <div className="relative grid h-35 grid-cols-2 grid-rows-2 gap-1.25 xl:h-52.5">
        {images.map((image) => (
          <Image
            key={image}
            src={`/images/landing/categories/${image}`}
            alt={name}
            width={94}
            height={103}
            className="h-full w-full rounded-md object-cover"
          />
        ))}

        <div className="pointer-events-none absolute bottom-0 left-1/2 h-52.5 w-48.25 -translate-x-1/2 bg-linear-to-b from-[#1A1A1A]/0 to-[#1A1A1A]" />
      </div>

      <div className="flex h-5.25 items-center justify-between xl:h-6">
        <h3 className="text-sm font-semibold leading-normal text-white xl:text-base">
          {name}
        </h3>

        <div className="flex size-5 items-center justify-center xl:size-6">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[11.25px] w-3.125 xl:h-[13.5px] xl:w-3.75"
          />
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;

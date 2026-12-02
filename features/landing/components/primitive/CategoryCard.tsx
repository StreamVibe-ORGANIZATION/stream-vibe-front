import Image from "next/image";
import Link from "next/link";
import type { Category } from "../../constants/categories";

const CategoryCard = ({ name, images, slug }: Category) => {
  return (
    <Link
      href={`/movies-shows/${slug}`}
      className="group w-[178.4px] shrink-0 overflow-hidden rounded-[10px] bg-[#1A1A1A] p-5 ring-1 ring-inset ring-[#262626] transition-colors duration-300 hover:ring-[#E50000] xl:w-[calc((100%-60px)/4)] xl:p-6 2xl:w-[calc((100%-90px)/4)] 2xl:rounded-xl 2xl:p-7.5"
    >
      <div className="relative grid h-35 grid-cols-2 grid-rows-2 gap-1.25 xl:h-auto xl:aspect-[191.8/210] 2xl:aspect-[235.4/252]">
        {images.map((image) => (
          <Image
            key={image}
            src={`/images/landing/categories/${image}`}
            alt={name}
            width={115}
            height={124}
            className="h-full w-full rounded-md object-cover 2xl:rounded-[10px]"
          />
        ))}

        <div className="pointer-events-none absolute bottom-0 left-1/2 h-52.5 w-48.25 -translate-x-1/2 bg-linear-to-b from-[#1A1A1A]/0 to-[#1A1A1A] 2xl:h-63 2xl:w-59.25" />
      </div>

      <div className="flex h-5.25 items-center justify-between xl:h-6 2xl:h-7.5">
        <h3 className="text-sm font-semibold leading-normal text-white transition-colors duration-300 group-hover:text-[#E50000] xl:text-base 2xl:text-lg">
          {name}
        </h3>

        <div className="flex size-5 items-center justify-center xl:size-6 2xl:size-7.5">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-[11.25px] w-3.125 xl:h-[13.5px] xl:w-3.75 2xl:h-[16.875px] 2xl:w-[18.75px]"
          />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;

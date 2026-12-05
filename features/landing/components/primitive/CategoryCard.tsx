import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Category } from "../../constants/categories";

const CategoryCard = ({ images, slug }: Category) => {
  const t = useTranslations("Categories");

  return (
    <Link
      href={`/movies-shows/${slug}`}
      className="group w-[calc((100%-16px)/2)] min-w-0 shrink-0 overflow-hidden rounded-[10px] bg-[#1A1A1A] p-3 ring-1 ring-inset ring-[#262626] transition-shadow duration-300 hover:ring-[#E50000] min-[375px]:p-5 md:w-[calc((100%-40px)/3)] lg:w-[calc((100%-60px)/4)] xl:p-6 min-[1920px]:w-[calc((100%-90px)/4)] min-[1920px]:rounded-xl min-[1920px]:p-7.5"
    >
      <div className="relative grid aspect-[138/140] grid-cols-2 grid-rows-2 gap-1.25 overflow-hidden xl:aspect-[191.8/210] min-[1920px]:aspect-[235.4/252]">
        {images.map((image) => (
          <Image
            key={image}
            src={`/images/landing/categories/${image}`}
            alt=""
            width={115}
            height={124}
            className="h-full min-h-0 w-full rounded-md object-cover min-[1920px]:rounded-[10px]"
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#1A1A1A]/0 to-[#1A1A1A]" />
      </div>

      <div className="flex min-h-5.25 items-center justify-between gap-1 xl:min-h-6 min-[1920px]:min-h-7.5">
        <h3 className="min-w-0 wrap-anywhere text-xs font-semibold leading-normal text-white transition-colors duration-300 group-hover:text-[#E50000] sm:text-sm xl:text-base min-[1920px]:text-lg">
          {t(slug)}
        </h3>

        <div className="flex size-5 shrink-0 items-center justify-center xl:size-6 min-[1920px]:size-7.5">
          <Image
            src="/images/landing/right-arrow.svg"
            alt=""
            width={15}
            height={14}
            className="h-auto w-3.125 xl:w-3.75 min-[1920px]:w-[18.75px]"
          />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;

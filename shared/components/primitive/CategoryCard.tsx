import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { Category } from "@/shared/types/category";

interface CategoryCardProps extends Category {
  variant?: "landing" | "genres" | "popular";
}

const CategoryCard = ({
  images,
  slug,
  variant = "landing",
}: CategoryCardProps) => {
  const t = useTranslations("Categories");

  const isPopular = variant === "popular";

  const cardSize = isPopular
    ? "h-[268px] w-[231.75px] justify-between rounded-xl border border-[#262626] p-5 hover:border-[#E50000] xl:h-[317px] xl:w-[285px] xl:p-7.5 min-[120rem]:h-[378px] min-[120rem]:w-[352px]"
    : `${
        variant === "genres"
          ? "w-45.4 p-5"
          : "w-[calc((100%-16px)/2)] p-3 min-[23.4375rem]:p-5"
      } md:w-[calc((100%-40px)/3)] md:max-w-59.95 lg:w-[calc((100%-60px)/4)] xl:w-[calc((100%-80px)/5)] xl:max-w-59.95 xl:p-6 min-[120rem]:w-[calc((100%-120px)/5)] min-[120rem]:max-w-73.85 min-[120rem]:rounded-xl min-[120rem]:p-7.5`;

  const imageGrid = isPopular
    ? "h-[175px] w-full gap-2 xl:h-[206px] xl:gap-2.5 min-[120rem]:h-[250px] min-[120rem]:gap-2"
    : variant === "genres"
      ? "h-35 w-full gap-1.25 md:h-auto md:aspect-138/140 xl:aspect-176/187"
      : "aspect-138/140 gap-1.25 xl:aspect-191.8/210";

  return (
    <Link
      href={`/movies-shows/${slug}`}
      className={`group flex min-w-0 shrink-0 flex-col overflow-hidden bg-[#1A1A1A] transition-shadow duration-300 ${
        isPopular
          ? "rounded-xl border border-[#262626] hover:border-[#E50000]"
          : "rounded-[10px] ring-1 ring-inset ring-[#262626] hover:ring-[#E50000]"
      } ${cardSize}`}
    >
      <div
        className={`relative grid grid-cols-2 grid-rows-2 overflow-hidden ${imageGrid} ${
          !isPopular ? "min-[120rem]:aspect-235.4/252" : ""
        }`}
      >
        {images.map((image) => (
          <Image
            key={image}
            src={`/images/landing/categories/${image}`}
            alt="image"
            width={115}
            height={124}
            className={`h-full min-h-0 w-full min-w-0 object-cover ${
              isPopular ? "rounded" : "rounded-md min-[120rem]:rounded-[10px]"
            }`}
          />
        ))}

        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-[#1A1A1A]/0 to-[#1A1A1A]" />
      </div>

      <div className={isPopular ? "flex flex-col" : ""}>
        {isPopular && (
          <span className="flex h-6.25 w-16.5 shrink-0 items-center justify-center rounded bg-[#E50000] text-xs font-semibold leading-[18px] text-white">
            Top 10 In
          </span>
        )}

        <div className="flex min-h-5.25 items-center justify-between gap-1 xl:min-h-6 min-[120rem]:min-h-7.5">
          <h3 className="min-w-0 wrap-anywhere text-xs font-semibold leading-normal text-white transition-colors duration-300 group-hover:text-[#E50000] sm:text-sm xl:text-base min-[120rem]:text-lg">
            {t(slug)}
          </h3>

          <div className="flex size-5 shrink-0 items-center justify-center xl:size-6 min-[120rem]:size-7.5">
            <Image
              src="/images/landing/right-arrow.svg"
              alt=""
              width={15}
              height={14}
              className="h-auto w-3.125 xl:w-3.75 min-[120rem]:w-[18.75px]"
            />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;

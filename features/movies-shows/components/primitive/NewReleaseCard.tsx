import Image from "next/image";
import { useTranslations, useFormatter } from "next-intl";

interface NewReleaseCardProps {
  poster: string;
  title: string;
  releaseDate: string;
}

const NewReleaseCard = ({
  poster,
  title,
  releaseDate,
}: NewReleaseCardProps) => {
  const t = useTranslations("NewReleases");
  const format = useFormatter();

  const formattedDate = format.dateTime(new Date(releaseDate), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

  return (
    <article className="flex w-[178.4px] min-w-0 shrink-0 flex-col gap-3 rounded-[10px] bg-[#1A1A1A] p-3 ring-1 ring-inset ring-[#262626] md:w-50 lg:w-54 lg:gap-4 lg:p-4 xl:w-[calc((100%-80px)/5)] min-[120rem]:gap-5 min-[120rem]:rounded-xl min-[120rem]:p-5">
      <Image
        src={poster}
        alt={title}
        width={244}
        height={281}
        className="h-[193px] w-full rounded-[10px] object-cover md:h-54 lg:h-55 xl:h-58 min-[120rem]:h-[281px] min-[120rem]:rounded-xl"
      />

      <div className="flex h-[30px] w-[167px] shrink-0 items-center justify-center self-center rounded-full bg-[#141414] px-3.5 py-1.5 ring-1 ring-inset ring-[#262626] md:w-full xl:h-7 min-[120rem]:h-9">
        <span className="whitespace-nowrap text-[11px] leading-[18px] font-medium text-[#999999] md:text-xs min-[120rem]:text-base">
          {t("releasedAt", { date: formattedDate })}
        </span>
      </div>
    </article>
  );
};

export default NewReleaseCard;

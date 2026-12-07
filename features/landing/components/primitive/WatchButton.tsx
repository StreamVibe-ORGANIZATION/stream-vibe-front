import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const WatchButton = () => {
  const t = useTranslations("Hero");

  return (
    <Link
      href="/movies-shows"
      className="flex cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#E50000] px-6 py-3.5 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[#B90000] hover:shadow-lg hover:shadow-[#E50000]/20 active:scale-95 min-[1920px]:py-4.5"
    >
      <Image
        src="/images/shared/play-icon.svg"
        alt=""
        width={24}
        height={24}
        className="size-6 min-[1920px]:size-7"
      />

      <span className="whitespace-nowrap text-sm font-semibold leading-normal text-white min-[1920px]:text-lg">
        {t("watchButton")}
      </span>
    </Link>
  );
};

export default WatchButton;

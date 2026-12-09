import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const FooterBottom = () => {
  const t = useTranslations("Footer");

  return (
    <div className="flex flex-col gap-5 border-t border-[#262626] pt-5 lg:flex-row lg:items-center lg:justify-between lg:gap-6 min-[1920px]:pt-6">
      <p className="min-w-0 text-sm font-normal leading-normal text-[#999999] min-[1920px]:text-lg">
        {t("copyright")}
      </p>

      <div className="flex min-w-0 flex-wrap items-center gap-y-2 divide-x divide-[#262626] text-xs font-normal leading-normal text-[#999999] min-[375px]:text-sm min-[1920px]:text-lg">
        <Link
          href="/terms"
          className="pr-2 transition-colors hover:text-white min-[375px]:pr-4 min-[1920px]:pr-5"
        >
          {t("terms")}
        </Link>

        <Link
          href="/privacy"
          className="px-2 transition-colors hover:text-white min-[375px]:px-4 min-[1920px]:px-5"
        >
          {t("privacy")}
        </Link>

        <Link
          href="/cookies"
          className="pl-2 transition-colors hover:text-white min-[375px]:pl-4 min-[1920px]:pl-5"
        >
          {t("cookies")}
        </Link>
      </div>
    </div>
  );
};

export default FooterBottom;

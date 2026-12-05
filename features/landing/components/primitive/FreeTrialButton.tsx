import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

const FreeTrialButton = () => {
  const t = useTranslations("FreeTrial");

  return (
    <Link
      href="/subscriptions"
      className="flex shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-lg bg-[#E50000] px-5 py-3.5 text-sm font-semibold leading-normal text-white transition-all duration-300 ease-in-out hover:bg-[#B90000] active:scale-95 min-[1920px]:px-6 min-[1920px]:py-4.5 min-[1920px]:text-lg"
    >
      {t("button")}
    </Link>
  );
};

export default FreeTrialButton;

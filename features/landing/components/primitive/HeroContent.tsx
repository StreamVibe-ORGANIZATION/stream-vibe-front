import { useTranslations } from "next-intl";

const HeroContent = () => {
  const t = useTranslations("Hero");

  return (
    <div className="flex w-full flex-col gap-2.5 text-center sm:max-w-150 md:max-w-190 lg:max-w-250 xl:max-w-285 min-[1920px]:max-w-274 min-[1920px]:gap-3.5">
      <h1 className="text-2xl font-bold leading-tight text-white min-[375px]:text-[28px] sm:text-[32px] md:text-[38px] lg:text-[42px] xl:text-5xl min-[1920px]:text-[58px]">
        {t("title")}
      </h1>

      <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[1920px]:text-lg">
        {t("description")}
        <span className="hidden lg:inline"> {t("extendedDescription")}</span>
      </p>
    </div>
  );
};

export default HeroContent;

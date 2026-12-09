import { useTranslations } from "next-intl";
import FreeTrialButton from "../primitive/FreeTrialButton";

const FreeTrialSection = () => {
  const t = useTranslations("FreeTrial");

  return (
    <section className="mx-auto mt-20 mb-22.5 w-full max-w-480 px-4 sm:px-6 md:px-8 lg:px-10 xl:mt-15 xl:mb-30 xl:px-20 min-[120rem]:mt-37.5 min-[120rem]:mb-37.5 min-[120rem]:px-40.5">
      <div className="flex w-full flex-col items-center gap-12.5 rounded-xl bg-[#0F0F0F] bg-[url('/images/landing/free-trial/bg-trial.png')] bg-cover bg-center bg-no-repeat px-5 py-12.5 ring-1 ring-inset ring-[#262626] min-[23.4375rem]:px-7.5 md:px-10 lg:flex-row lg:justify-between lg:gap-10 lg:bg-[url('/images/landing/free-trial/laptoptrial-bg.png')] lg:px-12 lg:py-16 xl:min-h-59 xl:gap-25 xl:px-15 xl:py-20 min-[120rem]:min-h-78.25 min-[120rem]:px-20 min-[120rem]:py-25 min-[120rem]:bg-[url('/images/landing/free-trial/desktop-trial.png')]">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-2.5 text-center lg:text-left min-[120rem]:gap-3.5">
          <h2 className="text-xl font-bold leading-normal text-white min-[23.4375rem]:text-2xl md:text-[26px] xl:text-[28px] min-[120rem]:text-5xl">
            {t("title")}
          </h2>

          <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[120rem]:text-lg">
            {t("description")}
          </p>
        </div>

        <FreeTrialButton />
      </div>
    </section>
  );
};

export default FreeTrialSection;

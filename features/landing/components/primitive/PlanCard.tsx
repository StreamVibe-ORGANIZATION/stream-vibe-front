import { useTranslations } from "next-intl";
import type { Plan } from "../../constants/plans";
import PlanButton from "./PlanButton";

interface PlanCardProps extends Plan {
  billing: "monthly" | "yearly";
}

const PlanCard = ({ slug, monthlyPrice, billing }: PlanCardProps) => {
  const t = useTranslations("Pricing");

  const price = billing === "yearly" ? monthlyPrice * 12 : monthlyPrice;

  return (
    <article className="group flex w-full min-w-0 flex-col gap-7.5 rounded-[10px] bg-[#1A1A1A] p-5 ring-1 ring-inset ring-[#262626] transition-shadow duration-300 ease-in-out hover:ring-[#E50000] min-[23.4375rem]:p-6 md:last:col-span-2 lg:last:col-span-1 lg:gap-8 xl:gap-10 xl:p-8 min-[90rem]:p-10 min-[120rem]:gap-12.5 min-[120rem]:rounded-xl min-[120rem]:p-12.5">
      <div className="flex grow flex-col gap-2.5 xl:gap-3 min-[120rem]:gap-4.5">
        <h3 className="text-lg font-bold leading-normal text-white transition-colors duration-300 group-hover:text-[#E50000] xl:text-xl min-[120rem]:text-2xl">
          {t(`plans.${slug}.name`)}
        </h3>

        <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[120rem]:text-lg">
          {t(`plans.${slug}.description`)}
        </p>
      </div>

      <div className="flex flex-wrap items-baseline gap-1 xl:gap-0.5 min-[120rem]:gap-1">
        <span className="text-2xl font-semibold leading-none text-white xl:text-3xl min-[120rem]:text-[40px]">
          ${price.toFixed(2)}
        </span>

        <span className="text-sm font-medium leading-normal text-[#999999] xl:text-base min-[120rem]:text-lg">
          /{t(billing === "yearly" ? "year" : "month")}
        </span>
      </div>

      <div className="mt-auto grid grid-cols-1 gap-3 min-[23.4375rem]:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 min-[120rem]:gap-5">
        <PlanButton text={t("startFreeTrial")} variant="secondary" />

        <PlanButton text={t("choosePlan")} variant="primary" />
      </div>
    </article>
  );
};

export default PlanCard;

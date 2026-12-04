import type { Plan } from "../../constants/plans";
import PlanButton from "./PlanButton";

interface PlanCardProps extends Plan {
  billing: "monthly" | "yearly";
}

const PlanCard = ({
  name,
  description,
  monthlyPrice,
  billing,
}: PlanCardProps) => {
  const price = billing === "yearly" ? monthlyPrice * 12 : monthlyPrice;

  return (
    <article className="group flex w-full flex-col gap-7.5 rounded-[10px] bg-[#1A1A1A] p-6 ring-1 ring-inset ring-[#262626] transition-shadow duration-300 ease-in-out hover:ring-[#E50000] xl:min-w-0 xl:flex-1 xl:gap-10 xl:p-10 min-[1920px]:gap-12.5 min-[1920px]:rounded-xl min-[1920px]:p-12.5">
      <div className="flex flex-col gap-2.5 xl:grow xl:gap-3 min-[1920px]:gap-4.5">
        <h3 className="text-lg font-bold leading-normal text-white transition-colors duration-300 group-hover:text-[#E50000] xl:text-xl min-[1920px]:text-2xl">
          {name}
        </h3>

        <p className="text-sm font-normal leading-normal text-[#999999] xl:text-base min-[1920px]:text-lg">
          {description}
        </p>
      </div>

      <div className="flex items-baseline gap-1 xl:gap-0.5 min-[1920px]:gap-1">
        <span className="text-2xl font-semibold leading-[0.73] text-white xl:text-3xl min-[1920px]:text-[40px]">
          ${price.toFixed(2)}
        </span>

        <span className="text-sm font-medium leading-[0.73] text-[#999999] xl:text-base min-[1920px]:text-lg">
          /{billing === "yearly" ? "year" : "month"}
        </span>
      </div>

      <div className="flex gap-3 xl:mt-auto min-[1920px]:gap-5">
        <PlanButton text="Start Free Trial" variant="secondary" />
        <PlanButton text="Choose Plan" variant="primary" />
      </div>
    </article>
  );
};

export default PlanCard;

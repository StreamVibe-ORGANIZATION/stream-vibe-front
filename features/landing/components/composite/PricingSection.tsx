"use client";

import { useState } from "react";
import { plans } from "../../constants/plans";
import PlanCard from "../primitive/PlanCard";
import BillingToggle from "../primitive/BillingToggle";

const PricingSection = () => {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  return (
    <section className="mx-auto mt-20 w-full max-w-480 px-4 sm:px-6 md:mt-25 md:px-8 lg:mt-28 lg:px-10 xl:mt-30 xl:px-20 min-[1920px]:mt-50 min-[1920px]:px-40.5">
      <div className="flex flex-col gap-10 md:gap-12 xl:gap-15 min-[1920px]:gap-20">
        <div className="flex flex-col gap-7.5 lg:flex-row lg:items-end lg:justify-between lg:gap-10 xl:gap-20 min-[1920px]:gap-25">
          <div className="flex min-w-0 flex-1 flex-col gap-2.5 min-[1920px]:gap-3.5">
            <h2 className="text-2xl font-bold leading-normal text-white md:text-[26px] xl:text-[28px] min-[1920px]:text-[38px]">
              Choose the plan that&apos;s right for you
            </h2>

            <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[1920px]:text-lg">
              Join StreamVibe and select from our flexible subscription options
              tailored to suit your viewing preferences. Get ready for non-stop
              entertainment!
            </p>
          </div>

          <BillingToggle billing={billing} onChange={setBilling} />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 min-[1920px]:gap-7.5">
          {plans.map((plan) => (
            <PlanCard key={plan.id} {...plan} billing={billing} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;

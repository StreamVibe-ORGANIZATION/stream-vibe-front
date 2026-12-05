import { useTranslations } from "next-intl";

interface BillingToggleProps {
  billing: "monthly" | "yearly";
  onChange: (billing: "monthly" | "yearly") => void;
}

const BillingToggle = ({ billing, onChange }: BillingToggleProps) => {
  const t = useTranslations("Pricing");

  return (
    <div className="flex h-15.25 w-47.5 shrink-0 items-center rounded-lg bg-[#0F0F0F] p-2 ring-1 ring-inset ring-[#262626] min-[1920px]:h-18.75 min-[1920px]:w-59.25 min-[1920px]:rounded-[10px] min-[1920px]:p-2.5">
      <button
        type="button"
        aria-pressed={billing === "monthly"}
        onClick={() => onChange("monthly")}
        className={`flex h-11.25 cursor-pointer items-center justify-center text-sm font-medium leading-normal transition-all duration-300 ease-in-out active:scale-95 min-[1920px]:h-13.75 min-[1920px]:text-lg ${
          billing === "monthly"
            ? "w-23.5 rounded-md bg-[#1F1F1F] text-white min-[1920px]:w-29.5 min-[1920px]:rounded-[10px]"
            : "w-20 rounded-full text-[#999999] hover:text-white min-[1920px]:w-24.75"
        }`}
      >
        {t("monthly")}
      </button>

      <button
        type="button"
        aria-pressed={billing === "yearly"}
        onClick={() => onChange("yearly")}
        className={`flex h-11.25 cursor-pointer items-center justify-center text-sm font-medium leading-normal transition-all duration-300 ease-in-out active:scale-95 min-[1920px]:h-13.75 min-[1920px]:text-lg ${
          billing === "yearly"
            ? "w-23.5 rounded-md bg-[#1F1F1F] text-white min-[1920px]:w-29.5 min-[1920px]:rounded-[10px]"
            : "w-20 rounded-full text-[#999999] hover:text-white min-[1920px]:w-24.75"
        }`}
      >
        {t("yearly")}
      </button>
    </div>
  );
};

export default BillingToggle;

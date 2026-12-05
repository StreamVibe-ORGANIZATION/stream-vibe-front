import { Link } from "@/i18n/navigation";

interface PlanButtonProps {
  text: string;
  variant: "primary" | "secondary";
}

const PlanButton = ({ text, variant }: PlanButtonProps) => {
  return (
    <Link
      href="/subscriptions"
      className={`flex min-h-12.25 w-full min-w-0 cursor-pointer items-center justify-center rounded-md px-2 py-3.5 text-center text-sm font-semibold leading-normal text-white transition-all duration-300 ease-in-out active:scale-95 min-[1440px]:px-5 min-[1920px]:min-h-15.75 min-[1920px]:rounded-lg min-[1920px]:px-6 min-[1920px]:py-4.5 min-[1920px]:text-lg ${
        variant === "primary"
          ? "bg-[#E50000] hover:bg-[#B90000] hover:shadow-lg hover:shadow-[#E50000]/20"
          : "bg-[#141414] ring-1 ring-inset ring-[#262626] hover:bg-[#262626] hover:ring-[#E50000]"
      }`}
    >
      {text}
    </Link>
  );
};

export default PlanButton;

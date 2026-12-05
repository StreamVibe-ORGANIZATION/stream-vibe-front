import Link from "next/link";

const FooterBottom = () => {
  return (
    <div className="flex flex-col gap-5 border-t border-[#262626] pt-5 lg:flex-row lg:items-center lg:justify-between min-[1920px]:pt-6">
      <p className="text-sm font-normal leading-normal text-[#999999] min-[1920px]:text-lg">
        ©2023 streamvib, All Rights Reserved
      </p>

      <div className="flex flex-wrap items-center divide-x divide-[#262626] text-xs font-normal leading-normal text-[#999999] min-[375px]:text-sm min-[1920px]:text-lg">
        <Link
          href="/terms"
          className="pr-2 transition-colors hover:text-white min-[375px]:pr-4 min-[1920px]:pr-5"
        >
          Terms of Use
        </Link>

        <Link
          href="/privacy"
          className="px-2 transition-colors hover:text-white min-[375px]:px-4 min-[1920px]:px-5"
        >
          Privacy Policy
        </Link>

        <Link
          href="/cookies"
          className="pl-2 transition-colors hover:text-white min-[375px]:pl-4 min-[1920px]:pl-5"
        >
          Cookie Policy
        </Link>
      </div>
    </div>
  );
};

export default FooterBottom;

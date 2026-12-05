import Link from "next/link";

const FooterBottom = () => {
  return (
    <div className="flex flex-col gap-5 border-t border-[#262626] pt-5">
      <p className="text-sm font-normal leading-normal text-[#999999]">
        ©2023 streamvib, All Rights Reserved
      </p>

      <div className="flex flex-wrap items-center divide-x divide-[#262626]">
        <Link
          href="/terms"
          className="pr-4 text-sm font-normal leading-normal text-[#999999] hover:text-white"
        >
          Terms of Use
        </Link>

        <Link
          href="/privacy"
          className="px-4 text-sm font-normal leading-normal text-[#999999] hover:text-white"
        >
          Privacy Policy
        </Link>

        <Link
          href="/cookies"
          className="pl-4 text-sm font-normal leading-normal text-[#999999] hover:text-white"
        >
          Cookie Policy
        </Link>
      </div>
    </div>
  );
};

export default FooterBottom;

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import type { FooterGroup } from "../../constants/footer";

const FooterLinkGroup = ({ title, links }: FooterGroup) => {
  const t = useTranslations("Footer");

  return (
    <div className="flex min-w-0 flex-col gap-4 xl:gap-5 min-[1920px]:gap-6">
      <h3 className="wrap-anywhere text-base font-semibold leading-normal text-white xl:text-lg min-[1920px]:text-xl">
        {t(title)}
      </h3>

      <ul className="flex flex-col gap-2 xl:gap-2.5 min-[1920px]:gap-3.5">
        {links.map((link) => (
          <li
            key={link.label}
            className="text-sm leading-normal xl:text-base min-[1920px]:text-lg"
          >
            <Link
              href={link.href}
              className="block wrap-anywhere font-medium leading-normal text-[#999999] transition-colors duration-300 hover:text-white"
            >
              {t(link.label)}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinkGroup;

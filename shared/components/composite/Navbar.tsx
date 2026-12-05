"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { navigation } from "../../constants/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const t = useTranslations("Navigation");

  return (
    <nav
      aria-label={t("mainNavigation")}
      className="hidden shrink-0 items-center rounded-[10px] bg-[#0F0F0F] p-2 ring-3 ring-inset ring-[#1F1F1F] lg:flex min-[1920px]:rounded-xl min-[1920px]:p-2.5 min-[1920px]:ring-4"
    >
      <ul className="flex items-center gap-1 min-[1920px]:gap-2">
        {navigation.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`block whitespace-nowrap rounded-lg px-2 py-3 text-sm font-medium leading-normal transition-colors duration-300 ease-in-out xl:px-3 min-[1920px]:px-4 min-[1920px]:py-3.5 min-[1920px]:text-lg ${
                pathname === item.href
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#BFBFBF] hover:bg-[#1A1A1A] hover:text-white"
              }`}
            >
              {t(item.name)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;

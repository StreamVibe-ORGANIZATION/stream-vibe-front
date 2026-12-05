"use client";

import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { navigation } from "../../constants/navigation";

interface MobileMenuProps {
  onClose: () => void;
}

const MobileMenu = ({ onClose }: MobileMenuProps) => {
  const pathname = usePathname();
  const t = useTranslations("Navigation");

  return (
    <nav
      aria-label={t("mobileNavigation")}
      className="absolute top-full left-4 right-4 z-50 rounded-lg border-3 border-[#262626] bg-[#0F0F0F] p-2 sm:left-6 sm:right-6 md:left-8 md:right-8 md:p-3 lg:hidden"
    >
      <ul className="flex flex-col gap-2">
        {navigation.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              onClick={onClose}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`block rounded-md p-3 text-sm transition-colors duration-300 sm:text-base md:p-4 ${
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

export default MobileMenu;

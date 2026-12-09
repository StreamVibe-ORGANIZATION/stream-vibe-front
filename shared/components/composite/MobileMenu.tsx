"use client";

import { motion, useReducedMotion } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { navigation } from "../../constants/navigation";

interface MobileMenuProps {
  onClose: () => void;
}

const MobileMenu = ({ onClose }: MobileMenuProps) => {
  const pathname = usePathname();
  const t = useTranslations("Navigation");
  const reduceMotion = useReducedMotion();

  return (
    <motion.nav
      initial={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduceMotion ? 0 : -12 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      aria-label={t("mobileNavigation")}
      className="absolute top-full left-4 right-4 z-50 rounded-lg border-3 border-[#262626] bg-[#0F0F0F] p-2 sm:left-6 sm:right-6 md:left-8 md:right-8 md:p-3 lg:hidden"
    >
      <ul className="flex flex-col gap-2">
        {navigation.map((item, index) => (
          <motion.li
            key={item.id}
            initial={{ opacity: 0, x: reduceMotion ? 0 : -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.2,
              delay: reduceMotion ? 0 : index * 0.05,
            }}
          >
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
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default MobileMenu;

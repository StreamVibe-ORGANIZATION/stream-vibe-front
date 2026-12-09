"use client";

import { motion, useReducedMotion } from "motion/react";
import { Link, usePathname } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { navigation } from "../../constants/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const t = useTranslations("Navigation");
  const reduceMotion = useReducedMotion();

  return (
    <nav
      aria-label={t("mainNavigation")}
      className="hidden shrink-0 items-center rounded-[10px] bg-[#0F0F0F] p-2 ring-3 ring-inset ring-[#1F1F1F] lg:flex min-[120rem]:rounded-xl min-[120rem]:p-2.5 min-[120rem]:ring-4"
    >
      <ul className="flex items-center gap-1 min-[120rem]:gap-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href;

          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative isolate block whitespace-nowrap rounded-lg px-2 py-3 text-sm font-medium leading-normal transition-colors duration-300 xl:px-3 min-[120rem]:px-4 min-[120rem]:py-3.5 min-[120rem]:text-lg ${
                  isActive ? "text-white" : "text-[#BFBFBF] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-navbar"
                    className="absolute inset-0 -z-10 rounded-lg bg-[#1A1A1A]"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                          }
                    }
                  />
                )}

                {t(item.name)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Navbar;

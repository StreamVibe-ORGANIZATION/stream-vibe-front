"use client";

import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";

interface MenuButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const MenuButton = ({ onClick, isOpen }: MenuButtonProps) => {
  const t = useTranslations("Navigation");
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? t("closeMenu") : t("openMenu")}
      aria-expanded={isOpen}
      className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-md border-3 border-[#262626] bg-[#1A1A1A] p-3 lg:hidden"
    >
      <span className="relative block h-3 w-4.5">
        <motion.span
          className="absolute top-0 left-0 h-0.5 w-full rounded-full bg-white"
          animate={{
            y: isOpen ? 5 : 0,
            rotate: isOpen ? 45 : 0,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        />

        <motion.span
          className="absolute top-1.25 left-0 h-0.5 w-full rounded-full bg-white"
          animate={{ opacity: isOpen ? 0 : 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        />

        <motion.span
          className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-white"
          animate={{
            y: isOpen ? -5 : 0,
            rotate: isOpen ? -45 : 0,
          }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        />
      </span>
    </button>
  );
};

export default MenuButton;

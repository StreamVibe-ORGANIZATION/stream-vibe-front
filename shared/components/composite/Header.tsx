"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import MenuButton from "../primitive/MenuButton";
import LanguageSwitcher from "../primitive/LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import Navbar from "./Navbar";
import HeaderActions from "./HeaderActions";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 mx-auto h-25.5 w-full max-w-480 bg-transparent px-4 pt-10 pb-3.5 sm:px-6 md:px-8 lg:h-24.5 lg:px-10 lg:py-6 xl:px-20 min-[120rem]:h-30 min-[120rem]:px-40.75 min-[120rem]:py-7.5">
      <div className="flex items-center justify-between gap-2 sm:gap-3 lg:h-full lg:gap-4">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/shared/logo.svg"
            alt="StreamVibe"
            width={199}
            height={60}
            className="h-auto w-25 min-[22.5rem]:w-[116.08px] md:w-35 lg:w-[165.83px] min-[120rem]:w-49.75"
          />
        </Link>

        <div
          inert={isScrolled}
          className={`hidden transition-all duration-300 ease-in-out lg:block ${
            isScrolled
              ? "pointer-events-none -translate-y-4 opacity-0"
              : "translate-y-0 opacity-100"
          }`}
        >
          <Navbar />
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          <HeaderActions />

          <MenuButton
            isOpen={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
          />
        </div>
      </div>

      {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
    </header>
  );
};

export default Header;

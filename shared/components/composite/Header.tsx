"use client";

import Image from "next/image";
import { useState } from "react";
import MenuButton from "../primitive/MenuButton";
import MobileMenu from "./MobileMenu";
import Navbar from "./Navbar";
import HeaderActions from "./HeaderActions";
import Link from "next/link";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 mx-auto h-25.5 w-full max-w-480 bg-transparent px-4 pt-10 pb-3.5 sm:px-6 md:px-8 lg:h-24.5 lg:px-10 lg:py-6 xl:px-20 min-[1920px]:h-30 min-[1920px]:px-40.5 min-[1920px]:py-7.5">
      <div className="flex items-center justify-between gap-4 lg:h-full">
        <Link href="/" className="shrink-0">
          <Image
            src="/images/shared/logo.svg"
            alt="StreamVibe"
            width={199}
            height={60}
            className="h-auto w-[116.08px] md:w-35 lg:w-[165.83px] min-[1920px]:w-49.75"
          />
        </Link>

        <Navbar />

        <div className="flex shrink-0 items-center gap-3">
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

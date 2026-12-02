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
    <header className="relative z-50 h-25.5 w-full bg-transparent px-4 pt-10 pb-3.5 lg:h-24.5 lg:px-20 lg:py-6 2xl:h-30 2xl:px-40.5 2xl:py-7.5">
      <div className="flex items-center justify-between lg:relative lg:h-full">
        <Link href="/">
          <Image
            src="/images/shared/logo.svg"
            alt="StreamVibe"
            width={199}
            height={60}
            className="h-8.75 w-[116.08px] lg:h-12.5 lg:w-[165.83px] 2xl:h-15 2xl:w-49.75"
          />
        </Link>

        <div className="hidden lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2">
          <Navbar />
        </div>

        <HeaderActions />

        <MenuButton
          isOpen={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        />
      </div>

      {isOpen && <MobileMenu onClose={() => setIsOpen(false)} />}
    </header>
  );
};

export default Header;

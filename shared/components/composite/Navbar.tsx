"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../../constants/navigation";

const Navbar = () => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center rounded-[10px] bg-[#0F0F0F] ring-3 ring-inset ring-[#1F1F1F] p-2 lg:flex 2xl:rounded-xl 2xl:ring-4 2xl:p-2.5"
    >
      <ul className="flex items-center gap-1 2xl:gap-2">
        {navigation.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`block whitespace-nowrap rounded-lg px-3 py-3 text-sm font-medium leading-normal transition-colors duration-300 ease-in-out 2xl:px-4 2xl:py-3.5 2xl:text-lg ${
                pathname === item.href
                  ? "bg-[#1A1A1A] text-white"
                  : "text-[#BFBFBF] hover:bg-[#1A1A1A] hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "../../constants/navigation";

interface MobileMenuProps {
  onClose: () => void;
}

const MobileMenu = ({ onClose }: MobileMenuProps) => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className="absolute top-full left-4 right-4 z-50 rounded-lg border-3 border-[#262626] bg-[#0F0F0F] p-2 sm:left-6 sm:right-6 md:left-8 md:right-8 lg:hidden"
    >
      <ul className="flex flex-col gap-2">
        {navigation.map((item) => (
          <li key={item.id}>
            <Link
              href={item.href}
              onClick={onClose}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`block rounded-md p-3 text-base ${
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

export default MobileMenu;

import Image from "next/image";

interface MenuButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const MenuButton = ({ onClick, isOpen }: MenuButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-md border-3 border-[#262626] bg-[#1A1A1A] p-3 lg:hidden"
    >
      <Image src="/images/shared/burger-bg.png" alt="" width={18} height={12} />
    </button>
  );
};

export default MenuButton;

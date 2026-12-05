import Image from "next/image";

interface SocialButtonProps {
  src: string;
  label: string;
  href: string;
}

const SocialButton = ({ src, label, href }: SocialButtonProps) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-11 shrink-0 items-center justify-center rounded-md border border-[#262626] bg-[#1A1A1A] transition-colors duration-300 hover:border-[#E50000]"
    >
      <Image src={src} alt={label} width={20} height={20} />
    </a>
  );
};

export default SocialButton;

import Link from "next/link";
import type { FooterGroup } from "../../constants/footer";

const FooterLinkGroup = ({ title, links }: FooterGroup) => {
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <h3 className="text-base font-semibold leading-normal text-white">
        {title}
      </h3>

      <ul className="flex flex-col gap-2">
        {links.map((link) => (
          <li key={link.label} className="text-sm leading-normal">
            <Link
              href={link.href}
              className="text-sm font-medium leading-normal text-[#999999] transition-colors duration-300 hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinkGroup;

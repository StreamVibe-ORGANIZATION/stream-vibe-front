import { footerGroups } from "../../constants/footer";
import FooterLinkGroup from "../primitive/FooterLinkGroup";
import FooterSocials from "./FooterSocials";
import FooterBottom from "./FooterBottom";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0F0F0F]">
      <div className="mx-auto flex w-full max-w-480 flex-col gap-12.5 px-4 pt-12.5 pb-5">
        <nav className="grid grid-cols-2 gap-y-7.5">
          {footerGroups.map((group) => (
            <FooterLinkGroup key={group.title} {...group} />
          ))}

          <FooterSocials />
        </nav>

        <FooterBottom />
      </div>
    </footer>
  );
};

export default Footer;

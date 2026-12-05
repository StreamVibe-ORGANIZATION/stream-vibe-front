import { footerGroups } from "../../constants/footer";
import FooterLinkGroup from "../primitive/FooterLinkGroup";
import FooterSocials from "./FooterSocials";
import FooterBottom from "./FooterBottom";

const Footer = () => {
  return (
    <footer className="w-full bg-[#0F0F0F]">
      <div className="mx-auto flex w-full max-w-480 flex-col gap-12.5 px-4 pt-12.5 pb-5 sm:px-6 md:px-8 md:pt-15 lg:gap-15 lg:px-10 lg:pt-17.5 lg:pb-7.5 xl:gap-20 xl:px-20 xl:pt-20 xl:pb-10 min-[1920px]:gap-25 min-[1920px]:px-40.5 min-[1920px]:pt-25 min-[1920px]:pb-12.5">
        <nav className="grid grid-cols-2 gap-y-7.5 md:grid-cols-3 md:gap-8 xl:grid-cols-6 xl:gap-5 min-[1920px]:gap-7.5">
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

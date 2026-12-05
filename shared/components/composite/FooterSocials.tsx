import { useTranslations } from "next-intl";
import SocialButton from "../primitive/SocialButton";

const FooterSocials = () => {
  const t = useTranslations("Footer");

  return (
    <div className="flex min-w-0 flex-col gap-4 xl:gap-5 min-[1920px]:gap-6">
      <h3 className="wrap-anywhere text-base font-semibold leading-normal text-white xl:text-lg min-[1920px]:text-xl">
        {t("connectWithUs")}
      </h3>

      <div className="flex flex-wrap gap-2 min-[375px]:gap-2.5 min-[1920px]:gap-3.5">
        <SocialButton
          src="/images/shared/footer/fb-icon.svg"
          label="Facebook"
          href="https://www.facebook.com"
        />

        <SocialButton
          src="/images/shared/footer/tweeter-icon.svg"
          label="Twitter"
          href="https://www.twitter.com"
        />

        <SocialButton
          src="/images/shared/footer/in-icon.svg"
          label="LinkedIn"
          href="https://www.linkedin.com"
        />
      </div>
    </div>
  );
};

export default FooterSocials;

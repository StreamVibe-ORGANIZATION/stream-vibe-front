import SocialButton from "../primitive/SocialButton";

const FooterSocials = () => {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-base font-semibold leading-normal text-white">
        Connect With Us
      </h3>

      <div className="flex flex-wrap gap-2.5">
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

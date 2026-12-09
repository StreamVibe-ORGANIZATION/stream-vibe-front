import HeroContent from "../primitive/HeroContent";
import WatchButton from "../primitive/WatchButton";

const Hero = () => {
  return (
    <section className="-mt-25.5 mx-auto w-full max-w-480 bg-[#141414] lg:-mt-24.5 min-[1920px]:-mt-30">
      <div className="h-125 w-full bg-[url('/images/landing/hero-mobile.png')] bg-cover bg-center bg-no-repeat sm:h-137.5 md:h-auto md:aspect-1440/699 md:bg-[url('/images/landing/hero-laptop.png')] min-[120rem]:aspect-1920/860 min-[120rem]:bg-[url('/images/landing/hero-desktop.png')]" />
      <div className="relative -mt-25 flex w-full flex-col items-center gap-7.5 px-4 sm:px-6 md:px-8 md:gap-9 lg:px-10 lg:gap-10 xl:px-20 min-[1920px]:-mt-16 min-[1920px]:gap-12.5 min-[1920px]:px-40.5">
        <HeroContent />
        <WatchButton />
      </div>
    </section>
  );
};

export default Hero;

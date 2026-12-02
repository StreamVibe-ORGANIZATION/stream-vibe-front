import HeroContent from "../primitive/HeroContent";
import WatchButton from "../primitive/WatchButton";

const Hero = () => {
  return (
    <section className="-mt-25.5 w-full bg-[#141414] lg:-mt-24.5 2xl:-mt-30">
      <div className="h-125 w-full bg-[url('/images/landing/hero-mobile.png')] bg-cover bg-center bg-no-repeat md:bg-[url('/images/landing/hero-laptop.png')] lg:h-[699px] 2xl:h-215 2xl:bg-[url('/images/landing/hero-desktop.png')]" />

      <div className="relative -mt-25 flex w-full flex-col items-center gap-7.5 lg:gap-10 2xl:-mt-16 2xl:gap-12.5">
        <HeroContent />
        <WatchButton />
      </div>
    </section>
  );
};

export default Hero;

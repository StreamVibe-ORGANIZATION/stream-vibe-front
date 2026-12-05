const HeroContent = () => {
  return (
    <div className="flex w-full flex-col gap-2.5 text-center sm:max-w-150 md:max-w-190 lg:max-w-250 xl:max-w-285 min-[1920px]:max-w-274 min-[1920px]:gap-3.5">
      <h1 className="text-[28px] font-bold leading-normal text-white sm:text-[32px] md:text-[38px] lg:text-[42px] xl:text-5xl min-[1920px]:text-[58px]">
        The Best Streaming Experience
      </h1>

      <p className="text-sm font-normal leading-normal text-[#999999] md:text-base min-[1920px]:text-lg">
        StreamVibe is the best streaming experience for watching your favorite
        movies and shows on demand, anytime, anywhere.
        <span className="hidden lg:inline">
          With StreamVibe, you can enjoy a wide variety of content, including
          the latest blockbusters, classic movies, popular TV shows, and more.
          You can also create your own watchlists, so you can easily find the
          content you want to watch.
        </span>
      </p>
    </div>
  );
};

export default HeroContent;

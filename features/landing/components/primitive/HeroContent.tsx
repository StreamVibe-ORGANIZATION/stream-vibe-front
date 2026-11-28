const HeroContent = () => {
  return (
    <div className="flex w-full flex-col gap-2.5 text-center lg:max-w-285 2xl:max-w-274 2xl:gap-3.5">
      <h1 className="text-[28px] font-bold leading-normal text-white lg:text-5xl 2xl:text-[58px]">
        The Best Streaming Experience
      </h1>

      <p className="text-sm font-normal leading-normal text-[#999999] 2xl:text-lg">
        StreamVibe is the best streaming experience for watching your favorite
        movies and shows on demand, anytime, anywhere.
        <span className="hidden lg:inline">
          {" "}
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

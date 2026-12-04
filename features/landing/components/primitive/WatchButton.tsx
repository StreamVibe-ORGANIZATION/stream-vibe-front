import Image from "next/image";
import Link from "next/link";

const WatchButton = () => {
  return (
    <button
      type="button"
      className="flex cursor-pointer items-center justify-center gap-1 rounded-lg bg-[#E50000] px-6 py-3.5 transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[#B90000] hover:shadow-lg hover:shadow-[#E50000]/20 active:scale-95 2xl:py-4.5"
    >
      <Image
        src="/images/landing/btn-icon.svg"
        alt=""
        width={24}
        height={24}
        className="size-6 2xl:size-7"
      />

      <Link href="/movies-shows">
        <span className="whitespace-nowrap text-sm font-semibold leading-normal text-white 2xl:text-lg">
          Start Watching Now
        </span>
      </Link>
    </button>
  );
};

export default WatchButton;

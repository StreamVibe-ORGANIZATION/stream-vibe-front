import Image from "next/image";

interface IconButtonProps {
  src: string;
  label: string;
  width: number;
  height: number;
  className: string;
}

const IconButton = ({
  src,
  label,
  width,
  height,
  className,
}: IconButtonProps) => {
  return (
    <button
      type="button"
      aria-label={label}
      className="flex size-6 shrink-0 items-center justify-center 2xl:size-8.5"
    >
      <Image
        src={src}
        alt="icon"
        width={width}
        height={height}
        className={className}
      />
    </button>
  );
};

export default IconButton;

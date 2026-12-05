import IconButton from "../primitive/TempIcon";
import HeaderSearch from "./HeaderSearch";

const HeaderActions = () => {
  return (
    <div className="flex shrink-0 items-center gap-4 xl:gap-4.5 min-[1920px]:gap-7.5">
      <HeaderSearch />

      <div className="hidden lg:flex">
        <IconButton
          src="/images/shared/notif-icon.svg"
          label="Notifications"
          width={24}
          height={26}
          className="h-4.5 w-auto min-[1920px]:h-6.375"
        />
      </div>
    </div>
  );
};

export default HeaderActions;

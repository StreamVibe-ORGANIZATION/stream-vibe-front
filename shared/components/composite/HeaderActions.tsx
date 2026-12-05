import HeaderSearch from "./HeaderSearch";
import HeaderNotifications from "./HeaderNotifications";

const HeaderActions = () => {
  return (
    <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4 xl:gap-4.5 min-[1920px]:gap-7.5">
      <HeaderSearch />
      <HeaderNotifications />
    </div>
  );
};

export default HeaderActions;

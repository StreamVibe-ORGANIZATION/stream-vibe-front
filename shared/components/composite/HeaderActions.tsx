import IconButton from "../primitive/TempIcon";

const HeaderActions = () => {
  return (
    <div className="hidden shrink-0 items-center gap-4 lg:flex xl:gap-4.5 min-[1920px]:gap-7.5">
      <IconButton
        src="/images/shared/search-icon.svg"
        label="Search"
        width={26}
        height={26}
        className="size-4.5 min-[1920px]:size-6.375"
      />

      <IconButton
        src="/images/shared/notif-icon.svg"
        label="Notifications"
        width={24}
        height={26}
        className="h-4.5 w-auto min-[1920px]:h-6.375"
      />
    </div>
  );
};

export default HeaderActions;

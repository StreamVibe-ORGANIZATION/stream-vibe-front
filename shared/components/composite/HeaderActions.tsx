import IconButton from "../primitive/TempIcon";

const HeaderActions = () => {
  return (
    <div className="hidden items-center gap-4.5 lg:flex 2xl:gap-7.5">
      <IconButton
        src="/images/shared/search-icon.svg"
        label="Search"
        width={26}
        height={26}
        className="size-4.5 2xl:size-6.375"
      />

      <IconButton
        src="/images/shared/notif-icon.svg"
        label="Notifications"
        width={24}
        height={26}
        className="w-[16.62px] h-4.5 2xl:w-[23.55px] 2xl:h-6.375"
      />
    </div>
  );
};

export default HeaderActions;

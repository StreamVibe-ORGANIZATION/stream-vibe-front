"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import IconButton from "../primitive/TempIcon";

const HeaderNotifications = () => {
  const t = useTranslations("Notifications");
  const [isOpen, setIsOpen] = useState(false);

  const notificationRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !notificationRef.current?.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        notificationRef.current?.querySelector("button")?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  return (
    <div ref={notificationRef} className="relative shrink-0">
      <IconButton
        src="/images/shared/notif-icon.svg"
        label={t("title")}
        width={24}
        height={26}
        className="h-4.5 w-auto min-[1920px]:h-6.375 cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
        isExpanded={isOpen}
      />

      {isOpen && (
        <div className="fixed top-25.5 right-4 left-4 z-50 rounded-xl border border-[#262626] bg-[#0F0F0F] p-3 shadow-xl sm:right-6 sm:left-auto sm:w-80 sm:p-4 md:right-8 lg:absolute lg:top-full lg:right-0 lg:mt-4 lg:w-72 xl:w-80 min-[1920px]:w-90 min-[1920px]:p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#262626] pb-4">
            <h2 className="text-base font-semibold text-white min-[1920px]:text-lg">
              {t("title")}
            </h2>

            <button
              type="button"
              aria-label={t("close")}
              onClick={() => {
                setIsOpen(false);
                notificationRef.current?.querySelector("button")?.focus();
              }}
              className="flex size-6 shrink-0 cursor-pointer items-center justify-center text-2xl text-[#999999] transition-colors hover:text-white"
            >
              ×
            </button>
          </div>

          <div className="flex flex-col items-center gap-3 px-2 py-6 text-center sm:py-8">
            <div className="flex size-14 items-center justify-center rounded-full border border-[#262626] bg-[#1A1A1A]">
              <Image
                src="/images/shared/notif-icon.svg"
                alt=""
                width={24}
                height={26}
                className="h-6 w-auto opacity-50"
              />
            </div>

            <h3 className="text-sm font-semibold leading-normal text-white sm:text-base">
              {t("emptyTitle")}
            </h3>

            <p className="text-sm leading-normal text-[#999999]">
              {t("emptyDescription")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderNotifications;

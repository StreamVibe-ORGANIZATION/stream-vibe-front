"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import Image from "next/image";
import IconButton from "../primitive/TempIcon";

const HeaderSearch = () => {
  const t = useTranslations("Search");

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const closeSearch = () => {
    setIsOpen(false);
    setQuery("");
  };

  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    inputRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      trigger?.querySelector("button")?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <div ref={triggerRef} className="flex shrink-0">
        <IconButton
          src="/images/shared/search-icon.svg"
          label={t("label")}
          width={26}
          height={26}
          className="size-4.5 min-[1920px]:size-6.375 cursor-pointer"
          onClick={() => setIsOpen(true)}
          isExpanded={isOpen}
        />
      </div>

      {isOpen &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("title")}
            onClick={closeSearch}
            className="fixed inset-0 z-100 bg-black/80 backdrop-blur-sm"
          >
            <div className="mx-auto w-full max-w-480 px-4 pt-6 sm:px-6 md:px-8 md:pt-8 lg:px-10 xl:px-20 min-[1920px]:px-40.5 min-[1920px]:pt-10">
              <div
                onClick={(event) => event.stopPropagation()}
                className="flex w-full items-center gap-2 rounded-full border border-[#333333] bg-[#141414] px-3 py-3 sm:gap-3 sm:px-4 md:px-5 md:py-4"
              >
                <Image
                  src="/images/shared/search-icon.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="size-5 shrink-0 md:size-6"
                />

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  aria-label={t("title")}
                  placeholder={t("placeholder")}
                  className="w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-sm placeholder:text-[#999999] sm:placeholder:text-base min-[1920px]:text-lg min-[1920px]:placeholder:text-lg"
                />

                {query.trim() !== "" && (
                  <button
                    type="button"
                    aria-label={t("submit")}
                    className="flex size-6 shrink-0 cursor-pointer items-center justify-center text-2xl text-white transition-colors hover:text-[#E50000]"
                  >
                    →
                  </button>
                )}

                <button
                  type="button"
                  aria-label={t("close")}
                  onClick={closeSearch}
                  className="flex size-6 shrink-0 cursor-pointer items-center justify-center text-2xl text-[#999999] transition-colors hover:text-white"
                >
                  ×
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export default HeaderSearch;

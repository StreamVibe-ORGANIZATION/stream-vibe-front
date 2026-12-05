"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const changeLanguage = (nextLocale: "en" | "ka") => {
    setIsOpen(false);

    if (nextLocale !== locale) {
      router.replace(pathname, { locale: nextLocale });
    }

    buttonRef.current?.focus();
  };

  return (
    <div ref={dropdownRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={locale === "en" ? "Change language" : "ენის შეცვლა"}
        className="flex h-9 cursor-pointer items-center justify-center gap-1 rounded-lg border border-[#262626] bg-[#0F0F0F] px-2 text-xs font-semibold text-white transition-colors hover:bg-[#1A1A1A] sm:h-10 sm:gap-2 sm:px-3 sm:text-sm min-[1920px]:h-12"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="size-4 shrink-0 sm:size-5"
        >
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18" />
        </svg>

        <span>{locale.toUpperCase()}</span>

        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`hidden size-3 transition-transform duration-300 sm:block ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 flex w-40 flex-col gap-1 rounded-lg border border-[#262626] bg-[#0F0F0F] p-1.5 shadow-xl">
          {[
            { value: "en", label: "English" },
            { value: "ka", label: "ქართული" },
          ].map((language) => (
            <button
              key={language.value}
              type="button"
              aria-pressed={locale === language.value}
              onClick={() => changeLanguage(language.value as "en" | "ka")}
              className={`flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-[#262626] ${
                locale === language.value
                  ? "bg-[#1F1F1F] text-white"
                  : "text-[#999999]"
              }`}
            >
              {language.label}

              {locale === language.value && (
                <span className="text-[#E50000]">✓</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;

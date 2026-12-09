"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const MediaTabs = () => {
  const t = useTranslations("MediaTabs");

  const [activeTab, setActiveTab] = useState<"movies" | "shows">("movies");

  return (
    <div className="flex w-full rounded-lg bg-[#0F0F0F] p-2 ring-1 ring-inset ring-[#262626] lg:hidden mt-[80px]">
      <button
        type="button"
        aria-pressed={activeTab === "movies"}
        className={`min-w-0 flex-1 rounded-md px-5 py-3 text-sm font-medium leading-normal ${
          activeTab === "movies" ? "bg-[#1F1F1F] text-white" : "text-[#999999]"
        }`}
        onClick={() => setActiveTab("movies")}
      >
        {t("movies")}
      </button>

      <button
        type="button"
        aria-pressed={activeTab === "shows"}
        className={`min-w-0 flex-1 rounded-md px-5 py-3 text-sm font-medium leading-normal ${
          activeTab === "shows" ? "bg-[#1F1F1F] text-white" : "text-[#999999]"
        }`}
        onClick={() => setActiveTab("shows")}
      >
        {t("shows")}
      </button>
    </div>
  );
};

export default MediaTabs;

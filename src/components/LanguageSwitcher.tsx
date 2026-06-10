"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-xs font-semibold"
      role="group"
      aria-label={t("toggleLabel")}
    >
      <Link
        href={pathname}
        locale="en"
        className={`rounded-md px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-[#2c84c4] text-white shadow-sm"
            : "text-gray-600 hover:text-[#2c84c4]"
        }`}
      >
        {t("english")}
      </Link>
      <Link
        href={pathname}
        locale="es"
        className={`rounded-md px-2.5 py-1 transition-colors ${
          locale === "es"
            ? "bg-[#2c84c4] text-white shadow-sm"
            : "text-gray-600 hover:text-[#2c84c4]"
        }`}
      >
        {t("spanish")}
      </Link>
    </div>
  );
}

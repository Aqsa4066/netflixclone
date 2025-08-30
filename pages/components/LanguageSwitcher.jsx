import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";

const rtlLangs = new Set(["ar", "he", "fa", "ur"]);

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  useEffect(() => {
    const isRtl = rtlLangs.has(i18n.language);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
  }, [i18n.language]);

  const cycle = () => {
    const langs = ["en", "hi", "es", "ar"];
    const idx = Math.max(0, langs.indexOf(i18n.language));
    const next = langs[(idx + 1) % langs.length];
    i18n.changeLanguage(next);
  };

  return (
    <button
      onClick={cycle}
      className="btn"
      style={{
        padding: "6px 12px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        cursor: "pointer"
      }}
    >
      🌐 {i18n.language?.toUpperCase?.()}
    </button>
  );
}
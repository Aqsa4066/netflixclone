import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./components/LanguageSwitcher";

export default function App() {
  const { t } = useTranslation();

  // Simple theme toggle wired to a button with id="theme-toggle"
  useEffect(() => {
    const btn = document.getElementById("theme-toggle");
    const setTheme = (theme) => {
      document.body.setAttribute("data-theme", theme);
      localStorage.setItem("theme", theme);
      if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
    };
    setTheme(localStorage.getItem("theme") || "dark");

    const handler = () => {
      const current = document.body.getAttribute("data-theme");
      setTheme(current === "dark" ? "light" : "dark");
    };
    btn && btn.addEventListener("click", handler);
    return () => btn && btn.removeEventListener("click", handler);
  }, []);

  return (
    <div className="main" style={{ minHeight: "100vh" }}>
      <div className="box"></div>

      <nav style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
          <img width="120" src="/assets/images/logo.svg" alt="Netflix Logo" />
          <strong>{t("app.title")}</strong>
        </span>
        <div className="nav-buttons" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button className="btn" id="theme-toggle">☀️</button>
          <LanguageSwitcher />
          <a href="/pages/login.html" className="btn btn-red-sm">{t("app.signin")}</a>
        </div>
      </nav>

      <main className="hero" style={{ padding: 24 }}>
        <h2 style={{ margin: 0 }}>{t("landing.headline")}</h2>
        <div className="hero-buttons" style={{ display: "flex", gap: 12, marginTop: 12 }}>
          <input type="text" placeholder={t("app.search")} />
          <button className="btn btn-red">{t("landing.cta")} &gt;</button>
        </div>
      </main>
    </div>
  );
}
"use client";

import React, { useEffect, useState } from "react";
import { ToggleButton, useTheme } from "@once-ui-system/core";

const applyThemeMeta = (next: "light" | "dark") => {
  document.documentElement.setAttribute("data-theme", next);
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", next);
  }
  try {
    localStorage.setItem("data-theme", next);
  } catch {
    // Storage unavailable; theme remains active for the session
  }
};

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const active = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setCurrentTheme(active);

    const onStorage = (event: StorageEvent) => {
      if (event.key === "data-theme" && (event.newValue === "light" || event.newValue === "dark")) {
        applyThemeMeta(event.newValue);
        setTheme(event.newValue);
        setCurrentTheme(event.newValue);
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [setTheme]);

  useEffect(() => {
    const active = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    setCurrentTheme(active);
  }, [theme]);

  const icon = currentTheme === "dark" ? "light" : "dark";
  const nextTheme: "light" | "dark" = currentTheme === "light" ? "dark" : "light";

  const handleToggle = () => {
    applyThemeMeta(nextTheme);
    setTheme(nextTheme);
    setCurrentTheme(nextTheme);
  };

  return (
    <ToggleButton
      prefixIcon={icon}
      onClick={handleToggle}
      aria-label={`Switch to ${nextTheme} mode`}
    />
  );
};

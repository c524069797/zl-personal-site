'use client';

import { useSyncExternalStore } from "react";
import { defaultLocale, getCurrentLocale } from "@/lib/i18n";
import { getResumeLanguage } from "./language";

function subscribeToLocale(onChange: () => void) {
  window.addEventListener("locale-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("locale-change", onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useResumeLanguage(languageParam: string | string[] | null | undefined) {
  const siteLocale = useSyncExternalStore(subscribeToLocale, getCurrentLocale, () => defaultLocale);
  return getResumeLanguage(languageParam ?? siteLocale);
}

"use client";

import * as React from "react";
import Script from "next/script";
import { useLanguage } from "@/context/language-context";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

export function GoogleTranslateBridge() {
  const { language } = useLanguage();
  const [isLoaded, setIsLoaded] = React.useState(false);

  // Initialize Google Translate
  React.useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: "en,hi,bn,te,mr,ta,gu,kn,ml,pa,or,as",
            autoDisplay: false,
          },
          "google_translate_element"
        );
        setIsLoaded(true);
      }
    };
  }, []);

  // Sync active language selection across the entire DOM
  React.useEffect(() => {
    const triggerTranslation = (targetLang: string) => {
      // Set cookies for Google Translate persistence across whole site
      const domain = window.location.hostname;
      const val = targetLang === "en" ? "/en/en" : `/en/${targetLang}`;

      document.cookie = `googtrans=${val}; path=/;`;
      document.cookie = `googtrans=${val}; domain=${domain}; path=/;`;
      document.cookie = `googtrans=${val}; domain=.${domain}; path=/;`;

      // Trigger change on Google Translate combo element
      const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (combo) {
        combo.value = targetLang;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
    };

    if (language) {
      triggerTranslation(language);
    }
  }, [language, isLoaded]);

  return (
    <>
      {/* Hidden container for Google Translate Engine */}
      <div id="google_translate_element" style={{ display: "none" }} />

      <Script
        src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />
    </>
  );
}

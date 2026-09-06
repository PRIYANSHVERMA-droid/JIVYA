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
            includedLanguages: "en,as,bn,brx,doi,gu,hi,kn,ks,gom,mai,ml,mni,mr,ne,or,pa,sa,sat,sd,ta,te,ur",
            autoDisplay: false,
          },
          "google_translate_element"
        );
        setIsLoaded(true);
      }
    };

    // Prevent Google Translate from adding margin/padding or top offset to body
    const fixBodyTop = () => {
      if (document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "0px";
      }
      if (document.body.style.position === "relative") {
        document.body.style.position = "static";
      }
    };

    const observer = new MutationObserver(() => {
      fixBodyTop();
      // Remove any banner iframes that Google might inject
      const bannerFrames = document.querySelectorAll(
        ".goog-te-banner-frame, iframe.goog-te-banner-frame, .VIpgJd-ZVi9od-ORHb-OooUFe"
      );
      bannerFrames.forEach((frame) => {
        (frame as HTMLElement).style.display = "none";
        (frame as HTMLElement).style.visibility = "hidden";
      });
    });

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style", "class"],
      childList: true,
    });

    let interval: NodeJS.Timeout;
    const startInterval = () => {
      interval = setInterval(fixBodyTop, 300);
    };

    startInterval();

    const handleVisibilityChange = () => {
      if (document.hidden) {
        clearInterval(interval);
      } else {
        startInterval();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      observer.disconnect();
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Sync active language selection across the entire DOM
  React.useEffect(() => {
    const triggerTranslation = (targetLang: string) => {
      const domain = window.location.hostname;
      const val = targetLang === "en" ? "/en/en" : `/en/${targetLang}`;

      document.cookie = `googtrans=${val}; path=/;`;
      document.cookie = `googtrans=${val}; domain=${domain}; path=/;`;
      document.cookie = `googtrans=${val}; domain=.${domain}; path=/;`;

      let attempts = 0;
      const tryCombo = () => {
        const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
        if (combo) {
          combo.value = targetLang;
          combo.dispatchEvent(new Event("change", { bubbles: true }));
        } else if (attempts < 10) {
          attempts++;
          setTimeout(tryCombo, 250);
        }
      };

      tryCombo();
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

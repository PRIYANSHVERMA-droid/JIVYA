"use client";

import * as React from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/language-context";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

function clearGoogleTranslateCookies() {
  if (typeof window === "undefined") return;
  const hostname = window.location.hostname;
  const domains = [hostname, "." + hostname];
  const parts = hostname.split(".");
  if (parts.length > 2) {
    const rootDomain = parts.slice(-2).join(".");
    domains.push(rootDomain, "." + rootDomain);
  }

  const cookieNames = ["googtrans", "googtrans_ext"];
  cookieNames.forEach((name) => {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    if (hostname !== "localhost" && hostname !== "127.0.0.1") {
      domains.forEach((d) => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${d}; path=/;`;
      });
    }
  });
}

function applyGoogleTranslateCookie(targetLang: string) {
  if (typeof window === "undefined") return;
  const domain = window.location.hostname;
  const val = `/en/${targetLang}`;

  document.cookie = `googtrans=${val}; path=/;`;
  if (domain !== "localhost" && domain !== "127.0.0.1") {
    document.cookie = `googtrans=${val}; domain=${domain}; path=/;`;
    document.cookie = `googtrans=${val}; domain=.${domain}; path=/;`;
  }
}

export function GoogleTranslateBridge() {
  const { language } = useLanguage();
  const pathname = usePathname();
  const [isLoaded, setIsLoaded] = React.useState(false);
  const prevLangRef = React.useRef<string>(language);

  // Initialize Google Translate Element
  React.useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages:
              "hi,bn,te,mr,ta,gu,kn,ml,pa,or,as,brx,doi,ks,gom,mai,mni,ne,sa,sat,sd,ur",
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
    const prevLang = prevLangRef.current;
    prevLangRef.current = language;

    if (language === "en") {
      clearGoogleTranslateCookies();
      document.documentElement.classList.remove("translated-ltr", "translated-rtl");
      document.body.classList.remove("translated-ltr", "translated-rtl");

      // If user switched from a translated language back to English, reload to reset DOM cleanly
      if (prevLang && prevLang !== "en") {
        const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
        if (combo) {
          combo.value = "";
          combo.dispatchEvent(new Event("change", { bubbles: true }));
        }
        window.location.reload();
        return;
      }
      return;
    }

    applyGoogleTranslateCookie(language);

    let attempts = 0;
    const tryCombo = () => {
      const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (combo) {
        combo.value = language;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (attempts < 20) {
        attempts++;
        setTimeout(tryCombo, 200);
      }
    };

    tryCombo();
  }, [language, isLoaded]);

  // When route transitions happen in Next.js SPA, re-trigger translation on newly mounted page content
  React.useEffect(() => {
    if (language === "en") return;

    applyGoogleTranslateCookie(language);

    const timer = setTimeout(() => {
      const combo = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (combo) {
        combo.value = language;
        combo.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname, language]);

  return (
    <>
      {/* Hidden container for Google Translate Engine */}
      <div id="google_translate_element" style={{ display: "none" }} />

      <Script
        src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
        strategy="afterInteractive"
      />
    </>
  );
}

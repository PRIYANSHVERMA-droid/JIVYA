import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import { ThemeProvider } from "@/context/theme-context";
import { LanguageProvider } from "@/context/language-context";
import { GoogleTranslateBridge } from "@/components/common/google-translate-bridge";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Jivyya Healthcare Portal",
  description: "Doctor & Admin Clinical Management Platform",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var storedTheme = localStorage.getItem('jivyya_theme');
                  var supportDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (storedTheme === 'dark' || ((!storedTheme || storedTheme === 'system') && supportDarkMode)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }

                  var storedLang = localStorage.getItem('jivyya_lang');
                  var hostname = window.location.hostname;
                  var domains = [hostname, '.' + hostname];
                  var parts = hostname.split('.');
                  if (parts.length > 2) {
                    var rootDomain = parts.slice(-2).join('.');
                    domains.push(rootDomain, '.' + rootDomain);
                  }

                  if (!storedLang || storedLang === 'en') {
                    ['googtrans', 'googtrans_ext'].forEach(function(c) {
                      if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
                        domains.forEach(function(d) {
                          document.cookie = c + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=' + d + '; path=/;';
                        });
                      }
                      document.cookie = c + '=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
                    });
                  } else {
                    var val = '/en/' + storedLang;
                    document.cookie = 'googtrans=' + val + '; path=/;';
                    if (hostname !== 'localhost' && hostname !== '127.0.0.1') {
                      document.cookie = 'googtrans=' + val + '; domain=' + hostname + '; path=/;';
                      document.cookie = 'googtrans=' + val + '; domain=.' + hostname + '; path=/;';
                    }
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${inter.className} bg-bg-primary text-text-primary min-h-screen antialiased`}>
        <ClerkProvider>
          <ThemeProvider>
            <LanguageProvider>
              <GoogleTranslateBridge />
              {children}
            </LanguageProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

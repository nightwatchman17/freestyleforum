import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/common/ThemeProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    var isDark = stored !== "light";
    document.documentElement.classList.toggle("dark", isDark);
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Competitive Programming, Math & Olympiad Training`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "competitive programming",
    "math olympiad",
    "olympiad training",
    "IOI",
    "IMO",
    "ICPC",
    "algorithms",
    "data structures",
    "number theory",
    "combinatorics",
    "geometry",
    "problem solving",
    "contest practice",
  ],
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  icons: {
    icon: "/assets/favicon.png",
    apple: "/assets/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} — Competitive Programming, Math & Olympiad Training`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "Freestyle Forum — competitive programming, math olympiads and problem solving",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Competitive Programming, Math & Olympiad Training`,
    description: siteConfig.description,
    images: ["/assets/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-bg font-sans text-textPrimary antialiased transition-colors duration-200">
        <div
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="page-bg-map absolute -top-[6vh] left-1/2 aspect-[1080/426] w-[min(1750px,128vw)] -translate-x-1/2 opacity-15 blur-[0.3px] dark:opacity-30" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(52% 42% at 82% 0%, rgba(56, 189, 248, 0.13) 0%, transparent 70%), radial-gradient(46% 40% at 12% 8%, rgba(99, 102, 241, 0.12) 0%, transparent 72%), radial-gradient(60% 45% at 50% 108%, rgba(14, 116, 144, 0.12) 0%, transparent 70%)",
            }}
          />
        </div>

        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:border focus:border-borderStrong focus:bg-surfaceElevated focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-textPrimary"
          >
            Skip to content
          </a>
          <div className="relative z-10 flex min-h-screen flex-col">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AGENCY_CONFIG } from "@/data/agency";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#06070a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f7fc" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(AGENCY_CONFIG.siteUrl),
  title: {
    default: `${AGENCY_CONFIG.brandFullName} — Web Development Agency & Custom SaaS Engineering`,
    template: `%s | ${AGENCY_CONFIG.brandFullName}`,
  },
  description:
    "Full-stack web development agency specializing in custom web applications, multi-tenant SaaS development, backend & API engineering, headless e-commerce, and scalable cloud deployment.",
  keywords: [
    "web development agency",
    "custom web development",
    "SaaS development",
    "backend development",
    "full-stack Next.js agency",
    "TypeScript software studio",
    "headless e-commerce development",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: AGENCY_CONFIG.brandFullName,
    title: `${AGENCY_CONFIG.brandFullName} — Custom Web & SaaS Engineering Agency`,
    description:
      "Senior full-stack engineering studio crafting high-conversion custom websites, scalable SaaS products, and resilient backend APIs.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${AGENCY_CONFIG.brandFullName} — Custom Web & SaaS Engineering Agency`,
    description:
      "Senior full-stack engineering studio crafting high-conversion custom websites, scalable SaaS products, and resilient backend APIs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('strata-theme');var r=document.documentElement;r.classList.remove('dark','light');if(t==='light'){r.classList.add('light');r.style.colorScheme='light';}else{r.classList.add('dark');r.style.colorScheme='dark';}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: AGENCY_CONFIG.brandFullName,
    description:
      "Full-stack web development agency specializing in custom web platforms, SaaS architecture, backend APIs, UI/UX engineering, and cloud deployment.",
    url: AGENCY_CONFIG.siteUrl,
    email: AGENCY_CONFIG.contact.email,
    areaServed: "Worldwide",
    serviceType: [
      "Full-Stack Web Development",
      "Custom Website Development",
      "SaaS Development",
      "Backend & API Development",
      "UI/UX Implementation",
      "E-Commerce Development",
      "Cloud & Deployment",
    ],
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark ${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-[var(--bg-canvas)] text-[var(--fg-primary)] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--fg-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--bg-canvas)]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

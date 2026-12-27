import type { Metadata, Viewport } from "next";
import { Anton, Unbounded, Kaushan_Script } from "next/font/google";
import { SITE_CONTENT } from "@/lib/content";
import { StudioCursor } from "@/components/StudioCursor";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});

const kaushanScript = Kaushan_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-kaushan",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_CONTENT.meta.title,
  description: SITE_CONTENT.meta.description,
  icons: {
    icon: [{ url: "/icon-v2.png", type: "image/png" }],
    shortcut: ["/icon-v2.png"],
    apple: [{ url: "/icon-v2.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#01161A",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${unbounded.variable} ${anton.variable} ${kaushanScript.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if('scrollRestoration'in history)history.scrollRestoration='manual';var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];if((n&&n.type==='reload')||!window.location.hash){if(n&&n.type==='reload'&&window.location.hash){history.replaceState(null,'',window.location.pathname+window.location.search);}window.scrollTo(0,0);}}catch(e){}`,
          }}
        />
        <link rel="preload" as="image" href="/logo-v2.png" />
        {/* Free official Fontshare CDN for Satoshi (400, 500, 700) + Panchang (700, 800) */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&f[]=panchang@700,800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#0FC0D0] selection:text-[#011316]">
        {children}
        <StudioCursor />
      </body>
    </html>
  );
}

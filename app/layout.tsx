import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: "Yong Justice Numfor — IT & Digital Solutions Specialist", template: "%s — Yong Justice Numfor" },
  description: "IT and Digital Solutions Specialist combining web applications, technical support, customer service, data organisation, digitalisation, and operational experience.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yong-justice.vercel.app"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="portfolio-fonts">
        {process.env.NODE_ENV === "development" && <script src="https://mcp.figma.com/mcp/html-to-design/capture.js" async />}
        <script dangerouslySetInnerHTML={{ __html: `(function(){var l=location.pathname.split('/')[1];if(l==='en'||l==='fr')document.documentElement.lang=l;try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.dataset.theme='dark'}catch(e){}})()` }} />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

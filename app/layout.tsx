import "./globals.css";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import { Header } from "./components/navigation/header/header";
import { Footer } from "./components/navigation/footer/footer";
import { ThemeProvider } from "@/components/theme-provider";
import { RibbonBackground } from "@/components/RibbonBackground";
import { TimedSignupPopup } from "@/components/TimedSignupPopup";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.walnutai.ai";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: "%s | WalnutAI",
    default: "WalnutAI | Autonomous Quality Engineering & AI SDLC Platform",
  },
  description:
    "WalnutAI connects your entire SDLC with AI agents that generate tests, detect code gaps, engineer requirements, and automate releases.",
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        "font-sans",
        jakarta.variable,
        playfair.variable
      )}
      suppressHydrationWarning
    >
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KW6F8X65');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className="min-h-full flex flex-col relative bg-white dark:bg-black text-black dark:text-white transition-colors duration-150">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KW6F8X65"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          disableTransitionOnChange
        >
          {/* Site-wide full-screen animated background (12% opacity) */}
          <RibbonBackground />

          <div className="relative z-10 flex flex-col min-h-screen">
            <Header />
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
          {/* Periodic 2m 30s Signup Popup */}
          <TimedSignupPopup />
        </ThemeProvider>
      </body>
    </html>
  );
}

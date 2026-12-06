import type { Metadata } from "next";
import "@/styles/globals.css";
import { CursorProvider } from "@/context/CursorContext";
import { ScrollProvider } from "@/context/ScrollContext";
import Cursor from "@/components/UI/Cursor";
import MainNavigation from "@/components/navigation/MainNavigation";
import Footer from "@/components/Footer";

// what messengers and social sites show when the link is shared
const SHARE_TITLE = "Kristina K. · Product Designer";
const SHARE_DESCRIPTION =
  "8+ years of product design, experience across internal tooling, financial platforms and apps that control connected hardware.";

export const metadata: Metadata = {
  metadataBase: new URL("https://khaspekova.github.io"),
  title: "Kristina Khaspekova - Product Designer",
  description: SHARE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Kristina K.",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{`[data-scramble="pending"] { color: inherit !important; }`}</style>
        </noscript>
        <CursorProvider>
          <ScrollProvider>
            <div className="root-layout">
              <div className="content">
                <Cursor />
                <MainNavigation />
                <main>{children}</main>
                <Footer />
              </div>
            </div>
          </ScrollProvider>
        </CursorProvider>
      </body>
    </html>
  );
}

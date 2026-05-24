import type { Metadata } from "next";
import "./globals.css";
import DevWarningSuppress from "@/components/DevWarningSuppress";

export const metadata: Metadata = {
  title: "GiftHaven — Premium Event Gifts",
  description: "Curated gifts for Graduations, Weddings, and Corporate Events. Discover thoughtfully crafted presents that make every occasion unforgettable.",
  keywords: ["gifts", "graduation gifts", "wedding gifts", "corporate gifts", "premium presents"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DevWarningSuppress />
        {children}
      </body>
    </html>
  );
}

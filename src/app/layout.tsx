import type { Metadata, Viewport } from "next";
import { brandAssetPath } from "@/lib/app-config";
import "./globals.css";

export const metadata: Metadata = {
  title: "BRATZ",
  description: "Личный тренировочный штаб BRATZ в Telegram",
  icons: {
    icon: [
      {
        url: brandAssetPath("favicon.svg"),
        type: "image/svg+xml"
      },
      {
        url: brandAssetPath("favicon-32.png"),
        sizes: "32x32",
        type: "image/png"
      }
    ],
    apple: [
      {
        url: brandAssetPath("bratz-telegram-app-icon-512.png"),
        sizes: "512x512",
        type: "image/png"
      }
    ]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#17071f"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}

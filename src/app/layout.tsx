import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAHRA QORBANY — Four Worlds, One Mind",
  description:
    "Interactive 3D portfolio by Zahra Qorbany: Programming, Marketing, Graphic & UI/UX, and Video & 3D Motion.",
  openGraph: {
    title: "ZAHRA QORBANY — Four Worlds, One Mind",
    description: "Four interactive creative worlds inside one 3D WebGL stage.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#13110F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

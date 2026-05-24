import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PagerQuest — MiMo Incident Response Simulator",
  description: "Gamified AI incident response simulator powered by Xiaomi MiMo V2.5 Pro",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

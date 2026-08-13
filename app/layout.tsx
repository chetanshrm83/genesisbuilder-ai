import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ProfitPilot CRM",
  description: "Dropshipping financial CRM for profit, capital, and growth"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

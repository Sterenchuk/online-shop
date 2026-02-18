import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOn Existent",
  description: "Shop with intention to own non existent",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

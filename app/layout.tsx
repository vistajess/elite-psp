import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elite PSP",
  description: "Exclusive social companionship",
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

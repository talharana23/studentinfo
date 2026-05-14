import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GCUH — Student CMS",
  description: "Admin portal for student record lookup",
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
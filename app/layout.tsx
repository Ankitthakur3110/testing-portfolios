import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ankit Thakur | Senior Software Developer",
  description:
    "Animated portfolio for Ankit Thakur, a senior frontend-focused full stack engineer building scalable web products."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

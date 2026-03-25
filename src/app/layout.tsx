import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marriage Certificate Navigator",
  description:
    "Free step-by-step guide to getting your marriage certificate in any US state",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}

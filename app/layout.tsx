import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "NEXOV — Digital Product Development & Technology Solutions",
  description:
    "From intuitive interfaces to powerful digital products, NEXOV transforms ideas into modern, scalable, and meaningful experiences. Registered in 2023 in Erode, India.",
  metadataBase: new URL("https://nexov.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-[#343B5B]">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}

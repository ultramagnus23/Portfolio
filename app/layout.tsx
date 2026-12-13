import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL("https://chaitanyatripathi.me"),
  title: "Chaitanya Tripathi · Builder & Researcher",
  description:
    "CS and Entrepreneurship at Ashoka University. Systems that turn messy public data into results someone can check, and research in computational holography.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Chaitanya Tripathi · Builder & Researcher",
    description:
      "Apex F1, FoodSafe India, CollegeOS, HoloAgent and HoloForge.",
    url: "https://chaitanyatripathi.me",
    siteName: "Chaitanya Tripathi",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://api.fontshare.com"
          crossOrigin=""
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@700,600,500&f[]=instrument-sans@400,500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="grain bg-base text-white antialiased">
        <ScrollProgress />
        <CustomCursor />
        <Nav />
        {children}
      </body>
    </html>
  );
}

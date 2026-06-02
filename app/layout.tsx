import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Moah Studio",
  description:
    "Moah Studio is a Creative Design Studio and Growth Accelerator, building ecosystems where brands and startups shape the future.",
  metadataBase: new URL("https://www.moah.studio"),
  openGraph: {
    title: "Moah Studio",
    description:
      "Moah Studio is a Creative Design Studio and Growth Accelerator, building ecosystems where brands and startups shape the future.",
    url: "https://www.moah.studio/",
    siteName: "Moah Studio",
    images: [
      {
        url: "https://framerusercontent.com/images/txlJm3bfCnFhxC9Y8Rsv2Bvto0E.png",
        width: 1200,
        height: 630,
        alt: "Moah Studio"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Moah Studio",
    description:
      "Moah Studio is a Creative Design Studio and Growth Accelerator, building ecosystems where brands and startups shape the future.",
    images: ["https://framerusercontent.com/images/txlJm3bfCnFhxC9Y8Rsv2Bvto0E.png"]
  },
  icons: {
    icon: "https://framerusercontent.com/images/m0PByIh8SFAz3TREfcqJMPYyIA.png",
    apple: "https://framerusercontent.com/images/m0PByIh8SFAz3TREfcqJMPYyIA.png"
  }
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

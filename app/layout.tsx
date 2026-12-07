
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Uday & Pooja | Our Wedding",
  description:
    "Together with our families, we invite you to celebrate the wedding of Uday and Pooja.",
  openGraph: {
    title: "Uday & Pooja | Our Wedding",
    description: "Two hearts. One journey. A lifetime of love awaits.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

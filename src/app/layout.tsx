import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURA Pilates & Movement | Premium Luxury Wellness Studio",
  description: "Experience Calming, Elegant, and Restorative Pilates Reformer & Mat movement sessions. Indulge in premium wellness, private coaching, and group recovery programs.",
  keywords: ["pilates", "luxury pilates", "reformer pilates", "wellness studio", "mindful movement", "yoga", "fitness"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans selection:bg-light-sage selection:text-primary-green">
        {children}
      </body>
    </html>
  );
}

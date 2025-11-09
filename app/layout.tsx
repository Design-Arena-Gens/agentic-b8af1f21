import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Islandzki Interaktywnie",
  description: "Ćwiczenia interaktywne z języka islandzkiego."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}

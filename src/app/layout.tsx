import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Birthday: A Special Photo Game with a Birthday Surprise",
  description:
    "Play a fun birthday card game. Complete the collection to reveal a special birthday message!",
  keywords: [
    "birthday card game",
    "birthday surprise game",
    "photo card challenge",
    "birthday day surprise",
    "birthday game",
    "memory game",
    "birthday gift",
  ],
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

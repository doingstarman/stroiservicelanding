import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "НормативПро - AI-помощник по строительным нормам",
  description:
    "Лендинг и сервис ИИ-поиска по СП, ГОСТ, СанПиН и внутренним документам для девелоперов и проектных команд.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

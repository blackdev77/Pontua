import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pontua",
  description: "Sistema premium de controle de ponto eletrônico",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}

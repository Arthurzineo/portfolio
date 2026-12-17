import type { Metadata } from "next";
import { bootScript } from "@/lib/boot";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arthur Gonçalves | Security Engineering & AI Security",
  description:
    "Projetos de Arthur Gonçalves em engenharia de segurança, automação de SIEM e EDR e pesquisa em detecção de ataques web com IA.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/dragon.png",
    shortcut: "/dragon.png",
    apple: "/dragon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // A saved language may override the server default before hydration.
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

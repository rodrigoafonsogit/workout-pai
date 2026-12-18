import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import PainelProjeto from "@/components/PainelProjeto";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const descricao =
  "Web app de treino feita à medida: plano semanal Push, Pull e Misto, vídeos reais de cada exercício, registo de pesos e temporizador de descanso.";

export const metadata: Metadata = {
  metadataBase: new URL("https://workout-pai.vercel.app"),
  title: { default: "Treino do Pai", template: "%s · Treino do Pai" },
  description: descricao,
  applicationName: "Treino do Pai",
  authors: [{ name: "Rodrigo", url: "https://github.com/rodrigoafonsogit" }],
  keywords: ["treino", "ginásio", "PWA", "Next.js", "React", "TypeScript"],
  openGraph: {
    type: "website",
    locale: "pt_PT",
    url: "/",
    siteName: "Treino do Pai",
    title: "Treino do Pai",
    description: descricao,
  },
  twitter: { card: "summary_large_image", title: "Treino do Pai", description: descricao },
  appleWebApp: { capable: true, title: "Treino", statusBarStyle: "default" },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6f5" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0f0d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-PT" className={inter.variable}>
      <body className="min-h-dvh font-sans antialiased">
        <PainelProjeto />
        {/* Em ecrãs grandes a app ocupa a metade direita; no telemóvel ocupa o ecrã todo. */}
        <div className="coluna-app">{children}</div>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { getLocale } from "@/lib/locale";
import { ToastProvider } from "@/components/toast-provider";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "../../public/fonts/poppins-400-latin.woff2", weight: "400" },
    { path: "../../public/fonts/poppins-500-latin.woff2", weight: "500" },
    { path: "../../public/fonts/poppins-600-latin.woff2", weight: "600" },
    { path: "../../public/fonts/poppins-700-latin.woff2", weight: "700" },
    { path: "../../public/fonts/poppins-800-latin.woff2", weight: "800" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = localFont({
  src: "../../public/fonts/montserrat-500-700-latin.woff2",
  weight: "500 700",
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Anime Plays — Seu diário de animes",
    template: "%s · Anime Plays",
  },
  description:
    "Organize seu diário de animes: registre o que assistiu, avalie títulos e mantenha sua lista do que quer ver. Simples, bonito e feito para fãs.",
  manifest: "/manifest.json",
  applicationName: "Anime Plays",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Anime Plays",
  },
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Anime Plays — Seu diário de animes",
    description:
      "Registre o que assistiu, avalie títulos e monte sua lista. O diário de animes feito para você.",
    type: "website",
    locale: "pt_BR",
    siteName: "Anime Plays",
  },
};

export const viewport: Viewport = {
  themeColor: "#100F16",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale} className={`${poppins.variable} ${montserrat.variable}`}>
      <body className="app-body">
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}

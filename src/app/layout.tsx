import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./motion.css";

const paperMono = localFont({
  src: "../fonts/PaperMono-Variable.woff2",
  weight: "100 800",
  variable: "--font-paper-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cairn — a local-first workspace for your projects",
  description:
    "Tasks, notes, decisions and an AI assistant in one desktop app. Everything lives in a single SQLite file on your machine.",
  openGraph: {
    title: "Cairn — a local-first workspace for your projects",
    description:
      "Tasks, notes, decisions and an AI assistant in one desktop app. Everything lives in a single SQLite file on your machine.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${paperMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

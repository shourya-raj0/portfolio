import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shourya Rajput | AI Engineer & Agentic Systems Developer",
  description:
    "Portfolio of Shourya Rajput — Computer Science student building Generative AI applications, intelligent agents and scalable software systems.",
  openGraph: {
    title: "Shourya Rajput | AI Engineer & Agentic Systems Developer",
    description:
      "CRIMSON — Immersive portfolio showcasing Generative AI, Agentic Systems, RAG pipelines and applied machine learning work.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shourya Rajput | AI Engineer & Agentic Systems Developer",
    description:
      "Computer Science student building Generative AI applications, intelligent agents and scalable software systems.",
  },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#080808] font-sans text-[#F5F5F5] antialiased selection:bg-[#B51226] selection:text-white">
        {children}
      </body>
    </html>
  );
}

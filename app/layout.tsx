import "./globals.css";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle =
  "Édipo Marques — Industrial & Software Engineering, Data Analytics";
const siteDescription =
  "Édipo Marques is a Berlin-based industrial and software engineer working with data analytics, AI and process improvement. MSc in Software Engineering (Berlin, 2025), BSc in Industrial Engineering (Brazil, 2021), with experience building Tableau and Python dashboards for senior management.";

export const metadata: Metadata = {
  metadataBase: new URL("https://edipomarques.io"),
  title: {
    default: siteTitle,
    template: "%s | Édipo Marques",
  },
  description: siteDescription,
  keywords: [
    "Édipo Marques",
    "industrial engineering",
    "software engineering",
    "data analytics",
    "process improvement",
    "consulting",
    "audit technology",
    "Berlin",
  ],
  authors: [{ name: "Édipo Marques", url: "https://edipomarques.io" }],
  creator: "Édipo Marques",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: "Édipo Marques",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: "/profile.png", alt: "Édipo Marques" }],
  },
  twitter: {
    card: "summary",
    title: siteTitle,
    description: siteDescription,
    images: ["/profile.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />   {/* Barra de navegação fixa */}
        {children}   {/* Conteúdo da página (Home, About, Projects, Contact...) */}
      </body>
    </html>
  );
}

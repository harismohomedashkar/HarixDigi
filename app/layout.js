import Link from "next/link";
import Header from "@/components/Header";
import { site } from "@/lib/content";
import "./globals.css";
import Footer from "@/components/Footer";

// Render every page on the server for each request (SSR).
export const dynamic = "force-dynamic";

export const metadata = {
  title: { default: `${site.name} | Software development`, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" id="top">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

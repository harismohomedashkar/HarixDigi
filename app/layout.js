import Link from "next/link";
import Header from "@/components/Header";
import { site } from "@/lib/content";
import "./globals.css";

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
        <footer className="footer">
          <div className="wrap foot">
            <div><strong className="logo">Harix<span>Digi</span></strong><p>{site.description}</p></div>
            <div className="foot-links">
              {site.socials.map((s) => <a key={s.href} href={s.href}>{s.label}</a>)}
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/data-protection">Data Protection Notice</Link>
              <a href="#top">Back to top ↑</a>
            </div>
          </div>
          <div className="wrap copy">© {new Date().getFullYear()} {site.name}</div>
        </footer>
      </body>
    </html>
  );
}

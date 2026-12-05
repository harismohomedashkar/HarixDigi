"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { industries } from "@/lib/content";

const links = [["/", "Home"], ["/about", "About"], ["/work", "Work"], ["/case-studies", "Case Studies"], ["/industries", "Industries"], ["/careers", "Careers"], ["/contact", "Contact"]];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  const active = (href) => (href === "/" ? path === "/" : path.startsWith(href));

  return (
    <header className="header">
      <div className="wrap bar">
        <Link href="/" className="logo">Harix<span>Digi</span></Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"}>
          {links.map(([href, label]) => (
            <div key={href} className="item">
              <Link href={href} aria-current={active(href) ? "page" : undefined}>{label}</Link>
              {href === "/industries" && (
                <div className="dropdown">
                  {industries.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`}>{i.title}</Link>)}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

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
          {nav.map((item) => (
            <div key={item.href} className="item">
              <Link href={item.href} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>
              {item.children && (
                <div className="dropdown">
                  {item.children.map((c) => (
                    <Link key={c.href} href={c.href} aria-current={active(c.href) ? "page" : undefined}>{c.label}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
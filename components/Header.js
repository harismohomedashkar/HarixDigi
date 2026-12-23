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
  // an item is "current" if it, or any child, matches the page
  const current = (item) => (item.href ? active(item.href) : item.children?.some((c) => c.href && active(c.href)));

  return (
    <header className="header">
      <div className="wrap bar">
        <Link href="/" className="logo">Harix<span>Digi</span></Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav" className={open ? "nav open" : "nav"}>
          {nav.map((item) => (
            <div key={item.label} className="item">
              {item.href ? (
                <Link href={item.href} aria-current={active(item.href) ? "page" : undefined}>{item.label}</Link>
              ) : (
                <span
                  className="nav-label"
                  data-current={current(item) ? "true" : undefined}
                  tabIndex={item.children ? 0 : undefined}   // keyboard users can still open the dropdown
                  aria-haspopup={item.children ? "true" : undefined}
                >
                  {item.label}
                </span>
              )}
              {item.children && (
                <div className="dropdown">
                  {item.children.map((c) =>
                    c.href ? (
                      <Link key={c.label} href={c.href} aria-current={active(c.href) ? "page" : undefined}>{c.label}</Link>
                    ) : (
                      <span key={c.label} className="nav-label sub">{c.label}</span>
                    )
                  )}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
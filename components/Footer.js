import Link from "next/link";
import { Mail, ArrowUp } from "lucide-react";
import { site, services, nav } from "@/lib/content";

function FooterLinks({ items }) {
    return (
        <ul>
            {items.map((item) => (
                <li key={item.label}>
                    {item.href ? <Link href={item.href}>{item.label}</Link> : <span className="foot-label">{item.label}</span>}
                    {item.children && <FooterLinks items={item.children} />}
                </li>
            ))}
        </ul>
    );
}

export default function Footer() {
    return (
        <footer className="footer">
            <div className="wrap">
                <div className="foot-grid">
                    <div className="foot-brand">
                        <Link href="/" className="logo">Harix<span>Digi</span></Link>
                        <p>{site.tagline}. {site.description}</p>
                        <a href={`mailto:${site.email}`} className="foot-mail"><Mail size={16} aria-hidden="true" /> {site.email}</a>
                        {site.socials.length > 0 && (
                            <ul className="foot-social">
                                {site.socials.map((s) => <li key={s.label}><a href={s.href}>{s.label}</a></li>)}
                            </ul>
                        )}
                    </div>

                    <nav aria-label="Company">
                        <h4>Company</h4>
                        <FooterLinks items={nav} />
                    </nav>

                    <nav aria-label="Services">
                        <h4>Services</h4>
                        <ul>{services.tiles.map((s) => <li key={s.title}>{s.title}</li>)}</ul>
                    </nav>

                    <div>
                        <h4>Start a project</h4>
                        <p className="foot-cta-text">Have something you want built? Tell us about it.</p>
                        <Link href="/contact" className="btn outline light-outline">Contact us</Link>
                    </div>
                </div>

                <div className="foot-bar">
                    <span>&copy; {new Date().getFullYear()} HarixDigi. All rights reserved.</span>
                    <span className="foot-legal">
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/data-protection">Data Protection Notice</Link>
                        <a href="#" className="to-top">Back to top <ArrowUp size={14} aria-hidden="true" /></a>
                    </span>
                </div>
            </div>
        </footer>
    );
}
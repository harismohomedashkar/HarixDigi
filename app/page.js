import Link from "next/link";
import { Services, ClientTypes, CaseStudyCards, CallToAction } from "@/components/blocks";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="hero"><div className="wrap hero-grid">
        <div>
          <h1>{site.tagline}</h1>
          <p>Custom web and mobile development. Bring us an idea and our developers and designers will help turn it into a product.</p>
          <Link href="/about" className="btn">Learn more</Link>
        </div>
        <svg viewBox="0 0 400 320" aria-hidden="true" className="art">
          <rect x="30" y="30" width="300" height="210" rx="14" fill="#fff" stroke="#5B5B5B" strokeWidth="4" />
          <path d="M30 68h300" stroke="#5B5B5B" strokeWidth="4" />
          <circle cx="52" cy="49" r="6" fill="#00667D" /><circle cx="72" cy="49" r="6" fill="#5B5B5B" /><circle cx="92" cy="49" r="6" fill="#00667D" />
          <path d="M60 100h110M80 126h150M80 152h90M60 178h130M60 204h70" stroke="#d6d6d6" strokeWidth="10" strokeLinecap="round" />
          <rect x="270" y="130" width="100" height="165" rx="16" fill="#5B5B5B" />
          <rect x="282" y="150" width="76" height="60" rx="8" fill="#fff" />
          <path d="M285 232h68M285 254h44" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
        </svg>
      </div></section>

      <section className="section"><div className="wrap">
        <h2>Let&rsquo;s build something great</h2><Services />
      </div></section>

      <section className="section tint"><div className="wrap">
        <h2>Who we work with</h2><ClientTypes />
      </div></section>

      <section className="section"><div className="wrap">
        <h2>Case studies</h2><CaseStudyCards />
        <p className="center"><Link href="/case-studies" className="btn">View all case studies</Link></p>
      </div></section>

      <CallToAction />
    </>
  );
}

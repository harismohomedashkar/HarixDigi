import Link from "next/link";
import { site, caseStudies, services, clientTypes, howItWorks } from "@/lib/content";
import { ThumbsUp, Check } from "lucide-react";

// Serrated seal outline, computed once
export const seal = Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2;
  const r = i % 2 ? 37 : 40;
  return `${i ? "L" : "M"}${(50 + r * Math.cos(a)).toFixed(2)} ${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join("") + "Z";

export function PageHead({ title, intro }) {
  return (
    <section className="page-head"><div className="wrap">
      <h1>{title}</h1>{intro && <p>{intro}</p>}
    </div></section>
  );
}

export function Services() {
  return (
    <section className="section services"><div className="wrap">
      <span className="eyebrow">{services.eyebrow}</span>
      <h2 >{services.title}</h2>
      {/* <p className="how-intro">{howItWorks.intro}</p> */}
      <div className="grid">
        {services.tiles.map((s) => (
          <article key={s.title} className="card">
            <img src={s.image} alt="" width={320} height={200} className="thumb" />
            <h3>{s.title}</h3><p>{s.text}</p>
            <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </article>
        ))}
      </div>
    </div></section>
  );
}

export function HowItWorks() {
  return (
    <section className="section how"><div className="wrap">
      <span className="eyebrow">{howItWorks.eyebrow}</span>
      <h2 >{howItWorks.title}</h2>
      {/* <p className="how-intro">{howItWorks.intro}</p> */}
      <ol className="steps">
        {howItWorks.steps.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div></section>
  );
}

export function ClientTypes() {
  return (
    <div className="grid">
      {clientTypes.map((c) => <div key={c.title} className="client"><h3>{c.title}</h3><p>{c.text}</p></div>)}
    </div>
  );
}

export function CaseStudyCards() {
  return (
    <div className="grid">
      {caseStudies.map((c) => (
        <Link key={c.slug} href={`/case-studies/${c.slug}`} className="card case">
          <img src={c.image} alt="" width={320} height={200} className="thumb" />
          <small>{c.client}</small><h3>{c.title}</h3><p>{c.summary}</p><b>Read more →</b>
        </Link>
      ))}
    </div>
  );
}

export function CallToAction() {
  return (
    <section className="cta"><div className="wrap">
      <span className="cta-badge">
        <svg viewBox="0 0 100 100" aria-hidden="true"><path d={seal} fill="#00454f" /></svg>
        <ThumbsUp size={34} strokeWidth={2.2} color="#fff" />
      </span>
      <h2>You definitely want to work with us!</h2>
      <Link href="/contact" className="btn outline">Contact us now</Link>
    </div></section>
  );
}

export function Badge() {
  return (
    <span className="cta-badge">
      <svg viewBox="0 0 100 100" aria-hidden="true"><path d={seal} fill="#00454f" /></svg>
      <Check size={38} strokeWidth={3} color="#fff" aria-hidden="true" />
    </span>
  );
}

export function Hero() {
  return (
    <section className="hero"><div className="wrap hero-grid">
      <div>
        <h1>{site.tagline}</h1>
        <p>Bring up the idea.<br />Walk away with your product.<br />Custom software development done right<Badge /></p>
        <Link href="/contact" className="btn outline">Let&rsquo;s Discuss</Link>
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
  );
} 

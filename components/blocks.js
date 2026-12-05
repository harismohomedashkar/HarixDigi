import Link from "next/link";
import { caseStudies, services, clientTypes } from "@/lib/content";

export function PageHead({ title, intro }) {
  return (
    <section className="page-head"><div className="wrap">
      <h1>{title}</h1>{intro && <p>{intro}</p>}
    </div></section>
  );
}

export function Services() {
  return (
    <div className="grid">
      {services.map((s) => (
        <article key={s.title} className="card">
          <img src={s.image} alt="" width={320} height={200} className="thumb" />
          <h3>{s.title}</h3><p>{s.text}</p>
          <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
      ))}
    </div>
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
      <h2>Have something you want built?</h2>
      <Link href="/contact" className="btn light">Contact us now</Link>
    </div></section>
  );
}

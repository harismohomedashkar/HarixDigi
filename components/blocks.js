import Link from "next/link";
import { site, caseStudies, services, clientTypes, howItWorks, agile } from "@/lib/content";
import { ThumbsUp, Check } from "lucide-react";

import { MessagesSquare, ClipboardList, SearchCheck, Code, FlaskConical, Rocket, PackageCheck, MessageSquareHeart } from "lucide-react";

const W = 198, H = 54;
const ring = { cx: 640, cy: 290, rx: 240, ry: 175 };
const startIcons = [MessagesSquare, ClipboardList];
const loopIcons = [SearchCheck, Code, FlaskConical, Rocket, PackageCheck, MessageSquareHeart];
const angles = [180, 240, 300, 360, 60, 120]; // clockwise from the left

export function AgileFlow({ start, loop, loopNote }) {
  const P = angles.map((deg) => {
    const t = (deg * Math.PI) / 180;
    return { x: Math.round(ring.cx + ring.rx * Math.cos(t)), y: Math.round(ring.cy + ring.ry * Math.sin(t)) };
  });
  const S = [{ x: 110, y: 190 }, { x: 110, y: 290 }];
  const [a, b, c, d, e, f] = P, h = H / 2, w = W / 2;

  const solid = [
    `M${S[0].x} ${S[0].y + h}V${S[1].y - h}`,
    `M${S[1].x + w} ${S[1].y}H${a.x - w}`,
    `M${a.x} ${a.y - h}Q${a.x} ${b.y} ${b.x - w} ${b.y}`,
    `M${b.x + w} ${b.y}H${c.x - w}`,
    `M${c.x + w} ${c.y}Q${d.x} ${c.y} ${d.x} ${d.y - h}`,
    `M${d.x} ${d.y + h}Q${d.x} ${e.y} ${e.x + w} ${e.y}`,
    `M${e.x - w} ${e.y}H${f.x + w}`,
  ];
  const back = `M${f.x - w} ${f.y}Q${a.x} ${f.y} ${a.x} ${a.y + h}`;

  const Node = ({ p, Icon, label, fill, stroke, ink, badge }) => (
    <g>
      <rect x={p.x - w} y={p.y - h} width={W} height={H} rx={h} fill={fill} stroke={stroke} strokeWidth="2" />
      <circle cx={p.x - w + 27} cy={p.y} r="15" fill={badge} />
      <Icon x={p.x - w + 17} y={p.y - 10} width="20" height="20" strokeWidth={2.2} color={fill === "#fff" ? "#fff" : stroke} aria-hidden="true" />
      <text x={p.x - w + 52} y={p.y + 5} fontSize="14" fontWeight="600" fill={ink}>{label}</text>
    </g>
  );

  return (
    <svg viewBox="0 90 1000 400" role="img" aria-label="Agile delivery loop" className="agile-art">
      <defs>
        <marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#00667D" />
        </marker>
        <marker id="ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill="#5B5B5B" />
        </marker>
      </defs>

      {/* faint ring behind everything */}
      <ellipse cx={ring.cx} cy={ring.cy} rx={ring.rx - 30} ry={ring.ry - 30} fill="#f4f4f4" />

      <text x={S[0].x - w} y={S[0].y - h - 12} fontSize="12" fontWeight="700" letterSpacing="2" fill="#5B5B5B">START HERE</text>

      {solid.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={i < 2 ? "#5B5B5B" : "#00667D"} strokeWidth="2.5" markerEnd={`url(#${i < 2 ? "ag" : "ah"})`} />
      ))}
      <path d={back} fill="none" stroke="#00667D" strokeWidth="2.5" strokeDasharray="7 6" markerEnd="url(#ah)" />

      <text x={a.x - 15} y={f.y - 52} textAnchor="end" fontSize="13" fontStyle="italic" fill="#00667D">
        <tspan x={a.x - 15}>{loopNote[0]}</tspan>
        <tspan x={a.x - 15} dy="18">{loopNote[1]}</tspan>
      </text>

      {S.map((p, i) => (
        <Node key={i} p={p} Icon={startIcons[i]} label={start[i]} fill="#5B5B5B" stroke="#5B5B5B" ink="#fff" badge="#fff" />
      ))}
      {P.map((p, i) => (
        <Node key={i} p={p} Icon={loopIcons[i]} label={loop[i]}
          fill={i === 0 ? "#00667D" : "#fff"} stroke="#00667D" ink={i === 0 ? "#fff" : "#00454f"}
          badge={i === 0 ? "#fff" : "#00667D"} />
      ))}

      <text x={ring.cx} y={ring.cy - 4} textAnchor="middle" fontSize="17" fontWeight="700" fill="#00454f">Repeat for every feature</text>
      <text x={ring.cx} y={ring.cy + 18} textAnchor="middle" fontSize="13.5" fill="#5B5B5B">Small steps, checked together</text>
    </svg>
  );
}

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

export function Agile() {
  return (
    <section className="section"><div className="wrap">
      <span className="eyebrow">{agile.eyebrow}</span>
      <h2>{agile.title}</h2>
      <AgileFlow start={agile.start} loop={agile.loop} loopNote={agile.loopNote} />
      <div className="grid promises">
        {agile.promises.map((p) => (
          <div key={p.title}><h3>{p.title}</h3><p>{p.text}</p></div>
        ))}
      </div>
    </div></section>
  );
}

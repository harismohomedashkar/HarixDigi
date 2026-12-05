import { PageHead, CallToAction } from "@/components/blocks";
export const metadata = { title: "About" };
const values = [["Start small", "We ship a usable first version early, then improve it with real feedback."], ["Be plain", "Clear estimates, regular demos and honest trade-offs."], ["Own the quality", "Reviewed, tested and documented code that your team can take over."]];
export default function About() {
  return (
    <>
      <PageHead title="About HarixDigi" intro="We are a software startup that helps organisations design, build and run digital products." />
      <section className="section"><div className="wrap">
        <h2>How we work</h2>
        <div className="grid">{values.map(([t, d]) => <article key={t} className="card"><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div></section>
      <CallToAction />
    </>
  );
}

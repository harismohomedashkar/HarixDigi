import Link from "next/link";
import { PageHead, CallToAction } from "@/components/blocks";
import { industries } from "@/lib/content";
export const metadata = { title: "Industries" };
export default function Industries() {
  return (<><PageHead title="Industries" intro="Where our skills apply." />
    <section className="section"><div className="wrap grid">
      {industries.map((i) => <Link key={i.slug} href={`/industries/${i.slug}`} className="card case"><h3>{i.title}</h3><p>{i.text}</p></Link>)}
    </div></section><CallToAction /></>);
}

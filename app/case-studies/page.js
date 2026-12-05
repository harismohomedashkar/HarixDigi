import { PageHead, CaseStudyCards, CallToAction } from "@/components/blocks";
export const metadata = { title: "Case Studies" };
export default function CaseStudies() {
  return (<><PageHead title="Case studies" intro="Sample projects, to be replaced with real ones." />
    <section className="section"><div className="wrap"><CaseStudyCards /></div></section><CallToAction /></>);
}

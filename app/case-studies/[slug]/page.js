import { notFound } from "next/navigation";
import { PageHead, CallToAction } from "@/components/blocks";
import { caseStudies } from "@/lib/content";

const find = async (params) => {
  const { slug } = await params;
  return caseStudies.find((c) => c.slug === slug) ?? notFound();
};
export async function generateMetadata({ params }) {
  return { title: (await find(params)).title };
}
export default async function CaseStudy({ params }) {
  const c = await find(params);
  return (
    <>
      <PageHead title={c.title} intro={c.client} />
      <section className="section"><div className="wrap prose">
        <h2>The challenge</h2><p>{c.challenge}</p>
        <h2>What we built</h2><p>{c.solution}</p>
        <h2>The result</h2><p>{c.result}</p>
      </div></section>
      <CallToAction />
    </>
  );
}

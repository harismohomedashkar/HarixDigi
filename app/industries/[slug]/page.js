import { notFound } from "next/navigation";
import { PageHead, Services, CallToAction } from "@/components/blocks";
import { industries } from "@/lib/content";

const find = async (params) => {
  const { slug } = await params;
  return industries.find((i) => i.slug === slug) ?? notFound();
};
export async function generateMetadata({ params }) {
  return { title: (await find(params)).title };
}
export default async function Industry({ params }) {
  const i = await find(params);
  return (<><PageHead title={i.title} intro={i.text} />
    <section className="section"><div className="wrap"><h2>How we can help</h2><Services /></div></section><CallToAction /></>);
}

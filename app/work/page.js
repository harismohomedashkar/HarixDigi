import { PageHead, Services, CallToAction } from "@/components/blocks";
export const metadata = { title: "Work" };
export default function Work() {
  return (<><PageHead title="What we do" intro="From first prototype to a platform in production." />
    <section className="section"><div className="wrap"><Services /></div></section><CallToAction /></>);
}

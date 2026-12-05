import { PageHead } from "@/components/blocks";
import { site } from "@/lib/content";
export const metadata = { title: "Careers" };
export default function Careers() {
  return (<><PageHead title="Careers" intro="Like building useful things? We'd like to hear from you." />
    <section className="section"><div className="wrap prose">
      <p>There are no open roles listed right now. You can still introduce yourself at <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </div></section></>);
}

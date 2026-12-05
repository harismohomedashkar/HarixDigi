import { PageHead } from "@/components/blocks";
import { site } from "@/lib/content";
import ContactForm from "./ContactForm";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (<><PageHead title="Contact us" intro="Tell us what you're trying to build." />
    <section className="section"><div className="wrap prose">
      <p>Email: <a href={`mailto:${site.email}`}>{site.email}</a></p><ContactForm />
    </div></section></>);
}

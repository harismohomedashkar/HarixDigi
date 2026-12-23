import { PageHead } from "@/components/blocks";
import ContactForm from "./ContactForm";
export const metadata = { title: "Contact" };

export default function Contact() {
  return (<>
    <PageHead title="Contact us" intro="Tell us what you're trying to build. Reach us by email or WhatsApp, whichever you prefer." />
    <section className="section"><div className="wrap prose">
      <ContactForm />
    </div></section>
  </>);
}
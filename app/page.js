import Link from "next/link";
import { Services, CallToAction, HowItWorks, Hero } from "@/components/blocks";
import { site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <CallToAction />
    </>
  );
}

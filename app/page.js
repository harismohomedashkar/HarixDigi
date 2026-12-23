import Link from "next/link";
import { Services, CallToAction, HowItWorks, Hero, Agile } from "@/components/blocks";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <Agile />
      <CallToAction />
    </>
  );
}

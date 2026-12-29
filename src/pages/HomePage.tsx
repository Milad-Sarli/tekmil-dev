import { Contact } from "../components/Contact";
import { ForAgencies } from "../components/ForAgencies";
import { Hero } from "../components/Hero";
import { Process } from "../components/Process";
import { Services } from "../components/Services";
import { Stack } from "../components/Stack";
import { Work } from "../components/Work";

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <ForAgencies />
      <Work />
      <Stack />
      <Process />
      <Contact />
    </>
  );
}

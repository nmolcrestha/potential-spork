import { BugHuntProvider } from "@/components/bug-hunt/bug-hunt-provider";
import { BugTally } from "@/components/bug-hunt/bug-tally";
import { FloatingDoodles } from "@/components/illustrations/floating-doodles";
import { PageShell } from "@/components/layout/page-shell";
import { BlogPreview } from "@/components/sections/blog-preview";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Learning } from "@/components/sections/learning";
import { Projects } from "@/components/sections/projects";
import { Tickets } from "@/components/sections/tickets";
import { dayDoodles } from "@/data/doodles";

export default function HomePage() {
  return (
    <BugHuntProvider>
      <PageShell
        background={<FloatingDoodles doodles={dayDoodles} />}
        footerNote={<BugTally />}
      >
        <Hero />
        <Tickets />
        <Projects />
        <Experience />
        <Learning />
        <BlogPreview />
        <Contact />
      </PageShell>
    </BugHuntProvider>
  );
}

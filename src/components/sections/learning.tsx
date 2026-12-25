import { HiddenBug } from "@/components/bug-hunt/hidden-bug";
import { Illustration } from "@/components/illustrations/illustration";
import { ButtonLink } from "@/components/ui/button-link";
import { Section } from "@/components/ui/section";
import { learningTopics } from "@/data/learning";

export function Learning() {
  return (
    <Section
      id="learning"
      title="Night classes, where I am mostly the student"
      intro="Developer by day, full-time learner by necessity. AI moves fast, and I would rather explain it to someone than nod along."
      overlay={<HiddenBug id="learning" className="top-4 right-[6%]" />}
    >
      <div className="grid gap-x-9 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {learningTopics.map((topic) => (
          <article key={topic.title}>
            <Illustration
              name={topic.illustration}
              alt={topic.alt}
              className="h-auto w-full max-w-85"
            />
            <h3 className="mt-4.5 text-[1.4375rem] font-bold">{topic.title}</h3>
            <p className="mt-1.5 text-lg text-pretty text-muted">
              {topic.body}
            </p>
          </article>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
        <p className="max-w-140 font-hand text-[1.6875rem]/snug font-bold text-balance">
          You teach me something, I teach you something, and we both build
          something.
        </p>
        <ButtonLink href="/#contact" variant="outline">
          Propose a swap
        </ButtonLink>
      </div>
    </Section>
  );
}

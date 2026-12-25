import { HiddenBug } from "@/components/bug-hunt/hidden-bug";
import { Illustration } from "@/components/illustrations/illustration";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="relative">
      <Container className="flex flex-col gap-7 pt-[clamp(3rem,7vw,5.5rem)]">
        <h1 className="max-w-215 text-display font-bold">
          Kathmandu has a few{" "}
          <span className="relative inline-block">
            open issues.
            <Illustration
              name="underline"
              alt=""
              loading="eager"
              className="absolute -bottom-2.5 left-0 h-4 w-full"
            />
          </span>
        </h1>
        <p className="max-w-145 text-[1.3125rem]/relaxed text-pretty text-muted">
          I&apos;m Anmol, a software developer who can&apos;t stand in a queue
          without redesigning it. Scroll through my city and I&apos;ll show you
          how I fix things.
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/#tickets">Read the tickets</ButtonLink>
          <ButtonLink href="/#contact" variant="outline">
            Say hi
          </ButtonLink>
        </div>
      </Container>
      <Illustration
        name="city-day"
        alt="Ink drawing of a Kathmandu street with the Himalaya, a stupa, a temple and brick houses. A developer sits on a rooftop with a laptop."
        loading="eager"
        className="mt-2 h-135 w-full object-cover object-bottom"
      />
      <HiddenBug id="hero" className="right-[52%] bottom-125" />
    </section>
  );
}

import { HiddenBug } from "@/components/bug-hunt/hidden-bug";
import { Illustration } from "@/components/illustrations/illustration";
import { Section } from "@/components/ui/section";
import { projects, type Project } from "@/data/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Fixes that made it to production"
      intro="Three client projects, all live and open for business."
      overlay={<HiddenBug id="projects" className="top-4 right-[12%]" />}
    >
      <div className="grid gap-x-9 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col">
      <Illustration
        name={project.illustration}
        alt={project.alt}
        className="h-auto w-full max-w-95"
      />
      <h3 className="mt-4.5 text-[1.5625rem]/tight font-bold">
        {project.name}
      </h3>
      <p className="mt-2 text-lg text-pretty">{project.summary}</p>
      <p className="mt-2 text-[1.0625rem] text-muted">
        {project.year}. {project.role}. {project.stack.join(", ")}.
      </p>
      <a
        href={project.url}
        className="mt-auto inline-flex min-h-11 items-center self-start pt-2 text-lg font-semibold text-brand underline underline-offset-4 transition-colors hover:text-ink"
      >
        Visit {project.name}
      </a>
    </article>
  );
}

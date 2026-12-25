import { Illustration } from "@/components/illustrations/illustration";
import { Section } from "@/components/ui/section";
import { jobs, skillGroups, type Job } from "@/data/experience";

const gridStyles = "grid gap-x-7 sm:grid-cols-2 lg:grid-cols-4";

export function Experience() {
  return (
    <Section
      id="work"
      title="The route so far"
      intro="Like any Kathmandu microbus: four stops, no printed timetable, and somehow it gets there."
    >
      <ol className={`${gridStyles} gap-y-11`}>
        {jobs.map((job) => (
          <JobStop key={job.company} job={job} />
        ))}
      </ol>
      <dl
        className={`gap-y-5.5 border-t border-line pt-9 text-lg ${gridStyles}`}
      >
        {skillGroups.map((group) => (
          <div key={group.name}>
            <dt className="font-bold">{group.name}</dt>
            <dd className="mt-1 text-muted">{group.skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function JobStop({ job }: { job: Job }) {
  return (
    <li>
      <Illustration
        name={job.illustration}
        alt={job.alt}
        className="h-auto w-full max-w-62.5"
      />
      <p className="mt-4 text-muted">{job.period}</p>
      <h3 className="mt-1 text-[1.3125rem]/tight font-bold">{job.company}</h3>
      <p className="mt-1 text-[1.0625rem] font-semibold">{job.role}</p>
      <p className="mt-2 text-[1.0625rem] text-pretty text-muted">
        {job.summary}
      </p>
    </li>
  );
}

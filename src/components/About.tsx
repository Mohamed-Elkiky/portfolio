import { bio, education, experience, type TimelineItem } from "@/data/about";
import { skillGroups } from "@/data/skills";

function Timeline({ heading, items }: { heading: string; items: TimelineItem[] }) {
  return (
    <div>
      <h3 className="font-display text-lg font-bold">{heading}</h3>
      <ul className="mt-4 space-y-5 border-l border-line pl-5">
        {items.map((item) => (
          <li key={`${item.title}-${item.organisation}`}>
            <p className="font-semibold">
              {item.title}, {item.organisation}
            </p>
            {item.period && <p className="text-sm text-muted">{item.period}</p>}
            <p className="mt-1 text-sm text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="pt-24">
      <h2 id="about-heading" className="font-display text-3xl font-bold">
        About
      </h2>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <div className="space-y-10">
          <p className="text-lg text-muted">{bio}</p>
          <Timeline heading="Education" items={education} />
          <Timeline heading="Experience" items={experience} />
        </div>

        <div>
          <h3 className="font-display text-lg font-bold">Skills</h3>
          <dl className="mt-4 space-y-6">
            {skillGroups.map((group) => (
              <div key={group.area}>
                <dt className="text-sm font-semibold text-ink">{group.area}</dt>
                <dd className="mt-2">
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-muted"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

import { toolGroups } from "@/data/tools";
import { SectionReveal } from "@/components/SectionReveal";

export function Tools() {
  return (
    <section className="container-edit py-24 sm:py-32">
      <SectionReveal>
        <p className="label-eyebrow">Tools</p>
        <h2 className="mt-4 max-w-xl text-balance text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          The stack behind the cuts.
        </h2>
      </SectionReveal>

      <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {toolGroups.map((group, i) => (
          <SectionReveal key={group.category} delay={i * 0.05}>
            <h3 className="label-eyebrow text-accent">{group.category}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.tools.map((tool) => (
                <li key={tool} className="text-ink">
                  {tool}
                </li>
              ))}
            </ul>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

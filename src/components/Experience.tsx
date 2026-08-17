import { experience } from "@/data/experience";
import { SectionReveal } from "@/components/SectionReveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-line bg-surface/30">
      <div className="container-edit py-24 sm:py-32">
        <SectionReveal>
          <p className="label-eyebrow">Experience</p>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Where the reps came from.
          </h2>
        </SectionReveal>

        <div className="mt-14 max-w-2xl border-l border-line">
          {experience.map((item, i) => (
            <SectionReveal key={item.period} delay={i * 0.06}>
              <div className="relative pb-12 pl-8 last:pb-0">
                <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                <p className="label-eyebrow">{item.period}</p>
                <h3 className="mt-2 text-lg font-medium text-ink">{item.role}</h3>
                <p className="mt-2 max-w-lg text-muted">{item.description}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

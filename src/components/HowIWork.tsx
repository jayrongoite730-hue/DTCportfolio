import { site } from "@/data/site";
import { SectionReveal } from "@/components/SectionReveal";

export function HowIWork() {
  if (!site.howIWork.enabled) return null;

  return (
    <section className="border-t border-line bg-surface/30">
      <div className="container-edit py-24 sm:py-32">
        <SectionReveal>
          <p className="label-eyebrow">How I work</p>
          <h2 className="mt-4 max-w-xl text-balance text-3xl font-medium tracking-tight text-ink sm:text-4xl">
            Three steps. No wasted rounds.
          </h2>
        </SectionReveal>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-8">
          {site.howIWork.steps.map((step, i) => (
            <SectionReveal key={step.number} delay={i * 0.06}>
              <span className="font-display text-3xl italic text-accent">
                {step.number}
              </span>
              <h3 className="mt-4 text-xl font-medium text-ink">{step.title}</h3>
              <p className="mt-3 max-w-sm text-muted">{step.description}</p>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

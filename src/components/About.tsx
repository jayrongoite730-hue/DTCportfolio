import Image from "next/image";
import { site } from "@/data/site";
import { SectionReveal } from "@/components/SectionReveal";

export function About() {
  return (
    <section id="about" className="container-edit py-24 sm:py-32">
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-[280px_1fr] sm:gap-16">
        <SectionReveal>
          <div className="relative aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-xl bg-surface">
            <Image
              src="/images/jay-headshot.jpg"
              alt={`${site.name}, video editor`}
              fill
              sizes="280px"
              className="object-cover"
              priority={false}
            />
          </div>
        </SectionReveal>

        <SectionReveal delay={0.06}>
          <p className="label-eyebrow">About</p>
          <div className="mt-4 space-y-4">
            {site.about.bio.map((paragraph, i) => (
              <p
                key={i}
                className="max-w-xl text-balance text-xl leading-relaxed text-ink sm:text-2xl"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-6 max-w-lg text-muted">{site.about.positioning}</p>
        </SectionReveal>
      </div>
    </section>
  );
}

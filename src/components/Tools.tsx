import { tools, categoryStyles, type ToolCategory } from "@/data/tools";
import { SectionReveal } from "@/components/SectionReveal";

function ToolIcon({ category }: { category: ToolCategory }) {
  switch (category) {
    case "Edit":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <rect x="4" y="4" width="12" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
          <rect x="8" y="8" width="12" height="12" rx="2.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "AI Voice":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <path d="M5 10v4M9 6v12M13 9v6M17 5v14M21 10v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "AI Video":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5z" fill="currentColor" />
        </svg>
      );
    case "AI Image":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2z" />
        </svg>
      );
  }
}

function ToolPill({ name, category }: { name: string; category: ToolCategory }) {
  const style = categoryStyles[category];
  return (
    <span className="flex shrink-0 items-center gap-2.5 rounded-full border border-line-strong bg-surface px-5 py-2.5">
      <span
        className="flex h-6 w-6 items-center justify-center rounded-full"
        style={{ color: style.color, backgroundColor: style.bg }}
      >
        <ToolIcon category={category} />
      </span>
      <span className="whitespace-nowrap text-sm font-medium text-ink">{name}</span>
    </span>
  );
}

export function Tools() {
  const track = [...tools, ...tools];

  return (
    <section className="overflow-hidden py-24 sm:py-32">
      <SectionReveal className="container-edit">
        <p className="label-eyebrow text-center">Tools I used</p>
      </SectionReveal>

      <div className="marquee-track relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-4">
          {track.map((tool, i) => (
            <ToolPill key={`${tool.name}-${i}`} name={tool.name} category={tool.category} />
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from "@/data/site";

export function SocialProof() {
  const { stats, clients } = site.socialProof;
  if (stats.length === 0 && clients.length === 0) return null;

  return (
    <section className="border-y border-line bg-surface/40">
      <div className="container-edit flex flex-col items-center gap-8 py-8 sm:flex-row sm:justify-between">
        {stats.length > 0 && (
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 sm:justify-start">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="font-display text-2xl italic text-ink">
                  {stat.value}
                </div>
                <div className="label-eyebrow mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        )}
        {clients.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted sm:justify-end">
            {clients.map((client) => (
              <span key={client}>{client}</span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

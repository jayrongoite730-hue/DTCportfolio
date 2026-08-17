import { site } from "@/data/site";
import { SectionReveal } from "@/components/SectionReveal";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M4 7l8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 12a8 8 0 1 1 3.2 6.4L4 19.5l1.2-3.4A7.96 7.96 0 0 1 4 12z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-3 rounded-xl border border-line-strong bg-surface/60 p-4 transition-colors hover:border-accent">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="label-eyebrow block">{label}</span>
        <span className="mt-0.5 block truncate text-sm font-medium text-ink">{value}</span>
      </span>
    </div>
  );

  if (!href) return content;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="focus-ring block rounded-xl">
      {content}
    </a>
  );
}

export function Contact() {
  const { email, calendly, whatsapp } = site.contact;
  const embedDomain = new URL(site.url).hostname;

  return (
    <section id="contact" className="container-edit py-24 sm:py-32">
      <SectionReveal>
        <div className="theme-dark-forced overflow-hidden rounded-3xl border border-line-strong bg-canvas">
          <div className="grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:gap-14 lg:p-16">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-4 py-1.5">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5 text-accent">
                  <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2z" />
                </svg>
                <span className="label-eyebrow">Let&apos;s build your next ad</span>
              </span>

              <h2 className="mt-6 text-balance text-3xl font-medium tracking-tight text-ink sm:text-5xl">
                Let&apos;s make your next ad{" "}
                <span className="font-display italic text-accent">the one that converts.</span>
              </h2>

              <p className="mt-5 max-w-md text-balance text-muted">
                Send me your product, your offer, and who it&apos;s for — I&apos;ll show you
                how I&apos;d cut it. Pick a time on the calendar, or reach out directly.
              </p>

              {site.availability && (
                <p className="mt-4 inline-flex items-center gap-2 text-sm text-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {site.availability}
                </p>
              )}

              <a
                href={calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring mt-8 inline-flex rounded-full bg-accent-solid px-7 py-3.5 text-sm font-semibold text-on-accent transition-transform duration-300 ease-edit hover:-translate-y-0.5"
              >
                Book a discovery call
              </a>

              <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <ContactRow icon={<MailIcon />} label="Direct email" value={email} href={`mailto:${email}`} />
                {whatsapp && (
                  <ContactRow
                    icon={<ChatIcon />}
                    label="WhatsApp"
                    value={whatsapp}
                    href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`}
                  />
                )}
                <ContactRow icon={<ClockIcon />} label="Discovery session" value="30-min call, free" />
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line-strong bg-white shadow-2xl shadow-black/40">
              <iframe
                src={`${calendly}?embed_domain=${embedDomain}&embed_type=Inline&hide_gdpr_banner=1`}
                title="Book a discovery call"
                loading="lazy"
                className="h-[600px] w-full"
              />
            </div>
          </div>
        </div>
      </SectionReveal>

      {site.contact.socials.length > 0 && (
        <SectionReveal delay={0.1} className="mt-8 flex flex-wrap justify-center gap-6">
          {site.contact.socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-sm text-muted transition-colors hover:text-ink"
            >
              {social.label}
            </a>
          ))}
        </SectionReveal>
      )}
    </section>
  );
}

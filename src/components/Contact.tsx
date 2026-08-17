import { site } from "@/data/site";
import { SectionReveal } from "@/components/SectionReveal";

export function Contact() {
  const { email, calendly, whatsapp, socials } = site.contact;

  return (
    <section id="contact" className="container-edit py-24 sm:py-32">
      <SectionReveal>
        <p className="label-eyebrow">Contact</p>
        <h2 className="mt-4 max-w-2xl text-balance text-3xl font-medium tracking-tight text-ink sm:text-5xl">
          Got an ad that needs to convert?
        </h2>
        {site.availability && (
          <p className="mt-4 inline-flex items-center gap-2 text-sm text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {site.availability}
          </p>
        )}
      </SectionReveal>

      <SectionReveal delay={0.08} className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href={calendly}
          target="_blank"
          rel="noopener noreferrer"
          className="focus-ring rounded-full bg-accent-solid px-7 py-3.5 text-sm font-semibold text-ink transition-transform duration-300 ease-edit hover:-translate-y-0.5"
        >
          Book a discovery call
        </a>
        <a
          href={`mailto:${email}`}
          className="focus-ring rounded-full border border-line-strong px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {email}
        </a>
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp.replace(/[^\d]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-full border border-line-strong px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            WhatsApp
          </a>
        )}
      </SectionReveal>

      {socials.length > 0 && (
        <SectionReveal delay={0.14} className="mt-8 flex flex-wrap gap-6">
          {socials.map((social) => (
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

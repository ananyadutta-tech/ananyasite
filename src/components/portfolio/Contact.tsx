import type { ReactNode } from "react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { LINKS } from "./site-data";

const rows = [
  { label: "Email", value: LINKS.email, href: `mailto:${LINKS.email}`, Icon: Mail, external: false },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ananya-dutta-5942b8423",
    href: LINKS.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/ananyadutta-tech",
    href: LINKS.github,
    Icon: GithubIcon,
    external: true,
  },
];

export function Contact({ children }: { children?: ReactNode }) {
  return (
    <section id="contact" className="relative overflow-hidden bg-card/40">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
        <SectionHeading eyebrow="Contact" title="Let's Build Something" ghost="Intelligent Together" />
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              I'm always interested in connecting with developers, technology enthusiasts, and people
              working on innovative ideas. Feel free to reach out for collaborations, projects, or
              professional opportunities.
            </p>
            <ul className="mt-8 space-y-4">
              {rows.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="glass glow-card grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-4"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-brand">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                        {label}
                      </span>
                      <span className="mt-0.5 block truncate font-medium">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>{children}</Reveal>
        </div>
      </div>
    </section>
  );
}

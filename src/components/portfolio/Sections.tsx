import {
  Brain,
  Building2,
  CalendarDays,
  Check,
  Code,
  Cpu,
  Database,
  Flag,
  GraduationCap,
  Monitor,
  Server,
  Target,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./Reveal";
import {
  ABOUT_FACTS,
  ABOUT_PARAGRAPHS,
  HACKATHONS,
  JOURNEY,
  SERVICES,
  SKILL_GROUPS,
  type SkillTier,
} from "./site-data";

const ICONS: Record<string, LucideIcon> = {
  education: GraduationCap,
  university: Building2,
  graduation: CalendarDays,
  experience: Terminal,
  goal: Target,
  languages: Code,
  frontend: Monitor,
  backend: Server,
  database: Database,
  ai: Brain,
  tools: Wrench,
  flag: Flag,
  campus: Building2,
  chip: Cpu,
};

function iconFor(name: string): LucideIcon {
  return ICONS[name] ?? Code;
}

const shell = "mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28";

export function About() {
  return (
    <section id="about" className={shell}>
      <SectionHeading eyebrow="About" title="Get to" ghost="Know Me" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
          {ABOUT_PARAGRAPHS.map((p, i) => (
            <p key={p} className={i === 0 ? "text-lg text-foreground" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {ABOUT_FACTS.map((fact, i) => {
            const Icon = iconFor(fact.icon);
            return (
              <Reveal
                key={fact.label}
                delay={i * 70}
                className={cn(i === ABOUT_FACTS.length - 1 && "sm:col-span-2")}
              >
                <div className="glass glow-card flex h-full items-center gap-4 rounded-2xl p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent text-brand-cyan">
                    <Icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                      {fact.label}
                    </p>
                    <p className="mt-1 text-lg font-semibold">{fact.value}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const TIER_STYLE: Record<SkillTier, string> = {
  experienced: "bg-gradient-brand border-transparent text-primary-foreground",
  project: "border-primary/50 bg-primary/10 text-foreground",
  exploring: "border-dashed border-input text-muted-foreground",
};

const TIER_LABEL: Record<SkillTier, string> = {
  experienced: "Experienced",
  project: "Used in projects",
  exploring: "Currently exploring",
};

const chip =
  "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-transform hover:-translate-y-0.5";

export function Skills() {
  return (
    <section id="skills" className="bg-card/40">
      <div className={shell}>
        <SectionHeading eyebrow="Skills" title="My Technical" ghost="Arsenal" />
        <Reveal className="mb-8 flex flex-wrap items-center gap-3 text-sm">
          {(Object.keys(TIER_LABEL) as SkillTier[]).map((tier) => (
            <span key={tier} className={cn(chip, TIER_STYLE[tier], "hover:translate-y-0")}>
              {TIER_LABEL[tier]}
            </span>
          ))}
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => {
            const Icon = iconFor(group.icon);
            return (
              <Reveal key={group.title} delay={(i % 3) * 80}>
                <div className="glass glow-card h-full rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent text-brand-cyan">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill.name} className={cn(chip, TIER_STYLE[skill.tier])}>
                        {skill.name}
                        <span className="sr-only"> — {TIER_LABEL[skill.tier]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-card/40">
      <div className={shell}>
        <SectionHeading eyebrow="Services" title="What I Can" ghost="Build For You" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = iconFor(service.icon);
            return (
              <Reveal key={service.title} delay={i * 80}>
                <div className="glass glow-card group h-full rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-gradient-brand">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-4xl text-ghost transition-colors group-hover:text-primary">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                  <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand-cyan" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section id="achievements" className={shell}>
      <SectionHeading eyebrow="Hackathons" title="Innovation Beyond" ghost="the Classroom" />
      <div className="grid gap-5 lg:grid-cols-3">
        {HACKATHONS.map((event, i) => {
          const Icon = iconFor(event.icon);
          return (
            <Reveal key={event.name} delay={i * 90}>
              <div
                className={cn(
                  "glass glow-card relative h-full overflow-hidden rounded-2xl p-6",
                  event.project && "border-primary/50",
                )}
              >
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 size-40 rounded-full bg-primary/15 blur-3xl"
                />
                <span className="grid size-12 place-items-center rounded-xl bg-accent text-brand-cyan">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-6 font-display text-2xl tracking-wide uppercase">{event.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{event.note}</p>
                {event.details.length > 0 ? (
                  <dl className="mt-5 space-y-3 text-sm">
                    {event.details.map((detail) => (
                      <div key={detail.label}>
                        <dt className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                          {detail.label}
                        </dt>
                        <dd className="mt-1">{detail.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {event.project ? (
                  <div className="mt-5 rounded-xl border border-primary/40 bg-primary/10 p-4">
                    <p className="text-xs font-semibold tracking-[0.16em] text-brand-cyan uppercase">
                      Project built
                    </p>
                    <p className="mt-1.5 text-sm">{event.project}</p>
                  </div>
                ) : null}
              </div>
            </Reveal>
          );
        })}
      </div>

      <div id="journey" className="mt-24">
        <SectionHeading eyebrow="Timeline" title="My" ghost="Journey" />
        <ol className="relative ml-3 space-y-8 border-l border-border pl-8 md:ml-6 md:pl-12">
          {JOURNEY.map((step, i) => {
            const last = i === JOURNEY.length - 1;
            return (
              <li key={step} className="relative">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1 -left-[2.45rem] size-3.5 rounded-full border-2 border-primary bg-background md:-left-[3.45rem]",
                    last && "bg-gradient-brand shadow-(--shadow-glow)",
                  )}
                />
                <Reveal>
                  <p className="font-display text-xl text-ghost">0{i + 1}</p>
                  <p
                    className={cn(
                      "mt-1 text-lg font-medium md:text-xl",
                      last && "text-gradient font-semibold",
                    )}
                  >
                    {step}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

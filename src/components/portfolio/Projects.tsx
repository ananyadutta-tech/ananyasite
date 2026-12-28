import { ArrowUpRight, Bot, Brain, CheckCircle2, HeartPulse, Leaf, Timer, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "./BrandIcons";
import { Reveal, SectionHeading } from "./Reveal";
import { LINKS, PROJECTS, type ProjectArt } from "./site-data";

const ART_COLORS: Record<ProjectArt, { a: string; b: string }> = {
  axiom: { a: "var(--primary)", b: "var(--brand-blue)" },
  study: { a: "var(--brand-blue)", b: "var(--brand-cyan)" },
  crop: { a: "var(--brand-green)", b: "var(--brand-cyan)" },
  memory: { a: "var(--brand-pink)", b: "var(--primary)" },
};

function Art({ art, name }: { art: ProjectArt; name: string }) {
  const { a, b } = ART_COLORS[art];
  return (
    <div
      aria-hidden
      className="relative aspect-[16/10] overflow-hidden"
      style={{
        background: `radial-gradient(120% 120% at 15% 0%, color-mix(in oklab, ${a} 55%, transparent), transparent 60%), radial-gradient(120% 120% at 100% 100%, color-mix(in oklab, ${b} 45%, transparent), transparent 60%), var(--card)`,
      }}
    >
      <span className="absolute -bottom-3 left-4 font-display text-6xl tracking-wide whitespace-nowrap text-foreground/10 uppercase sm:text-7xl">
        {name}
      </span>

      {art === "axiom" ? (
        <div className="absolute inset-0 grid place-items-center">
          {[11, 8, 5].map((size) => (
            <span
              key={size}
              className="absolute rounded-full border border-foreground/25 transition-transform duration-700 group-hover:scale-110"
              style={{ width: `${size}rem`, height: `${size}rem` }}
            />
          ))}
          <span className="relative grid size-16 place-items-center rounded-full bg-gradient-brand shadow-(--shadow-glow)">
            <Brain className="size-7" />
          </span>
        </div>
      ) : null}

      {art === "study" ? (
        <div className="absolute inset-0 flex items-end justify-center gap-3 px-10 pb-10">
          {[38, 62, 48, 84, 70].map((h, i) => (
            <span
              key={i}
              className="w-8 origin-bottom rounded-t-md transition-transform duration-500 group-hover:scale-y-110"
              style={{ height: `${h}%`, background: `linear-gradient(180deg, ${b}, ${a})` }}
            />
          ))}
          <span className="glass absolute top-5 right-5 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-foreground">
            <Timer className="size-3.5" /> 25:00
          </span>
          <span className="glass absolute top-5 left-5 flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold text-foreground">
            <CheckCircle2 className="size-3.5" /> Tasks
          </span>
        </div>
      ) : null}

      {art === "crop" ? (
        <div className="absolute inset-0 grid place-items-center">
          <div className="relative grid size-36 place-items-center">
            {["top-0 left-0 border-t-2 border-l-2", "top-0 right-0 border-t-2 border-r-2", "bottom-0 left-0 border-b-2 border-l-2", "bottom-0 right-0 border-b-2 border-r-2"].map(
              (corner) => (
                <span key={corner} className={`absolute size-6 border-brand-green ${corner}`} />
              ),
            )}
            <Leaf className="size-16 text-brand-green transition-transform duration-500 group-hover:rotate-6" />
            <span className="absolute inset-x-2 top-1/2 h-px bg-brand-cyan shadow-(--shadow-glow)" />
          </div>
          <div className="absolute top-5 right-5 flex gap-1.5">
            <span className="size-3 rounded-full bg-destructive" />
            <span className="size-3 rounded-full bg-brand-green" />
            <span className="size-3 rounded-full bg-brand-blue" />
          </div>
        </div>
      ) : null}

      {art === "memory" ? (
        <div className="absolute inset-0 flex flex-col justify-center gap-3 px-8 sm:px-12">
          <span className="glass flex w-fit items-center gap-2 rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs text-foreground">
            <Bot className="size-4 text-brand-pink" /> Do you remember this day?
          </span>
          <span className="ml-auto flex w-fit items-center gap-2 rounded-2xl rounded-br-sm bg-gradient-brand px-4 py-2.5 text-xs font-medium">
            <Users className="size-4" /> Family Memory Vault
          </span>
          <span className="glass flex w-fit items-center gap-2 rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs text-foreground transition-transform duration-500 group-hover:translate-x-2">
            <HeartPulse className="size-4 text-brand-pink" /> Medicine reminder · 9:00
          </span>
        </div>
      ) : null}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-20 lg:px-10 lg:py-28">
      <SectionHeading eyebrow="Projects" title="Projects That Define" ghost="My Journey" />
      <div className="grid gap-6 lg:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <Reveal key={project.name} delay={(i % 2) * 100}>
            <article className="glass glow-card group flex h-full flex-col overflow-hidden rounded-3xl">
              <Art art={project.art} name={project.name} />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.16em] text-brand-cyan uppercase">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-4xl tracking-wide uppercase">
                  {project.name}
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {project.description.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap gap-3 pt-7">
                  <Button asChild variant="gradient" size="pill">
                    <a href={LINKS.github} target="_blank" rel="noreferrer">
                      View Project <ArrowUpRight />
                    </a>
                  </Button>
                  <Button asChild variant="glass" size="pill">
                    <a href={LINKS.github} target="_blank" rel="noreferrer">
                      <GithubIcon /> GitHub
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

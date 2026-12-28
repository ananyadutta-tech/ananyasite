import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  Code,
  Cpu,
  Download,
  GraduationCap,
  Pause,
  Play,
  Terminal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/ananya-dutta-portrait.jpeg.asset.json";
import resume from "@/assets/ananya-dutta-resume.pdf.asset.json";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { HERO_STATS, LINKS, ROLES, TYPED_PHRASES } from "./site-data";

const FIRST_PHRASE = TYPED_PHRASES[0] ?? "";

function TypedLine() {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(FIRST_PHRASE.length);
  const [deleting, setDeleting] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  const phrase = TYPED_PHRASES[index] ?? FIRST_PHRASE;

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    let delay = deleting ? 30 : 65;
    let step = () => setCount((c) => c + (deleting ? -1 : 1));
    if (!deleting && count >= phrase.length) {
      delay = 1900;
      step = () => setDeleting(true);
    } else if (deleting && count <= 0) {
      delay = 250;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % TYPED_PHRASES.length);
      };
    }
    const t = setTimeout(step, delay);
    return () => clearTimeout(t);
  }, [count, deleting, paused, reduced, phrase.length]);

  const shown = reduced ? phrase : phrase.slice(0, count);
  const space = phrase.indexOf(" ");
  const lead = shown.slice(0, space === -1 ? shown.length : space);
  const rest = space === -1 ? "" : shown.slice(space);

  return (
    <div className="flex items-start gap-3">
      <p
        aria-label={phrase}
        className="min-h-[3.3em] flex-1 font-display text-[2.6rem] leading-[1.1] tracking-wide uppercase sm:text-6xl lg:min-h-[3.3em] lg:text-7xl"
      >
        <span aria-hidden>
          {lead}
          <span className="text-ghost">{rest}</span>
          {reduced ? null : <span className="caret ml-1 text-primary">|</span>}
        </span>
      </p>
      {reduced ? null : (
        <button
          type="button"
          onClick={() => setPaused((v) => !v)}
          aria-label={paused ? "Play animated text" : "Pause animated text"}
          className="mt-2 grid size-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
        >
          {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
        </button>
      )}
    </div>
  );
}

const PARTICLES = [
  { left: "6%", top: "22%", size: 4, delay: "0s" },
  { left: "18%", top: "68%", size: 3, delay: "1.2s" },
  { left: "34%", top: "14%", size: 2, delay: "2.4s" },
  { left: "47%", top: "78%", size: 4, delay: "0.6s" },
  { left: "63%", top: "9%", size: 3, delay: "3s" },
  { left: "81%", top: "58%", size: 2, delay: "1.8s" },
  { left: "92%", top: "26%", size: 4, delay: "2.1s" },
];

const FLOATING = [
  { Icon: Brain, className: "left-[2%] top-[14%]", delay: "0s" },
  { Icon: Code, className: "left-[46%] -top-4", delay: "1.4s" },
  { Icon: Cpu, className: "left-[-2%] top-[52%]", delay: "2.6s" },
];

const socialClass =
  "glass grid size-12 place-items-center rounded-full text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-24 pb-10 lg:pt-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 size-[28rem] rounded-full bg-primary/20 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -right-40 size-[30rem] rounded-full bg-brand-blue/15 blur-[130px]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p) => (
          <span
            key={p.left}
            className="float-slow absolute rounded-full bg-brand-cyan/60"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
          <div className="min-w-0">
            <p className="glass inline-flex items-center gap-2.5 rounded-full py-1.5 pr-4 pl-3 text-xs font-semibold tracking-[0.16em] uppercase">
              <span className="relative grid size-2.5 shrink-0 place-items-center" aria-hidden>
                <span className="absolute size-full animate-ping rounded-full bg-brand-cyan/70" />
                <span className="size-2 rounded-full bg-brand-cyan" />
              </span>
              Aspiring AI Engineer
            </p>
            <div className="mt-5">
              <TypedLine />
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {ROLES.map((role) => (
                <li
                  key={role}
                  className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide"
                >
                  {role}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
              I'm a Computer Science and Engineering student specializing in Artificial Intelligence
              and Machine Learning at Brainware University. With 4 years of coding experience in C++,
              I'm passionate about building intelligent applications, exploring emerging AI
              technologies, and developing impactful digital solutions.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild variant="gradient" size="pill">
                <a href="#projects">
                  Explore My Work <ArrowUpRight />
                </a>
              </Button>
              <Button asChild variant="glass" size="pill">
                <a href={resume.url} download="Ananya-Dutta-Resume.pdf">
                  <Download /> Download Resume
                </a>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialClass}>
                <GithubIcon className="size-5" />
              </a>
              <a href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialClass}>
                <LinkedinIcon className="size-5" />
              </a>
              <span aria-hidden className="h-px w-10 bg-border" />
              <a
                href="#about"
                className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-foreground"
              >
                Scroll <ArrowDown className="size-4 animate-bounce" />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-md lg:max-w-none">
            <div className="relative aspect-square">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-full bg-primary/25 blur-3xl"
              />
              <div
                aria-hidden
                className="spin-reverse absolute -inset-[5%] rounded-full border border-dashed border-primary/40"
              />
              <div
                aria-hidden
                className="absolute -inset-[11%] rounded-full border border-border"
              />
              <div className="absolute inset-0 overflow-hidden rounded-full p-[3px]">
                <div
                  aria-hidden
                  className="spin-slow absolute -inset-1/2"
                  style={{
                    background:
                      "conic-gradient(from 0deg, var(--primary), var(--brand-blue), var(--brand-cyan), var(--primary))",
                  }}
                />
                <div
                  className="relative size-full overflow-hidden rounded-full"
                  style={{ background: "var(--gradient-orb)" }}
                >
                  <img
                    src={portrait.url}
                    alt="Ananya Dutta"
                    width={1086}
                    height={1448}
                    fetchPriority="high"
                    className="size-full object-cover object-[50%_18%]"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-background/70 via-transparent to-primary/15"
                  />
                </div>
              </div>

              {FLOATING.map(({ Icon, className, delay }) => (
                <span
                  key={className}
                  aria-hidden
                  className={`glass float-slow absolute grid size-11 place-items-center rounded-2xl text-brand-cyan sm:size-12 ${className}`}
                  style={{ animationDelay: delay }}
                >
                  <Icon className="size-5" />
                </span>
              ))}

              <div className="glass float-slow absolute top-[10%] -right-1 flex items-center gap-3 rounded-2xl py-2.5 pr-4 pl-2.5 sm:right-[-4%]">
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-gradient-brand">
                  <GraduationCap className="size-4" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-semibold">B.Tech CSE (AIML)</span>
                  <span className="block text-xs text-muted-foreground">Brainware University</span>
                </span>
              </div>
              <div
                className="glass float-slow absolute right-0 bottom-[9%] flex items-center gap-3 rounded-2xl py-2.5 pr-4 pl-2.5 sm:right-[-2%]"
                style={{ animationDelay: "1.8s" }}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-accent text-brand-cyan">
                  <Terminal className="size-4" />
                </span>
                <span className="text-left leading-tight">
                  <span className="block text-sm font-semibold">4 Years</span>
                  <span className="block text-xs text-muted-foreground">Coding in C++</span>
                </span>
              </div>

              <a
                href="#contact"
                className="absolute -bottom-3 -left-1 grid size-24 place-items-center rounded-full bg-gradient-brand text-center text-[0.68rem] leading-tight font-bold tracking-[0.12em] uppercase shadow-(--shadow-glow) transition-transform hover:scale-105 sm:size-28 sm:text-xs"
              >
                Let's
                <br />
                Connect
              </a>
            </div>
          </div>
        </div>

        <dl className="glass mt-14 grid grid-cols-2 overflow-hidden rounded-3xl lg:mt-12 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-1 border-border p-5 not-last:border-b odd:border-r sm:p-6 lg:border-b-0 lg:not-last:border-r"
            >
              <dt className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {stat.label}
              </dt>
              <dd className="font-display text-4xl tracking-wide sm:text-5xl">
                <span className="text-gradient">{stat.value}</span>
              </dd>
            </div>
          ))}
        </dl>

        <h1 className="mt-10 lg:mt-8">
          <span className="block text-sm font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Hi, I'm
          </span>
          <span className="block font-display text-[clamp(3.4rem,15.2vw,13rem)] leading-[0.95] tracking-wide whitespace-nowrap uppercase">
            Ananya <span className="text-gradient">Dutta</span>
          </span>
        </h1>
      </div>
    </section>
  );
}

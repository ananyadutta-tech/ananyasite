import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", className)}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  ghost,
}: {
  eyebrow: string;
  title: string;
  ghost?: string;
}) {
  return (
    <Reveal className="mb-10 md:mb-14">
      <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        <span className="size-2 bg-primary" aria-hidden />
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[1.05] tracking-wide uppercase sm:text-5xl md:text-6xl">
        {title}
        {ghost ? <span className="text-ghost"> {ghost}</span> : null}
      </h2>
    </Reveal>
  );
}

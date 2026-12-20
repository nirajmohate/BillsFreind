import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Slide { title: string; text: string }

/** Horizontal scroll-snap slider. All slides stay in the DOM, so the text remains readable by crawlers. */
export function ContentSlider({ heading, slides }: { heading: string; slides: Slide[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const go = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const next = Math.max(0, Math.min(slides.length - 1, n));
    const child = el.children[next] as HTMLElement | undefined;
    el.scrollTo({ left: child ? child.offsetLeft - el.offsetLeft : 0, behavior: "smooth" });
    setI(next);
  };
  return (
    <section className="no-print mt-10" aria-label={heading} data-testid="content-slider">
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-base font-bold">{heading}</h3>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous" className="rounded-full border border-border p-1.5 text-muted-foreground transition-colors hover:bg-accent disabled:opacity-40"><ChevronLeft className="size-4" /></button>
          <button type="button" onClick={() => go(i + 1)} disabled={i === slides.length - 1} aria-label="Next" className="rounded-full border border-border p-1.5 text-muted-foreground transition-colors hover:bg-accent disabled:opacity-40"><ChevronRight className="size-4" /></button>
        </div>
      </div>
      <div
        ref={ref}
        onScroll={(e) => {
          const el = e.currentTarget;
          const w = (el.children[0] as HTMLElement | undefined)?.offsetWidth ?? 1;
          setI(Math.round(el.scrollLeft / (w + 12)));
        }}
        className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 [scrollbar-width:thin]"
      >
        {slides.map((s) => (
          <article key={s.title} className="w-[85%] shrink-0 snap-start rounded-xl border border-border/80 bg-card p-5 sm:w-[48%]">
            <h4 className="text-sm font-semibold text-foreground">{s.title}</h4>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
          </article>
        ))}
      </div>
      <div className="mt-1 flex justify-center gap-1.5" aria-hidden="true">
        {slides.map((_, k) => <span key={k} className={`h-1.5 rounded-full transition-all ${k === i ? "w-5 bg-primary" : "w-1.5 bg-border"}`} />)}
      </div>
    </section>
  );
}

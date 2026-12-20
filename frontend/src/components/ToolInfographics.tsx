import { TOOL_GUIDES } from "@/lib/toolGuides";
import { TOOL_EXTRAS } from "@/lib/toolExtras";
import type { ToolPreset } from "@/lib/types";

const ZONES = [
  { y: 14, h: 26, label: "Your business details" },
  { y: 46, h: 30, label: "Customer details" },
  { y: 82, h: 74, label: "Items, quantity and rate" },
  { y: 162, h: 28, label: "Tax, total and amount in words" },
  { y: 196, h: 22, label: "Payment details and signature" },
];

/** Labelled diagram of a typical bill with numbered markers that match the "What the fields mean" list. */
export function DocAnatomy({ preset }: { preset: ToolPreset }) {
  const g = TOOL_GUIDES[preset.id];
  if (!g) return null;
  const markers = [{ n: 1, y: 29 }, { n: 2, y: 61 }, { n: 3, y: 119 }, { n: 4, y: 176 }];
  return (
    <figure className="mt-8" data-testid="doc-anatomy">
      <div className="grid items-center gap-6 sm:grid-cols-[220px_1fr]">
        <svg viewBox="0 0 160 232" role="img" aria-label={`Layout of the ${preset.docTitle.toLowerCase()} with numbered sections`} className="mx-auto w-full max-w-[220px]">
          <rect x="4" y="4" width="152" height="224" rx="6" className="fill-card stroke-border" strokeWidth="1.5" />
          {ZONES.map((z, i) => (
            <rect key={i} x="12" y={z.y} width="136" height={z.h} rx="3" className={i === 2 ? "fill-muted stroke-border" : "fill-muted/60 stroke-border"} strokeWidth="1" />
          ))}
          {[0, 1, 2, 3].map((r) => <rect key={r} x="18" y={92 + r * 16} width="124" height="5" rx="2" className="fill-border" />)}
          <rect x="84" y="170" width="58" height="12" rx="2" className="fill-primary" />
          {markers.map((m) => (
            <g key={m.n}>
              <circle cx="14" cy={m.y} r="8" className="fill-primary" />
              <text x="14" y={m.y + 3.5} textAnchor="middle" className="fill-primary-foreground" style={{ fontSize: 10, fontWeight: 700 }}>{m.n}</text>
            </g>
          ))}
        </svg>
        <figcaption>
          <p className="font-heading text-base font-bold">Anatomy of this {preset.docTitle.toLowerCase()}</p>
          <ol className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
            {g.fields.slice(0, 4).map((f, i) => (
              <li key={f.name} className="flex gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-[10px] font-bold text-primary-foreground">{i + 1}</span>
                <span><b className="text-foreground">{f.name}</b>: {f.meaning}</span>
              </li>
            ))}
          </ol>
        </figcaption>
      </div>
    </figure>
  );
}

const FLOW = [
  { t: "Fill in", d: "Your details, the customer and the items" },
  { t: "Check", d: "Totals and tax update as you type" },
  { t: "Download", d: "Save as PDF, print or share" },
];

/** Three-step process strip. */
export function ProcessFlow() {
  return (
    <figure className="mt-8" data-testid="process-flow">
      <svg viewBox="0 0 600 96" role="img" aria-label="Three steps: fill in, check, download" className="w-full">
        {FLOW.map((s, i) => (
          <g key={s.t} transform={`translate(${i * 200},0)`}>
            <rect x="6" y="8" width="188" height="80" rx="10" className="fill-card stroke-border" strokeWidth="1.5" />
            <circle cx="30" cy="30" r="12" className="fill-primary" />
            <text x="30" y="34.5" textAnchor="middle" className="fill-primary-foreground" style={{ fontSize: 13, fontWeight: 700 }}>{i + 1}</text>
            <text x="50" y="35" className="fill-foreground" style={{ fontSize: 15, fontWeight: 700 }}>{s.t}</text>
            <foreignObject x="16" y="48" width="170" height="38">
              <p className="text-[11px] leading-snug text-muted-foreground">{s.d}</p>
            </foreignObject>
            {i < 2 && <path d="M190 48 l8 0" className="stroke-primary" strokeWidth="2" />}
          </g>
        ))}
      </svg>
    </figure>
  );
}

/** Common mistakes grid and a tick-list checklist. */
export function MistakesAndChecklist({ presetId }: { presetId: string }) {
  const x = TOOL_EXTRAS[presetId];
  if (!x) return null;
  return (
    <div data-testid="tool-extras">
      <h3 className="mt-8 font-heading text-base font-bold">Common mistakes to avoid</h3>
      <div className="mt-3 grid gap-3 sm:grid-cols-3">
        {x.mistakes.map((m) => (
          <div key={m.title} className="rounded-xl border border-border/80 bg-card p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <svg viewBox="0 0 20 20" className="size-4 shrink-0 fill-amber-500" aria-hidden="true"><path d="M10 2 1 18h18L10 2Zm1 12H9v-2h2v2Zm0-4H9V7h2v3Z" /></svg>
              {m.title}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{m.text}</p>
          </div>
        ))}
      </div>
      <h3 className="mt-8 font-heading text-base font-bold">Check before you send</h3>
      <ul className="mt-3 space-y-2 rounded-xl border border-border/80 bg-card p-4">
        {x.checklist.map((c) => (
          <li key={c} className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <svg viewBox="0 0 20 20" className="mt-0.5 size-4 shrink-0 fill-emerald-500" aria-hidden="true"><path d="M10 1a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-1.2 13L4.5 9.7l1.4-1.4 2.9 2.9 5.3-5.3 1.4 1.4-6.7 6.7Z" /></svg>
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

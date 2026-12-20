import { TOOL_GUIDES } from "@/lib/toolGuides";
import { ContentSlider } from "@/components/ContentSlider";
import { TOOL_SCENARIOS } from "@/lib/toolScenarios";
import { DocAnatomy, MistakesAndChecklist, ProcessFlow } from "@/components/ToolInfographics";
import type { ToolPreset } from "@/lib/types";

/** Unique, tool-specific guidance shown under each generator (content lives in lib/toolGuides.ts). */
export function ToolGuide({ preset }: { preset: ToolPreset }) {
  const g = TOOL_GUIDES[preset.id];
  if (!g) return null;
  return (
    <section className="no-print mt-16 max-w-3xl" data-testid="tool-guide">
      <h2 className="font-heading text-xl font-bold tracking-tight">About this {preset.docTitle.toLowerCase()} generator</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.intro}</p>
      <ProcessFlow />

      <h3 className="mt-8 font-heading text-base font-bold">When to use it</h3>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
        {g.whenToUse.map((x) => <li key={x}>{x}</li>)}
      </ul>

      <DocAnatomy preset={preset} />

      <h3 className="mt-8 font-heading text-base font-bold">What the fields mean</h3>
      <dl className="mt-3 space-y-2 text-sm leading-relaxed">
        {g.fields.map((f) => (
          <div key={f.name}>
            <dt className="inline font-semibold text-foreground">{f.name}: </dt>
            <dd className="inline text-muted-foreground">{f.meaning}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-8 font-heading text-base font-bold">{g.example.title}</h3>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border/80">
        <table className="w-full text-left text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>{g.example.head.map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {g.example.rows.map((r, i) => (
              <tr key={i} className="border-t border-border/60">
                {r.map((c, j) => <td key={j} className="px-3 py-2 text-muted-foreground">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{g.example.note}</p>

      <h3 className="mt-8 font-heading text-base font-bold">Tips</h3>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
        {g.tips.map((x) => <li key={x}>{x}</li>)}
      </ul>

      {TOOL_SCENARIOS[preset.id] && <ContentSlider heading="Real-world examples" slides={TOOL_SCENARIOS[preset.id]} />}

      <MistakesAndChecklist presetId={preset.id} />
    </section>
  );
}

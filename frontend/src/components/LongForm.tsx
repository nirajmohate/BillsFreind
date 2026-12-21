import { PAGE_CONTENT } from "@/lib/pageContent";

/** Plain explanatory text for a page: headings, paragraphs, lists and an optional table. */
export function LongForm({ id, className = "" }: { id: string; className?: string }) {
  const c = PAGE_CONTENT[id];
  if (!c) return null;
  return (
    <section className={`no-print mx-auto max-w-3xl ${className}`} data-testid={`longform-${id}`}>
      <h2 className="font-heading text-2xl font-bold tracking-tight">{c.title}</h2>
      {c.sections.map((s) => (
        <div key={s.h} className="mt-8">
          <h3 className="font-heading text-lg font-bold">{s.h}</h3>
          {s.p?.map((t, i) => <p key={i} className="mt-2 text-sm leading-relaxed text-muted-foreground">{t}</p>)}
          {s.list && (
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
              {s.list.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
          {s.table && (
            <div className="mt-3 overflow-x-auto rounded-xl border border-border/80">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>{s.table.head.map((h) => <th key={h} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r, i) => (
                    <tr key={i} className="border-t border-border/60">
                      {r.map((cell, j) => <td key={j} className={`px-3 py-2 ${j === 0 ? "font-medium text-foreground" : "text-muted-foreground"}`}>{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

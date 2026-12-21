import { LongForm } from "@/components/LongForm";
import { Link } from "react-router-dom";
import { Seo } from "@/components/Seo";
import { PAGE_META } from "@/lib/seo";
import { buttonVariants } from "@/components/ui/button";
import { TOOL_PRESETS } from "@/lib/tools";
import { SocialLinks } from "@/components/SocialLinks";

export default function About() {
  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6">
      <Seo
        title={PAGE_META.about.title}
        description={PAGE_META.about.description}
        path={PAGE_META.about.path}
      />
      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">About</p>
      <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight">Billing tools should be free, private and fast.</h1>

      <div className="mt-8 space-y-6 text-base leading-relaxed text-muted-foreground">
        <p>
          BillsFreind exists because small businesses, freelancers and families shouldn't need
          paid accounting software to produce a clean, professional bill. Every generator on
          this site — {TOOL_PRESETS.length} of them — is free forever, with no sign-up and no
          watermark.
        </p>
        <p>
          The tool is <strong className="text-foreground">local-first</strong>: documents are
          created, calculated and stored inside your own browser. Your business profile, client
          details and saved drafts never touch a server at all — there's no database and no
          account, ever.
        </p>
        <div className="rounded-2xl border border-border/80 bg-card p-6">
          <h2 className="font-heading text-lg font-bold text-foreground">How the offline architecture works</h2>
          <ol className="mt-4 space-y-2 text-sm">
            <li><span className="font-mono font-semibold text-primary">1 · Input →</span> You type in the form; every keystroke recalculates totals, GST splits and amount-in-words locally.</li>
            <li><span className="font-mono font-semibold text-primary">2 · Render →</span> The A4 document preview is real HTML/CSS — what you see is exactly what prints.</li>
            <li><span className="font-mono font-semibold text-primary">3 · Output →</span> “Download PDF” uses your browser's own print engine; nothing is uploaded to make a PDF.</li>
          </ol>
        </div>
        <p>
          Monetization is limited to unobtrusive ad slots, which keep the lights on without ever
          gating a single feature. If a tool is useful to you, share it — that's the whole
          growth plan.
        </p>
      </div>

      <section className="mt-10 space-y-4 text-sm leading-relaxed text-muted-foreground" data-testid="about-editorial">
        <h2 className="font-heading text-lg font-bold text-foreground">Who runs BillsFreind</h2>
        <img
          src="/team/founder.jpg"
          alt="Niraj Mohate, founder of BillsFreind"
          width={240}
          height={298}
          loading="lazy"
          className="h-auto w-28 rounded-xl border border-border/80 object-cover"
        />
        <p>
          <strong className="text-foreground">Niraj Mohate</strong> founded and maintains BillsFreind from India.
          It is an independent project with no large company behind it: the generators, the guides
          and the support emails are handled by a very small team. You can reach us any time at{" "}
          <a href="mailto:mohateniraj@gmail.com" className="font-semibold text-foreground underline">mohateniraj@gmail.com</a>.
        </p>
        <h2 className="font-heading text-lg font-bold text-foreground">How we write our guides</h2>
        <p>
          Each guide in our <Link to="/blog" className="font-semibold text-foreground underline">blog</Link> is
          written around a real billing task, such as numbering invoices, writing a plumber's bill
          or telling an invoice from a receipt. Worked examples use fictional names and figures,
          and we say so. Where a rule depends on turnover, state or business type, we tell you to
          confirm it with a chartered accountant instead of guessing.
        </p>
        <p>
          We update a guide when a rule or a form changes, and show the updated date on the post.
          If you spot a mistake, email us and we will correct it.
        </p>
        <p>
          BillsFreind provides general information and billing tools. It is not tax, legal or
          accounting advice.
        </p>
      </section>

      <LongForm id="about" className="mt-10 !mx-0" />

      <div className="mt-8">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Follow along</p>
        <p className="mt-2 text-sm text-muted-foreground">Tutorials, new bill formats and updates on Instagram and YouTube.</p>
        <SocialLinks showHandles className="mt-3" />
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link to="/gst-invoice" className={buttonVariants({ size: "lg" })}>Try the GST invoice generator</Link>
        <Link to="/contact" className={buttonVariants({ variant: "outline", size: "lg" })}>Request a template</Link>
      </div>
    </main>
  );
}

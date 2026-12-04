import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Ruler } from "lucide-react";
import { GUIDES, SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "PDF Privacy, Compliance & Workflow Guides",
  description:
    "In-depth technical guides on browser-native PDF privacy, metadata hygiene, GDPR document rules, A4 vs US Letter print sizing, and lossless PDF file size control.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/guides`,
  },
};

export default function GuidesIndexPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-slate-200/80 bg-swiss-grid">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Resources & Technical Playbooks
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            PDF Privacy & Document Workflow Guides
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            {GUIDES.length} practical, engineering-backed guides on protecting
            sensitive documents, auditing hidden PDF metadata, formatting
            cross-border print layouts, and preparing clean application packets.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
        {/* Featured Interactive Reference Card */}
        <Link
          href="/reference/pdf-paper-sizes"
          className="group mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-6 transition-all hover:border-blue-300 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-white text-blue-600">
              <Ruler className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Interactive Reference Chart
              </p>
              <h2 className="mt-0.5 text-lg font-semibold text-slate-900 group-hover:text-blue-700">
                PDF Paper Sizes & Print DPI Reference (ISO A4, US Letter, Points
                & Pixels)
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Complete ISO A-Series, ANSI North American, and JIS B-Series
                dimensions with a live mm ↔ inch ↔ PostScript pt ↔ DPI pixel
                converter.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-blue-700">
            Open Reference
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        {/* All 12 Editorial Guides */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <BookOpen className="h-3.5 w-3.5 text-blue-600" />
                  <span className="font-medium text-slate-700">
                    {guide.category}
                  </span>
                  <span>·</span>
                  <span>{guide.readTime}</span>
                </div>
                <h2 className="mt-3 text-base font-semibold leading-snug text-slate-900 group-hover:text-blue-700">
                  {guide.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {guide.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                <span className="text-slate-400">Updated {guide.updatedAt}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-slate-900 group-hover:text-blue-600">
                  Read guide
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

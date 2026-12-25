import type { Metadata } from "next";
import Link from "next/link";
import {
  Shield,
  Cpu,
  Lock,
  ArrowRight,
  Code2,
  FileCheck2,
  History,
  User,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { SupportBanner } from "@/components/SupportBanner";

export const metadata: Metadata = {
  title: "About, Editorial Standards & Privacy Architecture",
  description: `Learn who built ${SITE_CONFIG.name}, how our open-source browser engine processes PDFs with zero uploads, our editorial standards, and release changelog.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

const CHANGELOG = [
  {
    date: "2026-12-04",
    version: "v1.3",
    notes:
      "Added interactive PDF Paper Sizes & DPI Reference Chart (/reference/pdf-paper-sizes), one-click locally generated Sample PDF testing across all tools, per-tool technical troubleshooting sections, and expanded our library to 12 in-depth guides.",
  },
  {
    date: "2026-11-28",
    version: "v1.2",
    notes:
      "Added Delete PDF Pages and PDF Inspector (A4 vs. US Letter pre-flight size analyzer), custom SVG brand icon, and Local vs. Cloud architecture comparison.",
  },
  {
    date: "2026-11-25",
    version: "v1.0",
    notes:
      "Launched VaultPDF on usevaultpdf.com with 6 core zero-upload client-side PDF tools (Merge, Split, Rotate & Organize, Images to PDF, Watermark & Numbers, Metadata Scrubber).",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-slate-200/80 bg-swiss-grid">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            About & Privacy Architecture
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Built for people who don&apos;t want to upload sensitive PDFs to
            strangers.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {SITE_CONFIG.name} is an independent, publicly inspectable suite of
            browser-native PDF utilities engineered around one strict rule: your
            documents stay inside your device&apos;s local memory.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-12 px-4 pt-12 sm:px-6">
        {/* Core Architecture Pillars */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <Lock className="h-5 w-5 text-emerald-600" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900">
              Zero Upload Endpoints
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              There is no file storage bucket or upload API behind our PDF
              tools. Files are read directly into volatile browser RAM.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <Cpu className="h-5 w-5 text-blue-600" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900">
              Pure Client-Side Engine
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Merging, splitting, rotating, deleting, watermarking, and metadata
              scrubbing execute cleanly in JavaScript right on your CPU.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <Code2 className="h-5 w-5 text-slate-800" />
            <h2 className="mt-3 text-sm font-semibold text-slate-900">
              Publicly Inspectable
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Inspect our frontend source code on GitHub or open DevTools
              Network tab to verify 0 bytes are uploaded.
            </p>
          </div>
        </div>

        {/* Creator & Story (E-E-A-T Transparency) */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-slate-600">
            <User className="h-4 w-4 text-blue-600" />
            Creator & Engineering Background
          </div>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-900">
            Who builds and maintains {SITE_CONFIG.name}?
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
            <p>
              {SITE_CONFIG.name} was created and is actively maintained by{" "}
              <strong>Ruixin Li (Aidvow)</strong>, a Computer Science &amp;
              Technology student focused on privacy-respecting web engineering.
            </p>
            <p>
              The project started out of everyday frustration: whenever students,
              job applicants, or freelancers needed to combine a resume, rotate
              a sideways scan, or strip personal metadata before emailing a
              contract, almost every top search result demanded uploading
              private documents to opaque cloud servers—and then locked basic
              downloads behind paywalls.
            </p>
            <p>
              Built with Next.js, TypeScript, Tailwind CSS,{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-800 ring-1 ring-slate-200">
                pdf-lib
              </code>
              , and{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-slate-800 ring-1 ring-slate-200">
                jszip
              </code>
              , the full web application source code is publicly available on{" "}
              <a
                href="https://github.com/Aidvow/vaultpdf"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-blue-600 underline underline-offset-2 hover:text-blue-800"
              >
                github.com/Aidvow/vaultpdf
              </a>{" "}
              for independent inspection and community bug reports.
            </p>
          </div>
        </div>

        {/* Editorial & Technical Accuracy Standards */}
        <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-blue-600" />
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Editorial Standards &amp; Honest Security Boundaries
            </h2>
          </div>
          <p>
            Every technical guide and reference chart published on{" "}
            {SITE_CONFIG.name} is written to help real users solve concrete
            document privacy, formatting, and print problems. All dimension
            formulas are checked against ISO 216 (A-series), ANSI (North
            American Letter/Legal), and ISO 32000 (PDF PostScript point)
            specifications, and every workflow is verified directly in Chrome,
            Edge, and Safari.
          </p>
          <p>
            We also believe in honest security boundaries: while local browser
            processing eliminates remote server breaches and unauthorized cloud
            data transfer, it does not replace endpoint hygiene on shared
            computers or dedicated cryptographic redaction software when
            permanently redacting text inside an existing page.
          </p>
        </div>

        {/* Sustainability */}
        <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-emerald-600" />
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              How we keep {SITE_CONFIG.name} free
            </h2>
          </div>
          <p>
            Because all PDF computation runs on your local CPU rather than on
            expensive document-processing servers, our infrastructure costs stay
            lean. We keep all eight tools free without forced signups or
            download watermarks, supported by optional community tips on Ko-fi
            and non-intrusive display advertising placed cleanly outside
            interactive tool areas.
          </p>
          <SupportBanner variant="about" />
        </div>

        {/* Release Changelog */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-slate-600" />
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Release Changelog
            </h2>
          </div>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {CHANGELOG.map((entry) => (
              <div key={entry.version} className="p-5">
                <div className="flex items-center gap-2.5 text-xs">
                  <span className="rounded-full bg-slate-900 px-2.5 py-0.5 font-mono font-semibold text-white">
                    {entry.version}
                  </span>
                  <span className="font-mono text-slate-500">{entry.date}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {entry.notes}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Ready to process a document privately?
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Jump straight into any of our eight browser-native PDF tools—or test
            one instantly with a locally generated sample PDF.
          </p>
          <Link
            href="/#tools"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Explore All Tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Ruler, FileSearch2, Image as ImageIcon } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";
import { PaperSizeConverter } from "@/components/PaperSizeConverter";

export const metadata: Metadata = {
  title: "PDF Paper Sizes & Print DPI Reference (ISO A4, US Letter, Points & Pixels)",
  description:
    "Complete ISO A-Series, ANSI US Letter/Legal, and JIS B-Series PDF paper size chart with exact mm, inches, PostScript points (72 pt/in), and 300 DPI pixel converter.",
  alternates: {
    canonical: `${SITE_CONFIG.url}/reference/pdf-paper-sizes`,
  },
};

const ISO_A_SIZES = [
  { name: "A0", mm: "841 × 1189", inch: "33.11 × 46.81", pt: "2384 × 3370", px300: "9933 × 14043", use: "Architectural posters & CAD drawings" },
  { name: "A1", mm: "594 × 841", inch: "23.39 × 33.11", pt: "1684 × 2384", px300: "7016 × 9933", use: "Technical charts & exhibition boards" },
  { name: "A2", mm: "420 × 594", inch: "16.54 × 23.39", pt: "1191 × 1684", px300: "4961 × 7016", use: "Wall calendars & design proofs" },
  { name: "A3", mm: "297 × 420", inch: "11.69 × 16.54", pt: "842 × 1191", px300: "3508 × 4961", use: "Two-page spreads, diagrams & spreadsheets" },
  { name: "A4", mm: "210 × 297", inch: "8.27 × 11.69", pt: "595 × 842", px300: "2480 × 3508", use: "Global standard for resumes, letters, invoices & visas" },
  { name: "A5", mm: "148 × 210", inch: "5.83 × 8.27", pt: "420 × 595", px300: "1748 × 2480", use: "Booklets, flyers & compact manuals" },
  { name: "A6", mm: "105 × 148", inch: "4.13 × 5.83", pt: "298 × 420", px300: "1240 × 1748", use: "Postcards & shipping labels" },
];

const NORTH_AMERICAN_SIZES = [
  { name: "US Letter (ANSI A)", mm: "215.9 × 279.4", inch: "8.50 × 11.00", pt: "612 × 792", px300: "2550 × 3300", use: "Standard US/Canada resumes, tax forms & school essays" },
  { name: "US Legal", mm: "215.9 × 355.6", inch: "8.50 × 14.00", pt: "612 × 1008", px300: "2550 × 4200", use: "Real estate leases, deeds & US legal contracts" },
  { name: "Tabloid / Ledger (ANSI B)", mm: "279.4 × 431.8", inch: "11.00 × 17.00", pt: "792 × 1224", px300: "3300 × 5100", use: "Newspapers, financial tables & poster handouts" },
  { name: "Executive", mm: "184.2 × 266.7", inch: "7.25 × 10.50", pt: "522 × 756", px300: "2175 × 3150", use: "Stationery & executive correspondence" },
  { name: "Half Letter (Statement)", mm: "139.7 × 215.9", inch: "5.50 × 8.50", pt: "396 × 612", px300: "1650 × 2550", use: "Event programs & half-sheet flyers" },
];

const JIS_B_SIZES = [
  { name: "JIS B4", mm: "257 × 364", inch: "10.12 × 14.33", pt: "729 × 1032", px300: "3035 × 4299", use: "Japanese exams, manuscripts & magazines" },
  { name: "JIS B5", mm: "182 × 257", inch: "7.17 × 10.12", pt: "516 × 729", px300: "2150 × 3035", use: "Japanese textbooks, notebooks & business reports" },
  { name: "ISO B5", mm: "176 × 250", inch: "6.93 × 9.84", pt: "499 × 709", px300: "2079 × 2953", use: "European academic books & international journals" },
];

export default function PdfPaperSizesReferencePage() {
  return (
    <div className="pb-20">
      <section className="border-b border-slate-200/80 bg-swiss-grid">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600">
            <Ruler className="h-3.5 w-3.5 text-blue-600" />
            Technical Print & PDF Specification Reference
          </div>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            PDF Paper Sizes & Print DPI Reference Chart
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Exact millimeter, inch, PostScript point (72 pt = 1 in), and 300 DPI
            pixel dimensions for ISO A-Series, North American ANSI Letter/Legal,
            and B-Series paper standards—plus a live local dimension converter.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* Live Interactive Converter */}
        <PaperSizeConverter />

        {/* Explanation of PDF PostScript Points */}
        <section className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            How PDFs store physical page dimensions internally
          </h2>
          <p>
            Unlike PNG or JPEG images (which measure width and height in
            pixels), the ISO 32000 PDF specification measures every page&apos;s{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900">
              MediaBox
            </code>{" "}
            in <strong>PostScript points</strong>, where exactly{" "}
            <strong>72 points equal 1 physical inch</strong> (25.4 mm). That is
            why a standard US Letter sheet (8.5 × 11 inches) is always stored as{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900">
              612 × 792 pt
            </code>
            , while an ISO A4 sheet (210 × 297 mm) is stored as{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-900">
              595.28 × 841.89 pt
            </code>
            .
          </p>
          <p>
            When you embed a raster image into a PDF or export a scanned
            document, dividing the pixel width by the physical inch width gives
            your effective <strong>DPI (dots per inch)</strong>. For crisp
            office printing without bloated multi-megabyte files, target{" "}
            <strong>150–200 DPI</strong> for scanned text and{" "}
            <strong>300 DPI</strong> for press-quality graphics or official
            certificates.
          </p>
        </section>

        {/* ISO A-Series Table */}
        <section>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            ISO 216 A-Series (Europe, UK, Australia, Asia & Global Standard)
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Every ISO A-series sheet shares the exact{" "}
            <code className="font-mono text-xs">1 : √2</code> aspect ratio, so
            folding any sheet in half produces the next smaller size cleanly.
          </p>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Millimeters</th>
                  <th className="px-4 py-3">Inches</th>
                  <th className="px-4 py-3">PDF Points</th>
                  <th className="px-4 py-3">300 DPI Pixels</th>
                  <th className="px-4 py-3">Typical Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ISO_A_SIZES.map((row) => (
                  <tr
                    key={row.name}
                    className={row.name === "A4" ? "bg-blue-50/40" : undefined}
                  >
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {row.mm}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {row.inch}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {row.pt}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {row.px300}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* North American ANSI Table */}
        <section>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            North American Paper Sizes (United States, Canada & Mexico)
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Millimeters</th>
                  <th className="px-4 py-3">Inches</th>
                  <th className="px-4 py-3">PDF Points</th>
                  <th className="px-4 py-3">300 DPI Pixels</th>
                  <th className="px-4 py-3">Typical Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {NORTH_AMERICAN_SIZES.map((row) => (
                  <tr
                    key={row.name}
                    className={
                      row.name.startsWith("US Letter")
                        ? "bg-blue-50/40"
                        : undefined
                    }
                  >
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {row.mm}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {row.inch}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {row.pt}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {row.px300}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* B-Series Table */}
        <section>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            JIS & ISO B-Series (Publishing & East Asia)
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-4 py-3">Size</th>
                  <th className="px-4 py-3">Millimeters</th>
                  <th className="px-4 py-3">Inches</th>
                  <th className="px-4 py-3">PDF Points</th>
                  <th className="px-4 py-3">300 DPI Pixels</th>
                  <th className="px-4 py-3">Typical Usage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {JIS_B_SIZES.map((row) => (
                  <tr key={row.name}>
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {row.mm}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {row.inch}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {row.pt}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-600">
                      {row.px300}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{row.use}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related Local Tools CTA */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/tools/inspect-pdf"
            className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-sm"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600">
              <FileSearch2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700">
                Inspect an existing PDF&apos;s page sizes
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Automatically detect A4 vs. US Letter mismatches and mixed
                orientations across every page locally.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-blue-600">
                Open PDF Inspector
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          <Link
            href="/tools/images-to-pdf"
            className="group flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-slate-300 hover:shadow-sm"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-blue-600">
              <ImageIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-blue-700">
                Convert photos to A4 or US Letter PDF
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Place JPG, PNG, or WebP scans cleanly onto standard A4 or US
                Letter pages with balanced margins.
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-blue-600">
                Open Images to PDF
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        </section>
      </div>
    </div>
  );
}

import {
  DEFAULT_AUTHOR,
  GUIDES_PART_1,
  type GuideArticle,
} from "./guides-part1";
import { GUIDES_PART_2 } from "./guides-part2";

export type { GuideArticle, GuideSection, GuideTable } from "./guides-part1";
export { DEFAULT_AUTHOR };

export const GUIDES: GuideArticle[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  {
    slug: "how-to-extract-pages-and-split-pdfs-privately-without-uploading",
    title:
      "How to Extract Specific Pages or Split a PDF Without Uploading Sensitive Files",
    excerpt:
      "Need just the signature page of a lease, one client invoice from a batch export, or a single W-2 or P60 page? Learn how to extract exact PDF page ranges or burst every page locally in your browser without sending the whole packet to a cloud server.",
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readTime: "5 min read",
    category: "How-To Guides",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Uploading a 60-page PDF to a cloud splitter just to pull out 2 pages still exposes the other 58 confidential pages to a remote server.",
      "Browser-native PDF splitting copies only the selected page objects inside local RAM, leaving zero bytes on external networks.",
      "Always verify 1-indexed PDF page numbers against printed page footers so front-matter cover sheets do not shift your extracted range.",
    ],
    relatedToolSlug: "split-pdf",
    sections: [
      {
        heading: "Why splitting a multi-page PDF locally matters for privacy",
        paragraphs: [
          "Most people reach for a PDF splitter when they only need a tiny slice of a much larger, more sensitive document. Common everyday examples across the US and Europe include pulling a single signed execution page out of a 45-page commercial lease, isolating one W-2, 1099, or P60 summary from a year-end payroll packet, separating an individual client invoice from a monthly accounting export, or extracting a single academic transcript page for a visa or university portal.",
          "With a conventional free online PDF splitter, extracting page 18 requires uploading pages 1 through 60 to someone else's cloud server. Even if you only wanted to share one benign summary page, every unrelated bank balance, co-signer address, salary line, or client name in the rest of the file crosses the network and lands in temporary server storage.",
          "A browser-native splitter avoids that exposure completely. When you use a client-side engine, your browser reads the PDF binary directly from disk into local memory, copies only the requested page structures into a brand-new PDF container, and saves the result straight back to your Downloads folder with zero server uploads.",
        ],
      },
      {
        heading: "Custom page ranges vs. bursting every page into separate files",
        paragraphs: [
          "Before splitting a document, decide whether you need one trimmed PDF containing specific pages or a folder of individual one-page PDFs. Choosing the right mode upfront saves manual renaming later.",
        ],
        table: {
          headers: [
            "Real-World Scenario",
            "Recommended Mode",
            "Example Range / Output",
          ],
          rows: [
            [
              "Signed lease, NDA, or closing packet",
              "Extract Page Ranges",
              "1, 24-25 (cover sheet + signature pages)",
            ],
            [
              "Monthly batch of scanned client invoices",
              "Split Every Page (ZIP)",
              "Individual numbered PDFs inside one ZIP",
            ],
            [
              "University reading or textbook chapter",
              "Extract Page Ranges",
              "112-148 (single chapter as one clean PDF)",
            ],
            [
              "Consolidated tax or bank statement export",
              "Extract Page Ranges",
              "3-4 (only the required account summary)",
            ],
          ],
        },
      },
      {
        heading: "Step-by-step: Extract PDF pages privately in your browser",
        paragraphs: [
          "You do not need Adobe Acrobat Pro, terminal commands, or an account to split a PDF safely on Windows, macOS, Linux, or Chromebook. Follow these four steps locally:",
        ],
        bullets: [
          "Check exact PDF page numbers first: Open the file in your built-in browser or OS viewer and note the 1-indexed page numbers shown in the toolbar, rather than relying on numbers printed inside the document footer.",
          "Load the document into the local splitter: Drop your PDF into the Split & Extract PDF Pages workspace. The tool reads total page count immediately in local browser memory without uploading a single byte.",
          "Select your extraction mode: Enter comma-separated pages or ranges such as 1-3, 7, 12-15 to create a single clean PDF, or switch to Split Every Page (ZIP) to turn every page into its own standalone PDF.",
          "Download and spot-check the output: Save the generated PDF or ZIP archive, open it locally, and confirm every required page is intact and properly ordered before sharing.",
        ],
        callout: {
          title: "Watch out for cover sheets and Roman-numeral front matter",
          body: "Contracts, theses, and government handbooks frequently place a cover page and three Roman-numeral table of contents pages (i, ii, iii) before printed Page 1. That shifts printed page 10 to PDF page 14. Always double-check the viewer's page indicator before typing your range.",
        },
      },
      {
        heading: "Pre-send checklist before sharing an extracted PDF",
        paragraphs: [
          "Once you have isolated the pages you need, run through this quick 30-second verification checklist—especially when emailing files to landlords, lenders, HR teams, or public portals:",
        ],
        bullets: [
          "Verify boundary pages: Confirm the first and last pages of an extracted range do not accidentally include the start of another section, invoice, or employee record.",
          "Audit hidden document metadata: Extracted PDFs can inherit original Author names, internal document Titles, or software timestamps from the parent file. Run a quick metadata scrub if sharing externally.",
          "Confirm page size and orientation: If the master packet combined scanned receipts (US Letter) and exported forms (A4), verify the extracted subset prints cleanly without clipped margins.",
          "Rename the file descriptively: Replace generic defaults with a clear label such as Smith-Lease-Signature-Pages-2026.pdf before attaching it.",
          "Keep your original master file intact: Client-side splitting is non-destructive and always writes a new output file, leaving your source PDF untouched on disk.",
        ],
      },
      {
        heading: "Encrypted PDFs and what splitting guarantees",
        paragraphs: [
          "Unlike drawing black rectangles over text in a visual editor—which often leaves underlying text searchable underneath—extracting a subset of pages into a fresh PDF copies only the chosen pages. Excluded pages are completely absent from the new file's internal object tree, making them unrecoverable from the shared output.",
          "One technical boundary to keep in mind: if a bank statement or tax transcript is locked with an open-password (user encryption), you must unlock or print-unlock it locally with your password first before any browser-based PDF tool can read and split its pages.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

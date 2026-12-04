import { DEFAULT_AUTHOR, type GuideArticle } from "./guides-part1";

export const GUIDES_PART_2: GuideArticle[] = [
  {
    slug: "a4-vs-us-letter-formatting-international-pdfs-for-clean-printing",
    title:
      "A4 vs. US Letter: Formatting Multi-Country PDFs Without Cut-Off Margins",
    excerpt:
      "Sending a US Letter resume to a European recruiter or an A4 invoice to a US client regularly causes clipped footers and awkward scaling. Learn exact PDF dimensions and how to pre-flight your documents locally.",
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    category: "Design & Print",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "A4 (210 × 297 mm) is taller and narrower than US Letter (215.9 × 279.4 mm), causing clipped footers or cramped side margins across borders.",
      "Every PDF stores page geometry in PostScript points (72 pt = 1 inch): A4 is 595 × 842 pt while US Letter is 612 × 792 pt.",
      "Pre-flighting merged PDFs with PDF Inspector catches mixed paper sizes before printing or portal submission.",
    ],
    relatedToolSlug: "inspect-pdf",
    sections: [
      {
        heading: "Exact dimension comparison: A4 vs. US Letter vs. US Legal",
        paragraphs: [
          "Every country outside North America—including the European Union, the United Kingdom, Australia, and Asia—uses ISO 216 A4 paper. The United States, Canada, and Mexico use ANSI US Letter. Although both sheets look nearly identical on screen, their 17.6 mm height difference and 5.9 mm width difference routinely break rigid layouts on physical office printers.",
        ],
        table: {
          headers: ["Standard", "Millimeters", "Inches", "PDF Points (72 pt/in)", "300 DPI Pixels"],
          rows: [
            ["ISO A4", "210 × 297 mm", "8.27 × 11.69 in", "595 × 842 pt", "2480 × 3508 px"],
            ["US Letter", "215.9 × 279.4 mm", "8.50 × 11.00 in", "612 × 792 pt", "2550 × 3300 px"],
            ["US Legal", "215.9 × 355.6 mm", "8.50 × 14.00 in", "612 × 1008 pt", "2550 × 4200 px"],
            ["ISO A5", "148 × 210 mm", "5.83 × 8.27 in", "420 × 595 pt", "1748 × 2480 px"],
            ["ISO A3", "297 × 420 mm", "11.69 × 16.54 in", "842 × 1191 pt", "3508 × 4961 px"],
          ],
        },
      },
      {
        heading: "What breaks when A4 and US Letter are mixed inside one PDF",
        paragraphs: [
          "International students and remote contractors frequently merge an A4 European university transcript with a US Letter cover sheet. In Acrobat or Chrome Print, printing a mixed-size PDF at 100% scale chops off bottom page numbers on A4 sheets loaded into US trays, whereas enabling 'Shrink to Fit' introduces uneven white borders across pages.",
          "Worse, automated government visa portals and academic conference submission systems (such as IEEE and ACM paper portals) often reject PDFs that deviate from the mandated paper standard.",
        ],
      },
      {
        heading: "How to design a 'Safe Zone' layout that prints cleanly everywhere",
        paragraphs: [
          "If you send a single PDF resume, invoice, or contract to both US and European recipients, design within the overlapping safe area shared by both paper sizes: keep content width inside 210 mm and height inside 279.4 mm, leaving at least 18 mm (0.7 in) of top/bottom margin and 15 mm (0.6 in) of left/right margin.",
        ],
        bullets: [
          "Drop your finished PDF into VaultPDF's PDF Inspector (`/tools/inspect-pdf`) to audit every single page's exact dimensions in mm, inches, and points.",
          "Look for the 'Uniform paper size' vs. 'Mixed paper sizes detected' pre-flight badge.",
          "When converting photos or scanned receipts with Images to PDF, explicitly choose A4 or US Letter based on your recipient's region rather than leaving irregular smartphone aspect ratios.",
        ],
      },
    ],
  },
  {
    slug: "pdf-security-myths-why-renaming-files-does-not-remove-sensitive-data",
    title:
      "PDF Security Myths Debunked: Why Renaming a File Doesn't Remove Sensitive Data",
    excerpt:
      "Renaming a PDF, covering text with a black rectangle, or deleting a page in a basic editor can still leave sensitive data behind. Understand how PDF binary structure actually works.",
    publishedAt: "2026-11-25",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    category: "Technical Deep Dive",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Renaming a file on disk never changes its internal PDF Title, Author, or Creator headers.",
      "Incremental PDF updates can leave orphaned objects inside raw bytes unless the document is cleanly re-serialized.",
      "Covering sensitive text with a black rectangle is NOT redaction—the underlying text remains selectable and searchable.",
    ],
    relatedToolSlug: "inspect-pdf",
    sections: [
      {
        heading: "Myth 1: Renaming a PDF file makes it anonymous",
        paragraphs: [
          "Changing `Salary_Offer_JaneDoe_Internal.pdf` to `Document.pdf` only updates the filesystem directory entry. Inside the file's binary header dictionary, `Title`, `Author`, `Subject`, `Creator`, and creation timestamps remain intact. Browser PDF viewers, Spotlight/Windows Search indexers, and document management systems still read those internal properties.",
        ],
      },
      {
        heading: "Myth 2: Deleting a page in any PDF editor always erases old bytes",
        paragraphs: [
          "The ISO 32000 PDF specification supports 'incremental updates'—an append-only mechanism designed so editors can save changes quickly by writing a new cross-reference table at the tail of the file without rewriting earlier bytes. In poorly implemented editors, text or images from a deleted revision can remain physically present inside earlier byte offsets of the file.",
          "By contrast, VaultPDF's Split PDF, Delete PDF Pages, and Metadata Scrubber initialize a brand-new `PDFDocument.create()` container in memory and copy only the explicitly retained page objects into it, producing a clean freshly serialized output.",
        ],
      },
      {
        heading: "Myth 3: Drawing a black box over text redacts it",
        paragraphs: [
          "This is the most dangerous PDF misconception in legal and journalism history. Placing a black rectangle annotation or shape on top of a Social Security number or bank account number only paints pixels above the text layer—the actual character glyphs remain inside the PDF content stream and can be copied with `Ctrl + A` → `Ctrl + C` or extracted with `pdftotext`.",
        ],
        callout: {
          title: "Honest limitation of browser PDF utilities",
          body: "True redaction requires destructively removing underlying text glyphs and rasterizing overlapping vectors. VaultPDF intentionally does not offer a fake 'black box redaction' tool; for legal redaction inside a page, always use dedicated redaction software or redact the source document before exporting to PDF.",
        },
      },
      {
        heading: "Myth 4: 'Owner password' restrictions mean a PDF is secure",
        paragraphs: [
          "PDFs distinguish between a User Password (required to open and decrypt the file) and an Owner Password (used only to suggest disabling printing or text copying). Many viewers ignore Owner Password restrictions completely, and uploading a password-protected PDF alongside its password to an online 'PDF Unlocker' hands both ciphertext and key to an unknown server.",
        ],
      },
    ],
  },
  {
    slug: "how-to-reduce-pdf-file-size-for-visa-university-and-job-portals",
    title:
      "Why PDFs Get Huge (And How to Keep Them Under 2 MB for Visa & Job Portals)",
    excerpt:
      "Online job portals, visa websites, and university forms often enforce strict 1 MB – 5 MB PDF upload limits. Learn the exact technical causes of PDF bloat and how to keep files crisp and lightweight.",
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    category: "Productivity",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "90% of oversized PDFs are caused by 600 DPI full-color smartphone or flatbed scans rather than text.",
      "Switching text scans from 600 DPI RGB color to 150–200 DPI grayscale reduces file size by up to 85% with zero loss of readability.",
      "Stripping blank pages and unneeded annex sheets first is the cleanest lossless way to shrink a submission packet.",
    ],
    relatedToolSlug: "delete-pdf-pages",
    sections: [
      {
        heading: "The three real causes of bloated PDF files",
        paragraphs: [
          "A 10-page pure vector text contract exported from Word or LaTeX rarely exceeds 200 KB. Yet the moment you scan three paper receipts or take four iPhone photos of bank statements, the resulting PDF easily balloons past 15 MB—triggering instant upload rejections on government, HR, and university portals.",
        ],
        table: {
          headers: ["Cause of Bloat", "Typical Impact per Page", "Best Fix"],
          rows: [
            [
              "12 MP smartphone photos (unresized)",
              "2.5 MB – 5 MB per photo",
              "Resize photo width to ~1600 px (150–200 DPI at A4) before converting to PDF",
            ],
            [
              "600 DPI full-color flatbed scans",
              "3 MB – 8 MB per page",
              "Re-scan black-and-white text at 150–200 DPI grayscale",
            ],
            [
              "Unnecessary cover, instruction, or blank pages",
              "Adds 20%–50% dead weight",
              "Delete unneeded pages cleanly with Delete PDF Pages or Split PDF",
            ],
            [
              "Embedded unsubsetted fonts & incremental revisions",
              "500 KB – 2 MB overhead",
              "Re-serialize cleanly or export with 'Minimum Size' / font subsetting enabled",
            ],
          ],
        },
      },
      {
        heading: "Recommended DPI settings by document type",
        paragraphs: [
          "Choosing the right resolution before exporting or scanning prevents blurry text while staying comfortably under strict portal caps:",
        ],
        bullets: [
          "Text-only letters, contracts, and bank statements: 150 DPI grayscale (~80–150 KB per page).",
          "ID cards, passports, and stamped official seals: 200 DPI color (~200–350 KB per page).",
          "Architectural drawings, small-print tax tables, or high-detail graphs: 300 DPI (~400–800 KB per page).",
          "Never scan routine office paperwork at 600 DPI or 1200 DPI—it quadruples byte count without improving human or OCR legibility.",
        ],
      },
      {
        heading: "Fast lossless size reduction workflow on your device",
        paragraphs: [
          "Before resorting to aggressive lossy cloud compressors that turn crisp text into blurry JPEG artifacts, trim your PDF losslessly:",
        ],
        bullets: [
          "1. Inspect the file in VaultPDF's PDF Inspector to check exact page count and total size.",
          "2. Open Delete PDF Pages to remove blank duplex backs, portal instruction covers, or duplicate sheets—every removed scanned page saves megabytes instantly.",
          "3. If a single packet still exceeds a portal's limit (for instance, a 25-page bank statement exceeding a 5 MB cap), use Split PDF to divide it cleanly into `Part-1-Pages-1-12.pdf` and `Part-2-Pages-13-25.pdf`.",
        ],
      },
    ],
  },
  {
    slug: "pdf-vs-docx-vs-pdf-a-choosing-the-right-document-format",
    title:
      "PDF vs. DOCX vs. PDF/A: Which Format Should You Use for Contracts, Resumes, and Archives?",
    excerpt:
      "Sending an editable DOCX contract invites accidental edits, while standard PDFs can fail long-term legal archiving. Learn when to use standard PDF, DOCX, and ISO-standardized PDF/A.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    category: "Technical Deep Dive",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Use DOCX only during active collaborative drafting; switch to PDF the moment a document is ready for external review, job applications, or signing.",
      "Standard PDF preserves exact layout across Windows, macOS, Linux, and mobile devices regardless of installed fonts.",
      "PDF/A is an ISO-standardized archival subset that mandates 100% embedded fonts and bans external links or scripts for 10+ year legal retention.",
    ],
    relatedToolSlug: "merge-pdf",
    sections: [
      {
        heading: "Side-by-side comparison of PDF, DOCX, and PDF/A",
        paragraphs: [
          "Choosing the wrong document format causes broken resume layouts on a recruiter's laptop, accidental edits in client proposals, or compliance failures in European public-sector tenders. Here is how the three dominant office formats compare:",
        ],
        table: {
          headers: ["Feature", "DOCX (Word)", "Standard PDF", "PDF/A (Archival)"],
          rows: [
            [
              "Primary purpose",
              "Active editing & redlining",
              "Sharing, printing, signing, resumes",
              "Long-term legal, tax & government archiving",
            ],
            [
              "Layout consistency",
              "Reflows if recipient lacks fonts or uses different OS",
              "Locked pixel-accurate layout everywhere",
              "Strictly locked; all fonts & color profiles embedded",
            ],
            [
              "External dependencies",
              "Can rely on system fonts & linked media",
              "Optional font embedding & interactive scripts",
              "Zero external fonts, audio, video, or JS allowed",
            ],
            [
              "Hidden edit history",
              "High risk (Track Changes, comments, author info)",
              "Moderate (header metadata—scrub before sending)",
              "Controlled archival XMP metadata",
            ],
          ],
        },
      },
      {
        heading: "When to send DOCX vs. PDF for job applications",
        paragraphs: [
          "Unless a job posting or external staffing agency explicitly requests `.docx`, always submit your resume as a clean, text-selectable PDF. A PDF guarantees that your carefully spaced columns, bullet margins, and one-page boundary look identical whether a hiring manager opens it on a MacBook, a Windows desktop, or an iPhone.",
          "Before exporting, verify that you can highlight and copy text inside the PDF (proving it wasn't exported as a flattened image), then run it through VaultPDF's Metadata Scrubber so old draft titles don't appear in browser tabs.",
        ],
      },
      {
        heading: "When European & US institutions require PDF/A",
        paragraphs: [
          "Many German tax authorities, European courts, US federal court e-filing systems (PACER/CM-ECF), and university thesis repositories mandate PDF/A-1b or PDF/A-2b. Because PDF/A prohibits unembedded fonts and encryption, a document archived today remains identically readable decades from now. Microsoft Word ('Save as PDF → Options → PDF/A compliant') and LibreOffice Writer both export native PDF/A files for free.",
        ],
      },
    ],
  },
  {
    slug: "fix-sideways-scans-and-remove-blank-pages-from-duplex-scanners",
    title:
      "How to Fix Sideways Scans and Remove Blank Pages from Duplex Scanners",
    excerpt:
      "Office duplex scanners routinely insert blank back-sides and upside-down landscape sheets into multi-page PDFs. Learn how to fix scanner defaults and clean existing PDFs locally in seconds.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    category: "How-To Guides",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Duplex (double-sided) automatic document feeders capture blank reverse sides on every single-sided sheet unless 'Skip Blank Pages' is enabled.",
      "Rotating pages inside a browser viewer is temporary—you must update the PDF's internal rotation matrix and re-save so recipients see the fix.",
      "VaultPDF's Delete Pages ('Mark Even Pages') and Rotate & Organize tools fix multi-page scans locally in under 30 seconds.",
    ],
    relatedToolSlug: "rotate-reorder-pdf",
    sections: [
      {
        heading: "Why office scanners keep producing sideways and blank pages",
        paragraphs: [
          "Two classic scanner behaviors ruin otherwise clean PDF exports. First, when you feed a stack of single-sided contracts into an office copier with Duplex (2-sided) scanning left enabled, every even-numbered page (2, 4, 6, 8...) becomes a blank white sheet. Second, feeding landscape spreadsheets or booklets sideways causes viewers to render half the packet rotated 90° clockwise.",
        ],
      },
      {
        heading: "Why clicking 'Rotate' in Chrome or Edge doesn't save the fix",
        paragraphs: [
          "A common mistake is opening a sideways PDF in Chrome, Edge, or Preview, clicking the viewer's Rotate View button, and then emailing the original file. Viewer rotation only changes your temporary display session—the recipient still opens the document sideways. To fix orientation permanently, the PDF page dictionary's `/Rotate` attribute (0, 90, 180, or 270 degrees) must be updated and saved to a new PDF file.",
        ],
      },
      {
        heading: "Two-step local cleanup workflow",
        paragraphs: [
          "Whether your scan is a tax return, signed lease, or handwritten exam, clean it locally in your browser without uploading sensitive sheets:",
        ],
        bullets: [
          "Step 1 — Strip every blank even page in one click: Open Delete PDF Pages (`/tools/delete-pdf-pages`), drop your duplex scan, click 'Mark Even Pages' (or toggle specific blank tiles manually), and export a clean trimmed PDF.",
          "Step 2 — Permanently save corrected orientation: Open Rotate & Organize PDF (`/tools/rotate-reorder-pdf`), click 'All +90°' or rotate individual sideways pages, reorder any misplaced sheets with Up/Down arrows, and click 'Save Reorganized PDF'.",
        ],
        callout: {
          title: "Preventing the problem at the scanner",
          body: "Next time you use an HP, Canon, Epson, or Brother office scanner, check the scan profile for two toggles: set 'Blank Page Skip' to On (medium sensitivity) and enable 'Auto-Rotate / Deskew' so future exports come out clean automatically.",
        },
      },
    ],
  },
  {
    slug: "client-side-web-privacy-what-browser-pdf-tools-can-and-cannot-protect",
    title:
      "Client-Side Web Privacy Explained: What Browser PDF Tools Can (and Cannot) Protect",
    excerpt:
      "Browser-native tools eliminate server upload risks, but honest security engineering means understanding the full threat model—including browser extensions, shared PCs, and PDF redaction limits.",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    category: "Compliance & Security",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Client-side execution completely eliminates remote server breaches, cloud storage retention, and wire interception during processing.",
      "Local tools cannot defend against malicious browser extensions, compromised operating systems, or someone looking over your shoulder on a public computer.",
      "Understanding both guarantees and boundaries lets you choose the right workflow for every sensitivity tier.",
    ],
    relatedToolSlug: "remove-pdf-metadata",
    sections: [
      {
        heading: "What zero-upload browser architecture genuinely protects against",
        paragraphs: [
          "Moving PDF processing from remote cloud servers into your browser's JavaScript runtime removes the largest attack surface of free online utilities: untrusted remote infrastructure. Specifically, local client-side execution protects you against:",
        ],
        bullets: [
          "Third-party cloud bucket leaks, misconfigured S3 permissions, or forgotten temporary conversion folders.",
          "Server-side logging or unauthorized training/scraping of user-uploaded contracts and resumes.",
          "Man-in-the-middle interception of document uploads across untrusted airport, hotel, or campus Wi-Fi.",
          "Jurisdictional data-transfer violations (such as shipping EU personal data to non-EEA servers without a DPA).",
        ],
      },
      {
        heading: "What browser-based tools CANNOT protect against (Honest threat model)",
        paragraphs: [
          "Responsible software engineering never claims absolute invulnerability. Even when a web app uploads zero bytes, several local endpoint risks remain outside any website's control:",
        ],
        table: {
          headers: ["Local Risk", "Why It Matters", "Practical Mitigation"],
          rows: [
            [
              "Over-privileged browser extensions",
              "Extensions with 'Read and change all data on websites' can inspect DOM or memory",
              "Process ultra-sensitive files in an Incognito/Private window with extensions disabled",
            ],
            [
              "Shared library or lab computers",
              "Downloaded output PDFs remain in the local Downloads folder after you leave",
              "Delete files from Downloads & Empty Recycle Bin/Trash when using shared machines",
            ],
            [
              "Endpoint malware / keyloggers",
              "Compromised OS has full access to local disk regardless of browser app",
              "Keep OS & browser patched; avoid untrusted cracked PDF desktop binaries",
            ],
            [
              "True in-page cryptographic redaction",
              "Visual overlays do not erase underlying PDF character streams",
              "Redact sensitive text in the original Word/Docs file before exporting to PDF",
            ],
          ],
        },
      },
      {
        heading: "Why open-source transparency matters",
        paragraphs: [
          "Because VaultPDF's source code is publicly inspectable on GitHub (`Aidvow/vaultpdf`), developers, students, and security-conscious teams can read our exact `pdf-lib` processing components directly rather than guessing what happens behind obfuscated bundles. Combined with live verification in Chrome DevTools, client-side architecture gives everyday users a pragmatic, verifiable jump in everyday document privacy.",
        ],
      },
    ],
  },
];

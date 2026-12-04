export interface GuideTable {
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  keyTakeaways: string[];
  relatedToolSlug:
    | "merge-pdf"
    | "split-pdf"
    | "rotate-reorder-pdf"
    | "delete-pdf-pages"
    | "images-to-pdf"
    | "watermark-pdf"
    | "remove-pdf-metadata"
    | "inspect-pdf";
  sections: GuideSection[];
}

export const DEFAULT_AUTHOR = {
  name: "Ruixin Li (Aidvow)",
  role: "Computer Science Student & Creator of VaultPDF",
};

export const GUIDES_PART_1: GuideArticle[] = [
  {
    slug: "why-browser-based-pdf-processing-protects-sensitive-documents",
    title:
      "Why Browser-Based PDF Processing Protects Sensitive Contracts & Tax Forms",
    excerpt:
      "Most free online PDF sites quietly upload your contracts, resumes, and ID scans to remote cloud servers. Here is how client-side processing works, what risks cloud uploaders introduce, and how to audit any PDF site yourself in 15 seconds.",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    category: "Privacy & Security",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Conventional online PDF websites transmit your entire file to remote third-party servers before processing.",
      "Client-side PDF engines read files into local browser RAM via ArrayBuffers, keeping zero bytes on the network.",
      "You can independently verify zero uploads in 15 seconds using your browser's built-in DevTools Network tab or Airplane Mode.",
    ],
    relatedToolSlug: "merge-pdf",
    sections: [
      {
        heading: "The hidden data flow behind traditional 'free' PDF websites",
        paragraphs: [
          "When you drop a signed employment agreement, W-2 or P60 tax return, mortgage statement, or passport scan onto a conventional free online PDF utility, the browser initiates a multipart HTTP POST upload. Your entire document travels across public networks to a third-party cloud server—often running containerized Ghostscript, LibreOffice, or Python workers—where it is written to temporary disk or object storage, transformed, and sent back via a download URL.",
          "Even when a service advertises automatic deletion after 30 or 60 minutes, temporary cloud files still pass through reverse proxies, CDN edge layers, crash-reporting tools, and automated server backups that you cannot inspect. For European businesses bound by GDPR Article 28 (which requires a signed Data Processing Agreement before transferring personal data to a processor), or US consultants under strict client NDAs, uploading sensitive documents to an unvetted web converter introduces preventable compliance risk.",
        ],
      },
      {
        heading: "Cloud upload converters vs. local browser PDF engines",
        paragraphs: [
          "Modern browsers are full application runtimes equipped with high-speed JavaScript engines, typed binary arrays (`Uint8Array` / `ArrayBuffer`), offscreen HTML5 Canvas encoders, and local Blob download APIs. Instead of paying for remote document servers, a browser-native toolkit moves the computation to the device that already holds the file.",
        ],
        table: {
          headers: ["Dimension", "Cloud Upload PDF Site", "Browser-Native (VaultPDF)"],
          rows: [
            [
              "Network transfer",
              "Uploads full file to remote server and downloads result",
              "0 bytes uploaded; stays in local tab memory",
            ],
            [
              "Third-party storage",
              "Temporary S3/disk storage (30 min – 24 hrs)",
              "No server storage or file logs exist",
            ],
            [
              "Speed on large PDFs",
              "Limited by residential Wi-Fi upload bandwidth",
              "Near-instant local memory copy",
            ],
            [
              "Works offline",
              "No — fails immediately without internet",
              "Yes — works in Airplane Mode after page load",
            ],
            [
              "Verifiability",
              "Requires trusting privacy policy text",
              "Empirically verifiable in DevTools Network tab",
            ],
          ],
        },
      },
      {
        heading: "How to verify zero uploads yourself in 15 seconds",
        paragraphs: [
          "Security claims should always be testable rather than taken on faith. Every desktop browser ships with a built-in network inspector that reveals every byte leaving your computer:",
        ],
        bullets: [
          "Step 1: Open any VaultPDF tool page in Chrome, Edge, Firefox, or Safari.",
          "Step 2: Press F12 (Windows/Linux) or Cmd + Option + I (macOS) and select the Network tab.",
          "Step 3: Click the Clear icon to empty prior asset loads, then select the Fetch/XHR filter.",
          "Step 4: Drop a PDF file (or click 'Load Sample PDF') and execute a merge, split, or metadata scrub. Confirm that zero outgoing POST requests appear and 0 bytes of file data leave your browser.",
          "Step 5 (Ultimate test): Disconnect Wi-Fi or toggle Airplane Mode after the page finishes loading, then run the tool again—it will still complete and save your PDF cleanly.",
        ],
        callout: {
          title: "Engineering note on memory cleanup",
          body: "When you close or refresh a browser tab, the browser's sandbox immediately reclaims the JavaScript heap and revokes local Object URLs. Nothing is persisted to localStorage, IndexedDB, or remote servers.",
        },
      },
      {
        heading: "Which documents should always stay local?",
        paragraphs: [
          "If you are combining two public restaurant menus or open-source manuals, a cloud converter carries low practical risk. However, for financial filings (1040, W-2, bank statements), legal contracts, HR onboarding packets, medical records, academic transcripts, and government identity scans, keeping file processing strictly on your own machine should be your non-negotiable baseline.",
        ],
      },
    ],
  },
  {
    slug: "hidden-metadata-inside-your-pdf-resume-and-how-to-remove-it",
    title:
      "What Hidden Metadata Lives Inside Your PDF Resume (And How to Scrub It)",
    excerpt:
      "Exporting a resume, cover letter, or client proposal to PDF quietly embeds your PC username, old template titles, and edit timestamps. Learn exactly what lives inside the PDF header and how to sanitize it locally.",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    category: "Career & Privacy",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Word, Apple Pages, Google Docs, and Canva write hidden Author, Title, Creator, and timestamp fields into every exported PDF.",
      "Web browsers display the internal PDF Title in tab headers—often exposing old company names even after you rename the file.",
      "Cleanly re-serializing pages into a fresh PDF container wipes every hidden header field while keeping visual layout 100% identical.",
    ],
    relatedToolSlug: "remove-pdf-metadata",
    sections: [
      {
        heading: "Inside the PDF Document Information Dictionary",
        paragraphs: [
          "A PDF is not a flat raster image; it is a structured object graph defined by the ISO 32000 standard. Alongside page content streams and embedded fonts, almost every PDF carries a Document Information Dictionary (and often an XMP XML packet) populated automatically by your word processor when you click 'Save as PDF'.",
          "Because these fields are invisible on the printed page, most job seekers, freelancers, and legal assistants never realize what personal or organizational details are traveling inside every attachment they email.",
        ],
        table: {
          headers: ["Metadata Field", "Typical Default Source", "Real-World Privacy Risk"],
          rows: [
            [
              "Author",
              "Windows/macOS login username or template creator",
              "Exposes personal full name, old employer, or downloaded resume template author",
            ],
            [
              "Title",
              "Original document name at first save",
              "Shows 'Resume_OldCompany_Draft' in recruiter browser tabs even after file rename",
            ],
            [
              "Subject & Keywords",
              "Recycled proposal or SharePoint tags",
              "Accidentally reveals a prior client's name or confidential internal project code",
            ],
            [
              "Creator & Producer",
              "Office suite & OS PDF export library",
              "Reveals exact OS, Word/Acrobat version, or third-party resume builder used",
            ],
            [
              "CreationDate / ModDate",
              "System clock & UTC timezone offset",
              "Discloses exact timestamps and geographic time zone of edits",
            ],
          ],
        },
      },
      {
        heading: "Three embarrassing metadata leaks that happen every week",
        paragraphs: [
          "First, applicant tracking systems (ATS) like Greenhouse, Lever, and Workday frequently render candidate resumes inside a browser PDF tab. Chrome and Safari prioritize the internal PDF `Title` property over the filename on disk—meaning a candidate applying to Stripe can accidentally display 'Application for Airbnb - Final' right in the hiring manager's tab bar.",
          "Second, freelance consultants and agencies routinely duplicate last month's statement of work (SOW) for a new prospect. Even if every visible paragraph is updated, the hidden `Author`, `Subject`, and `Keywords` fields often still name the previous client.",
          "Third, university students and researchers submitting manuscripts for double-blind peer review regularly get desk-rejected simply because Microsoft Word embedded their real name in the PDF `Author` field.",
        ],
      },
      {
        heading: "How to audit and scrub your PDF in 10 seconds",
        paragraphs: [
          "Instead of buying an Adobe Acrobat Pro license just to clear document properties, you can audit and sanitize any PDF locally inside your browser:",
        ],
        bullets: [
          "Open VaultPDF's Metadata Inspector & Scrubber (`/tools/remove-pdf-metadata`).",
          "Drop your exported resume, manuscript, or contract into the local dropzone to immediately inspect all 8 header properties.",
          "Click 'Scrub Metadata & Download'—VaultPDF constructs a brand-new clean PDF container, copies only the visible pages, and blanks all metadata fields.",
          "Drop the newly saved `-clean.pdf` file back into the inspector to verify that every sensitive property now reads Empty.",
        ],
        callout: {
          title: "Does scrubbing metadata affect ATS resume parsing?",
          body: "No. ATS parsers extract the visible text layer on each PDF page—not the hidden Author or Creator fields. Because VaultPDF preserves native vector text objects without rasterizing pages, your resume stays 100% ATS-readable.",
        },
      },
    ],
  },
  {
    slug: "prepare-clean-pdf-packets-for-visa-tax-and-job-applications",
    title:
      "How to Assemble Clean PDF Packets for Visa, Mortgage, and Job Applications",
    excerpt:
      "Government visa portals, mortgage underwriters, and university admissions systems routinely reject sideways scans, unnumbered bundles, and raw phone JPGs. Follow this complete 5-step local workflow.",
    publishedAt: "2026-11-22",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    category: "Productivity",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Combine fragmented photos and PDFs into one checklist-ordered file so reviewers never miss an attachment.",
      "Match the destination country's paper standard: A4 for Europe/UK/Asia, US Letter for the United States and Canada.",
      "Add clean 'Page X of Y' footers and purpose-specific watermarks on ID copies before uploading.",
    ],
    relatedToolSlug: "images-to-pdf",
    sections: [
      {
        heading: "Why official portals reject messy multi-file uploads",
        paragraphs: [
          "Visa officers, mortgage loan processors, and graduate admissions committees review dozens of application packets every hour. When an applicant uploads seven loose smartphone JPGs alongside two upside-down bank statements and an unnumbered 18-page employment letter, portals either hit attachment count limits or force reviewers to manually rotate and match documents.",
          "Delivering a single, cleanly oriented, consistently sized PDF packet in the exact sequence of the application checklist prevents processing delays and makes your application effortless to approve.",
        ],
      },
      {
        heading: "The 5-step local packet assembly workflow",
        paragraphs: [
          "Because visa, tax, and mortgage documents contain passport numbers, bank balances, and home addresses, execute every step locally inside your browser without uploading files to external converters:",
        ],
        bullets: [
          "Step 1 — Standardize photos into PDF pages: Drop smartphone scans (JPG, PNG, or WebP) into Images to PDF. Choose A4 for EU/UK/Schengen/Australian portals, or US Letter for US/Canadian submissions, and apply a Small Margin so text is never clipped.",
          "Step 2 — Remove blank duplex sheets: Run office scanner exports through Delete PDF Pages to eliminate empty back-sides or instruction covers in one click.",
          "Step 3 — Fix sideways or upside-down scans: Open Rotate & Organize PDF to permanently write corrected 90°/180° page rotation flags.",
          "Step 4 — Merge in exact checklist order: Combine your cover sheet, primary application form, proof of funds, and supporting IDs in Merge PDF.",
          "Step 5 — Stamp page numbers & verify geometry: Use Watermark & Numbers to add discreet 'Page 1 of N' footers (or stamp 'COPY FOR VISA APPLICATION ONLY' across passport scans), then run a final check in PDF Inspector to confirm uniform paper sizing.",
        ],
      },
      {
        heading: "Portal-safe filename conventions",
        paragraphs: [
          "Legacy government and banking portals often choke on spaces, non-ASCII accents, parentheses, or excessively long filenames. Before uploading, rename your final file cleanly using letters, digits, and hyphens only—for example, `Jane-Doe-Schengen-Visa-Packet-2026.pdf` or `John-Smith-Mortgage-Income-Docs.pdf`.",
        ],
        callout: {
          title: "Pro tip for strict portal file-size limits",
          body: "If a portal caps PDFs at 2 MB or 5 MB, avoid scanning documents at 600 DPI in full color. Scanning text documents at 150–200 DPI grayscale keeps text razor-sharp while cutting final PDF size by 70%–85%.",
        },
      },
    ],
  },
  {
    slug: "how-to-merge-pdf-files-on-windows-mac-without-adobe-acrobat",
    title:
      "How to Merge PDF Files on Windows 11, macOS, and Chromebook Without Adobe Acrobat",
    excerpt:
      "You should never need a $20/month Adobe Acrobat subscription just to combine two PDFs. Compare native Windows 11, macOS Preview, Linux CLI, and zero-upload browser merging side by side.",
    publishedAt: "2026-11-23",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    category: "How-To Guides",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "macOS Preview can combine PDFs offline, though it overwrites the first file in place unless duplicated first.",
      "Windows 11 and ChromeOS lack a built-in native PDF merger that preserves selectable vector text cleanly.",
      "Client-side browser merging works identically across every OS with zero installs, zero signups, and zero cloud uploads.",
    ],
    relatedToolSlug: "merge-pdf",
    sections: [
      {
        heading: "Comparing every free way to combine PDFs in 2026",
        paragraphs: [
          "Adobe Acrobat Reader remains free for viewing PDFs, but clicking 'Combine Files' immediately prompts for a paid Creative Cloud subscription. Meanwhile, many popular online PDF mergers throttle free users to two operations per day or require uploading sensitive files to remote servers. Below is an honest comparison of every genuinely free alternative.",
        ],
        table: {
          headers: ["Method", "Supported OS", "Preserves Text", "Privacy", "Friction"],
          rows: [
            [
              "VaultPDF Merge (Local Browser)",
              "Windows, macOS, Linux, ChromeOS, Mobile",
              "Yes (native objects)",
              "100% local RAM",
              "None — open tab & drop files",
            ],
            [
              "macOS Preview",
              "macOS only",
              "Yes",
              "100% offline",
              "Hidden thumbnail drag UI; edits original file",
            ],
            [
              "PDFsam Basic / qpdf",
              "Windows, macOS, Linux",
              "Yes",
              "100% offline",
              "Requires downloading & installing desktop binaries",
            ],
            [
              "Cloud PDF Websites",
              "Any browser",
              "Usually",
              "Uploads to remote servers",
              "Daily limits, login walls, slow uploads",
            ],
          ],
        },
      },
      {
        heading: "How to merge PDFs natively on macOS (Preview)",
        paragraphs: [
          "If you are on a Mac and prefer built-in software, first duplicate your primary PDF in Finder (`Cmd + D`) so you do not overwrite the original. Open the duplicate in Preview, choose View → Thumbnails, then drag additional PDF files from Finder directly onto the thumbnail sidebar at the exact position you want them inserted, and press `Cmd + S`.",
        ],
      },
      {
        heading: "Why Windows 11 and Chromebooks need a better workflow",
        paragraphs: [
          "Windows 11 ships with Microsoft Edge and the 'Microsoft Print to PDF' virtual printer, neither of which provides a native multi-PDF combiner. Trying to re-print PDFs through a virtual printer frequently strips selectable text, breaks hyperlinks, and balloons file size. Similarly, school and corporate Chromebooks restrict installing desktop binaries like PDFsam.",
        ],
      },
      {
        heading: "Step-by-step: Fast zero-upload merging on any device",
        paragraphs: [
          "Using VaultPDF's Merge PDF gives you native desktop privacy directly inside Chrome, Edge, Safari, or Firefox:",
        ],
        bullets: [
          "Open `/tools/merge-pdf` and drag two or more `.pdf` files into the dropzone.",
          "Verify each document's page count and size in the queue, then click the Up/Down arrows to set the exact sequence.",
          "Enter your preferred output filename (e.g. `Q4-Invoices-Combined`) and click 'Merge & Download PDF'.",
          "VaultPDF copies native PDF page objects locally via `pdf-lib` without rasterizing text, saving the finished PDF straight to disk.",
        ],
      },
    ],
  },
  {
    slug: "gdpr-hipaa-document-checklist-before-sharing-client-pdfs",
    title:
      "GDPR & Confidentiality Checklist: 7 Rules Before Sharing Client PDFs Online",
    excerpt:
      "European businesses, law firms, HR managers, and independent consultants handle personal data in PDFs daily. Follow these 7 practical compliance rules to minimize accidental data exposure.",
    publishedAt: "2026-11-23",
    updatedAt: "2026-12-04",
    readTime: "7 min read",
    category: "Compliance & Security",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Under GDPR Article 28, uploading client PDFs to random cloud converters introduces an unauthorized third-party data processor.",
      "Applying GDPR data minimization means splitting out only the exact pages required rather than emailing full 50-page packets.",
      "Visual black highlighters in basic editors do not erase underlying PDF text—never treat them as true redaction.",
    ],
    relatedToolSlug: "remove-pdf-metadata",
    sections: [
      {
        heading: "Why casual PDF tools create silent GDPR & NDA exposure",
        paragraphs: [
          "Under the EU/UK General Data Protection Regulation (GDPR) and US healthcare/legal confidentiality frameworks, any PDF containing personal names, IBANs, tax identifiers, addresses, or employment history constitutes regulated personal data. Whenever a team member uploads an employee contract or patient referral to a free cloud PDF site to rotate a sideways page, personal data has legally been transferred to an external third-party processor without a Data Processing Agreement (DPA).",
          "Even independent freelancers and students who are not formal GDPR data controllers still face real financial and reputational damage if confidential drafts leak.",
        ],
      },
      {
        heading: "The 7-point PDF confidentiality checklist",
        paragraphs: [
          "Adopt these seven concrete safeguards before converting, trimming, or emailing any sensitive PDF:",
        ],
        bullets: [
          "1. Keep processing strictly on-device: Standardize on offline desktop apps or provably client-side browser tools so documents never leave the local machine.",
          "2. Enforce data minimization: Never email a 40-page lease, tax return, or bank statement when a counterparty only needs page 4. Extract only the required pages with Split PDF or Delete PDF Pages.",
          "3. Audit and scrub hidden metadata: Wipe `Author`, `Title`, `Subject`, `Keywords`, and timestamp fields before distributing external proposals, resumes, or court exhibits.",
          "4. Watermark copies of identity documents: Add recipient-specific diagonal stamps (e.g., 'COPY FOR ACME BANK KYC — DEC 2026') so leaked ID scans cannot be easily reused.",
          "5. Never use basic black boxes for redaction: Drawing an opaque rectangle over sensitive numbers leaves the original text intact in the underlying PDF text stream where anyone can copy-paste it. Use dedicated cryptographic redaction software when blacking out text inside a page.",
          "6. Sanitize the filename itself: Strip client names, salary figures, or case numbers from filenames before emailing or uploading to shared drives.",
          "7. Inspect final output locally: Open the exported PDF and verify page count, orientation, and metadata cleanliness before pressing Send.",
        ],
      },
      {
        heading: "Making the secure path the fastest path",
        paragraphs: [
          "Security policies fail whenever the compliant tool takes ten minutes and the risky cloud site takes ten seconds. Bookmarking fast, zero-upload local browser tools removes the friction so teams choose the private workflow automatically.",
        ],
      },
    ],
  },
  {
    slug: "how-to-watermark-passport-and-id-scans-safely-for-rentals-and-banks",
    title:
      "How to Safely Watermark Passport, Driver's License, and ID Scans for Landlords & Banks",
    excerpt:
      "Renting an apartment in Europe or completing KYC verification often requires sending a copy of your ID. Learn how to add a clean, purpose-specific watermark locally without blocking legitimate verification.",
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-04",
    readTime: "6 min read",
    category: "Privacy & Security",
    author: DEFAULT_AUTHOR,
    keyTakeaways: [
      "Unmarked high-resolution ID scans are prime targets for identity theft if a landlord's or broker's email account is later breached.",
      "An effective watermark names the exact recipient, purpose, and month/year at 20%–30% opacity angled at 45°.",
      "Always stamp identity documents locally in your browser—never upload raw passport images to cloud watermarking websites.",
    ],
    relatedToolSlug: "watermark-pdf",
    sections: [
      {
        heading: "Why unmarked ID copies carry lasting identity-theft risk",
        paragraphs: [
          "Across Europe (such as France's DossierFacile rental dossiers, German apartment applications, and UK Right to Rent checks) and North America, landlords, recruiters, and fintech apps frequently request a PDF copy of your passport, national ID card, or driver's license.",
          "While the recipient may be legitimate today, email inboxes and shared broker drives are routinely compromised years later. A clean, unwatermarked scan of your passport can be recycled by scammers to open mobile phone contracts, fake rental listings, or fraudulent payment accounts in your name.",
        ],
      },
      {
        heading: "Recommended watermark templates that reviewers still accept",
        paragraphs: [
          "The goal is to make unauthorized reuse obvious while keeping your photo, full name, document number, and expiration date readable for the legitimate verifier:",
        ],
        table: {
          headers: ["Scenario", "Recommended Watermark Text", "Suggested Opacity"],
          rows: [
            [
              "Apartment rental",
              "COPY — RENTAL APPLICATION ONLY (DEC 2026)",
              "22% – 28%",
            ],
            [
              "Bank / Fintech KYC",
              "FOR [BANK NAME] VERIFICATION ONLY — DEC 2026",
              "18% – 24%",
            ],
            [
              "HR / Employer onboarding",
              "COPY — HR ONBOARDING [COMPANY] ONLY",
              "22% – 28%",
            ],
            [
              "Draft business contract",
              "CONFIDENTIAL — DRAFT FOR REVIEW ONLY",
              "16% – 22%",
            ],
          ],
        },
      },
      {
        heading: "How to stamp your ID scan 100% locally in 60 seconds",
        paragraphs: [
          "Never defeat the purpose of protecting your passport by uploading it to a third-party cloud watermarking site. Follow this two-step local workflow instead:",
        ],
        bullets: [
          "Step 1 (If your scan is a phone photo): Convert the JPG/PNG/WebP photo into a standard A4 or US Letter PDF locally using VaultPDF's Images to PDF tool.",
          "Step 2: Open Watermark & Numbers (`/tools/watermark-pdf`), drop the PDF, type your purpose-specific text, choose Slate or Crimson ink at ~24% opacity, verify readability in the live preview pane, and click 'Apply & Download PDF'.",
        ],
        callout: {
          title: "When to skip watermarks",
          body: "Automated government passport portals and biometric OCR KYC apps (such as automated e-Visa portals) may reject watermarked uploads. Use protective watermarks specifically when emailing or uploading static PDF copies to human reviewers such as landlords, letting agents, and HR teams.",
        },
      },
    ],
  },
];

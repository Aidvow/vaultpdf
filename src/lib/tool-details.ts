import type { ToolDefinition } from "./site";

export interface ToolTechnicalDetail {
  heading: string;
  paragraphs: string[];
  troubleshooting: { issue: string; fix: string }[];
  relatedGuideSlug: string;
  relatedGuideTitle: string;
}

export const TOOL_TECHNICAL_DETAILS: Record<
  ToolDefinition["slug"],
  ToolTechnicalDetail
> = {
  "merge-pdf": {
    heading: "Technical notes: How lossless local PDF merging preserves text & vectors",
    paragraphs: [
      "Unlike print-to-PDF workarounds that flatten pages into heavy bitmaps, VaultPDF reads each input file's cross-reference table into memory and copies the native page dictionaries, embedded font subsets, and vector graphics streams directly into a fresh PDFDocument container.",
      "Because page geometry is preserved individually, combining an ISO A4 European transcript with a US Letter cover letter retains each sheet's original dimensions without squashing or cropping margins. If you need uniform printing across borders, inspect your merged packet afterwards with our PDF Inspector.",
    ],
    troubleshooting: [
      {
        issue: "A file refuses to load ('password-protected or corrupted')",
        fix: "Bank statements and tax PDFs sometimes carry AES-256 user passwords or strict owner restrictions. Open the file in your system PDF viewer, print/save an unlocked copy locally, then merge it here.",
      },
      {
        issue: "Merged PDF file size looks larger than expected",
        fix: "Each source PDF may embed its own subset of similar fonts or high-resolution 300+ DPI scans. Delete unnecessary cover/blank pages first to cut dead weight losslessly.",
      },
    ],
    relatedGuideSlug:
      "how-to-merge-pdf-files-on-windows-mac-without-adobe-acrobat",
    relatedGuideTitle:
      "How to Merge PDF Files on Windows 11, macOS, and Chromebook Without Adobe Acrobat",
  },
  "split-pdf": {
    heading: "Technical notes: Clean page extraction & ZIP bursting in browser memory",
    paragraphs: [
      "When extracting custom ranges such as `1-3, 5, 9-12`, VaultPDF initializes a brand-new PDF document and copies only the requested page indices in the exact order you typed—meaning you can even reverse or repeat pages via custom range expressions.",
      "In 'Split Every Page (ZIP)' mode, each page is serialized as a standalone numbered PDF and archived client-side with JSZip so your browser triggers one clean download instead of flooding your Downloads bar with 30 separate prompts.",
    ],
    troubleshooting: [
      {
        issue: "Range syntax error message",
        fix: "Use 1-indexed integers separated by commas and hyphens only (for example `1-4, 7, 10-12`). Ensure no page number exceeds the loaded document's total page count.",
      },
      {
        issue: "Splitting a 150-page scanned book feels slow on mobile",
        fix: "Bursting every page into a ZIP allocates separate PDF buffers in browser RAM. For very large scanned books on phones, extract chapters in 20–30 page ranges instead.",
      },
    ],
    relatedGuideSlug: "gdpr-hipaa-document-checklist-before-sharing-client-pdfs",
    relatedGuideTitle:
      "GDPR & Confidentiality Checklist: 7 Rules Before Sharing Client PDFs Online",
  },
  "rotate-reorder-pdf": {
    heading: "Technical notes: Permanent PDF /Rotate matrix updates vs. viewer rotation",
    paragraphs: [
      "Clicking 'Rotate' inside Chrome, Edge, or Safari only rotates your temporary viewing window—emailing the file afterward still sends sideways pages to the recipient. VaultPDF writes the updated rotation angle (0°, 90°, 180°, or 270°) directly into each page's PDF `/Rotate` dictionary property and saves a newly serialized file so every viewer renders it upright permanently.",
      "Because rotation updates only a single integer property per page rather than re-encoding images, fixing a 50-page duplex scan completes in milliseconds with zero quality loss.",
    ],
    troubleshooting: [
      {
        issue: "One page looked upright before but rotated unexpectedly after 'All +90°'",
        fix: "Mixed portrait and landscape scans sometimes carry existing `/Rotate` flags from the scanner firmware. Use the individual per-page `-90°` / `+90°` buttons to adjust outlier pages cleanly.",
      },
      {
        issue: "Accidentally deleted a needed page while reorganizing",
        fix: "Click the 'Reset' button in the top toolbar before saving to immediately restore all original pages, ordering, and angles.",
      },
    ],
    relatedGuideSlug:
      "fix-sideways-scans-and-remove-blank-pages-from-duplex-scanners",
    relatedGuideTitle:
      "How to Fix Sideways Scans and Remove Blank Pages from Duplex Scanners",
  },
  "delete-pdf-pages": {
    heading: "Technical notes: Fresh re-serialization vs. incremental PDF updates",
    paragraphs: [
      "Standard desktop PDF editors often use incremental updates when removing pages—appending a new page tree pointer to the end of the file while leaving deleted page objects sitting inside earlier bytes. VaultPDF avoids this by allocating a completely fresh PDF container and copying only the explicitly retained pages.",
      "This makes deleting blank duplex-scanner backs, instruction covers, or confidential annex sheets both cleaner for privacy and immediately effective at shrinking bloated file sizes.",
    ],
    troubleshooting: [
      {
        issue: "Duplex scanner inserted a blank page after every single printed sheet",
        fix: "Click the 'Mark Even Pages' preset button to mark pages 2, 4, 6, 8... in one click, verify the count, and download your cleaned PDF.",
      },
      {
        issue: "Need to keep only 2 pages out of an 80-page document",
        fix: "Instead of clicking 78 pages to delete, switch to Split PDF and enter the exact 2 pages you want to keep (e.g., `1, 80`).",
      },
    ],
    relatedGuideSlug:
      "how-to-reduce-pdf-file-size-for-visa-university-and-job-portals",
    relatedGuideTitle:
      "Why PDFs Get Huge (And How to Keep Them Under 2 MB for Visa & Job Portals)",
  },
  "images-to-pdf": {
    heading: "Technical notes: Native JPG/PNG embedding, local WebP Canvas transcoding & auto-orientation",
    paragraphs: [
      "JPG and PNG images are embedded directly into PDF XObject streams without re-compressing pixel data. Because the core ISO PDF image stream specification does not natively embed WebP, VaultPDF automatically decodes `.webp` files onto an offscreen HTML5 Canvas inside your browser, encodes crisp lossless PNG bytes, and embeds them seamlessly.",
      "When you select A4 (595 × 842 pt) or US Letter (612 × 792 pt), VaultPDF inspects each image's aspect ratio and automatically rotates landscape photos onto landscape sheets while preserving balanced print margins.",
    ],
    troubleshooting: [
      {
        issue: "Converted PDF is larger than 5 MB for an online portal",
        fix: "Modern 12 MP smartphone photos often weigh 3–5 MB each. Resize phone photos to ~1600 px width (roughly 150–200 DPI on A4) before converting to keep your final PDF well under 2 MB.",
      },
      {
        issue: "Need exact edge-to-edge proportions for UI screenshots",
        fix: "Select 'Fit to Original Image Size' in Page Size so each PDF page matches the exact aspect ratio of each screenshot with zero whitespace.",
      },
    ],
    relatedGuideSlug: "prepare-clean-pdf-packets-for-visa-tax-and-job-applications",
    relatedGuideTitle:
      "How to Assemble Clean PDF Packets for Visa, Mortgage, and Job Applications",
  },
  "watermark-pdf": {
    heading: "Technical notes: Vector Helvetica typography & transparency compositing",
    paragraphs: [
      "VaultPDF renders both diagonal watermarks and footer page numbers (`Page X of Y`) as native PDF vector text objects using built-in Standard Helvetica fonts and PDF graphics-state alpha opacity. Unlike raster image overlays, vector watermarks remain razor-sharp at 400% zoom and add less than 2 KB to your output file size.",
      "The diagonal origin math dynamically accounts for each page's exact width and height, ensuring mixed A4, US Letter, and landscape pages all receive centered, balanced stamps.",
    ],
    troubleshooting: [
      {
        issue: "Watermark text looks faint on dark scanned backgrounds",
        fix: "Increase Opacity to 30%–40% or switch Ink Color from Slate to Crimson or Blue for stronger contrast while keeping underlying ID text legible.",
      },
      {
        issue: "Want only footer page numbers without a diagonal watermark",
        fix: "Click the 'No watermark' quick preset button (clearing the text input) and select 'Page 1 of N' or '1 / N' under Footer Page Numbers.",
      },
    ],
    relatedGuideSlug:
      "how-to-watermark-passport-and-id-scans-safely-for-rentals-and-banks",
    relatedGuideTitle:
      "How to Safely Watermark Passport, Driver's License, and ID Scans for Landlords & Banks",
  },
  "remove-pdf-metadata": {
    heading: "Technical notes: Document Info Dictionary auditing & clean re-serialization",
    paragraphs: [
      "When you export a resume, legal brief, or academic manuscript from Word, Pages, Google Docs, or Acrobat, the software populates the PDF Info Dictionary (`Title`, `Author`, `Subject`, `Keywords`, `Creator`, `Producer`, `CreationDate`, `ModDate`). Simply renaming the file on Windows or macOS never alters these internal fields.",
      "VaultPDF reads these properties with `updateMetadata: false` so you see the untouched original values, then builds a brand-new `PDFDocument.create()` container copying only the visible pages and writing empty metadata strings during fresh serialization.",
    ],
    troubleshooting: [
      {
        issue: "How do I double-check that sensitive metadata is actually gone?",
        fix: "After clicking 'Scrub Metadata & Download', drop the newly downloaded `-clean.pdf` file straight back into this page—all inspected fields will show as Empty / Clean.",
      },
      {
        issue: "Will scrubbing metadata hurt ATS resume screening or hyperlinks?",
        fix: "No. All visible page text, vector fonts, and layout geometry stay 100% intact for ATS parsers and human reviewers.",
      },
    ],
    relatedGuideSlug:
      "hidden-metadata-inside-your-pdf-resume-and-how-to-remove-it",
    relatedGuideTitle:
      "What Hidden Metadata Lives Inside Your PDF Resume (And How to Scrub It)",
  },
  "inspect-pdf": {
    heading: "Technical notes: PostScript point math (72 pt = 1 in) & pre-flight checks",
    paragraphs: [
      "Every PDF page defines its physical size in PostScript points (`1 inch = 72 pt`, `1 mm ≈ 2.8346 pt`). VaultPDF reads each page's `MediaBox` alongside its active `/Rotate` angle to calculate effective rendered dimensions in millimeters, inches, and points, automatically recognizing ISO A4, A3, A5, US Letter, US Legal, and Tabloid within a 6 pt tolerance.",
      "Running a 3-second pre-flight inspection catches mixed A4/US Letter sheets and sideways pages before they ruin a print run or trigger an automated visa/academic portal rejection.",
    ],
    troubleshooting: [
      {
        issue: "Inspector flags 'Mixed paper sizes detected'",
        fix: "Check the per-page table to see which sheet differs (commonly a US Letter cover merged with A4 scans). Review our A4 vs. US Letter guide or Paper Sizes reference to standardize before printing.",
      },
      {
        issue: "Need to convert custom mm or inch specs into 300 DPI print pixels",
        fix: "Open our interactive PDF Paper Sizes & DPI Reference Chart under Guides for instant unit conversion.",
      },
    ],
    relatedGuideSlug:
      "a4-vs-us-letter-formatting-international-pdfs-for-clean-printing",
    relatedGuideTitle:
      "A4 vs. US Letter: Formatting Multi-Country PDFs Without Cut-Off Margins",
  },
};

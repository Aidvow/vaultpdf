import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.min(
    Math.floor(Math.log(bytes) / Math.log(k)),
    sizes.length - 1
  );
  const value = bytes / Math.pow(k, i);
  return `${value >= 10 || i === 0 ? value.toFixed(0) : value.toFixed(1)} ${sizes[i]}`;
}

export function downloadBytes(
  data: Uint8Array | Blob,
  filename: string,
  mimeType = "application/pdf"
): void {
  const blob =
    data instanceof Blob
      ? data
      : new Blob([new Uint8Array(data)], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function stripExtension(filename: string): string {
  return filename.replace(/\.[^/.]+$/, "");
}

/**
 * Generates a realistic multi-page sample PDF purely in local browser memory
 * so visitors can test every tool immediately without hunting for a file on disk.
 */
export async function createSamplePdfFile(
  filename = "VaultPDF-Sample-Document.pdf",
  variant: "standard" | "secondary" = "standard"
): Promise<File> {
  const doc = await PDFDocument.create();
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const regular = await doc.embedFont(StandardFonts.Helvetica);

  if (variant === "standard") {
    doc.setTitle("Sample Resume Draft - Company A (Confidential)");
    doc.setAuthor("alex.morgan@workstation");
    doc.setSubject("Recycled Proposal Template v3");
    doc.setKeywords(["resume", "draft", "internal"]);
    doc.setCreator("Microsoft Word 16.88 (macOS)");
    doc.setProducer("VaultPDF Local Sample Generator");
  } else {
    doc.setTitle("Appendix - Supporting Receipts");
    doc.setAuthor("finance-team");
    doc.setCreator("VaultPDF Local Sample Generator");
  }

  const pageSpecs: {
    width: number;
    height: number;
    heading: string;
    subtitle: string;
  }[] =
    variant === "standard"
      ? [
          {
            width: 595.28,
            height: 841.89,
            heading: "VaultPDF Sample Document — Page 1 (ISO A4)",
            subtitle:
              "Generated 100% locally inside your browser for instant testing.",
          },
          {
            width: 595.28,
            height: 841.89,
            heading: "VaultPDF Sample Document — Page 2 (ISO A4)",
            subtitle:
              "Try splitting, deleting, rotating, or stamping diagonal watermarks on this sheet.",
          },
          {
            width: 612,
            height: 792,
            heading: "VaultPDF Sample Document — Page 3 (US Letter)",
            subtitle:
              "Intentionally sized as US Letter (612 x 792 pt) so PDF Inspector can demonstrate mixed-size detection.",
          },
        ]
      : [
          {
            width: 595.28,
            height: 841.89,
            heading: "VaultPDF Appendix Packet — Page 1 (ISO A4)",
            subtitle:
              "Second sample PDF generated locally to demonstrate multi-file PDF merging.",
          },
          {
            width: 595.28,
            height: 841.89,
            heading: "VaultPDF Appendix Packet — Page 2 (ISO A4)",
            subtitle:
              "Zero bytes were uploaded or downloaded from any external server.",
          },
        ];

  pageSpecs.forEach((spec, idx) => {
    const page = doc.addPage([spec.width, spec.height]);
    page.drawText(spec.heading, {
      x: 54,
      y: spec.height - 96,
      size: 18,
      font: bold,
      color: rgb(0.06, 0.09, 0.16),
    });
    page.drawText(spec.subtitle, {
      x: 54,
      y: spec.height - 130,
      size: 11,
      font: regular,
      color: rgb(0.28, 0.33, 0.41),
    });
    page.drawText(
      `Page ${idx + 1} of ${pageSpecs.length} · Dimensions: ${Math.round(spec.width)} x ${Math.round(spec.height)} pt`,
      {
        x: 54,
        y: spec.height - 160,
        size: 10,
        font: regular,
        color: rgb(0.4, 0.45, 0.52),
      }
    );
  });

  const bytes = await doc.save();
  return new File([new Uint8Array(bytes)], filename, {
    type: "application/pdf",
  });
}

/**
 * Parses 1-indexed page ranges like "1-3, 5, 8-10" into 0-indexed page indices.
 * Preserves user-specified order and validates against totalPages.
 */
export function parsePageRanges(
  input: string,
  totalPages: number
): { indices: number[]; error?: string } {
  const cleaned = input.trim();
  if (!cleaned) {
    return { indices: [], error: "Please enter at least one page or range." };
  }

  const indices: number[] = [];
  const parts = cleaned
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  for (const part of parts) {
    if (part.includes("-")) {
      const bounds = part.split("-").map((b) => b.trim());
      if (bounds.length !== 2) {
        return { indices: [], error: `Invalid range syntax: "${part}".` };
      }
      const start = Number(bounds[0]);
      const end = Number(bounds[1]);
      if (
        !Number.isInteger(start) ||
        !Number.isInteger(end) ||
        start < 1 ||
        end < 1 ||
        start > totalPages ||
        end > totalPages
      ) {
        return {
          indices: [],
          error: `Range "${part}" is outside valid pages (1–${totalPages}).`,
        };
      }
      if (start <= end) {
        for (let p = start; p <= end; p++) indices.push(p - 1);
      } else {
        for (let p = start; p >= end; p--) indices.push(p - 1);
      }
    } else {
      const page = Number(part);
      if (!Number.isInteger(page) || page < 1 || page > totalPages) {
        return {
          indices: [],
          error: `Page "${part}" is outside valid pages (1–${totalPages}).`,
        };
      }
      indices.push(page - 1);
    }
  }

  if (indices.length === 0) {
    return { indices: [], error: "No valid pages selected." };
  }

  return { indices };
}

/**
 * Converts any browser-supported image File (e.g. WebP) into PNG bytes via Canvas
 * when pdf-lib cannot embed the format natively (pdf-lib natively supports JPG & PNG).
 */
export async function convertImageFileToPngBytes(
  file: File
): Promise<Uint8Array> {
  const bitmap = await createImageBitmap(file);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not initialize 2D canvas context.");
  }
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png")
  );
  if (!blob) {
    throw new Error("Failed to convert image to PNG locally.");
  }
  const buffer = await blob.arrayBuffer();
  return new Uint8Array(buffer);
}

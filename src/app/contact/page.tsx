import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare, ShieldCheck, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Bug Reports",
  description: `Get in touch with the ${SITE_CONFIG.name} maintainer via GitHub Issues or email for bug reports, feature requests, or privacy inquiries.`,
  alternates: {
    canonical: `${SITE_CONFIG.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <div className="pb-20">
      <section className="border-b border-slate-200/80 bg-swiss-grid">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
            Contact & Support
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Questions, feedback, or bug reports?
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            We welcome feature requests, browser compatibility reports,
            editorial corrections, and privacy inquiries from users worldwide.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-4 pt-12 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <MessageSquare className="h-5 w-5 text-blue-600" />
              <h2 className="mt-3 text-base font-semibold text-slate-900">
                GitHub Issues (Fastest for Bugs & Features)
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Open a public bug report or request a new local-only PDF tool
                directly on our GitHub repository so improvements can be tracked
                transparently.
              </p>
            </div>
            <div className="mt-5">
              <a
                href="https://github.com/Aidvow/vaultpdf/issues/new"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Open GitHub Issue
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <p className="mt-2 text-xs text-slate-400">
                Maintained directly by Ruixin Li (Aidvow)
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <Mail className="h-5 w-5 text-slate-700" />
              <h2 className="mt-3 text-base font-semibold text-slate-900">
                Email Inquiries
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                For privacy questions, policy notices, or general feedback that
                you prefer not to post publicly, reach out by email:
              </p>
            </div>
            <div className="mt-5">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="inline-block font-mono text-sm font-semibold text-blue-600 hover:underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              <p className="mt-2 text-xs text-slate-400">
                Typical response time: 1–2 business days
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 text-sm text-emerald-950">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <div>
            <p className="font-semibold">
              Never attach confidential documents when reporting an issue
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-900 sm:text-sm">
              If a tool fails on a specific file, simply describe your browser
              (e.g., Chrome 130 on Windows 11), approximate page count, and
              whether the PDF is password-protected or scanned—please never
              email us private contracts, tax forms, or ID scans.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 text-sm text-slate-600">
          Looking for information about how cookies or ads work on{" "}
          {SITE_CONFIG.name}? Review our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-slate-900 underline underline-offset-2 hover:text-blue-600"
          >
            Privacy Policy
          </Link>
          ,{" "}
          <Link
            href="/terms"
            className="font-medium text-slate-900 underline underline-offset-2 hover:text-blue-600"
          >
            Terms of Service
          </Link>
          , and{" "}
          <Link
            href="/about"
            className="font-medium text-slate-900 underline underline-offset-2 hover:text-blue-600"
          >
            Privacy Architecture
          </Link>
          .
        </div>
      </section>
    </div>
  );
}

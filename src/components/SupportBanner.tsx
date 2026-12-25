import { Coffee, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

interface SupportBannerProps {
  variant?: "tool" | "about";
}

export function SupportBanner({ variant = "tool" }: SupportBannerProps) {
  if (!SITE_CONFIG.kofiUrl) return null;

  return (
    <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-amber-200/80 bg-amber-50/40 p-5 sm:flex-row sm:items-center sm:px-6">
      <div className="flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-white text-amber-600 shadow-2xs">
          <Coffee className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {variant === "tool"
              ? "Saved you from a $20/mo paywall or sketchy cloud uploader?"
              : "Support independent, privacy-first web software"}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {SITE_CONFIG.name} is built and maintained by a CS student—free,
            zero-upload, and no signups. If it helped you today, consider buying
            me a coffee.
          </p>
        </div>
      </div>

      <a
        href={SITE_CONFIG.kofiUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 sm:text-sm"
      >
        <Coffee className="h-3.5 w-3.5 text-amber-300" />
        Support on Ko-fi
        <ExternalLink className="h-3 w-3 opacity-70" />
      </a>
    </div>
  );
}

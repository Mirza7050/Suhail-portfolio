import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONTENT } from "@/lib/content";

/**
 * Blank categorized short-videos vault page — ready for future uploads.
 */
export default function MoreShortsPage() {
  return (
    <div className="relative min-h-[100svh] overflow-hidden">
      {/* Matching Teal Ocean liquid ambient backdrop */}
      <div className="liquid-bg" aria-hidden="true">
        <div className="liquid-orb liquid-orb-1" />
        <div className="liquid-orb liquid-orb-2" />
        <div className="liquid-orb liquid-orb-3" />
      </div>
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* Minimal top bar */}
      <header className="relative z-20 border-b border-[#D9FAF6]/16 bg-[#062C30]/60 backdrop-blur-2xl">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-[10px] whitespace-nowrap transition-opacity hover:opacity-90"
          >
            <BrandLogo className="h-[34px] w-[34px] sm:h-10 sm:w-10" borderWidth={3} />
            <span className="font-display-cinema text-[13px] tracking-[0.05em] text-[#f0fdfb] sm:text-lg">
              {SITE_CONTENT.meta.brand}
            </span>
          </Link>

          <Link
            href="/#short-videos"
            className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f0fdfb] transition-all hover:border-[#82ECE4]/55 sm:text-[11px]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#2ED4C7]" />
            <span>Back</span>
          </Link>
        </div>
      </header>

      {/* Intentionally blank canvas for future categorized short videos */}
      <main className="relative z-10 flex min-h-[calc(100svh-56px)] items-center justify-center px-6" />
    </div>
  );
}

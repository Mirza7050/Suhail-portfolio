import type { Metadata } from "next";
import { MoreShortsVault } from "@/components/MoreShortsVault";

export const metadata: Metadata = {
  title: "Shorts Vault — SUHAIL.EDITZZZ",
  description:
    "Categorized vertical short-form edits across 13 styles including Ads, Advocate, Aesthetic, AI Story, Documentary, Event, Finance, Motion Graphics, SpeedRamps, Talking Heads, UGCs, UI Animations, and Vlogs.",
};

/**
 * Categorized short-videos vault page (/more-shorts) with floating category navbar.
 */
export default function MoreShortsPage() {
  return (
    <div className="relative min-h-[100svh] overflow-x-clip">
      {/* Matching Teal Ocean liquid ambient backdrop */}
      <div className="liquid-bg" aria-hidden="true">
        <div className="liquid-orb liquid-orb-1" />
        <div className="liquid-orb liquid-orb-2" />
        <div className="liquid-orb liquid-orb-3" />
      </div>
      <div className="cinema-vignette" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      <MoreShortsVault />
    </div>
  );
}

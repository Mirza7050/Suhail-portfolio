import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export function HeroSection() {
  const { hero } = SITE_CONTENT;

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-[58px] sm:pt-[66px]"
    >
      {/* Layer 0: Glossy Teal Ocean studio stage matching 08. Teal Ocean palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 62% at 50% 48%, rgba(46,212,199,0.28) 0%, rgba(11,107,110,0.34) 48%, rgba(6,44,48,0.88) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(36% 42% at 0% 24%, rgba(46,212,199,0.45) 0%, transparent 72%), radial-gradient(34% 40% at 100% 24%, rgba(46,212,199,0.45) 0%, transparent 72%), radial-gradient(32% 34% at 0% 78%, rgba(130,236,228,0.34) 0%, transparent 72%), radial-gradient(32% 34% at 100% 78%, rgba(130,236,228,0.34) 0%, transparent 72%)",
        }}
      />

      {/* Glossy diagonal studio sheen drifting softly */}
      <div
        aria-hidden="true"
        className="hero-gloss-sweep pointer-events-none absolute inset-0"
      />

      {/* Top micro-strip inside hero */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-2 px-4 pt-2.5 sm:px-10 md:pt-4 lg:px-14">
        <p
          data-build="wipe"
          data-build-priority="9"
          data-build-label="EYEBROW"
          className="whitespace-nowrap font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-[#82ECE4] min-[390px]:text-[9.5px] min-[390px]:tracking-[0.18em] sm:text-[11px] sm:tracking-[0.22em]"
        >
          {hero.eyebrow}
        </p>
      </div>

      {/* Main layered poster stage: GIANT smoked black-teal glass "PORTFOLIO" behind centered Suhail */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end md:justify-center">
        {/* Layer 10: GIANT edge-to-edge wide bold "PORTFOLIO" behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[9%] z-10 flex items-center justify-center px-1 select-none sm:top-[11%] md:inset-y-0 md:top-0 md:-translate-y-[4%]"
        >
          <span
            data-build="wipe"
            data-build-priority="10"
            data-build-label="BACKDROP"
            className="font-display-cinema text-black-glass block whitespace-nowrap text-center text-[clamp(2.35rem,10.2vw,5.4rem)] font-black leading-[0.9] tracking-[-0.02em] md:text-[clamp(5.6rem,10.4vw,10rem)]"
          >
            {hero.backdropWord}
          </span>
        </div>

        {/* Layer 20: Big centered teal-rim-lit portrait (full image kept intact, framed big like previous red version) */}
        <div className="pointer-events-none relative z-20 mb-2 flex w-full items-end justify-center md:absolute md:inset-x-0 md:bottom-0 md:mb-0">
          {/* Matched teal-aqua studio backlight behind hair & shoulders */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] left-1/2 h-[84%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:h-[90%] md:w-[46%]"
            style={{
              background:
                "radial-gradient(circle at 54% 36%, rgba(130,236,228,0.54) 0%, rgba(46,212,199,0.36) 42%, rgba(11,107,110,0.2) 64%, rgba(6,44,48,0) 78%)",
            }}
          />

          <div
            data-build="pop"
            data-build-priority="9"
            data-build-label="PORTRAIT"
            className="relative z-20 flex h-[45svh] max-h-[420px] min-h-[260px] w-full items-start justify-center overflow-hidden min-[400px]:h-[48svh] md:h-[calc(100svh-84px)] md:max-h-[820px] md:min-h-0"
            style={{
              maskImage: "linear-gradient(to bottom, black 78%, transparent 99%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 99%)",
            }}
          >
            <img
              src={hero.portraitSrc}
              alt={hero.portraitAlt}
              className="block h-[132%] w-auto max-w-none select-none object-contain object-top md:h-[130%]"
              draggable={false}
            />
          </div>
        </div>

        {/* Seamless bottom stage vignette blending lower hero edge into page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-24 md:h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,44,48,0) 0%, rgba(6,44,48,0.55) 68%, rgba(6,44,48,0.9) 100%)",
          }}
        />

        {/* Layer 30: Editorial mixed typography (left) + Floating Glass Highlights (right) */}
        <div className="relative z-30 flex w-full flex-col justify-end px-4 pb-6 sm:px-10 md:pointer-events-none md:min-h-[calc(100svh-120px)] md:flex-row md:items-center md:justify-between md:pb-12 lg:px-14">
          {/* Left editorial block — shifted down on desktop so SUHAIL.EDITZZZ top aligns with center of PO */}
          <div className="pointer-events-auto max-w-[380px] md:max-w-[460px] md:translate-y-[84px] lg:max-w-[500px] lg:translate-y-[92px]">
            <h1
              data-build="type"
              data-build-priority="10"
              data-build-label="TITLE"
              className="font-display-cinema text-gloss-white whitespace-nowrap text-[clamp(1.22rem,5.7vw,2.5rem)] font-black leading-[0.98] tracking-[-0.02em] drop-shadow-[0_10px_28px_rgba(0,0,0,0.55)] md:text-[clamp(2.05rem,2.85vw,2.75rem)]"
            >
              {hero.name}
            </h1>

            <p
              data-build="wipe"
              data-build-priority="8"
              data-build-label="ROLE"
              className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-[#82ECE4] min-[390px]:text-[12.5px] sm:text-sm md:mt-3 md:text-[16px] md:tracking-[0.11em]"
            >
              {hero.role}
            </p>

            {/* CTA buttons */}
            <div
              data-build="pop"
              data-build-priority="7"
              data-build-label="ACTIONS"
              className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:gap-3 md:mt-6"
            >
              <a
                href={hero.primaryCta.href}
                className="liquid-glass-btn group inline-flex items-center gap-2 border border-[#D9FAF6]/55 bg-gradient-to-b from-[#2ED4C7] to-[#0FA3A8] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#041d20] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_14px_34px_rgba(46,212,199,0.42)] hover:from-[#82ECE4] hover:to-[#2ED4C7] sm:px-6 sm:py-3 sm:text-xs"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#f0fdfb] hover:border-[#82ECE4]/55 hover:bg-white/20 sm:px-6 sm:py-3 sm:text-xs"
              >
                <Mail className="h-3.5 w-3.5 text-[#2ED4C7]" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Location line */}
            <div
              data-build="pop"
              data-build-priority="5"
              data-build-label="LOC"
              className="mt-3.5 hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#D9FAF6]/78 sm:inline-flex"
            >
              <MapPin className="h-3 w-3 text-[#2ED4C7]" />
              <span>{hero.locationBadge}</span>
            </div>

            {/* Clean mobile-only studio signature below CTAs (never crowds eyebrow or buttons) */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#D9FAF6]/14 pt-3 md:hidden">
              <span className="inline-flex items-center gap-1 font-mono text-[9.5px] tracking-[0.14em] text-[#D9FAF6]/78">
                <MapPin className="h-3 w-3 text-[#2ED4C7]" />
                <span>{hero.locationBadge}</span>
              </span>
              <span className="font-display-cinema text-emerald-glass whitespace-nowrap text-right text-[10px] font-black leading-none tracking-[-0.01em]">
                {hero.studioLines.join(" ")}
              </span>
            </div>
          </div>

          {/* Right floating Apple Liquid Glass highlights card (desktop) */}
          <div
            data-build="pop"
            data-build-priority="6"
            data-build-label="INFO"
            className="clip-card pointer-events-auto hidden w-[280px] flex-col divide-y divide-[#D9FAF6]/16 !bg-[#062C30]/62 md:flex lg:w-[310px]"
          >
            {hero.highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-4 px-5 py-4">
                <span className="font-display-cinema w-10 shrink-0 text-3xl font-black leading-none text-[#D9FAF6] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] lg:text-4xl">
                  {item.value}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#f0fdfb]">
                    {item.label}
                  </p>
                  <p className="truncate text-[11px] font-medium text-[#bceae5]/90">
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Monumental bottom-right refracted crystal-glass studio mark ("EMERALD" reference style) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-5 bottom-5 z-30 hidden flex-col items-end select-none md:flex lg:right-8 lg:bottom-5 xl:right-10"
        >
          {hero.studioLines.map((line) => (
            <span
              key={line}
              data-build="wipe"
              data-build-priority="6"
              data-build-label="STUDIO"
              className="font-display-cinema text-emerald-glass block whitespace-nowrap text-right text-[clamp(1.45rem,2.65vw,2.6rem)] font-black leading-[0.88] tracking-[-0.025em]"
            >
              {line}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

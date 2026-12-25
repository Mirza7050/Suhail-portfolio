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
          className="whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.08em] text-[#82ECE4] min-[390px]:text-[11px] sm:text-xs"
        >
          {hero.eyebrow}
        </p>
      </div>

      {/* Main layered poster stage: GIANT smoked black-teal glass "PORTFOLIO" behind centered Suhail */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
        {/* Layer 30: Top-Left Editorial Block (Green Zone) + Right Floating Glass Highlights */}
        <div className="relative z-30 flex w-full flex-col justify-start px-4 pt-2 pb-3 sm:px-10 md:pointer-events-none md:flex-row md:items-start md:justify-between md:pt-5 lg:px-14">
          {/* Left editorial block — anchored in top-left green zone */}
          <div className="pointer-events-auto max-w-full md:max-w-[660px] lg:max-w-[780px]">
            <h1
              aria-label={hero.name}
              data-build="type"
              data-build-priority="10"
              data-build-label="TITLE"
              className="font-display-cinema text-gloss-white flex flex-col text-[clamp(2.55rem,12.4vw,4.35rem)] font-extrabold leading-[0.82] tracking-[-0.035em] drop-shadow-[0_14px_36px_rgba(0,0,0,0.62)] md:text-[clamp(3.3rem,5.4vw,5.45rem)]"
            >
              {hero.nameLines.map((line) => (
                <span key={line} className="block whitespace-nowrap">
                  {line}
                </span>
              ))}
            </h1>

            <p
              data-build="wipe"
              data-build-priority="8"
              data-build-label="ROLE"
              className="mt-2.5 text-[14px] font-normal tracking-[-0.02em] text-[#bceae5] sm:text-base md:mt-3.5 md:text-[18px]"
            >
              {hero.role}
            </p>

            {/* CTA buttons */}
            <div
              data-build="pop"
              data-build-priority="7"
              data-build-label="ACTIONS"
              className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:gap-3 md:mt-5"
            >
              <a
                href={hero.primaryCta.href}
                className="liquid-glass-btn group inline-flex items-center gap-2 border border-[#D9FAF6]/55 bg-gradient-to-b from-[#2ED4C7] to-[#0FA3A8] px-5 py-2.5 text-xs font-medium tracking-[-0.01em] text-[#041d20] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_14px_34px_rgba(46,212,199,0.42)] hover:from-[#82ECE4] hover:to-[#2ED4C7] sm:px-6 sm:py-3 sm:text-[13px]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-normal tracking-[-0.01em] text-[#f0fdfb] hover:border-[#82ECE4]/55 hover:bg-white/20 sm:px-6 sm:py-3 sm:text-[13px]"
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
              className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-normal tracking-[0.04em] text-[#D9FAF6]/78 sm:mt-3.5 sm:text-xs"
            >
              <MapPin className="h-3 w-3 text-[#2ED4C7]" />
              <span>{hero.locationBadge}</span>
            </div>
          </div>

          {/* Right floating Apple Liquid Glass highlights card (desktop) */}
          <div
            data-build="pop"
            data-build-priority="6"
            data-build-label="INFO"
            className="clip-card pointer-events-auto hidden w-[272px] flex-col divide-y divide-[#D9FAF6]/16 !bg-[#062C30]/62 md:mt-2 md:flex lg:w-[304px]"
          >
            {hero.highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-4 px-5 py-4">
                <span className="w-10 shrink-0 text-3xl font-normal leading-none tracking-[-0.04em] tabular-nums text-[#D9FAF6] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] lg:text-4xl">
                  {item.value}
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium tracking-[-0.02em] text-[#f0fdfb]">
                    {item.label}
                  </p>
                  <p className="truncate text-[11px] font-normal tracking-[-0.01em] text-[#bceae5]/90">
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile lower stage groups PORTFOLIO + PORTRAIT below Layer 30 so SUHAIL.EDITZZZ never blocks PORTFOLIO; md:contents restores full-stage desktop layering */}
        <div className="relative mt-auto w-full md:contents">
          {/* Layer 10: GIANT edge-to-edge wide bold "PORTFOLIO" behind portrait */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[22%] z-10 flex items-center justify-center px-1 select-none sm:top-[20%] md:inset-y-0 md:top-0 md:-translate-y-[8%]"
          >
            <span
              data-build="wipe"
              data-build-priority="10"
              data-build-label="BACKDROP"
              className="font-display-cinema text-black-glass block whitespace-nowrap text-center text-[clamp(2.3rem,10.2vw,5.4rem)] font-extrabold leading-[0.88] tracking-[-0.03em] md:text-[clamp(5.2rem,10.2vw,9.6rem)]"
            >
              {hero.backdropWord}
            </span>
          </div>

          {/* Layer 20: Big centered teal-rim-lit portrait (IMG_3619) */}
          <div className="pointer-events-none relative z-20 flex w-full items-end justify-center md:absolute md:inset-x-0 md:bottom-0 md:translate-x-[3%] lg:translate-x-[4%]">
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
              className="relative z-20 flex h-[40svh] max-h-[370px] min-h-[240px] w-full items-start justify-center overflow-hidden min-[400px]:h-[42svh] md:h-[calc(100svh-84px)] md:max-h-[820px] md:min-h-0"
              style={{
                maskImage: "linear-gradient(to bottom, black 64%, transparent 95%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 64%, transparent 95%)",
              }}
            >
              <img
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                className="block h-[126%] w-auto max-w-none select-none object-contain object-top md:h-[126%]"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Monumental edge-to-edge bottom crystal-glass studio wordmark ("EMERALD" reference style) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative z-30 w-full px-3 pb-2.5 select-none sm:px-8 md:absolute md:inset-x-0 md:bottom-2 md:px-10 md:pb-0 lg:px-14"
        >
          <div className="flex flex-col items-center">
            {hero.studioLines.map((line) => (
              <span
                key={line}
                data-build="wipe"
                data-build-priority="6"
                data-build-label="STUDIO"
                className="font-display-cinema text-emerald-glass block w-full whitespace-nowrap text-center text-[clamp(2.05rem,9.4vw,3.8rem)] font-extrabold leading-[0.8] tracking-[-0.035em] md:text-[clamp(3.6rem,8.4vw,7.6rem)]"
              >
                {line}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Full-viewport seamless bottom stage vignette (spans entire screen width >1440px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-28 md:h-40"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,44,48,0) 0%, rgba(6,44,48,0.62) 60%, rgba(6,44,48,0.94) 100%)",
        }}
      />
    </section>
  );
}

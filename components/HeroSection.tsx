import { ArrowDownRight, Mail } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export function HeroSection() {
  const { hero } = SITE_CONTENT;

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-[58px] sm:pt-[66px]"
    >
      {/* Layer 0: Deep Midnight Petrol-Cyan studio stage matching Suhail's lockscreen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 52% 48%, rgba(3,133,144,0.34) 0%, rgba(1,74,81,0.42) 44%, rgba(2,22,23,0.94) 100%)",
        }}
      />
      {/* Asymmetric lockscreen studio lamp pools: obsidian top-center, deep petrol-cyan sides & lower-left bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(38% 46% at 0% 24%, rgba(1,104,109,0.68) 0%, rgba(0,74,81,0.28) 46%, transparent 74%), radial-gradient(36% 44% at 100% 18%, rgba(3,130,137,0.62) 0%, rgba(1,74,81,0.26) 46%, transparent 74%), radial-gradient(40% 42% at 6% 80%, rgba(3,130,137,0.56) 0%, rgba(1,74,81,0.22) 50%, transparent 76%), radial-gradient(36% 38% at 96% 88%, rgba(3,130,137,0.52) 0%, transparent 72%)",
        }}
      />
      {/* Deep obsidian top-center pool for blazing white SUHAIL.EDITZZZ contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[40%]"
        style={{
          background:
            "radial-gradient(ellipse 46% 80% at 50% 0%, rgba(1,18,20,0.82) 0%, transparent 72%)",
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
          className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.08em] text-[#6EE0EC] min-[390px]:text-[11px] sm:text-xs"
        >
          {hero.eyebrow}
        </p>
      </div>

      {/* Main layered poster stage: GIANT smoked obsidian-cyan glass "PORTFOLIO" behind centered Suhail */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
        {/* Layer 30: Top-Left Editorial Block + Right Floating Glass Highlights */}
        <div className="relative z-30 flex w-full flex-col justify-start px-4 pt-2 pb-3 sm:px-10 md:pointer-events-none md:flex-row md:items-start md:justify-between md:pt-5 lg:px-14">
          {/* Left editorial block — anchored in top-left */}
          <div className="pointer-events-auto max-w-full md:max-w-[660px] lg:max-w-[780px]">
            <h1
              aria-label={hero.name}
              data-build="type"
              data-build-priority="10"
              data-build-label="TITLE"
              className="font-display-cinema text-gloss-white flex flex-col text-[clamp(2.55rem,12.4vw,4.35rem)] font-black leading-[0.82] tracking-[-0.035em] drop-shadow-[0_14px_38px_rgba(0,0,0,0.72)] md:text-[clamp(3.3rem,5.4vw,5.45rem)]"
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
              className="mt-2.5 text-[14px] font-bold tracking-[-0.02em] text-[#A6DCE3] sm:text-base md:mt-3.5 md:text-[18px]"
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
                className="liquid-glass-btn group inline-flex items-center gap-2 border border-[#D6FAFD]/52 bg-gradient-to-b from-[#17CBD9] to-[#027782] px-5 py-2.5 text-xs font-bold tracking-[-0.01em] text-[#011316] shadow-[inset_0_1px_0_rgba(255,255,255,0.62),0_14px_36px_rgba(3,144,156,0.48)] hover:from-[#6EE0EC] hover:to-[#0FC0D0] sm:px-6 sm:py-3 sm:text-[13px]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold tracking-[-0.01em] text-[#F1FDFF] hover:border-[#6EE0EC]/55 hover:bg-white/16 sm:px-6 sm:py-3 sm:text-[13px]"
              >
                <Mail className="h-3.5 w-3.5 text-[#0FC0D0]" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* Right floating Apple Liquid Glass highlights card (desktop) */}
          <div
            data-build="pop"
            data-build-priority="6"
            data-build-label="INFO"
            className="clip-card pointer-events-auto hidden w-[272px] flex-col divide-y divide-[#D6FAFD]/14 !bg-[#021A1E]/68 md:mt-2 md:flex lg:w-[304px]"
          >
            {hero.highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-4 px-5 py-4">
                <span className="w-10 shrink-0 text-3xl font-bold leading-none tracking-[-0.04em] tabular-nums text-[#D6FAFD] drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)] lg:text-4xl">
                  {item.value}
                </span>
                <div className="min-w-0">
                  <p className="text-[13px] font-bold tracking-[-0.02em] text-[#F1FDFF]">
                    {item.label}
                  </p>
                  <p className="truncate text-[11px] font-bold tracking-[-0.01em] text-[#A6DCE3]/90">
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
              className="font-display-cinema text-black-glass block whitespace-nowrap text-center text-[clamp(2.3rem,10.2vw,5.4rem)] font-black leading-[0.88] tracking-[-0.03em] md:text-[clamp(5.2rem,10.2vw,9.6rem)]"
            >
              {hero.backdropWord}
            </span>
          </div>

          {/* Layer 20: Big centered studio-graded petrol-cyan rim-lit portrait */}
          <div className="pointer-events-none relative z-20 flex w-full items-end justify-center md:absolute md:inset-x-0 md:bottom-0 md:translate-x-[1%] lg:translate-x-[0%]">
            {/* Primary studio backlight bloom behind hair & shoulders (matched to iOS lockscreen) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[42%] left-1/2 h-[88%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:h-[94%] md:w-[46%]"
              style={{
                background:
                  "radial-gradient(ellipse 68% 72% at 58% 36%, rgba(16,188,202,0.52) 0%, rgba(3,130,137,0.42) 38%, rgba(1,74,81,0.22) 64%, rgba(2,22,23,0) 80%)",
              }}
            />
            {/* Secondary asymmetric rim halo right behind right curls & lower-left arm/hip */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[54%] left-[44%] h-[58%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:w-[24%]"
              style={{
                background:
                  "radial-gradient(circle, rgba(110,224,236,0.24) 0%, rgba(3,133,144,0.24) 44%, transparent 74%)",
              }}
            />

            <div
              data-build="pop"
              data-build-priority="9"
              data-build-label="PORTRAIT"
              className="relative z-20 flex aspect-[43/100] h-[43svh] max-h-[405px] min-h-[240px] w-auto items-start justify-center overflow-hidden min-[400px]:h-[45svh] md:h-[calc(100svh-84px)] md:max-h-[820px] md:min-h-0"
              style={{
                maskImage: "linear-gradient(to bottom, black 64%, transparent 95%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 64%, transparent 95%)",
              }}
            >
              <img
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                className="block h-[126%] w-auto max-w-none select-none object-contain object-top md:h-[126%]"
                style={{
                  filter: "contrast(1.04) saturate(1.06)",
                }}
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Monumental bottom-right frosted ice-cyan glass studio wordmark ("EMERALD" scale + crisp edge margin) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 w-full overflow-hidden pr-3 pb-2.5 select-none sm:pr-5 sm:pb-3 md:absolute md:inset-x-0 md:bottom-0 md:pr-6 md:pb-3.5 lg:pr-8 lg:pb-4"
      >
        <div className="flex w-full flex-col items-end text-right">
          {hero.studioLines.map((line) => (
            <span
              key={line}
              data-build="wipe"
              data-build-priority="6"
              data-build-label="STUDIO"
              className="font-display-cinema text-emerald-glass block whitespace-nowrap text-right text-[clamp(2.3rem,11.6vw,4.5rem)] font-black leading-[0.8] tracking-[-0.04em] md:text-[clamp(4.4rem,9.6vw,9.3rem)]"
            >
              {line}
            </span>
          ))}
        </div>
      </div>

      {/* Full-viewport seamless bottom stage vignette (spans entire screen width >1440px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-28 md:h-40"
        style={{
          background:
            "linear-gradient(180deg, rgba(1,22,26,0) 0%, rgba(1,22,26,0.68) 60%, rgba(1,19,22,0.96) 100%)",
        }}
      />
    </section>
  );
}

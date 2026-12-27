import { ArrowDownRight, Film, Flame } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export function HeroSection() {
  const { hero } = SITE_CONTENT;

  return (
    <section
      aria-label="Hero"
      className="relative flex h-[100svh] min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-[58px] sm:pt-[66px] md:h-auto"
    >
      {/* Layer 0: Soft petrol-cyan center glow — fades seamlessly to transparent into .liquid-bg (no dark corner cut or band) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 74% 64% at 52% 46%, rgba(3,133,144,0.28) 0%, rgba(1,74,81,0.22) 48%, rgba(2,22,23,0) 100%)",
          maskImage:
            "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.88) 34%, rgba(0,0,0,0.34) 68%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.88) 34%, rgba(0,0,0,0.34) 68%, transparent 100%)",
        }}
      />
      {/* Asymmetric lockscreen studio lamp pools — ultra-soft continuous fade with zero horizontal band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 52% at 0% 24%, rgba(1,104,109,0.44) 0%, rgba(0,74,81,0.16) 50%, transparent 78%), radial-gradient(46% 52% at 100% 18%, rgba(3,130,137,0.4) 0%, rgba(1,74,81,0.14) 50%, transparent 78%), radial-gradient(48% 46% at 8% 72%, rgba(3,130,137,0.28) 0%, transparent 74%), radial-gradient(44% 44% at 94% 74%, rgba(3,130,137,0.24) 0%, transparent 72%)",
          maskImage:
            "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.82) 30%, rgba(0,0,0,0.28) 64%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.82) 30%, rgba(0,0,0,0.28) 64%, transparent 100%)",
        }}
      />
      {/* Deep obsidian top-center pool for crisp SUHAIL EDITZZZ contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[40%]"
        style={{
          background:
            "radial-gradient(ellipse 46% 80% at 50% 0%, rgba(1,18,20,0.82) 0%, transparent 72%)",
        }}
      />

      {/* Glossy diagonal studio sheen drifting softly — fades seamlessly before bottom edge */}
      <div
        aria-hidden="true"
        className="hero-gloss-sweep pointer-events-none absolute inset-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.85) 34%, rgba(0,0,0,0.3) 68%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, #000 0%, rgba(0,0,0,0.85) 34%, rgba(0,0,0,0.3) 68%, transparent 100%)",
        }}
      />

      {/* Top micro-strip inside hero: prominent ONE-LINE Views Achievement only (eyebrow removed) */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-start px-4 pt-3 sm:px-10 md:pt-5 lg:px-14">
        <p
          data-build="wipe"
          data-build-priority="9"
          data-build-label="VIEWS"
          className="inline-flex items-center gap-2 whitespace-nowrap font-display-cinema text-[12px] font-black uppercase tracking-[0.06em] text-[#6EE0EC] min-[390px]:text-[13px] sm:text-[14px] md:text-[15px]"
        >
          <Flame className="h-4 w-4 shrink-0 fill-[#0FC0D0]/25 text-[#0FC0D0]" />
          <span>{hero.viewsBadge}</span>
        </p>
      </div>

      {/* Main layered poster stage: GIANT smoked obsidian-cyan glass "PORTFOLIO" behind centered Suhail */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
        {/* Layer 30: Left Editorial Block (Name + Role + Mobile CTAs + Desktop Top 5 Brands Card) & Right Slogan + Desktop CTAs */}
        <div className="relative z-30 flex w-full flex-col justify-start px-4 pt-2 pb-3 sm:px-10 md:pointer-events-none md:flex-row md:items-start md:justify-between md:pt-4 lg:px-14">
          {/* Left editorial block — anchored in top-left */}
          <div className="pointer-events-auto max-w-full md:max-w-[440px] lg:max-w-[480px]">
            <h1
              aria-label={hero.name}
              data-build="type"
              data-build-priority="10"
              data-build-label="TITLE"
              className="font-display-cinema text-gloss-white flex flex-col text-[clamp(2.55rem,12.4vw,4.35rem)] font-black leading-[0.82] tracking-[-0.035em] md:text-[clamp(3.2rem,5vw,5.15rem)]"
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
              className="mt-2.5 text-[14px] font-bold tracking-[-0.02em] text-[#A6DCE3] sm:text-base md:mt-3 md:text-[17px]"
            >
              {hero.role}
            </p>

            {/* MOBILE ONLY CTA buttons — Let's Grow Together! (Services) + My Projects (Long Videos), bold labels */}
            <div
              data-build="pop"
              data-build-priority="7"
              data-build-label="ACTIONS"
              className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:gap-3 md:hidden"
            >
              <a
                href={hero.primaryCta.href}
                className="liquid-glass-btn group inline-flex items-center gap-1.5 border border-[#D6FAFD]/52 bg-gradient-to-b from-[#17CBD9] to-[#027782] px-4 py-2.5 text-[11.5px] font-black tracking-[-0.01em] text-[#011316] shadow-[inset_0_1px_0_rgba(255,255,255,0.62),0_14px_36px_rgba(3,144,156,0.48)] hover:from-[#6EE0EC] hover:to-[#0FC0D0] min-[390px]:px-5 min-[390px]:text-xs sm:px-6 sm:py-3 sm:text-[13px]"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-1.5 px-4 py-2.5 text-[11.5px] font-black tracking-[-0.01em] text-[#F1FDFF] hover:border-[#6EE0EC]/55 hover:bg-white/16 min-[390px]:px-5 min-[390px]:text-xs sm:px-6 sm:py-3 sm:text-[13px]"
              >
                <Film className="h-3.5 w-3.5 text-[#0FC0D0]" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </div>

          {/* DESKTOP ONLY: Premium Glass Card with edge-aligned Slogan + Bold CTA Buttons */}
          <div
            data-build="pop"
            data-build-priority="6"
            data-build-label="SLOGAN"
            className="clip-card pointer-events-auto hidden flex-col items-stretch !bg-[#021A1E]/78 px-4 py-2.5 md:-mt-7 md:flex lg:-mt-8 lg:px-5 lg:py-3"
          >
            <div className="inline-flex flex-col items-stretch">
              <p className="w-full px-1 text-center text-[15px] font-black leading-[1.2] tracking-[0.006em] text-[#F1FDFF] lg:text-[18px]">
                <span className="block whitespace-nowrap">{hero.sloganLines[0]}</span>
                <span className="block whitespace-nowrap">{hero.sloganLines[1]}</span>
                <span className="mt-1 block whitespace-nowrap text-[#6EE0EC]">
                  {hero.sloganLines[2]}
                </span>
                <span className="block whitespace-nowrap text-[#6EE0EC]">
                  {hero.sloganLines[3]}
                </span>
              </p>

              {/* Bold Desktop CTAs directly beneath slogan — aligned with slogan outer edges */}
              <div className="mt-2.5 flex w-full items-center justify-between gap-2.5 border-t border-[#D6FAFD]/12 pt-2.5 lg:gap-3">
                <a
                  href={hero.desktopPrimaryCta.href}
                  className="liquid-glass-btn group inline-flex items-center gap-1.5 whitespace-nowrap border border-[#D6FAFD]/52 bg-gradient-to-b from-[#17CBD9] to-[#027782] px-3.5 py-1.5 text-[11px] font-black tracking-[-0.01em] text-[#011316] shadow-[inset_0_1px_0_rgba(255,255,255,0.62),0_12px_28px_rgba(3,144,156,0.44)] hover:from-[#6EE0EC] hover:to-[#0FC0D0] lg:px-4 lg:py-1.5 lg:text-[12px]"
                >
                  <span>{hero.desktopPrimaryCta.label}</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={hero.desktopSecondaryCta.href}
                  className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 text-[11px] font-black tracking-[-0.01em] text-[#F1FDFF] hover:border-[#6EE0EC]/55 hover:bg-white/16 lg:px-4 lg:py-1.5 lg:text-[12px]"
                >
                  <Film className="h-3.5 w-3.5 text-[#0FC0D0]" />
                  <span>{hero.desktopSecondaryCta.label}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile lower stage groups PORTFOLIO + PORTRAIT below Layer 30 so SUHAIL EDITZZZ never blocks PORTFOLIO; md:contents restores full-stage desktop layering */}
        <div className="relative mt-auto w-full md:contents">
          {/* Layer 10: GIANT edge-to-edge wide bold "PORTFOLIO" behind portrait (matched chest/shoulder position on mobile & desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[26%] z-10 flex items-center justify-center px-1 select-none sm:top-[24%] md:inset-y-0 md:top-0 md:-translate-y-[8%]"
          >
            <span
              data-build="wipe"
              data-build-priority="10"
              data-build-label="BACKDROP"
              className="font-display-cinema text-black-glass block whitespace-nowrap text-center text-[clamp(2.55rem,11.4vw,5.4rem)] font-black leading-[0.88] tracking-[-0.03em] md:text-[clamp(5.2rem,10.2vw,9.6rem)]"
            >
              {hero.backdropWord}
            </span>
          </div>

          {/* Layer 20: Centered portrait (no CSS raster filter pass, sharp rendering) */}
          <div className="pointer-events-none relative z-20 flex w-full items-end justify-center md:absolute md:inset-x-0 md:bottom-0 md:translate-x-[1%] lg:translate-x-[0%]">
            {/* Primary studio backlight bloom behind hair & shoulders */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[42%] left-1/2 h-[88%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:h-[94%] md:w-[46%]"
              style={{
                background:
                  "radial-gradient(ellipse 68% 72% at 58% 36%, rgba(16,188,202,0.52) 0%, rgba(3,130,137,0.42) 38%, rgba(1,74,81,0.22) 64%, rgba(2,22,23,0) 80%)",
              }}
            />
            {/* Secondary asymmetric rim halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-[54%] left-[44%] h-[58%] w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:w-[24%]"
              style={{
                background:
                  "radial-gradient(circle, rgba(110,224,236,0.24) 0%, rgba(3,133,144,0.24) 44%, transparent 74%)",
              }}
            />

            <div
              data-build="wipe"
              data-build-priority="10"
              data-build-label="PORTRAIT"
              className="relative z-20 flex aspect-[42/100] h-[56svh] max-h-[500px] min-h-0 w-auto items-start justify-center overflow-hidden min-[400px]:h-[57svh] md:h-[calc(100svh-84px)] md:max-h-[820px]"
            >
              <img
                src={hero.portraitSrc}
                alt={hero.portraitAlt}
                className="block h-[120%] w-auto max-w-none select-none object-contain object-top"
                draggable={false}
              />
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP ONLY: Compact Top 5 Brands Card anchored bottom-left below PORTFOLIO (wrapper keeps position:absolute from being overridden by .clip-card) */}
      <div className="pointer-events-auto hidden md:absolute md:bottom-4 md:left-6 md:z-30 md:block lg:bottom-5 lg:left-14">
        <div
          data-build="pop"
          data-build-priority="5"
          data-build-label="BRANDS"
          className="clip-card flex w-[258px] flex-col !bg-[#021A1E]/78 p-3.5 lg:w-[292px] lg:p-4"
        >
        <p className="font-display-cinema mb-2.5 border-b border-[#D6FAFD]/14 pb-2 text-[9px] font-black leading-[1.2] tracking-[0.02em] text-[#6EE0EC] lg:text-[9.5px]">
          {hero.topBrandsHeading}
        </p>
        <ul className="flex flex-col gap-1.5">
          {hero.topBrands.map((brand) => (
            <li key={brand.id} className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#0FC0D0]/50 bg-[#011316]">
                {brand.logoSrc ? (
                  <img
                    src={brand.logoSrc}
                    alt={`${brand.name} logo`}
                    className="block h-full w-full object-cover"
                    loading="eager"
                  />
                ) : (
                  <span className="font-display-cinema text-[9px] font-black tracking-[0.02em] text-[#F1FDFF]">
                    {brand.initials}
                  </span>
                )}
              </span>
              <span className="font-display-cinema whitespace-nowrap text-[11px] font-black leading-none tracking-[0.01em] text-[#F1FDFF] lg:text-[12px]">
                {brand.name}
              </span>
            </li>
          ))}
        </ul>
        </div>
      </div>

      {/* Monumental bottom-right frosted ice-cyan glass studio wordmark — pinned bottom-right on BOTH mobile & desktop so always 100% visible */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 w-full pr-3 pb-2.5 select-none sm:pr-5 sm:pb-3 md:pr-6 md:pb-3.5 lg:pr-8 lg:pb-4"
      >
        <div className="flex w-full flex-col items-end text-right">
          {hero.studioLines.map((line) => (
            <span
              key={line}
              data-build="wipe"
              data-build-priority="6"
              data-build-label="STUDIO"
              className="font-display-cinema text-emerald-glass block whitespace-nowrap pt-[0.04em] text-right text-[clamp(2.3rem,11.6vw,4.5rem)] font-black leading-[0.84] tracking-[-0.04em] md:text-[clamp(4.4rem,9.6vw,9.3rem)]"
            >
              {line}
            </span>
          ))}
        </div>
      </div>

      {/* Gentle bottom fade into continuous .liquid-bg — zero dark cut line into At a Glance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-28 md:h-36"
        style={{
          background:
            "linear-gradient(180deg, rgba(1,22,26,0) 0%, rgba(1,22,26,0.08) 55%, rgba(1,22,26,0) 100%)",
        }}
      />
    </section>
  );
}

import { ArrowDownRight, Flame, Mail } from "lucide-react";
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
      {/* Asymmetric lockscreen studio lamp pools */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(38% 46% at 0% 24%, rgba(1,104,109,0.68) 0%, rgba(0,74,81,0.28) 46%, transparent 74%), radial-gradient(36% 44% at 100% 18%, rgba(3,130,137,0.62) 0%, rgba(1,74,81,0.26) 46%, transparent 74%), radial-gradient(40% 42% at 6% 80%, rgba(3,130,137,0.56) 0%, rgba(1,74,81,0.22) 50%, transparent 76%), radial-gradient(36% 38% at 96% 88%, rgba(3,130,137,0.52) 0%, transparent 72%)",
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

      {/* Glossy diagonal studio sheen drifting softly */}
      <div
        aria-hidden="true"
        className="hero-gloss-sweep pointer-events-none absolute inset-0"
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

            {/* MOBILE ONLY CTA buttons — preserved in existing mobile position */}
            <div
              data-build="pop"
              data-build-priority="7"
              data-build-label="ACTIONS"
              className="mt-3.5 flex flex-wrap items-center gap-2.5 sm:gap-3 md:hidden"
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

          {/* DESKTOP ONLY: Premium Glass Card with Marketing Slogan + compact CTA Buttons (aligned with SUHAIL EDITZZZ, well above PORTFOLIO) */}
          <div
            data-build="pop"
            data-build-priority="6"
            data-build-label="SLOGAN"
            className="clip-card pointer-events-auto hidden max-w-[330px] flex-col items-center !bg-[#021A1E]/78 px-3.5 py-2.5 text-center md:-mt-7 md:flex lg:-mt-8 lg:max-w-[376px] lg:px-4 lg:py-3"
          >
            <p className="text-[15px] font-black leading-[1.16] tracking-[-0.02em] text-[#F1FDFF] lg:text-[18px]">
              <span className="block">{hero.sloganLines[0]}</span>
              <span className="block">{hero.sloganLines[1]}</span>
              <span className="mt-1 block text-[#6EE0EC]">
                {hero.sloganLines[2]}
              </span>
              <span className="block text-[#6EE0EC]">
                {hero.sloganLines[3]}
              </span>
            </p>

            {/* Compact Desktop CTAs directly beneath slogan */}
            <div className="mt-2 flex w-full flex-wrap items-center justify-center gap-2 border-t border-[#D6FAFD]/12 pt-2">
              <a
                href={hero.desktopPrimaryCta.href}
                className="liquid-glass-btn group inline-flex items-center gap-1.5 border border-[#D6FAFD]/52 bg-gradient-to-b from-[#17CBD9] to-[#027782] px-3.5 py-1.5 text-[11px] font-bold tracking-[-0.01em] text-[#011316] shadow-[inset_0_1px_0_rgba(255,255,255,0.62),0_12px_28px_rgba(3,144,156,0.44)] hover:from-[#6EE0EC] hover:to-[#0FC0D0] lg:px-4 lg:py-1.5 lg:text-[12px]"
              >
                <span>{hero.desktopPrimaryCta.label}</span>
                <ArrowDownRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-bold tracking-[-0.01em] text-[#F1FDFF] hover:border-[#6EE0EC]/55 hover:bg-white/16 lg:px-4 lg:py-1.5 lg:text-[12px]"
              >
                <Mail className="h-3 w-3 text-[#0FC0D0]" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile lower stage groups PORTFOLIO + PORTRAIT below Layer 30 so SUHAIL EDITZZZ never blocks PORTFOLIO; md:contents restores full-stage desktop layering */}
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
              className="relative z-20 flex aspect-[42/100] h-[45svh] max-h-[420px] min-h-[260px] w-auto items-start justify-center overflow-hidden min-[400px]:h-[47svh] md:h-[calc(100svh-84px)] md:max-h-[820px] md:min-h-0"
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

      {/* Monumental bottom-right frosted ice-cyan glass studio wordmark — razor-sharp, no top seam line */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-30 w-full pr-3 pb-2.5 select-none sm:pr-5 sm:pb-3 md:absolute md:inset-x-0 md:bottom-0 md:pr-6 md:pb-3.5 lg:pr-8 lg:pb-4"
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

      {/* Smooth seamless bottom stage vignette (multi-stop ease so zero horizontal edge line) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-36 md:h-52"
        style={{
          background:
            "linear-gradient(180deg, rgba(1,22,26,0) 0%, rgba(1,22,26,0.18) 38%, rgba(1,20,24,0.58) 72%, rgba(1,19,22,0.94) 100%)",
        }}
      />
    </section>
  );
}

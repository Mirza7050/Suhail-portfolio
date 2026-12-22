import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export function HeroSection() {
  const { hero } = SITE_CONTENT;

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-[58px] sm:pt-[66px]"
    >
      {/* Layer 0: Full-bleed glossy crimson backdrop */}
      <img
        src={hero.backgroundSrc}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] object-cover object-center brightness-[1.12] saturate-[1.24]"
      />

      {/* Glossy diagonal studio sheen drifting softly */}
      <div
        aria-hidden="true"
        className="hero-gloss-sweep pointer-events-none absolute inset-0"
      />

      {/* Subtle dark stage framing so giant wordmark & portrait pop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 50% 48%, rgba(255,46,66,0.26) 0%, rgba(45,4,10,0.28) 54%, rgba(14,2,5,0.82) 100%)",
        }}
      />

      {/* Top micro-strip inside hero */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-5 pt-2.5 sm:px-10 md:pt-4 lg:px-14">
        <p
          data-build="wipe"
          data-build-priority="9"
          data-build-label="EYEBROW"
          className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-[#ff5b6c] sm:text-[11px]"
        >
          {hero.eyebrow}
        </p>

        <div
          data-build="pop"
          data-build-priority="8"
          data-build-label="STATUS"
          className="liquid-glass-pill hidden items-center gap-2 rounded-full px-3.5 py-1.5 sm:inline-flex"
        >
          <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#ff3a4f]" />
          <span className="font-mono text-[10px] tracking-[0.18em] text-[#f8f3f0]/90">
            {hero.statusPill}
          </span>
        </div>
      </div>

      {/* Main layered poster stage: GIANT smoked black glass "PORTFOLIO" behind centered Suhail */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end md:justify-center">
        {/* Layer 10: GIANT edge-to-edge "PORTFOLIO" behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[9%] z-10 flex items-center justify-center overflow-hidden px-1 select-none sm:top-[12%] md:inset-y-0 md:top-0 md:-translate-y-[4%]"
        >
          <span
            data-build="wipe"
            data-build-priority="10"
            data-build-label="BACKDROP"
            className="font-display-cinema text-black-glass block whitespace-nowrap text-center text-[clamp(5rem,23vw,11rem)] leading-[0.82] tracking-[0.015em] md:text-[clamp(10rem,21.5vw,21.5rem)]"
          >
            {hero.backdropWord}
          </span>
        </div>

        {/* Layer 20: Red-rim-lit centered portrait with seamless studio glow (zero box/border artifacts) */}
        <div className="pointer-events-none relative z-20 mb-2 flex w-full items-end justify-center md:absolute md:inset-x-0 md:bottom-0 md:mb-0">
          {/* Matched dual crimson studio backlight behind hair & right rim-lit side */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[46%] left-1/2 h-[82%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl md:h-[88%] md:w-[44%]"
            style={{
              background:
                "radial-gradient(circle at 58% 36%, rgba(255, 58, 79, 0.62) 0%, rgba(210, 16, 40, 0.34) 44%, rgba(14, 2, 5, 0) 76%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[28%] left-[55%] h-[42%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl md:h-[44%] md:w-[24%]"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 86, 102, 0.5) 0%, rgba(255, 36, 58, 0) 72%)",
            }}
          />

          <div
            data-build="pop"
            data-build-priority="9"
            data-build-label="PORTRAIT"
            className="relative z-20 flex items-end justify-center"
          >
            <img
              src={hero.portraitSrc}
              alt={hero.portraitAlt}
              className="block h-[49svh] max-h-[430px] min-h-[290px] w-auto select-none object-contain object-bottom md:h-[calc(100svh-84px)] md:max-h-[820px]"
              style={{
                maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
              }}
              draggable={false}
            />
          </div>
        </div>

        {/* Seamless bottom stage vignette blending lower hero edge into page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-25 h-24 md:h-28"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,3,7,0) 0%, rgba(20,3,7,0.58) 65%, rgba(20,3,7,0.92) 100%)",
          }}
        />

        {/* Layer 30: Editorial mixed typography (left) + Floating Glass Highlights (right) */}
        <div className="relative z-30 flex w-full flex-col justify-end px-5 pb-[82px] sm:px-10 md:pointer-events-none md:min-h-[calc(100svh-120px)] md:flex-row md:items-center md:justify-between md:pb-16 lg:px-14">
          {/* Left editorial block */}
          <div className="pointer-events-auto max-w-[360px] md:max-w-[390px] lg:max-w-[430px]">
            <p
              data-build="wipe"
              data-build-priority="9"
              data-build-label="SCRIPT"
              className="font-script-accent mb-0.5 -rotate-2 text-[2rem] text-[#ffffff] drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)] sm:text-[2.6rem] md:mb-1 md:text-[3.4rem]"
            >
              {hero.greeting}
            </p>

            <h1
              data-build="type"
              data-build-priority="10"
              data-build-label="TITLE"
              className="font-display-cinema text-gloss-white mt-0.5 text-[clamp(2.45rem,11vw,4.3rem)] leading-[0.88] drop-shadow-[0_10px_28px_rgba(0,0,0,0.58)] md:text-[clamp(2.85rem,4.1vw,4.3rem)]"
            >
              {hero.name}
            </h1>

            <p
              data-build="wipe"
              data-build-priority="8"
              data-build-label="ROLE"
              className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#ff5b6c] sm:text-xs md:mt-2.5"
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
                className="liquid-glass-btn group inline-flex items-center gap-2 border border-white/55 bg-gradient-to-b from-[#ff475a] to-[#c91026] px-5 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-[#fff] shadow-[inset_0_1px_0_rgba(255,255,255,0.48),0_14px_34px_rgba(232,27,49,0.45)] hover:from-[#ff5c6d] hover:to-[#dc142c] sm:px-6 sm:py-3 sm:text-xs"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={hero.secondaryCta.href}
                className="liquid-glass-btn liquid-glass-pill inline-flex items-center gap-2 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] text-[#f8f3f0] hover:border-white/45 hover:bg-white/20 sm:px-6 sm:py-3 sm:text-xs"
              >
                <Mail className="h-3.5 w-3.5 text-[#ff5b6c]" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>

            {/* Location line */}
            <div
              data-build="pop"
              data-build-priority="5"
              data-build-label="LOC"
              className="mt-3.5 hidden items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#f8f3f0]/75 sm:inline-flex"
            >
              <MapPin className="h-3 w-3 text-[#ff475a]" />
              <span>{hero.locationBadge}</span>
            </div>
          </div>

          {/* Right floating Apple Liquid Glass highlights card (desktop) */}
          <div
            data-build="pop"
            data-build-priority="6"
            data-build-label="INFO"
            className="clip-card pointer-events-auto hidden w-[264px] flex-col divide-y divide-white/16 !bg-[#1c0309]/58 md:flex lg:w-[292px]"
          >
            {hero.highlights.map((item) => (
              <div key={item.label} className="flex items-center gap-4 px-5 py-4">
                <span className="font-display-cinema w-8 shrink-0 text-4xl leading-none text-[#f8f3f0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                  {item.value}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#f8f3f0]">
                    {item.label}
                  </p>
                  <p className="truncate font-mono text-[9px] tracking-[0.06em] text-[#e5d5d1]/88">
                    {item.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

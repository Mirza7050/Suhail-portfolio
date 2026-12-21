import { ArrowDownRight, Mail, MapPin } from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";

export function HeroSection() {
  const { hero } = SITE_CONTENT;

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-16 sm:pt-20"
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

      {/* Subtle dark stage framing so giant crimson wordmark & portrait pop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 60% at 50% 48%, rgba(255,46,66,0.22) 0%, rgba(45,4,10,0.28) 54%, rgba(14,2,5,0.82) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,3,7,0) 0%, rgba(20,3,7,0.75) 100%)",
        }}
      />

      {/* Top micro-strip inside hero */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 px-5 pt-2 sm:px-10 md:pt-4 lg:px-14">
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

      {/* Main layered poster stage: GIANT "PORTFOLIO" behind centered Suhail */}
      <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end md:justify-center">
        {/* Layer 10: GIANT edge-to-edge "PORTFOLIO" behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[6%] z-10 flex items-center justify-center overflow-hidden px-1 select-none sm:top-[10%] md:inset-y-0 md:top-0 md:-translate-y-[5%]"
        >
          <span
            data-build="wipe"
            data-build-priority="10"
            data-build-label="BACKDROP"
            className="font-display-cinema text-gloss-crimson block whitespace-nowrap text-center text-[clamp(5.2rem,23.5vw,11.5rem)] leading-[0.82] tracking-[0.015em] md:text-[clamp(10.5rem,21.5vw,22rem)]"
          >
            {hero.backdropWord}
          </span>
        </div>

        {/* Layer 20: Larger Centered Portrait standing boldly in front of "PORTFOLIO" */}
        <div className="pointer-events-none relative z-20 -mb-20 flex w-full items-end justify-center sm:-mb-24 md:absolute md:inset-x-0 md:bottom-0 md:mb-0 md:translate-y-[9%]">
          {/* Soft crimson backlight halo strictly behind cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[88%] w-[86%] -translate-x-1/2 -translate-y-[44%] rounded-full blur-3xl md:w-[50%]"
            style={{
              background:
                "radial-gradient(circle, rgba(255, 58, 79, 0.5) 0%, rgba(180, 12, 32, 0.28) 46%, rgba(14, 2, 5, 0) 76%)",
            }}
          />

          <div
            data-build="pop"
            data-build-priority="9"
            data-build-label="PORTRAIT"
            className="relative z-20 w-[94%] max-w-[375px] sm:max-w-[470px] md:w-auto md:max-w-none"
          >
            <img
              src={hero.portraitSrc}
              alt={hero.portraitAlt}
              className="block h-auto w-full select-none object-contain object-bottom drop-shadow-[0_26px_60px_rgba(0,0,0,0.72)] md:h-[98vh] md:max-h-[960px] md:w-auto lg:h-[104vh] lg:max-h-[1040px]"
              style={{
                maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
              }}
              draggable={false}
            />
          </div>
        </div>

        {/* Layer 30: Editorial mixed typography (left) + Floating Glass Highlights (right) */}
        <div className="relative z-30 flex w-full flex-col justify-end px-5 pb-24 sm:px-10 md:pointer-events-none md:min-h-[74vh] md:flex-row md:items-center md:justify-between md:pb-16 lg:px-14">
          {/* Left editorial block */}
          <div className="pointer-events-auto max-w-[360px] md:max-w-[390px] lg:max-w-[430px]">
            <p
              data-build="wipe"
              data-build-priority="9"
              data-build-label="SCRIPT"
              className="font-script-accent mb-1 -rotate-2 text-[2.1rem] text-[#ffffff] drop-shadow-[0_6px_24px_rgba(0,0,0,0.55)] sm:text-[2.7rem] md:text-[3.4rem]"
            >
              {hero.greeting}
            </p>

            <h1
              data-build="type"
              data-build-priority="10"
              data-build-label="TITLE"
              className="font-display-cinema text-gloss-white mt-0.5 text-[clamp(2.55rem,11.2vw,4.35rem)] leading-[0.88] drop-shadow-[0_10px_28px_rgba(0,0,0,0.58)] md:text-[clamp(2.85rem,4.1vw,4.3rem)]"
            >
              {hero.name}
            </h1>

            <p
              data-build="wipe"
              data-build-priority="8"
              data-build-label="ROLE"
              className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ff5b6c] sm:text-xs md:mt-2.5"
            >
              {hero.role}
            </p>

            {/* CTA buttons */}
            <div
              data-build="pop"
              data-build-priority="7"
              data-build-label="ACTIONS"
              className="mt-4 flex flex-wrap items-center gap-2.5 sm:gap-3 md:mt-6"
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

            {/* Location line mirroring reference photo */}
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

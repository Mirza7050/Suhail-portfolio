import {
  ArrowUpRight,
  Instagram,
  Mail,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

export function ContactSection() {
  const { contact, meta } = SITE_CONTENT;
  const hasEmailHref = contact.email.href.trim().length > 0;
  const hasWhatsappHref = contact.whatsapp.href.trim().length > 0;
  const hasYoutubeHref = contact.youtube.href.trim().length > 0;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#f5f0ec]/12 py-20 sm:py-28"
    >
      {/* Subtle deep crimson bottom glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(168, 10, 22, 0.32) 0%, rgba(14, 2, 4, 0) 68%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 max-w-4xl">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#ff475a] sm:text-[11px]"
          >
            {contact.sectionCode}
          </p>
          <p className="font-script-accent mb-1 -rotate-1 text-4xl text-[#ff6b7c] sm:text-5xl">
            Let’s collaborate
          </p>
          <h2
            data-build="type"
            data-build-label="CTA"
            className="font-display-cinema text-gloss-white text-[clamp(3.2rem,12vw,7.5rem)] leading-[0.88]"
          >
            {contact.heading}
          </h2>
          <p
            data-build="wipe"
            data-build-label="SUB"
            className="font-display-cinema text-gloss-crimson mt-1 text-[clamp(2.4rem,9vw,5.4rem)] leading-[0.92]"
          >
            {contact.headingAccent}
          </p>
          <p
            data-build="wipe"
            className="mt-4 max-w-xl text-sm text-[#c9bbb5] sm:text-base"
          >
            {contact.subheading}
          </p>
        </div>

        {/* Live contact cards: Phone (tap to call) & Instagram */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          {/* Phone (tap to call) */}
          <a
            href={contact.phone.href}
            data-build="pop"
            data-build-label="CALL"
            className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center border border-[#ff293b]/45 bg-[#dc1424]/18 text-[#ff3b4c]">
                <Phone className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-[#c9bbb5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff3b4c]" />
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                {contact.phone.label}
              </p>
              <p className="font-display-cinema text-2xl tracking-[0.06em] text-[#f5f0ec] sm:text-3xl">
                {contact.phone.value}
              </p>
            </div>
          </a>

          {/* Instagram (live) */}
          <a
            href={contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            data-build="pop"
            data-build-label="IG"
            className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center border border-[#ff293b]/45 bg-[#dc1424]/18 text-[#ff3b4c]">
                <Instagram className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-[#c9bbb5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff3b4c]" />
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                {contact.instagram.label}
              </p>
              <p className="font-display-cinema text-2xl tracking-[0.06em] text-[#f5f0ec] sm:text-3xl">
                {contact.instagram.handle}
              </p>
            </div>
          </a>
        </div>

        {/* Placeholder contact channels: Email, YouTube, WhatsApp */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-5 lg:gap-5">
          {/* Email */}
          {hasEmailHref ? (
            <a
              href={`mailto:${contact.email.href}`}
              data-build="pop"
              data-build-label="MAIL"
              className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-[#f5f0ec]/20 bg-[#f5f0ec]/6 text-[#f5f0ec]">
                  <Mail className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#c9bbb5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff3b4c]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                  {contact.email.label}
                </p>
                <p className="break-all text-sm text-[#f5f0ec] sm:text-base">
                  {contact.email.value}
                </p>
              </div>
            </a>
          ) : (
            <div
              data-build="pop"
              data-build-label="MAIL"
              className="clip-card flex flex-col justify-between gap-6 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-[#f5f0ec]/18 bg-[#f5f0ec]/5 text-[#f5f0ec]/80">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a59089]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                  {contact.email.label}
                </p>
                <PlaceholderText text={contact.email.value} className="text-sm" />
              </div>
            </div>
          )}

          {/* YouTube */}
          {hasYoutubeHref ? (
            <a
              href={contact.youtube.href}
              target="_blank"
              rel="noopener noreferrer"
              data-build="pop"
              data-build-label="YT"
              className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-[#f5f0ec]/20 bg-[#f5f0ec]/6 text-[#f5f0ec]">
                  <Youtube className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#c9bbb5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff3b4c]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                  {contact.youtube.label}
                </p>
                <p className="break-all text-sm text-[#f5f0ec] sm:text-base">
                  {contact.youtube.value}
                </p>
              </div>
            </a>
          ) : (
            <div
              data-build="pop"
              data-build-label="YT"
              className="clip-card flex flex-col justify-between gap-6 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-[#f5f0ec]/18 bg-[#f5f0ec]/5 text-[#f5f0ec]/80">
                  <Youtube className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a59089]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                  {contact.youtube.label}
                </p>
                <PlaceholderText text={contact.youtube.value} className="text-sm" />
              </div>
            </div>
          )}

          {/* WhatsApp */}
          {hasWhatsappHref ? (
            <a
              href={contact.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              data-build="pop"
              data-build-label="WA"
              className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-[#f5f0ec]/20 bg-[#f5f0ec]/6 text-[#f5f0ec]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#c9bbb5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff3b4c]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                  {contact.whatsapp.label}
                </p>
                <p className="text-sm text-[#f5f0ec] sm:text-base">
                  {contact.whatsapp.value}
                </p>
              </div>
            </a>
          ) : (
            <div
              data-build="pop"
              data-build-label="WA"
              className="clip-card flex flex-col justify-between gap-6 p-6 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center border border-[#f5f0ec]/18 bg-[#f5f0ec]/5 text-[#f5f0ec]/80">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#a59089]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#a59089]">
                  {contact.whatsapp.label}
                </p>
                <PlaceholderText text={contact.whatsapp.value} className="text-sm" />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#f5f0ec]/12 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a59089] sm:flex-row sm:items-center">
          <span>{meta.copyright}</span>
          <span>END OF SEQUENCE // {meta.totalTimelineLabel}</span>
        </footer>
      </div>
    </section>
  );
}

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
      className="relative scroll-mt-16 overflow-hidden border-t border-[#D9FAF6]/14 py-20 sm:py-28"
    >
      {/* Subtle deep ocean glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(15, 163, 168, 0.34) 0%, rgba(6, 44, 48, 0) 68%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 max-w-4xl">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1.5 font-mono text-[10px] font-semibold tracking-[0.24em] text-[#2ED4C7] sm:text-[11px]"
          >
            {contact.sectionCode}
          </p>
          <h2
            data-build="type"
            data-build-label="CTA"
            className="font-display-cinema text-gloss-white text-[clamp(2.1rem,6vw,4.6rem)] font-extrabold leading-[0.9]"
          >
            {contact.heading}
          </h2>
          <p
            data-build="wipe"
            data-build-label="SUB"
            className="font-display-cinema text-gloss-accent mt-2.5 text-[clamp(1.6rem,4.6vw,3.4rem)] font-extrabold leading-[0.94]"
          >
            {contact.headingAccent}
          </p>
          <p
            data-build="wipe"
            className="mt-4 max-w-xl text-base font-medium text-[#bceae5] sm:text-lg"
          >
            {contact.subheading}
          </p>
        </div>

        {/* Live contact cards: Phone (tap to call) & Instagram */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
          <a
            href={contact.phone.href}
            data-build="pop"
            data-build-label="CALL"
            className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2ED4C7]/45 bg-[#0FA3A8]/24 text-[#82ECE4]">
                <Phone className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-[#bceae5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2ED4C7]" />
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                {contact.phone.label}
              </p>
              <p className="font-display-cinema text-lg font-black tracking-[0.02em] text-[#f0fdfb] sm:text-2xl">
                {contact.phone.value}
              </p>
            </div>
          </a>

          <a
            href={contact.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            data-build="pop"
            data-build-label="IG"
            className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2ED4C7]/45 bg-[#0FA3A8]/24 text-[#82ECE4]">
                <Instagram className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-[#bceae5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2ED4C7]" />
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                {contact.instagram.label}
              </p>
              <p className="font-display-cinema break-all text-base font-black tracking-[0.01em] text-[#f0fdfb] sm:text-xl lg:text-2xl">
                {contact.instagram.handle}
              </p>
            </div>
          </a>
        </div>

        {/* Placeholder contact channels: Email, YouTube, WhatsApp */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3 lg:mt-5 lg:gap-5">
          {hasEmailHref ? (
            <a
              href={`mailto:${contact.email.href}`}
              data-build="pop"
              data-build-label="MAIL"
              className="clip-card group flex flex-col justify-between gap-6 p-6 transition-transform hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2ED4C7]/45 bg-[#0FA3A8]/24 text-[#82ECE4]">
                  <Mail className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#bceae5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2ED4C7]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                  {contact.email.label}
                </p>
                <p className="break-all text-base font-bold text-[#f0fdfb]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9FAF6]/18 bg-[#D9FAF6]/6 text-[#D9FAF6]/85">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7fb8b3]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                  {contact.email.label}
                </p>
                <PlaceholderText text={contact.email.value} className="text-sm" />
              </div>
            </div>
          )}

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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2ED4C7]/45 bg-[#0FA3A8]/24 text-[#82ECE4]">
                  <Youtube className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#bceae5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2ED4C7]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                  {contact.youtube.label}
                </p>
                <p className="break-all text-base font-bold text-[#f0fdfb]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9FAF6]/18 bg-[#D9FAF6]/6 text-[#D9FAF6]/85">
                  <Youtube className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7fb8b3]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                  {contact.youtube.label}
                </p>
                <PlaceholderText text={contact.youtube.value} className="text-sm" />
              </div>
            </div>
          )}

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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2ED4C7]/45 bg-[#0FA3A8]/24 text-[#82ECE4]">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#bceae5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2ED4C7]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                  {contact.whatsapp.label}
                </p>
                <p className="text-base font-bold text-[#f0fdfb]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D9FAF6]/18 bg-[#D9FAF6]/6 text-[#D9FAF6]/85">
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7fb8b3]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#82ECE4]/80">
                  {contact.whatsapp.label}
                </p>
                <PlaceholderText text={contact.whatsapp.value} className="text-sm" />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#D9FAF6]/14 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#7fb8b3] sm:flex-row sm:items-center">
          <span>{meta.copyright}</span>
          <span>END OF SEQUENCE // {meta.totalTimelineLabel}</span>
        </footer>
      </div>
    </section>
  );
}

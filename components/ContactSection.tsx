import {
  ArrowUpRight,
  Instagram,
  Mail,
  Phone,
  Youtube,
} from "lucide-react";
import { SITE_CONTENT } from "@/lib/content";
import { PlaceholderText } from "@/components/PlaceholderText";

/** Official WhatsApp brand mark (exact standard glyph path) */
function WhatsAppLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413" />
    </svg>
  );
}

export function ContactSection() {
  const { contact, meta } = SITE_CONTENT;
  const hasEmailHref = contact.email.href.trim().length > 0;
  const hasWhatsappHref = contact.whatsapp.href.trim().length > 0;
  const hasYoutubeHref = contact.youtube.href.trim().length > 0;

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative scroll-mt-16 overflow-hidden border-t border-[#D6FAFD]/14 py-20 sm:py-28"
    >
      {/* Subtle deep ocean glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(2, 110, 120, 0.34) 0%, rgba(2, 30, 34, 0) 68%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="mb-12 max-w-4xl">
          <p
            data-build="wipe"
            data-build-label="TRACK"
            className="mb-1.5 font-mono text-[10px] font-black tracking-[0.24em] text-[#0FC0D0] sm:text-[11px]"
          >
            {contact.sectionCode}
          </p>
          <h2
            data-build="type"
            data-build-label="CTA"
            className="font-display-cinema text-gloss-white text-[clamp(2.1rem,6vw,4.6rem)] font-black leading-[0.9]"
          >
            {contact.heading}
          </h2>
          <p
            data-build="wipe"
            data-build-label="SUB"
            className="font-display-cinema text-gloss-accent mt-2.5 text-[clamp(1.6rem,4.6vw,3.4rem)] font-black leading-[0.94]"
          >
            {contact.headingAccent}
          </p>
          <p
            data-build="wipe"
            className="mt-4 max-w-xl text-base font-bold text-[#A6DCE3] sm:text-lg"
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
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0FC0D0]/45 bg-[#026E78]/24 text-[#6EE0EC]">
                <Phone className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-[#A6DCE3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0FC0D0]" />
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
                {contact.phone.label}
              </p>
              <p className="font-display-cinema text-lg font-black tracking-[0.02em] text-[#F1FDFF] sm:text-2xl">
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
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0FC0D0]/45 bg-[#026E78]/24 text-[#6EE0EC]">
                <Instagram className="h-5 w-5" />
              </span>
              <ArrowUpRight className="h-5 w-5 text-[#A6DCE3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0FC0D0]" />
            </div>
            <div>
              <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
                {contact.instagram.label}
              </p>
              <p className="font-display-cinema break-all text-base font-black tracking-[0.01em] text-[#F1FDFF] sm:text-xl lg:text-2xl">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0FC0D0]/45 bg-[#026E78]/24 text-[#6EE0EC]">
                  <Mail className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#A6DCE3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0FC0D0]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
                  {contact.email.label}
                </p>
                <p className="break-all text-base font-bold text-[#F1FDFF]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6FAFD]/18 bg-[#D6FAFD]/6 text-[#D6FAFD]/85">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C9BA3]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0FC0D0]/45 bg-[#026E78]/24 text-[#6EE0EC]">
                  <Youtube className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#A6DCE3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0FC0D0]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
                  {contact.youtube.label}
                </p>
                <p className="break-all text-base font-bold text-[#F1FDFF]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6FAFD]/18 bg-[#D6FAFD]/6 text-[#D6FAFD]/85">
                  <Youtube className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C9BA3]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0FC0D0]/45 bg-[#026E78]/24 text-[#6EE0EC]">
                  <WhatsAppLogo className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#A6DCE3] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0FC0D0]" />
              </div>
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
                  {contact.whatsapp.label}
                </p>
                <p className="text-base font-bold text-[#F1FDFF]">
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6FAFD]/18 bg-[#D6FAFD]/6 text-[#D6FAFD]/85">
                  <WhatsAppLogo className="h-5 w-5" />
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C9BA3]">
                  Placeholder
                </span>
              </div>
              <div>
                <p className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#6EE0EC]/80">
                  {contact.whatsapp.label}
                </p>
                <PlaceholderText text={contact.whatsapp.value} className="text-sm" />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-[#D6FAFD]/14 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5C9BA3] sm:flex-row sm:items-center">
          <span>{meta.copyright}</span>
          <span>END OF SEQUENCE // {meta.totalTimelineLabel}</span>
        </footer>
      </div>
    </section>
  );
}

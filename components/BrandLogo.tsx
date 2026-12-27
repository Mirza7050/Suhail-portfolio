import type { CSSProperties } from "react";

interface BrandLogoProps {
  /** Custom sizing classes (defaults to 40px) */
  className?: string;
  /** Black inner outline width in pixels (3px default, 2px for 20px mini loader variant) */
  borderWidth?: number;
  /** Optional interactive hover scale (default true) */
  hoverScale?: boolean;
  /** Show circular black outline + outer cyan ring (default true) */
  showOutline?: boolean;
  /** Optional id for fly-to-navbar target measurement */
  id?: string;
  alt?: string;
}

/**
 * Reusable circular brand logo using /public/logo-v2.png
 * (the logo itself already has its bold cyan + black circular rings baked in).
 */
export function BrandLogo({
  className = "h-10 w-10",
  hoverScale = true,
  showOutline = true,
  id,
  alt = "SUHAIL.EDITZZZ logo",
}: BrandLogoProps) {
  const style: CSSProperties | undefined = showOutline
    ? {
        boxShadow: "0 0 18px rgba(15,192,208,0.48)",
      }
    : undefined;

  return (
    <span
      id={id}
      style={style}
      className={`inline-flex shrink-0 overflow-hidden rounded-full bg-transparent ${
        hoverScale ? "transition-transform duration-200 ease-out hover:scale-[1.08]" : ""
      } ${className}`}
    >
      <img
        src="/logo-v2.png"
        alt={alt}
        className="block h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

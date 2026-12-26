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
 * Reusable circular brand logo using /public/logo-teal.png
 * with solid black outline + outer cyan ring & glow when enabled.
 */
export function BrandLogo({
  className = "h-10 w-10",
  borderWidth = 3,
  hoverScale = true,
  showOutline = true,
  id,
  alt = "SUHAIL.EDITZZZ logo",
}: BrandLogoProps) {
  const style: CSSProperties | undefined = showOutline
    ? {
        border: `${borderWidth}px solid #000`,
        boxShadow: "0 0 0 2px #0FC0D0, 0 0 20px rgba(15,192,208,0.52)",
      }
    : undefined;

  return (
    <span
      id={id}
      style={style}
      className={`inline-flex shrink-0 overflow-hidden rounded-full ${
        showOutline ? "bg-[#021E22]" : "bg-transparent"
      } ${
        hoverScale ? "transition-transform duration-200 ease-out hover:scale-[1.08]" : ""
      } ${className}`}
    >
      <img
        src="/logo-teal.png"
        alt={alt}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

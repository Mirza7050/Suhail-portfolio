import type { CSSProperties } from "react";

interface BrandLogoProps {
  /** Custom sizing classes (defaults to 40px) */
  className?: string;
  /** Black inner outline width in pixels (3px default, 2px for 20px mini loader variant) */
  borderWidth?: number;
  /** Optional interactive hover scale (default true) */
  hoverScale?: boolean;
  /** Optional id for fly-to-navbar target measurement */
  id?: string;
  alt?: string;
}

/**
 * Reusable circular brand logo using untouched /public/logo.png
 * with solid black outline + outer crimson ring & glow.
 */
export function BrandLogo({
  className = "h-10 w-10",
  borderWidth = 3,
  hoverScale = true,
  id,
  alt = "SUHAIL.EDITZZZ logo",
}: BrandLogoProps) {
  const style: CSSProperties = {
    border: `${borderWidth}px solid #000`,
    boxShadow: "0 0 0 2px #e11d2e, 0 0 16px rgba(225,29,46,0.55)",
  };

  return (
    <span
      id={id}
      style={style}
      className={`inline-flex shrink-0 overflow-hidden rounded-full bg-black ${
        hoverScale ? "transition-transform duration-200 ease-out hover:scale-[1.08]" : ""
      } ${className}`}
    >
      <img
        src="/logo.png"
        alt={alt}
        className="h-full w-full object-cover"
        draggable={false}
      />
    </span>
  );
}

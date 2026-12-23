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
 * Reusable circular brand logo using /public/logo-teal.png
 * with solid black outline + outer Teal Ocean cyan ring & glow.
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
    boxShadow: "0 0 0 2px #2ED4C7, 0 0 18px rgba(46,212,199,0.58)",
  };

  return (
    <span
      id={id}
      style={style}
      className={`inline-flex shrink-0 overflow-hidden rounded-full bg-[#062C30] ${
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

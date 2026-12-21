import { isPlaceholderText } from "@/lib/media";

interface PlaceholderTextProps {
  text: string;
  className?: string;
}

/**
 * Renders placeholder values like [YEARS] or [TITLE] with an unmistakable
 * dashed badge so real content can be dropped into lib/content.ts later.
 */
export function PlaceholderText({ text, className = "" }: PlaceholderTextProps) {
  if (isPlaceholderText(text)) {
    return <span className={`placeholder-chip inline-block ${className}`}>{text}</span>;
  }
  return <span className={className}>{text}</span>;
}

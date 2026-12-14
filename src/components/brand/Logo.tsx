import { LOGO_MARK, LOGO_VIEWBOX, LOGO_WORD } from "./logo-paths";

export default function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label="NTRAVELS" fill="currentColor" fillRule="evenodd">
      <path d={LOGO_MARK} />
      <path d={LOGO_WORD} />
    </svg>
  );
}

/** Fades up on scroll; the animation itself lives in ScrollEffects. */
export default function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-reveal className={className}>
      {children}
    </div>
  );
}

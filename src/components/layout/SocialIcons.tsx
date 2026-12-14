import { site } from "@/data/site";

const paths: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" />
    </>
  ),
  Facebook: <path d="M14 21v-8h3l.5-3.5H14V7.4c0-1 .4-1.9 1.9-1.9h1.8V2.6A20 20 0 0 0 15 2.4c-2.7 0-4.4 1.6-4.4 4.6v2.5H7.5V13h3.1v8" />,
  YouTube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3z" />
    </>
  ),
};

export default function SocialIcons() {
  return (
    <ul className="flex gap-3">
      {site.social.map((s) => (
        <li key={s.name}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="btn btn-ghost size-11 !min-h-0 !p-0">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
              {paths[s.name]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}

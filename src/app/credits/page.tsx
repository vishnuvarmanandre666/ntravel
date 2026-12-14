import type { Metadata } from "next";
import siteCredits from "@/data/photo-credits.json";
import placePhotos from "@/data/place-photos.json";
import type { Photo } from "@/lib/photos";

export const metadata: Metadata = { title: "Photo credits", alternates: { canonical: "/credits" } };

const credits = [...siteCredits, ...Object.values(placePhotos as Record<string, Photo[]>).flat()];

export default function Credits() {
  return (
    <section className="shell max-w-3xl pt-32 pb-20">
      <h1 className="font-display text-5xl font-semibold">Photo credits</h1>
      <p className="mt-4 text-white/70">Photographs are from Wikimedia Commons, resized and recompressed, and cropped by the page layout.</p>
      <ul className="mt-10 divide-y divide-white/10 text-sm">
        {credits.map((c) => (
          <li key={c.file} className="py-4">
            <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-bold hover:text-sand">{c.title}</a>
            <p className="mt-1 text-white/60">
              {c.author} ·{" "}
              {c.licenseUrl ? (
                <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{c.license}</a>
              ) : (
                c.license
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

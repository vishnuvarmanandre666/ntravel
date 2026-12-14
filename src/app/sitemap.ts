import type { MetadataRoute } from "next";
import { packages } from "@/data/packages";
import { places } from "@/data/places";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...packages.map((p) => `/packages/${p.slug}`), "/destinations", ...places.map((p) => `/destinations/${p.slug}`), "/credits"].map((path) => ({ url: `${site.url}${path}` }));
}

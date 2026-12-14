import data from "@/data/place-photos.json";

export type Photo = { file: string; title: string; author: string; license: string; licenseUrl: string | null; source: string };

const photos = data as Record<string, Photo[]>;

export const photosFor = (slug: string) => photos[slug] ?? [];
export const coverFor = (slug: string) => photos[slug]?.[0]?.file;

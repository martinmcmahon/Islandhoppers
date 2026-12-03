import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import islands from '../data/islands.json';

export type Island = (typeof islands)[number];
export type Visit = CollectionEntry<'visits'>;

export const GROUPS = ['Clyde', 'Inner Hebrides', 'Outer Hebrides', 'Orkney', 'Shetland'] as const;

export const GROUP_COLOURS: Record<string, string> = {
  Clyde: '#c2410c',
  'Inner Hebrides': '#0f766e',
  'Outer Hebrides': '#1d4ed8',
  Orkney: '#7c3aed',
  Shetland: '#be123c',
};

export const allIslands: Island[] = islands;
export const islandById = new Map(allIslands.map((i) => [i.id, i]));

export async function getVisits(): Promise<Visit[]> {
  const visits = await getCollection('visits');
  return visits.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function visitedIslandIds(): Promise<Set<string>> {
  return new Set((await getVisits()).map((v) => v.data.island));
}

// Every photo in every visit folder, picked up automatically.
const photoModules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/visits/*/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export function visitFolder(v: Visit): string {
  const p = (v.filePath ?? '').replace(/\\/g, '/');
  return p.split('/').slice(-2, -1)[0] ?? v.id;
}

export function photosFor(v: Visit): { src: ImageMetadata; file: string; caption?: string }[] {
  const folder = visitFolder(v);
  return Object.entries(photoModules)
    .filter(([path]) => path.split('/').slice(-2, -1)[0] === folder)
    .map(([path, mod]) => {
      const file = path.split('/').pop()!;
      return { src: mod.default, file, caption: v.data.captions?.[file] };
    })
    .sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
}

export function coverFor(v: Visit): ImageMetadata | undefined {
  return v.data.cover ?? photosFor(v)[0]?.src;
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

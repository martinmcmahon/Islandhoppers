import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import islands from '../data/islands.json';

export type Island = (typeof islands)[number];
export type Visit = CollectionEntry<'visits'>;

export const GROUPS = [
  'The Firth of Forth',
  'The Firth of Clyde',
  'Islay, Jura & Colonsay',
  'The Firth of Lorn & Loch Linnhe',
  'The Isle of Mull Group',
  'Coll, Tiree & the Small Isles',
  'Skye & the North West',
  'The Outer Hebrides',
  'Orkney',
  'Shetland',
] as const;

// Bonus sections are shown separately and don't count towards the main total.
export const BONUS_GROUPS = ['Loch & Inland Islands'] as const;

export const GROUP_COLOURS: Record<string, string> = {
  'The Firth of Forth': '#b45309',
  'The Firth of Clyde': '#c2410c',
  'Islay, Jura & Colonsay': '#a16207',
  'The Firth of Lorn & Loch Linnhe': '#15803d',
  'The Isle of Mull Group': '#0f766e',
  'Coll, Tiree & the Small Isles': '#0e7490',
  'Skye & the North West': '#4338ca',
  'The Outer Hebrides': '#1d4ed8',
  Orkney: '#7c3aed',
  Shetland: '#be123c',
  'Loch & Inland Islands': '#4d7c0f',
};

export const allIslands = islands as (Omit<Island, 'bonus' | 'stampName'> & { bonus?: boolean; stampName?: string })[];
export const mainIslands = allIslands.filter((i) => !i.bonus);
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

// "12–13 July 2025", "13 July – 2 August 2024", or a single date.
export function fmtRange(start: Date, end?: Date) {
  if (!end || end.valueOf() === start.valueOf()) return fmtDate(start);
  const sameMonth = start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear();
  if (sameMonth) return `${start.getDate()}–${fmtDate(end)}`;
  const sameYear = start.getFullYear() === end.getFullYear();
  const s = start.toLocaleDateString('en-GB', sameYear ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' });
  return `${s} – ${fmtDate(end)}`;
}

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;

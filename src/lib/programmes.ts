/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import virtualFixture from "./fixtures/virtual.json";
import inPersonFixture from "./fixtures/in-person.json";
import workshopFixture from "./fixtures/workshop.json";
import recordedFixture from "./fixtures/recorded.json";
import { normalizeProgramme } from "./normalize-programme";
import type {
  Programme,
  ProgrammeCategory,
  ProgrammesApiResponse,
} from "../types/programme";

const CACHE_TTL_MS = 60 * 60 * 1000;

/** Live ET API — set VITE_USE_LIVE_PROGRAMMES=true on Vercel when the proxy is ready. Until then, fixtures. */
const USE_LIVE_PROGRAMMES =
  import.meta.env.VITE_USE_LIVE_PROGRAMMES === "true";

const ENDPOINTS: Record<ProgrammeCategory, string> = {
  virtual:
    "/api/et-programmes?action=courses_by_type&course_type=virtual&type=upcoming",
  "in-person":
    "/api/et-programmes?action=courses_by_type&course_type=in-person&type=upcoming",
  workshop:
    "/api/et-programmes?action=courses_by_type&course_type=workshop&type=upcoming",
  recorded:
    "/api/et-programmes?action=courses_by_type&course_type=recorded-course",
};

const FIXTURES: Record<ProgrammeCategory, ProgrammesApiResponse> = {
  virtual: virtualFixture as ProgrammesApiResponse,
  "in-person": inPersonFixture as ProgrammesApiResponse,
  workshop: workshopFixture as ProgrammesApiResponse,
  recorded: recordedFixture as ProgrammesApiResponse,
};

type CacheEntry = {
  programmes: Programme[];
  fetchedAt: number;
  source: "live" | "fixture";
};

const cache = new Map<ProgrammeCategory, CacheEntry>();

function normalizeResponse(
  payload: ProgrammesApiResponse,
  category: ProgrammeCategory,
): Programme[] {
  return (payload.data?.courses ?? []).map((course) =>
    normalizeProgramme(course, category),
  );
}

async function fetchLiveProgrammes(
  category: ProgrammeCategory,
): Promise<Programme[]> {
  const response = await fetch(ENDPOINTS[category], {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Programmes fetch failed (${response.status})`);
  }

  const payload = (await response.json()) as ProgrammesApiResponse;
  if (!payload.status || !payload.data?.courses) {
    throw new Error("Programmes payload missing courses");
  }

  return normalizeResponse(payload, category);
}

function loadFixtureProgrammes(category: ProgrammeCategory): Programme[] {
  return normalizeResponse(FIXTURES[category], category);
}

export async function getProgrammes(
  category: ProgrammeCategory,
  options?: { forceRefresh?: boolean },
): Promise<{ programmes: Programme[]; source: "live" | "fixture" }> {
  const cached = cache.get(category);
  const isFresh =
    cached != null && Date.now() - cached.fetchedAt < CACHE_TTL_MS;

  if (!options?.forceRefresh && isFresh && cached) {
    return { programmes: cached.programmes, source: cached.source };
  }

  if (!USE_LIVE_PROGRAMMES) {
    const programmes = loadFixtureProgrammes(category);
    cache.set(category, {
      programmes,
      fetchedAt: Date.now(),
      source: "fixture",
    });
    return { programmes, source: "fixture" };
  }

  try {
    const programmes = await fetchLiveProgrammes(category);
    cache.set(category, {
      programmes,
      fetchedAt: Date.now(),
      source: "live",
    });
    return { programmes, source: "live" };
  } catch {
    const programmes = loadFixtureProgrammes(category);
    cache.set(category, {
      programmes,
      fetchedAt: Date.now(),
      source: "fixture",
    });
    return { programmes, source: "fixture" };
  }
}

export async function getAllProgrammes(options?: {
  forceRefresh?: boolean;
}): Promise<
  Record<
    ProgrammeCategory,
    { programmes: Programme[]; source: "live" | "fixture" }
  >
> {
  const categories: ProgrammeCategory[] = [
    "in-person",
    "virtual",
    "workshop",
    "recorded",
  ];

  const entries = await Promise.all(
    categories.map(async (category) => {
      const result = await getProgrammes(category, options);
      return [category, result] as const;
    }),
  );

  return Object.fromEntries(entries) as Record<
    ProgrammeCategory,
    { programmes: Programme[]; source: "live" | "fixture" }
  >;
}

export function sortProgrammesByDate(programmes: Programme[]): Programme[] {
  return [...programmes].sort((a, b) => {
    if (!a.startDate && !b.startDate) return 0;
    if (!a.startDate) return 1;
    if (!b.startDate) return -1;
    return a.startDate.getTime() - b.startDate.getTime();
  });
}

export function partitionFeatured(programmes: Programme[]): {
  featured: Programme | null;
  rest: Programme[];
} {
  const featured = getFeatured(programmes);
  if (!featured) {
    return { featured: null, rest: [] };
  }

  const rest = sortProgrammesByDate(
    programmes.filter((programme) => programme.id !== featured.id),
  );

  return { featured, rest };
}

export function getProgrammeTopics(programmes: Programme[]): string[] {
  const topics = new Set<string>();
  for (const programme of programmes) {
    for (const topic of programme.topics) {
      topics.add(topic);
    }
  }
  return [...topics].sort((a, b) => a.localeCompare(b));
}

export function isProgrammeCategory(value: string): value is ProgrammeCategory {
  return (
    value === "in-person" ||
    value === "virtual" ||
    value === "workshop" ||
    value === "recorded"
  );
}

export function getFeatured(programmes: Programme[]): Programme | null {
  if (programmes.length === 0) return null;

  const featured = programmes.find((programme) => programme.isFeatured);
  if (featured) return featured;

  const dated = programmes
    .filter((programme) => programme.startDate)
    .sort(
      (a, b) =>
        (a.startDate?.getTime() ?? 0) - (b.startDate?.getTime() ?? 0),
    );

  return dated[0] ?? programmes[0];
}

export const PROGRAMME_CATEGORIES: {
  id: ProgrammeCategory;
  label: string;
}[] = [
  { id: "in-person", label: "In-Person" },
  { id: "virtual", label: "Virtual" },
  { id: "workshop", label: "Workshops" },
  { id: "recorded", label: "Recorded" },
];

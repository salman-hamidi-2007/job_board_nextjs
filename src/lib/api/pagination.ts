import type { PaginatedResponse } from "@/types/api";

const MAX_PAGE_SIZE = 100;

export function listQuery(
  params: {
    page?: number;
    pageSize?: number;
    [key: string]: string | number | boolean | undefined | null;
  } = {},
): Record<string, string> {
  const query: Record<string, string> = {};

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") {
      continue;
    }
    if (key === "pageSize") {
      query.page_size = String(Math.min(Number(value) || 20, MAX_PAGE_SIZE));
      continue;
    }
    query[key] = String(value);
  }

  if (!query.page) {
    query.page = "1";
  }
  if (!query.page_size) {
    query.page_size = "20";
  }

  return query;
}

export function isPaginatedResponse<T>(value: unknown): value is PaginatedResponse<T> {
  return (
    typeof value === "object" &&
    value !== null &&
    Array.isArray((value as PaginatedResponse<T>).results)
  );
}

/** Accept DRF paginated envelopes or legacy raw arrays. */
export function normalizeList<T>(raw: unknown): T[] {
  if (Array.isArray(raw)) {
    return raw as T[];
  }
  if (isPaginatedResponse<T>(raw)) {
    return raw.results;
  }
  return [];
}

export function normalizePage<T>(raw: unknown): PaginatedResponse<T> {
  if (isPaginatedResponse<T>(raw)) {
    return raw;
  }
  if (Array.isArray(raw)) {
    return {
      count: raw.length,
      next: null,
      previous: null,
      results: raw as T[],
    };
  }
  return { count: 0, next: null, previous: null, results: [] };
}

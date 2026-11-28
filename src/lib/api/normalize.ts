/** Helpers for OpenAPI endpoints that document empty or loosely typed bodies. */

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function asPartialRecord(value: unknown): Record<string, unknown> {
  return isRecord(value) ? value : {};
}

export function readNumberField(value: unknown, keys: string[], fallback = 0): number {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  const record = asPartialRecord(value);
  for (const key of keys) {
    const candidate = record[key];
    if (typeof candidate === "number" && Number.isFinite(candidate)) {
      return candidate;
    }
  }

  return fallback;
}

export function readStringField(value: unknown, keys: string[], fallback = ""): string {
  const record = asPartialRecord(value);
  for (const key of keys) {
    const candidate = record[key];
    if (typeof candidate === "string" && candidate.trim()) {
      return candidate;
    }
  }
  return fallback;
}

/** Split comma/newline separated text into trimmed unique strings. */
export function parseCsvList(value: string | undefined | null): string[] {
  if (!value?.trim()) {
    return [];
  }

  return [
    ...new Set(
      value
        .split(/[\n,،]+/)
        .map((part) => part.trim())
        .filter(Boolean),
    ),
  ];
}

export function formatCsvList(values: string[] | undefined | null): string {
  return (values ?? []).join("، ");
}

/** Parse lines like `fa,native` or `en:b2` into language objects. */
export function parseLanguagesText(
  value: string | undefined | null,
): { name: string; level: string }[] {
  if (!value?.trim()) {
    return [];
  }

  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [name, level = ""] = line.split(/[,:،]/).map((part) => part.trim());
      return { name, level };
    })
    .filter((item) => item.name);
}

export function formatLanguagesText(
  values: { name: string; level: string }[] | undefined | null,
): string {
  return (values ?? [])
    .map((item) => (item.level ? `${item.name},${item.level}` : item.name))
    .join("\n");
}

export function optionalNumber(value: string | undefined | null): number | null {
  if (!value?.trim()) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function optionalDate(value: string | undefined | null): string | null {
  if (!value?.trim()) {
    return null;
  }
  return value;
}

import { format, formatDistanceToNow, isValid, parseISO } from "date-fns";
import { faIR } from "date-fns/locale";

export function formatDate(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = parseISO(value);
  if (!isValid(date)) {
    return "—";
  }

  return format(date, "d MMMM yyyy", { locale: faIR });
}

export function formatRelativeDate(value: string | null | undefined): string {
  if (!value) {
    return "—";
  }

  const date = parseISO(value);
  if (!isValid(date)) {
    return "—";
  }

  return formatDistanceToNow(date, { addSuffix: true, locale: faIR });
}

export function formatSalaryRange(min: number | null, max: number | null): string {
  if (min == null && max == null) {
    return "توافقی";
  }

  const formatter = new Intl.NumberFormat("fa-IR");

  if (min != null && max != null) {
    return `${formatter.format(min)} تا ${formatter.format(max)}`;
  }

  if (min != null) {
    return `از ${formatter.format(min)}`;
  }

  return `تا ${formatter.format(max!)}`;
}

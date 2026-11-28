import type { FieldPath, FieldValues, UseFormSetError } from "react-hook-form";

import type { ApiFieldErrors } from "@/types/api";

export function applyApiFieldErrors<TFieldValues extends FieldValues>(
  fieldErrors: ApiFieldErrors | undefined,
  setError: UseFormSetError<TFieldValues>,
): void {
  if (!fieldErrors) {
    return;
  }

  for (const [field, value] of Object.entries(fieldErrors)) {
    const message = Array.isArray(value) ? value[0] : value;
    if (!message) {
      continue;
    }

    setError(field as FieldPath<TFieldValues>, {
      type: "server",
      message,
    });
  }
}

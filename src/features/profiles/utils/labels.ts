import type { Availability, CollaborationType } from "@/features/profiles/types/profile.types";

export const availabilityLabels: Record<Availability, string> = {
  available: "آماده همکاری",
  open: "باز به پیشنهاد",
  unavailable: "غیرفعال",
};

export const collaborationTypeLabels: Record<CollaborationType, string> = {
  internship: "کارآموزی",
  full_time: "تمام‌وقت",
  part_time: "پاره‌وقت",
  project: "پروژه‌ای",
  any: "هر نوع",
};

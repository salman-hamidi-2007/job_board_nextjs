import { z } from "zod";

export const applySchema = z.object({
  resume_id: z.string().min(1, "انتخاب رزومه الزامی است"),
  cover_letter: z.string().max(5000).optional().or(z.literal("")),
});

export type ApplyFormValues = z.infer<typeof applySchema>;

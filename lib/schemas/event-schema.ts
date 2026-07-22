import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().min(1, "회차 제목을 입력해주세요."),
  event_datetime: z.string().min(1, "일시를 선택해주세요."),
  location: z.string().optional(),
  capacity: z.coerce.number().int().positive().optional(),
  recurrence_rule: z.string().optional(),
  recurrence_end_date: z.string().optional(),
});

export type EventFormValues = z.infer<typeof eventSchema>;

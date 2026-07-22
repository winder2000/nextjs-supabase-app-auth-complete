import { z } from "zod";

export const groupSchema = z.object({
  name: z.string().min(1, "모임 이름을 입력해주세요."),
  type: z.enum(["study", "golf", "social"], {
    message: "모임 유형을 선택해주세요.",
  }),
  description: z.string().optional(),
});

export type GroupFormValues = z.infer<typeof groupSchema>;

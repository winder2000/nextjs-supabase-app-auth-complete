import { z } from "zod";

export const announcementSchema = z.object({
  title: z.string().min(1, "공지 제목을 입력해주세요."),
  content: z.string().min(1, "공지 내용을 입력해주세요."),
});

export type AnnouncementFormValues = z.infer<typeof announcementSchema>;

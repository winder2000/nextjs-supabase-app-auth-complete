"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";
import {
  announcementSchema,
  type AnnouncementFormValues,
} from "@/lib/schemas/announcement-schema";

interface AnnouncementFormProps {
  onSubmitValues: (values: AnnouncementFormValues) => void;
}

/**
 * 공지 작성 폼 (Dialog)
 * - 실제 저장 없이 상위 컴포넌트의 클라이언트 상태에 새 항목을 추가하는 방식으로 시뮬레이션한다(Phase 2 범위)
 * - 실제 Server Action 연동 및 notifications 생성은 Phase 3 Task 013에서 구현
 */
export function AnnouncementForm({ onSubmitValues }: AnnouncementFormProps) {
  const [open, setOpen] = useState(false);
  const form = useForm<AnnouncementFormValues>({
    resolver: zodResolver(announcementSchema),
    defaultValues: { title: "", content: "" },
  });

  const handleSubmit = (values: AnnouncementFormValues) => {
    // TODO(Phase 3 Task 013): 실제 공지 작성 Server Action + notifications 생성
    console.log("[공지 작성 시뮬레이션]", values);
    onSubmitValues(values);
    toast.success("공지를 등록했습니다.");
    form.reset();
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className={TOUCH_TARGET_MIN_HEIGHT_CLASS}>공지 작성</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>공지 작성</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="flex flex-col gap-4"
          >
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>제목</FormLabel>
                  <FormControl>
                    <Input placeholder="공지 제목" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>내용</FormLabel>
                  <FormControl>
                    <Textarea placeholder="공지 내용을 입력하세요" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
            >
              등록
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";

const profileSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요."),
  phone: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfileEditorProps {
  defaultValues: ProfileFormValues;
}

/**
 * 프로필 수정 폼
 * - 실제 저장 없이 클라이언트 상태/토스트로 시뮬레이션한다(Phase 2 범위)
 * - 실제 Server Action 연동은 Phase 3 Task 016(부가 기능)에서 구현
 */
export function ProfileEditor({ defaultValues }: ProfileEditorProps) {
  const [savedValues, setSavedValues] = useState(defaultValues);
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  });

  const handleSubmit = (values: ProfileFormValues) => {
    // TODO(Phase 3 Task 016): 실제 프로필 저장 Server Action
    console.log("[프로필 저장 시뮬레이션]", values);
    setSavedValues(values);
    toast.success("프로필이 저장되었습니다.");
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-4"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이름</FormLabel>
              <FormControl>
                <Input placeholder="이름" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>연락처</FormLabel>
              <FormControl>
                <Input placeholder="010-0000-0000" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
        >
          저장
        </Button>
        <p className="text-xs text-muted-foreground">
          현재 저장된 값: {savedValues.name} /{" "}
          {savedValues.phone || "연락처 없음"}
        </p>
      </form>
    </Form>
  );
}

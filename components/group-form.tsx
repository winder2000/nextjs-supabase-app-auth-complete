"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  GROUP_TYPE_LABELS,
  TOUCH_TARGET_MIN_HEIGHT_CLASS,
} from "@/lib/mock/design-tokens";
import { groupSchema, type GroupFormValues } from "@/lib/schemas/group-schema";
import type { GroupType } from "@/lib/types/enums";

const GROUP_TYPE_OPTIONS: GroupType[] = ["study", "golf", "social"];

interface GroupFormProps {
  /** 수정 모드일 때 기존 값, 생성 모드일 때는 undefined */
  defaultValues?: GroupFormValues;
  /** 제출 버튼 레이블 (예: "모임 만들기" / "수정 완료") */
  submitLabel: string;
  /** 제출 시 호출되는 콜백. 실제 저장은 하지 않고 상위에서 시뮬레이션 처리 */
  onSubmitValues: (values: GroupFormValues) => void;
}

/**
 * 모임 생성/수정 공용 폼
 * - lib/schemas/group-schema.ts의 groupSchema(name/type/description)만 다룬다
 * - 장소/정원/반복규칙은 Event 스키마 소관이므로 이 폼에 포함하지 않는다
 * - Phase 2 범위: 실제 저장 로직 없이 클라이언트 상태/토스트로 시뮬레이션
 */
export function GroupForm({
  defaultValues,
  submitLabel,
  onSubmitValues,
}: GroupFormProps) {
  const form = useForm<GroupFormValues>({
    resolver: zodResolver(groupSchema),
    defaultValues: defaultValues ?? {
      name: "",
      type: undefined,
      description: "",
    },
  });

  const handleSubmit = (values: GroupFormValues) => {
    // TODO(Phase 3 Task 009~010): 실제 Server Action(모임 생성/수정) 연동
    console.log("[모임 저장 시뮬레이션]", values);
    toast.success(`"${values.name}" 모임이 저장되었습니다.`);
    onSubmitValues(values);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-col gap-6"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>모임 이름</FormLabel>
              <FormControl>
                <Input placeholder="예: 주말 등산 스터디" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>모임 유형</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="모임 유형을 선택하세요" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {GROUP_TYPE_OPTIONS.map((type) => (
                    <SelectItem key={type} value={type}>
                      {GROUP_TYPE_LABELS[type]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>모임 소개</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="모임을 간단히 소개해주세요 (선택)"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
        >
          {submitLabel}
        </Button>
      </form>
    </Form>
  );
}

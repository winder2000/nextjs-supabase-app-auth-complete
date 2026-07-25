"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

const setupProfileSchema = z.object({
  name: z.string().min(1, "이름을 입력해주세요."),
});

type SetupProfileFormValues = z.infer<typeof setupProfileSchema>;

/**
 * 최초 로그인 시 닉네임(profiles.name) 설정 폼
 * - profiles.name이 빈 문자열인 사용자를 이 페이지로 강제 이동시킨 뒤 사용한다
 */
export function SetupProfileForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<SetupProfileFormValues>({
    resolver: zodResolver(setupProfileSchema),
    defaultValues: { name: "" },
  });

  const handleSubmit = async ({ name }: SetupProfileFormValues) => {
    setIsLoading(true);
    setError(null);

    const supabase = createClient();

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("로그인 정보를 확인할 수 없습니다");

      const { error } = await supabase
        .from("profiles")
        .update({ name })
        .eq("id", user.id);
      if (error) throw error;

      router.push("/");
      router.refresh();
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "오류가 발생했습니다");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">닉네임 설정</CardTitle>
        <CardDescription>
          서비스에서 사용할 닉네임을 입력해주세요.
        </CardDescription>
      </CardHeader>
      <CardContent>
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
                  <FormLabel>닉네임</FormLabel>
                  <FormControl>
                    <Input placeholder="닉네임" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button
              type="submit"
              className="min-h-11 w-full"
              disabled={isLoading}
            >
              {isLoading ? "저장 중..." : "시작하기"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

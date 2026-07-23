"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2Icon, CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GroupForm } from "@/components/group-form";
import { getMockInviteLinkByGroupId } from "@/lib/mock/groups";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";
import type { GroupFormValues } from "@/lib/schemas/group-schema";

/**
 * 모임 생성 폼 + 생성 완료 후 초대 코드 안내 화면 전환을 담당
 * - 실제로는 생성된 모임의 초대 코드를 서버에서 받아와야 하지만(Phase 3 이후),
 *   Phase 2 더미 단계에서는 group-01의 초대 코드를 예시로 보여준다
 */
export function GroupCreateFlow() {
  const [createdGroupName, setCreatedGroupName] = useState<string | null>(null);

  // 생성 직후 시뮬레이션용 예시 초대 코드 (group-01 기준)
  const exampleInviteLink = getMockInviteLinkByGroupId("group-01");

  const handleCreated = (values: GroupFormValues) => {
    setCreatedGroupName(values.name);
  };

  const handleCopyCode = async () => {
    if (!exampleInviteLink) return;
    try {
      await navigator.clipboard.writeText(exampleInviteLink.code);
    } catch {
      // 클립보드 접근 실패는 조용히 무시 (Phase 2 UI 골격 단계)
    }
  };

  if (createdGroupName) {
    return (
      <Card>
        <CardHeader className="items-center text-center">
          <CheckCircle2Icon className="size-10 text-primary" />
          <CardTitle className="text-xl">
            &quot;{createdGroupName}&quot; 모임이 생성되었습니다
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-center text-sm text-muted-foreground">
            아래 초대 코드를 멤버에게 공유해 가입을 받을 수 있습니다.
          </p>
          {exampleInviteLink && (
            <div className="flex items-center justify-between gap-2 rounded-md border bg-muted px-4 py-3">
              <span className="font-mono text-lg font-semibold tracking-wider">
                {exampleInviteLink.code}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyCode}
                className={TOUCH_TARGET_MIN_HEIGHT_CLASS}
              >
                <CopyIcon className="size-4" />
                복사
              </Button>
            </div>
          )}
          <Button asChild className={TOUCH_TARGET_MIN_HEIGHT_CLASS}>
            <Link href="/">홈으로 이동</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return <GroupForm submitLabel="모임 만들기" onSubmitValues={handleCreated} />;
}

"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { TOUCH_TARGET_MIN_HEIGHT_CLASS } from "@/lib/mock/design-tokens";

interface GroupLeaveButtonProps {
  groupName: string;
  /** 탈퇴하는 사용자가 이 모임의 방장인지 여부 (F015 자동 위임 대상 문구 분기) */
  isOwner: boolean;
  /** 방장 탈퇴 시 자동으로 위임받을 다음 참석 예정자 이름 (없으면 운영자 수동 개입 안내) */
  nextOwnerName: string | null;
}

/**
 * 모임 탈퇴 버튼 (F013)
 * - 방장이 탈퇴하는 경우 F015에 따라 다음 참석 예정자에게 자동 위임됨을 안내한다
 * - 실제 탈퇴/위임 Server Action 연동은 Phase 3 Task 011에서 구현
 */
export function GroupLeaveButton({
  groupName,
  isOwner,
  nextOwnerName,
}: GroupLeaveButtonProps) {
  const [left, setLeft] = useState(false);

  if (left) {
    return (
      <p className="text-sm text-muted-foreground">
        {groupName} 모임에서 탈퇴했습니다.
      </p>
    );
  }

  const handleLeave = () => {
    // TODO(Phase 3 Task 011): 실제 탈퇴 Server Action(+ 방장인 경우 F015 자동 위임 및 owner_delegated 알림)
    setLeft(true);
    toast.success(`${groupName} 모임에서 탈퇴했습니다.`);
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="destructive"
          className={`w-full ${TOUCH_TARGET_MIN_HEIGHT_CLASS}`}
        >
          {groupName} 탈퇴
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{groupName}에서 탈퇴할까요?</AlertDialogTitle>
          <AlertDialogDescription>
            {isOwner
              ? nextOwnerName
                ? `방장 권한은 다음 참석 예정자인 ${nextOwnerName}님에게 자동으로 위임됩니다.`
                : "참석 예정자가 없어 운영자가 수동으로 방장을 지정해야 합니다."
              : "이 작업은 되돌릴 수 없습니다."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>취소</AlertDialogCancel>
          <AlertDialogAction onClick={handleLeave}>탈퇴하기</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
